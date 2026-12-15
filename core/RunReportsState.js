(() => {
  const sg = window.SurvivorGame;
  const key = "remasterRunReports";
  const historyLimit = 30;
  const cloudLimit = 195000;
  const number = (value) => Number.isFinite(value) && value > 0 ? value : 0;
  const sum = (values) => values.reduce((total, value) => total + number(value), 0);
  const empty = () => ({ legacy: null, recent: [], devices: {}, records: {} });

  function mergeRecords(...tables) {
    const result = {};
    for (const table of tables) for (const [id, values] of Object.entries(table || {})) {
      const record = result[id] ||= {};
      for (const [metric, value] of Object.entries(values)) record[metric] = Math.max(number(record[metric]), number(value));
    }
    return result;
  }

  function merge(left, right) {
    const recent = new Map();
    const devices = { ...left?.devices };
    for (const [id, data] of Object.entries(right?.devices || {})) {
      if (!devices[id] || data.count > devices[id].count) devices[id] = data;
    }
    for (const run of [...(left?.recent || []), ...(right?.recent || [])]) {
      if (!run?.id) continue;
      const previous = recent.get(run.id);
      if (!previous) recent.set(run.id, run);
      else {
        const merged = { ...previous, ...run, detail: run.detail || previous.detail };
        if (previous.ad !== undefined || run.ad !== undefined) merged.ad = Math.max(number(run.ad), number(previous.ad));
        recent.set(run.id, merged);
      }
    }
    const legacy = left?.legacy && right?.legacy
      ? (left.legacy.at <= right.legacy.at ? left.legacy : right.legacy)
      : left?.legacy || right?.legacy || null;
    return { legacy, devices, records: mergeRecords(left?.records, right?.records),
      recent: [...recent.values()].sort((a, b) => b.at - a.at || b.id.localeCompare(a.id)).slice(0, historyLimit) };
  }

  async function serialize(meta) {
    let json = JSON.stringify(meta);
    if (!meta[key]?.recent?.length) return json;
    const encoder = new TextEncoder();
    const fits = () => encoder.encode(JSON.stringify({ metaState: json, metaVersion: 2 })).length <= cloudLimit;
    if (fits()) return json;
    meta = JSON.parse(json);
    const { recent, ...rest } = meta[key];
    const cloud = { ...meta, [key]: { ...rest, recent: [...recent] } };
    if (typeof CompressionStream === "function" && typeof DecompressionStream === "function") {
      try {
        const details = [];
        for (const { id, detail } of recent) if (detail) details.push([id, detail]);
        const bytes = encoder.encode(JSON.stringify(details));
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
        const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
        let binary = "";
        for (let offset = 0; offset < compressed.length; offset += 16384) {
          binary += String.fromCharCode(...compressed.subarray(offset, offset + 16384));
        }
        const summaries = recent.map(({ detail, ...summary }) => summary);
        json = JSON.stringify({ ...meta, [key]: { ...rest, recent: summaries, detailsGzip: btoa(binary) } });
        if (fits()) return json;
      } catch {
        // Keep the readable schema when compression is unavailable.
      }
    }
    for (let index = recent.length - 1; index >= 0; index--) {
      if (!recent[index].detail) continue;
      const { detail, ...summary } = recent[index];
      cloud[key].recent[index] = summary;
      json = JSON.stringify(cloud);
      if (fits()) return json;
    }
    return json;
  }

  async function parse(json) {
    const meta = JSON.parse(json);
    const reports = meta[key];
    if (reports?.detailsGzip && typeof DecompressionStream === "function") {
      try {
        const bytes = Uint8Array.from(atob(reports.detailsGzip), (char) => char.charCodeAt(0));
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        const details = new Map(JSON.parse(await new Response(stream).text()));
        for (const run of reports.recent) if (details.has(run.id)) run.detail = details.get(run.id);
        delete reports.detailsGzip;
      } catch {
        // The uncompressed summaries and lifetime totals are still readable.
      }
    }
    return meta;
  }

  sg.RunReportsState = { key, historyLimit, number, sum, empty, mergeRecords, merge, serialize, parse };
})();
