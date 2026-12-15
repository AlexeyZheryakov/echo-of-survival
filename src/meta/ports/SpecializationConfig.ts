/** Auto-ported from legacy/core/SpecializationConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type SpecUpgradeInput = {
  key: string;
  step: number;
  name: LocaleText;
  description: LocaleText;
};

(() => {
  const text = (ru: string, en: string): LocaleText => ({ ru, en });
  const upgrade = (key: string, step: number, ru: string, en: string, descriptionRu: string, descriptionEn: string): SpecUpgradeInput => ({
    key, step, name: text(ru, en), description: text(descriptionRu, descriptionEn),
  });
  const spec = (id: string, weapon: string | null, name: LocaleText, description: LocaleText, stats: Record<string, number>, upgrades: SpecUpgradeInput[]) => ({
    id, icon: `./assets/ui/specializations/${id}.webp`, hudIcon: `./assets/ui/specializations/${id}-hud.webp`,
    weapon, name, description, stats, upgrades: upgrades.map((entry) => ({
      ...entry,
      icon: `./assets/ui/specialization-upgrades/${id}-${entry.key}.webp`,
    })),
  });
  window.SurvivorGame.SpecializationConfig = {
    level: 15,
    maxRank: 5,
    classes: {
      assault: [
        spec("gunner", "blaster", text("Пулемётчик", "Machine Gunner"),
          text("Плотный огонь по переднему краю.", "Sustain a dense stream of fire."),
          { blasterRate: 1.25, extraShot: 0.20, blasterDamage: 0.90 }, [
            upgrade("extraShot", .02, "Двойная подача", "Twin Feed", "Каждый уровень добавляет 2% к шансу дополнительного выстрела.", "+2 percentage points to extra shot chance."),
            upgrade("shotSpeed", .06, "Ускоритель снарядов", "Projectile Driver", "+6% скорости снарядов бластера.", "+6% blaster projectile speed."),
            upgrade("spreadControl", .06, "Стабилизатор", "Stabilizer", "Обычные очереди бластера на 6% кучнее.", "Regular blaster volleys spread 6% less."),
          ]),
        spec("demolition", "blaster", text("Подрывник", "Demolitionist"),
          text("Гранаты и разрывные снаряды поражают группы врагов.", "Grenades and explosive rounds strike enemy groups."),
          { blastDamage: 1.30, blastRadius: 1.20, blastChance: .15, procPower: .45 }, [
            upgrade("blastChance", .02, "Чувствительный взрыватель", "Sensitive Fuse", "Каждый уровень добавляет 2% к шансу взрыва снаряда при попадании.", "+2 percentage points to impact explosion chance."),
            upgrade("procPower", .04, "Разрывной сердечник", "Burst Core", "Взрыв наносит ещё 4% урона снаряда. Максимальный урон взрыва — 65% урона снаряда.", "+4 percentage points of shot damage to the impact blast, capped at 65%."),
            upgrade("blastSlow", .04, "Контузия", "Concussion", "Каждый уровень усиливает замедление от взрывов на 4%. Длительность — 1 с.", "Blasts slow enemies by 4 more percentage points for 1 s."),
          ]),
        spec("engineer", "turret", text("Инженер", "Engineer"),
          text("Стационарные турели прикрывают дальние подступы.", "Stationary turrets cover the approaches."),
          { turretDamage: 1.25, turretRate: 1.20 }, [
            upgrade("turretRange", .06, "Дальномер", "Rangefinder", "+6% дальности захвата цели турелью.", "+6% turret targeting range."),
            upgrade("openingShot", .09, "Заряженный ствол", "Primed Barrel", "+9% урона первому выстрелу турели после 6 с без цели, до +45%.", "+9% damage to the turret's first shot after 6 s without a target, up to +45%."),
            upgrade("turretRepair", .01, "Авторемонт", "Auto Repair", "+1% максимальной прочности в секунду каждой турели.", "+1% maximum turret health repaired per second."),
          ]),
      ],
      mage: [
        spec("stormcaller", "lightning", text("Громовержец", "Stormcaller"),
          text("Молния проходит сквозь строй противников.", "Lightning cuts through enemy ranks."),
          { chains: 2, lightningDamage: 1.33 }, [
            upgrade("bossLightning", .06, "Громовой разряд", "Thunder Strike", "+6% урона молнии по основным боссам.", "+6% lightning damage against main bosses."),
            upgrade("chainRefund", .4, "Обратный ток", "Return Current", "Основная молния возвращает 0,4 маны за цель, до половины стоимости применения.", "Primary lightning refunds 0.4 mana per target, up to half its cast cost."),
            upgrade("firstLightning", .06, "Громоотвод", "Lightning Rod", "+6% урона по первой цели в цепи.", "+6% damage to the first target in each chain."),
          ]),
        spec("arcanist", "staff", text("Арканист", "Arcanist"),
          text("Эффективно расходует ману и усиливает заклинания.", "Spend mana efficiently and empower spells."),
          { magicDamage: 1.24, manaCost: .80, manaRegen: 1.25 }, [
            upgrade("freshMagic", .04, "Чистая энергия", "Pure Energy", "+4% магического урона по врагам с более чем 75% здоровья.", "+4% magic damage against enemies above 75% health."),
            upgrade("novaRadius", .06, "Астральный круг", "Astral Circle", "+6% к радиусу «Новы».", "+6% Nova radius."),
            upgrade("chargedStaff", .05, "Проводник", "Conduit", "+5% урона снарядов посоха при запасе маны от 80%.", "+5% staff bolt damage when mana is at least 80%."),
          ]),
        spec("cryomancer", "staff", text("Криомант", "Cryomancer"),
          text("Магия сковывает противников и даёт время отступить.", "Magic slows the advance and creates room to retreat."),
          { frostSlow: .30, frostDuration: 2, freezeDuration: .55 }, [
            upgrade("frostSlow", .02, "Вечная мерзлота", "Permafrost", "Каждый уровень усиливает замедление обычных врагов на 2%. На боссов действует слабее.", "+2 percentage points to slow. Boss cap still applies."),
            upgrade("frostDuration", .25, "Долгая зима", "Long Winter", "+0,25 с к длительности замедления.", "+0.25 s slow duration."),
            upgrade("iceShatter", .05, "Осколки льда", "Ice Shatter", "+5% магического урона по замороженным целям.", "+5% magic damage to frozen targets."),
          ]),
      ],
      guardian: [
        spec("bastion", null, text("Бастион", "Bastion"),
          text("Щит и восстановление помогают выдержать натиск.", "Shielding and recovery withstand the onslaught."),
          { incomingDamage: .85, shieldCooldown: .75, healthRegen: .008 }, [
            upgrade("shieldHeal", .015, "Живой щит", "Living Shield", "Пассивный блок восстанавливает 1,5% максимального здоровья за ранг. Лечение срабатывает не чаще раза в 10 секунд.", "Passive blocks restore 1.5% maximum health per rank. Healing triggers at most once every 10 seconds."),
            upgrade("emergencyRegen", .0025, "Резерв", "Reserves", "+0,25% максимального здоровья в секунду при здоровье ниже 35%.", "+0.25% maximum health per second below 35% health."),
            upgrade("blockGrace", .07, "Отражающая броня", "Deflecting Armor", "+0,07 с неуязвимости после пассивного блока.", "+0.07 s invulnerability after a passive block."),
          ]),
        spec("blademaster", "swords", text("Мастер клинков", "Blade Master"),
          text("Вращающиеся мечи расчищают пространство вокруг Стража.", "Orbiting blades clear the space around the Guardian."),
          { swordDamage: 1.30, swordRadius: 1.15, swordRate: 1.20 }, [
            upgrade("innerBlade", .06, "Ближний круг", "Inner Circle", "+6% урона клинков во внутренней половине радиуса.", "+6% blade damage inside half their radius."),
            upgrade("bladeFinish", .06, "Завершающий взмах", "Finishing Sweep", "+6% урона клинков по врагам с менее чем 30% здоровья.", "+6% blade damage against enemies below 30% health."),
            upgrade("bladeHeal", .0035, "Живой металл", "Living Metal", "+0,35% максимального здоровья при попадании клинков, не чаще раза в секунду.", "+0.35% maximum health on a blade hit, at most once per second."),
          ]),
        spec("hunter", "blaster", text("Охотник", "Hunter"),
          text("Арбалет пробивает ряды и наносит критические попадания.", "Crossbow bolts pierce enemy ranks and land critical hits."),
          { boltDamage: 1.25, boltPierce: 1, boltCrit: .15, boltCritDamage: 1.75 }, [
            upgrade("boltCrit", .02, "Точный расчёт", "Precise Aim", "Каждый уровень добавляет 2% к шансу критического удара арбалета.", "+2 percentage points to critical hit chance."),
            upgrade("boltSpeed", .08, "Натяжение тетивы", "Draw Tension", "+8% скорости арбалетных болтов.", "+8% crossbow bolt speed."),
            upgrade("piercedDamage", .06, "Сквозной удар", "Through Shot", "+6% урона арбалета по целям после первой. Урон от пробития увеличивается не более чем на 55%.", "+6% crossbow damage after the first target. All carry bonuses combined cap at 55%."),
          ]),
      ],
    },
  };
})();

