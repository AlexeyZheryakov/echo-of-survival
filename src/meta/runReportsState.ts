import { ensureSurvivorGame } from "@meta/survivorGameBridge";

const key = "remasterRunReports";
const historyLimit = 30;
const cloudLimit = 195000;

type RunRecord = Record<string, number>;
type DeviceInfo = { count: number; [field: string]: unknown };
type RunEntry = {
  id: string;
  at: number;
  ad?: number;
  detail?: unknown;
  [field: string]: unknown;
};
type ReportsMeta = {
  legacy: { at: number; [field: string]: unknown } | null;
  recent: RunEntry[];
  devices: Record<string, DeviceInfo>;
  records: Record<string, RunRecord>;
  detailsGzip?: string;
};

const number = (value: unknown) =>
  Number.isFinite(value) && Number(value) > 0 ? Number(value) : 0;

const sum = (values: unknown[]) => values.reduce<number>((total, value) => total + number(value), 0);

const empty = (): ReportsMeta => ({ legacy: null, recent: [], devices: {}, records: {} });

function mergeRecords(...tables: Array<Record<string, RunRecord> | undefined>) {
  const result: Record<string, RunRecord> = {};
  for (const table of tables) {
    for (const [id, values] of Object.entries(table || {})) {
      const record = (result[id] ||= {});
      for (const [metric, value] of Object.entries(values)) {
        record[metric] = Math.max(number(record[metric]), number(value));
      }
    }
  }
  return result;
}

function merge(left?: ReportsMeta | null, right?: ReportsMeta | null): ReportsMeta {
  const recent = new Map<string, RunEntry>();
  const devices = { ...left?.devices };
  for (const [id, data] of Object.entries(right?.devices || {})) {
    if (!devices[id] || data.count > devices[id].count) devices[id] = data;
  }
  for (const run of [...(left?.recent || []), ...(right?.recent || [])]) {
    if (!run?.id) continue;
    const previous = recent.get(run.id);
    if (!previous) recent.set(run.id, run);
    else {
      const merged: RunEntry = { ...previous, ...run, detail: run.detail || previous.detail };
      if (previous.ad !== undefined || run.ad !== undefined) {
        merged.ad = Math.max(number(run.ad), number(previous.ad));
      }
      recent.set(run.id, merged);
    }
  }
  const legacy =
    left?.legacy && right?.legacy
      ? left.legacy.at <= right.legacy.at
        ? left.legacy
        : right.legacy
      : left?.legacy || right?.legacy || null;
  return {
    legacy,
    devices,
    records: mergeRecords(left?.records, right?.records),
    recent: [...recent.values()]
      .sort((a, b) => b.at - a.at || b.id.localeCompare(a.id))
      .slice(0, historyLimit),
  };
}

async function serialize(meta: Record<string, unknown> & { [key]?: ReportsMeta }) {
  let json = JSON.stringify(meta);
  if (!meta[key]?.recent?.length) return json;
  const encoder = new TextEncoder();
  const fits = () =>
    encoder.encode(JSON.stringify({ metaState: json, metaVersion: 2 })).length <= cloudLimit;
  if (fits()) return json;
  meta = JSON.parse(json) as typeof meta;
  const reports = meta[key]!;
  const { recent, ...rest } = reports;
  const cloud = { ...meta, [key]: { ...rest, recent: [...recent] } };
  if (typeof CompressionStream === "function" && typeof DecompressionStream === "function") {
    try {
      const details: Array<[string, unknown]> = [];
      for (const { id, detail } of recent) if (detail) details.push([id, detail]);
      const bytes = encoder.encode(JSON.stringify(details));
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
      const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
      let binary = "";
      for (let offset = 0; offset < compressed.length; offset += 16384) {
        binary += String.fromCharCode(...compressed.subarray(offset, offset + 16384));
      }
      const summaries = recent.map(({ detail: _detail, ...summary }) => summary);
      json = JSON.stringify({
        ...meta,
        [key]: { ...rest, recent: summaries, detailsGzip: btoa(binary) },
      });
      if (fits()) return json;
    } catch {
      // Keep the readable schema when compression is unavailable.
    }
  }
  for (let index = recent.length - 1; index >= 0; index--) {
    if (!recent[index].detail) continue;
    const { detail: _detail, ...summary } = recent[index];
    cloud[key].recent[index] = summary;
    json = JSON.stringify(cloud);
    if (fits()) return json;
  }
  return json;
}

async function parse(json: string) {
  const meta = JSON.parse(json) as Record<string, unknown> & { [key]?: ReportsMeta };
  const reports = meta[key];
  if (reports?.detailsGzip && typeof DecompressionStream === "function") {
    try {
      const bytes = Uint8Array.from(atob(reports.detailsGzip), (char) => char.charCodeAt(0));
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      const details = new Map(JSON.parse(await new Response(stream).text()) as Array<[string, unknown]>);
      for (const run of reports.recent) if (details.has(run.id)) run.detail = details.get(run.id);
      delete reports.detailsGzip;
    } catch {
      // The uncompressed summaries and lifetime totals are still readable.
    }
  }
  return meta;
}

export const RunReportsState = {
  key,
  historyLimit,
  number,
  sum,
  empty,
  mergeRecords,
  merge,
  serialize,
  parse,
};

export function installRunReportsState(): void {
  ensureSurvivorGame().RunReportsState = RunReportsState;
}
