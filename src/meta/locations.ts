import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

type LocationDef = {
  id: string;
  name: LocaleText;
  description: LocaleText;
  color: string;
  bossName: LocaleText;
  floor?: string;
  trim?: string;
  attacks?: string[][];
};

type MiniBossDef = {
  type: string;
  name: LocaleText;
  color: string;
  health: number;
  damage: number;
  speed: number;
  attack: string;
  reward: number;
};

const locations: LocationDef[] = [
  {
    id: "original",
    name: { ru: "Руины Лазурной войны", en: "Ruins of the Azure War" },
    description: { ru: "Знакомая арена среди руин.", en: "The familiar battlefield among the ruins." },
    color: "#68c5e1",
    bossName: { ru: "Владыка разлома", en: "Rift Overlord" },
  },
  {
    id: "factory",
    name: { ru: "Мёртвый завод", en: "Dead Factory" },
    description: {
      ru: "Ржавые цеха, остывшие печи и аварийные огни.",
      en: "Rusted workshops, cold furnaces, and warning lights.",
    },
    floor: "#282627",
    trim: "#634738",
    color: "#ffad60",
    bossName: { ru: "Механический колосс", en: "Mechanical Colossus" },
    attacks: [
      ["shock", "rockets", "vent"],
      ["rockets", "shock", "rockets", "vent"],
      ["shock", "rockets", "shock", "vent"],
    ],
  },
  {
    id: "ice",
    name: { ru: "Ледяной рубеж", en: "Frozen Frontier" },
    description: {
      ru: "Военная база под снегом и льдом.",
      en: "A military base buried in snow and ice.",
    },
    floor: "#263c4b",
    trim: "#587887",
    color: "#9ce9ff",
    bossName: { ru: "Ледяной титан", en: "Ice Titan" },
    attacks: [
      ["shards", "freeze", "sweep"],
      ["freeze", "sweep", "shards"],
      ["sweep", "shards", "freeze", "sweep"],
    ],
  },
  {
    id: "rift",
    name: { ru: "Эпицентр", en: "Epicenter" },
    description: {
      ru: "Расколотая земля внутри пространственной аномалии.",
      en: "Fractured ground inside a spatial anomaly.",
    },
    floor: "#21172e",
    trim: "#583763",
    color: "#e8a2ff",
    bossName: { ru: "Пожиратель разлома", en: "Rift Devourer" },
    attacks: [
      ["gravity", "tear", "pulse"],
      ["tear", "gravity", "pulse"],
      ["pulse", "tear", "gravity", "pulse"],
    ],
  },
];

const miniBosses: MiniBossDef[] = [
  {
    type: "grunt",
    name: { ru: "Разрушитель", en: "Destroyer" },
    color: "#ff9f72",
    health: 9,
    damage: 1.8,
    speed: 0.95,
    attack: "slam",
    reward: 25,
  },
  {
    type: "runner",
    name: { ru: "Преследователь", en: "Pursuer" },
    color: "#fff185",
    health: 10,
    damage: 1.1,
    speed: 1.2,
    attack: "dash",
    reward: 25,
  },
  {
    type: "tank",
    name: { ru: "Колосс", en: "Colossus" },
    color: "#b9a2ff",
    health: 7,
    damage: 1.15,
    speed: 0.9,
    attack: "shock",
    reward: 35,
  },
];

const defaultId = locations[0].id;

const get = (id: string) => locations.find((location) => location.id === id) || locations[0];

const translate = (names: LocaleText, game: { i18n: { getLanguage: () => string } }) =>
  names[game.i18n.getLanguage() === "en" ? "en" : "ru"];

function operationWon(
  progress: {
    records?: { operation?: Record<string, { standard?: { wins?: number } }> };
    locationRecords?: Record<
      string,
      { operation?: Record<string, { standard?: { wins?: number } }> }
    >;
  },
  id: string,
) {
  const records = id === defaultId ? progress.records : progress.locationRecords?.[id];
  return Object.values(records?.operation || {}).some((tier) => (tier.standard?.wins ?? 0) > 0);
}

function isUnlocked(progress: Parameters<typeof operationWon>[0], id: string) {
  const index = locations.findIndex((location) => location.id === id);
  return index >= 0 && locations.slice(0, index).every((location) => operationWon(progress, location.id));
}

export const Locations = {
  locations,
  miniBosses,
  defaultId,
  get,
  translate,
  isUnlocked,
};

export function installLocations(): void {
  ensureSurvivorGame().Locations = Locations;
}
