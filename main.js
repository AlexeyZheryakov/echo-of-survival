    "use strict";

    const LANG_STORAGE_KEY = "postapoc-defense-lang";
    const SUPPORTED_LANGS = ["ru", "en"];
    const EMBEDDED_LOCALES = {
          "ru": {
                "module.ammoStorage.name": "Бункер боезапаса",
                "module.ammoStorage.desc": "Увеличивает вместимость склада патронов. Не влияет на объём покупки и добычу в рейде.",
                "module.barbedDamage.name": "Шипованный периметр",
                "module.barbedDamage.desc": "Целая колючка ранит врагов при каждом ударе по ней. Боссы получают половину урона.",
                "module.baseArmor.name": "Бронеплиты",
                "module.baseArmor.desc": "Увеличивает максимальную прочность базы.",
                "module.turretRange.name": "Дальномеры",
                "module.turretRange.desc": "Увеличивает дальность стрельбы всех турелей.",
                "module.bonus.storage_capacity": "к вместимости склада патронов",
                "module.bonus.wire_retaliation": "урона врагу от колючки",
                "module.bonus.base_hp": "к прочности базы",
                "module.bonus.turret_range": "к дальности турелей",
                "app.title": "Оборона пустоши",
                "loading.text": "Загрузка...",
                "loading.error": "Не удалось загрузить ресурсы. Обновите страницу или проверьте архив игры.",
                "menu.subtitle": "Удержи базу, прокачай бойцов, переживи 10 волн и не дай орде прорвать колючую линию.",
                "menu.best": "Рекорд",
                "menu.wins": "Победы",
                "menu.losses": "Поражения",
                "menu.continue_run": "ПРОДОЛЖИТЬ",
                "menu.continue_info": "День {day} / Волна {wave}",
                "menu.start_run": "НАЧАТЬ ЗАБЕГ",
                "menu.continue_day": "ПРОДОЛЖИТЬ: ДЕНЬ {day}",
                "menu.new_game_confirm_title": "Начать новую игру?",
                "menu.new_game_confirm_text": "Текущий прогресс забега будет удалён.",
                "menu.save_corrupted": "Сохранение повреждено. Начните новую игру.",
                "menu.new_run": "НОВЫЙ ЗАБЕГ",
                "menu.next_onslaught": "СЛЕДУЮЩИЙ НАТИСК",
                "menu.finish_run": "ЗАВЕРШИТЬ ЗАБЕГ",
                "menu.to_menu": "В МЕНЮ",
                "menu.upgrade_modules": "УЛУЧШИТЬ МОДУЛИ",
                "menu.signal_intercept": "ПЕРЕХВАТ СИГНАЛА",
                "menu.signal_intercept_new": "ПЕРЕХВАТ СИГНАЛА (НОВОЕ)",
                "menu.modules": "ПРОКАЧКА МОДУЛЕЙ",
                "menu.daily": "ЕЖЕДНЕВНАЯ НАГРАДА",
                "menu.daily_claimed": "ЕЖЕДНЕВНАЯ ПОЛУЧЕНА",
                "menu.daily_ad": "80 МОДУЛЕЙ ЗА РЕКЛАМУ",
                "menu.daily_ad_claimed": "МОДУЛИ ПОЛУЧЕНЫ",
                "menu.reserve_info": "Резерв {metal} → старт +{cash} {moneyUnit}, +{hp} HP",
                "menu.story": "ЖУРНАЛ СЕКТОРА 17",
                "menu.radio": "РАДИОПЕРЕХВАТЫ",
                "other_games.button": "НАШИ ИГРЫ",
                "other_games.short": "ДРУГИЕ МИРЫ АВТОРА",
                "other_games.kicker": "АРХИВ МИРОВ / КАНАЛ РАЗРАБОТЧИКА",
                "other_games.title": "НАШИ ИГРЫ",
                "other_games.subtitle": "Другие проекты автора.",
                "other_games.loading": "ЗАГРУЗКА ИГР...",
                "other_games.unavailable": "Список игр доступен на Яндекс Играх.",
                "other_games.error": "Не удалось загрузить игры. Попробуйте ещё раз.",
                "other_games.empty": "Других игр пока нет.",
                "other_games.play": "ИГРАТЬ ↗",
                "other_games.new_tab": "Игра откроется в новой вкладке.",
                "other_games.all": "ВСЕ ИГРЫ АВТОРА ↗",
                "bonus.button": "БОНУСЫ",
                "bonus.button_hint": "СИГНАЛ ПУСТОШИ",
                "update.title": "ОБНОВЛЕНИЕ 2.0",
                "update.supply_run": "Новый режим «Вылазка за припасами»: бронемашина, поиск патронов и возвращение на базу.",
                "update.modules": "Новые модули: «Бункер боезапаса», «Шипованный периметр», «Бронеплиты», «Дальномеры».",
                "update.abductor": "Летающий монстр, способный похищать бойцов.",
                "update.balance": "Переработан баланс патронов, бойцов, турелей и волн.",
                "update.interface": "Обновлены магазин, модули и боевой интерфейс.",
                "update.combat": "Улучшены анимации, стрельба и поведение врагов.",
                "update.ad_rewards": "Новые рекламные бонусы.",
                "bonus.kicker": "ЗАШИФРОВАННЫЙ КАНАЛ / СЕКТОР 17",
                "bonus.title": "СИГНАЛ ПУСТОШИ",
                "bonus.subtitle": "Три канала — три карточки для следующего забега. Ресурсы выдаются при старте, боевые эффекты действуют 15 минут активного боя.",
                "bonus.combat": "БОЕВОЙ КАНАЛ",
                "bonus.resources": "РЕСУРСНЫЙ КАНАЛ",
                "bonus.tactics": "ОБОРОННЫЙ КАНАЛ",
                "bonus.combat_hint": "Оружие бойцов",
                "bonus.resources_hint": "Деньги, запчасти и модули",
                "bonus.tactics_hint": "Турели и защита базы",
                "bonus.free": "ПОЛУЧИТЬ БЕСПЛАТНО",
                "bonus.ad": "ПОВТОРИТЬ ЗА РЕКЛАМУ",
                "bonus.ad_vip": "ПОВТОРИТЬ · VIP БЕЗ РЕКЛАМЫ",
                "bonus.boost_vip": "ШАНС ЛЕГЕНДАРКИ {chance}% · VIP",
                "bonus.vip_note": "VIP активен: все рекламные прокруты доступны сразу, без просмотра рекламы.",
                "bonus.catalog_button": "ЧТО МОЖЕТ ВЫПАСТЬ",
                "bonus.catalog_back": "НАЗАД К РУЛЕТКЕ",
                "bonus.catalog_title": "НАГРАДЫ СИГНАЛА",
                "bonus.catalog_intro": "Процент относится к цвету, а не к отдельному предмету. В комплекте по одной карточке из каждого канала. Усиленный прокрут даёт шанс хотя бы одной легендарной карточки: 50%, 75% или 100%.",
                "bonus.catalog_chance": "Шанс редкости {chance}%",
                "bonus.free_countdown": "БЕСПЛАТНО ЧЕРЕЗ {time}",
                "bonus.boost": "ШАНС ЛЕГЕНДАРКИ {chance}% · РЕКЛАМА",
                "bonus.boost_done": "УСИЛЕННЫЕ ПРОКРУТЫ ИСЧЕРПАНЫ",
                "bonus.note": "Обычный прокрут: зелёный 79% · синий 20% · жёлтый 1% для каждой карточки. Бесплатно раз в 24 часа; обычный повтор за рекламу — раз в сутки. Три усиленных повтора за рекламу в день: шанс хотя бы одной легендарки 50%, затем 75%, затем 100%. Каждый повтор заменяет комплект.",
                "bonus.ready": "Бесплатный сигнал готов",
                "bonus.cooldown": "Следующий бесплатный сигнал через {time}",
                "bonus.active": "Усиления активны: {time}",
                "bonus.pending": "Комплект сохранён для следующего забега",
                "bonus.hud_label": "БОНУСЫ РУЛЕТКИ",
                "bonus.hud_count": "АКТИВНО: {count}",
                "bonus.rarity.standard": "СТАНДАРТНЫЙ",
                "bonus.rarity.medium": "СРЕДНИЙ",
                "bonus.rarity.legendary": "ЛЕГЕНДАРНЫЙ",
                "bonus.spinning": "Поиск сигнала...",
                "bonus.received": "Комплект сохранён для следующего забега",
                "bonus.combat_damage_standard": "Урон бойцов +15%",
                "bonus.combat_rate_standard": "Скорость стрельбы бойцов +12%",
                "bonus.combat_damage_medium": "Урон бойцов +30%",
                "bonus.combat_rate_medium": "Скорость стрельбы бойцов +25%",
                "bonus.combat_damage_legendary": "Урон всего оружия +60%",
                "bonus.combat_rate_legendary": "Скорость стрельбы всего оружия +35%",
                "bonus.money_standard": "Деньги за убийства +25%",
                "bonus.spares_standard": "+10 запчастей при старте",
                "bonus.modules_standard": "+3 модуля при старте",
                "bonus.money_medium": "Деньги за убийства +50%",
                "bonus.spares_medium": "+30 запчастей при старте",
                "bonus.modules_medium": "+8 модулей при старте",
                "bonus.money_legendary": "Деньги за убийства ×2",
                "bonus.spares_legendary": "+100 запчастей при старте",
                "bonus.modules_legendary": "+20 модулей при старте",
                "bonus.base_hp_standard": "База: +200 HP на 15 минут",
                "bonus.wire_hp_standard": "Колючка: +250 HP на 15 минут",
                "bonus.turret_damage_standard": "Урон турелей +15%",
                "bonus.base_hp_medium": "База: +500 HP на 15 минут",
                "bonus.wire_hp_medium": "Колючка: +600 HP на 15 минут",
                "bonus.turret_damage_medium": "Урон турелей +30%",
                "bonus.armor_medium": "Урон по базе и колючке −20%",
                "bonus.base_hp_legendary": "База: +1000 HP на 15 минут",
                "bonus.wire_hp_legendary": "Колючка: +1000 HP на 15 минут",
                "bonus.shield_legendary": "Неуязвимость базы 12 секунд",
                "bonus.free_used": "Бесплатный сигнал уже получен",
                "bonus.ad_used": "Повторный запуск сегодня уже использован",
                "bonus.ad_unavailable": "Реклама недоступна. Попробуйте позже.",
                "bonus.combat_damage": "Урон бойцов +20%",
                "bonus.combat_rate": "Темп стрельбы +15%",
                "bonus.resources_cash": "Деньги за убийства +30%",
                "bonus.resources_income": "Пассивный доход +50%",
                "bonus.tactics_turret": "Урон турелей +20%",
                "bonus.tactics_armor": "Урон по базе и колючке −20%",
                "shop.title": "МАГАЗИН",
                "shop.open": "МАГАЗИН",
                "shop.kicker": "ТОРГОВЫЙ ПОСТ · ОБОРОНА ПУСТОШИ",
                "shop.intro": "Снаряжение, припасы и постоянные улучшения для обороны базы.",
                "shop.tab_all": "ВСЁ",
                "shop.tab_weapons": "ОРУЖИЕ",
                "shop.tab_permanent": "ПОСТОЯННЫЕ",
                "shop.tab_consumables": "РАСХОДНИКИ",
                "shop.section_weapons": "АРСЕНАЛ",
                "shop.section_permanent": "ПОСТОЯННЫЕ УЛУЧШЕНИЯ",
                "shop.section_consumables": "ПРИПАСЫ НА ЗАБЕГ",
                "shop.section_weapons_desc": "Оружие, которое останется в арсенале навсегда.",
                "shop.section_permanent_desc": "Открываются один раз и сохраняются между забегами.",
                "shop.section_consumables_desc": "Запасы и усиления для текущего или следующего забега.",
                "shop.lifetime_permanent": "СОХРАНЯЕТСЯ НАВСЕГДА",
                "shop.lifetime_consumable": "ПОПОЛНЕНИЕ ЗАПАСА",
                "shop.lifetime_run": "НА ОДИН ЗАБЕГ",
                "shop.buy_label": "КУПИТЬ",
                "shop.catalog_unavailable": "Покупки доступны после подключения платформы",
                "shop.unlock_day10": "Сначала откройте старт с 10-го дня",
                "shop.modules_max_name": "МОДУЛИ MAX",
                "shop.modules_max_desc": "Все модули до 10 уровня",
                "shop.revive_name": "РЕВИВ ×1",
                "shop.revive_desc": "Возрождение после поражения без рекламы",
                "shop.revive_action": "КУПИТЬ ВОЗРОЖДЕНИЕ",
                "ads.revive_stock": "ВОЗРОДИТЬСЯ",
                "ads.revive_stock_desc": "В запасе: {stock}",
                "shop.fanfire_name": "ВЕЕРНЫЙ ОГОНЬ",
                "shop.fanfire_desc": "На 1 забег: все бойцы стреляют веером",
                "shop.acid_name": "КИСЛОТНЫЕ ПАТРОНЫ",
                "shop.acid_desc": "На 1 забег: +30% урона и замедление врагов",
                "shop.double_money_name": "×2 МОНЕТ",
                "shop.double_money_desc": "На 1 забег: ×2 денег с убийств и волн",
                "shop.turret_overload_name": "ПЕРЕГРУЗКА",
                "shop.turret_overload_desc": "На 1 забег: турели не перегреваются",
                "shop.start_day10_name": "СТАРТ С 10-ГО ДНЯ",
                "shop.start_day10_desc": "Пропуск 9 дней. Постоянно",
                "shop.start_day20_name": "СТАРТ С 20-ГО ДНЯ",
                "shop.start_day20_desc": "Пропуск 19 дней. Постоянно",
                "menu.start_day": "НАЧАТЬ С {day} ДНЯ",
                "shop.revive_no_stock": "КУПИТЕ РЕВИВ В МАГАЗИНЕ",
                "shop.booster_pending": "Бустер применится в следующем забеге",
                "shop.vip_name": "ОТКЛЮЧИТЬ РЕКЛАМУ",
                "shop.vip_desc": "Убирает полноэкранную рекламу и sticky-баннер. Рекламные награды выдаются без просмотра. Навсегда.",
                "shop.arsenal_name": "ЛЕГЕНДАРНЫЙ АРСЕНАЛ",
                "shop.arsenal_desc": "Разблокирует всё легендарное оружие навсегда",
                "shop.modules_name": "МОДУЛИ ×50",
                "shop.modules_desc": "50 модулей для прокачки базы",
                "shop.already_owned": "Уже куплено",
                "shop.purchase_success": "Покупка успешна!",
                "shop.purchase_error": "Ошибка покупки",
                "shop.currency": "",
                "shop.price_vip": "299",
                "shop.price_arsenal": "199",
                "shop.price_modules": "49",
                "leaderboard.widget_title": "РЕЙТИНГ ВЫЖИВШИХ",
                "leaderboard.wave": "ВОЛНА",
                "leaderboard.day": "ДЕНЬ",
                "leaderboard.kills": "УБИЙСТВА",
                "leaderboard.horde": "ОРДА",
                "leaderboard.wave_title": "ЛУЧШАЯ ВОЛНА",
                "leaderboard.day_title": "ЛУЧШИЙ ДЕНЬ",
                "leaderboard.kills_title": "ВСЕГО УБИЙСТВ",
                "leaderboard.horde_title": "РЕКОРД ОРДЫ",
                "leaderboard.loading": "ЗАГРУЗКА...",
                "leaderboard.unavailable": "Рейтинг недоступен",
                "leaderboard.yandex_only": "Рейтинг доступен только на Яндекс Играх",
                "leaderboard.empty": "Пока нет результатов",
                "leaderboard.player": "Игрок",
                "leaderboard.place_header": "МЕСТО",
                "leaderboard.score_header": "РЕЗУЛЬТАТ",
                "leaderboard.my_result": "МОЙ РЕЗУЛЬТАТ",
                "leaderboard.place": "Место #{rank}",
                "tabs.defense": "ОБОРОНА",
                "tabs.base": "БАЗА",
                "tabs.store": "СКЛАД",
                "tabs.orders": "ПРИКАЗЫ",
                "common.pause": "ПАУЗА",
                "common.resume": "ПРОДОЛЖИТЬ",
                "common.next": "ДАЛЕЕ",
                "common.back": "НАЗАД",
                "common.close": "ЗАКРЫТЬ",
                "common.activated": "АКТИВИРОВАН",
                "common.decline": "ОТКАЗАТЬСЯ",
                "common.yes": "ДА",
                "common.no": "НЕТ",
                "common.price": "Цена",
                "common.free": "Бесплатно",
                "common.buy": "Купить",
                "common.ready": "Готово",
                "common.repair": "Ремонт",
                "common.hint": "Подсказка",
                "common.level": "Ур.",
                "common.cooldown": "Откат",
                "editor.title": "РЕДАКТОР БОЙЦОВ",
                "editor.close_title": "Закрыть",
                "editor.unit_label": "БОЕЦ",
                "editor.slot_label": "СЛОТ",
                "editor.size_label": "РАЗМЕР",
                "editor.starter1": "СТАРТОВЫЙ 1",
                "editor.starter2": "СТАРТОВЫЙ 2",
                "editor.move_unit": "ПЕРЕМЕЩАТЬ БОЙЦА",
                "editor.muzzle_point": "ТОЧКА ВЫСТРЕЛА",
                "editor.default_hint": "Тяни жёлтую точку бойца. Точка выстрела двигается вместе с ним.",
                "editor.unit_hint": "Тяни жёлтую точку. Боец, клик, меню и точка выстрела двигаются вместе.",
                "editor.muzzle_hint": "Тяни голубую точку отдельно, чтобы совместить выстрел со срезом ствола.",
                "editor.save": "СОХРАНИТЬ КООРДИНАТЫ",
                "editor.reset_size": "СБРОСИТЬ РАЗМЕР",
                "editor.export": "СКАЧАТЬ ФАЙЛ КООРДИНАТ",
                "editor.saved": "СОХРАНЕНО",
                "editor.file_downloaded": "ФАЙЛ СКАЧАН",
                "resources.money": "Деньги",
                "resources.reserve": "Резерв базы",
                "resources.parts": "Модули",
                "resources.spare_parts": "Запчасти",
                "resources.reward": "Награда",
                "resources.after_finish": "Будет начислена после завершения",
                "ads.revive": "ВОЗРОДИТЬСЯ ЗА РЕКЛАМУ",
                "ads.revive_desc": "50% HP базы, ремонт колючки, зачистка у стены",
                "ads.double_reward": "УДВОИТЬ НАГРАДУ ЗА РЕКЛАМУ",
                "ads.double_reward_desc": "Модули x2",
                "ads.result_bundle": "НАГРАДА ЗА РЕКЛАМУ",
                "ads.result_bundle_desc": "{rewards}",
                "ads.result_modules": "модули ×2",
                "ads.result_ammo": "патроны +{value}",
                "ads.result_reserve": "резерв +{value}",
                "ads.unavailable": "РЕКЛАМА НЕДОСТУПНА",
                "ads.day_ammo": "ПАТРОНЫ +{value} ЗА РЕКЛАМУ",
                "ads.raid_ammo": "ДОПОЛНИТЕЛЬНО +{value} ПАТРОНОВ ЗА РЕКЛАМУ",
                "ads.defense_cash": "РЕЗЕРВ +{value} ЗА РЕКЛАМУ",
                "ads.ammo_received": "На склад добавлено {value} патронов",
                "ads.cash_received": "Резерв пополнен на {value}",
                "ads.raid_return": "РЕЙД ЗАВЕРШЁН",
                "ads.raid_return_text": "Найдено {found} патронов, на склад помещено {credited}.",
                "ammo.buy": "КУПИТЬ · {cost}",
                "ammo.full": "Склад патронов заполнен",
                "ammo.need_money": "Нужно {cost} денег",
                "ammo.purchased": "Куплено {value} патронов",
                "raid.offer_kicker": "СКЛАД ПУСТЕЕТ",
                "raid.offer_title": "НУЖНЫ ПАТРОНЫ",
                "raid.offer_text": "Запас почти истощён. Все бойцы могут выдвинуться к заброшенной заправке.",
                "raid.offer_warning": "В рейд будет взята четверть оставшихся патронов.",
                "raid.accept": "ВЫЙТИ В РЕЙД",
                "raid.declined": "Рейд отложен. Патроны можно купить.",
                "raid.defeat_kicker": "МАШИНА РАЗБИТА",
                "raid.defeat_title": "РЕЙД ПРОВАЛЕН",
                "raid.defeat_text": "Восстановить машину с 50% прочности и продолжить рейд.",
                "raid.revive": "ВОСКРЕСНУТЬ ЗА РЕКЛАМУ",
                "raid.confirm_title": "ПОТЕРЯТЬ РЕЗУЛЬТАТ?",
                "raid.confirm_text": "Найденные патроны и взятый боезапас будут потеряны.",
                "raid.confirm_yes": "ДА, В МЕНЮ",
                "raid.confirm_no": "НЕТ",
                "raid.road": "В ПУТИ",
                "raid.station": "ПОИСК",
                "raid.return": "НА БАЗУ",
                "raid.return_cinematic": "ВОЗВРАЩЕНИЕ НА БАЗУ",
                "raid.vehicle": "МАШИНА",
                "raid.ammo": "ПАТРОНЫ",
                "raid.speed": "СКОРОСТЬ",
                "raid.speed_unit": "КМ/Ч",
                "raid.squad_on_road": "Отряд в пути",
                "raid.maneuver": "ОПАСНЫЙ МАНЁВР",
                "raid.maneuver_active": "ТАРАН",
                "raid.maneuver_cooldown": "МАНЁВР · {seconds} С",
                "raid.maneuver_message": "ОПАСНЫЙ МАНЁВР — ТОРМОЗНОЙ ТАРАН",
                "raid.vehicle_attacked": "Мутанты рвут борт машины",
                "raid.air_threat": "ВОЗДУШНАЯ УГРОЗА — сбить немедленно!",
                "raid.abductor_down": "Похититель сбит",
                "raid.abductor_board": "Тварь вцепилась в борт!",
                "raid.abductor_above": "ВОЗДУШНАЯ УГРОЗА — ПОХИТИТЕЛЬ НАД ДОРОГОЙ",
                "raid.abductor_dive": "ПОХИТИТЕЛЬ ПИКИРУЕТ — СБЕЙТЕ ЕГО!",
                "raid.fighter_abducted": "{name} похищен",
                "module.tabs_aria": "Категории модулей",
                "shop.tabs_aria": "Категории магазина",
                "ads.double_unavailable": "УДВОЕНИЕ НЕДОСТУПНО",
                "events.mega_boss": "МЕГА-БОСС",
                "events.horde": "БЕСКОНЕЧНАЯ ОРДА",
                "horde.timer_label": "НАТИСК {pressure}% · ДО ВЫБОРА",
                "horde.modal_title": "ЧРЕЗВЫЧАЙНЫЙ ШТУРМ",
                "horde.modal_text": "Натиск постепенно усиливается. После 4:20 врагов станет заметно больше — продержитесь до пяти минут.",
                "horde.modal_danger": "Продержитесь до окончания операции. Провал вернёт оборону к исходной волне.",
                "horde.accept": "ПРИНЯТЬ ШТУРМ",
                "horde.finish": "ЗАВЕРШИТЬ",
                "horde.continue_title": "ОРДА УСИЛИВАЕТСЯ",
                "horde.continue_text": "Вы продержались 5 минут. Следующий этап: натиск {pressure}%. Продолжить?",
                "horde.continue_danger": "После продолжения натиск не ослабевает и становится всё опаснее. Можно завершить сейчас и забрать награду.",
                "horde.continue_accept": "ПРОДОЛЖИТЬ ЕЩЁ 5 МИНУТ",
                "horde.continued": "ОРДА УСИЛИВАЕТСЯ\nНовый сектор штурма начался",
                "horde.start": "РЕЖИМ ОРДЫ АКТИВИРОВАН\nПродержитесь 5 минут.",
                "horde.win": "ШТУРМ ОТРАЖЁН\nДеньги +{scrap}\nМодули +{parts}",
                "horde.fail": "ОРДА ПРОРВАЛАСЬ\nВозврат к исходной волне",
                "horde.reward_risk": "Заберите карту сейчас или продолжите: каждые следующие 5 минут добавят ей ещё 5 минут. При поражении карта сгорит.",
                "horde.reward_kicker": "ЛЕГЕНДАРНАЯ НАГРАДА ОРДЫ",
                "horde.reward_time": "После выхода: {minutes} мин активного боя",
                "horde.reward_exit": "ЗАБРАТЬ И ВЫЙТИ",
                "horde.reward_ammo_name": "БЕСКОНЕЧНАЯ ЛЕНТА",
                "horde.reward_ammo_desc": "Все бойцы стреляют без перезарядки.",
                "horde.reward_bastion_name": "ЖИВОЙ БАСТИОН",
                "horde.reward_bastion_desc": "База и колючка восстанавливают по 3% максимального HP каждые 30 секунд.",
                "horde.reward_burst_name": "РАЗРЫВНОЙ БОЕЗАПАС",
                "horde.reward_burst_desc": "Каждый шестой выстрел бойца наносит 25% урона врагам в радиусе 70, максимум четырём.",
                "horde.reward_cooling_name": "ХОЛОДНЫЙ КОНТУР",
                "horde.reward_cooling_desc": "Турели наносят на 30% больше урона и охлаждаются на 35% быстрее.",
                "horde.reward_pulse_name": "ИМПУЛЬС ПОДАВЛЕНИЯ",
                "horde.reward_pulse_desc": "Раз в 45 секунд импульс останавливает обычных врагов на 1,2 секунды, элиту — на 0,6 секунды. Боссы устойчивы.",
                "emergency_rescue.title": "КРИТИЧЕСКОЕ СОСТОЯНИЕ",
                "emergency_rescue.text": "Ворота заминированы. Подрыв уничтожит врагов возле колючки и даст базе короткую передышку.",
                "emergency_rescue.danger": "Активировать аварийный подрыв за просмотр рекламы?",
                "emergency_rescue.watch_ad": "СМОТРЕТЬ РЕКЛАМУ",
                "emergency_rescue.surrender": "СДАТЬСЯ",
                "emergency_rescue.banner": "АВАРИЙНЫЙ ПОДРЫВ",
                "emergency_rescue.saved": "БАЗА СПАСЕНА",
                "mega.modal_title": "ОСОБО ОПАСНАЯ ЦЕЛЬ ОБНАРУЖЕНА",
                "mega.modal_text": "На дорогу выходит мега-босс.",
                "mega.modal_danger": "Победа даст легендарную награду и 8 деталей модулей. Провал уничтожит проволоку и оставит 25% текущей прочности базы.",
                "mega.accept": "ПРИНЯТЬ БОЙ",
                "mega.approaches": "МЕГА-БОСС ПРИБЛИЖАЕТСЯ",
                "mega.defeated_reward": "МЕГА-БОСС УНИЧТОЖЕН\nЛЕГЕНДАРНЫЙ ТРОФЕЙ ПОЛУЧЕН\nЭКСПЕРИМЕНТАЛЬНЫЙ СИГНАЛ ПРИВЛЕКАЕТ МУТАНТОВ",
                "mega.defeated_all": "МЕГА-БОСС УНИЧТОЖЕН\nВСЕ ТРОФЕИ СОБРАНЫ",
                "mega.breached": "МЕГА-БОСС ПРОРВАЛСЯ\nБАЗА КРИТИЧЕСКИ ПОВРЕЖДЕНА",
                "radio.title": "РАДИОПЕРЕХВАТЫ",
                "radio.archive_tab": "РАДИОАРХИВ",
                "radio.weapons_tab": "СЕКРЕТНОЕ ОРУЖИЕ",
                "radio.close": "ЗАКРЫТЬ АРХИВ",
                "radio.header": "ВОЕННЫЙ АРХИВ / СЕКТОР 17",
                "radio.signal": "СИГНАЛ НЕ ПОДТВЕРЖДЁН",
                "radio.message1": "«По аварийной радиочастоте продолжают поступать сообщения о гигантском мутанте, замеченном возле разрушенных секторов обороны.<br><br>Некоторые выжившие утверждают:<br>после уничтожения существа остаются неизвестные экспериментальные технологии.<br><br>Подтвердить информацию пока не удалось.»",
                "radio.locked": "ДОСТУП ОГРАНИЧЕН",
                "radio.locked_desc": "Для открытия архива<br>необходимо уничтожить<br>особо опасную цель.",
                "radio.weapons_intro": "Секретный архив экспериментального оружия. Полученные технологии установлены на базе и остаются навсегда.",
                "radio.classified": "ДАННЫЕ ЗАСЕКРЕЧЕНЫ",
                "radio.not_found": "НЕ ОБНАРУЖЕНО",
                "radio.unknown_desc": "Силуэт технологии найден в повреждённых военных записях. Для расшифровки нужен трофей мега-босса.",
                "radio.unknown_effect": "Эффект неизвестен.",
                "legendary.reward_received": "ЛЕГЕНДАРНАЯ НАГРАДА ПОЛУЧЕНА",
                "legendary.claim": "ЗАБРАТЬ ТРОФЕЙ",
                "legendary.choose_title": "ВЫБЕРИТЕ ЛЕГЕНДАРНОЕ ОРУЖИЕ",
                "legendary.choose_text": "Мега-босс уничтожен. Выберите технологию, которая навсегда усилит базу.",
                "legendary.choose": "ВЫБРАТЬ",
                "legendary.close_file": "ЗАКРЫТЬ ДОСЬЕ",
                "legendary.rarity": "ЛЕГЕНДАРНОЕ",
                "end.base_destroyed": "База уничтожена",
                "end.sector_held": "Сектор удержан",
                "end.base_critical": "База на грани",
                "end.onslaught_reflected": "Натиск {day} отражён",
                "end.onslaught_text": "Ты удержал ещё 10 волн. Дальше врагов будет больше, они станут крепче и злее. Деньги в запасе: {money}.",
                "end.revive_text": "Оборона рухнула, но аварийная команда ещё может поднять стену. Один второй шанс за забег.",
                "end.win_text": "Ты пережил 10 волн. Победы: {wins}. Деньги в запасе: {money}.",
                "end.lose_text": "Ты дошёл до волны {wave}. Поражения: {losses}. Деньги в запасе: {money}.",
                "end.run_finished": "ЗАБЕГ ЗАВЕРШЁН",
                "end.run_finished_text": "Результат сохранён на волне {wave}. Можно начать новый забег.",
                "stats.day": "День",
                "stats.wave": "Волна",
                "stats.kills": "Убийства",
                "stats.resources": "Ресурсы",
                "stats.best_combo": "Лучший комбо",
                "stats.time": "Время",
                "stats.revive": "Возрождение",
                "stats.used": "использовано",
                "stats.available": "доступно",
                "tutorial.defense": "Нажми \"Оборона\", чтобы нанять бойцов",
                "tutorial.rifleman": "Найми штурмовика для защиты базы",
                "tutorial.selectUnit": "Нажми на бойца, чтобы открыть улучшения",
                "tutorial.damageUpgrade": "Улучшай бойцов во время боя",
                "tutorial.store": "На складе находятся боевые расходники",
                "tutorial.grenade": "Используй гранаты против толпы врагов",
                "tutorial.throwGrenade": "Наведи на поле и нажми для броска",
                "tutorial.done": "Оборона готова. Продержись как можно дольше",
                "tutorial.base_intro": "Защищай базу от волн заражённых.<br><br>Если база будет уничтожена — игра закончится.",
                "tutorial.store_intro": "На складе можно покупать гранаты, приманки и авиаудары.<br><br>Они помогут пережить сложные волны.",
                "tutorial.quick_intro": "Используй клавиши 1-6 для быстрого доступа к расходникам и ремонту.<br><br>1 — Граната<br>2 — Кассетная граната<br>3 — Авиаудар<br>4 — Приманка<br>5 — Ремонт базы<br>6 — Ремонт колючки",
                "tutorial.supply_intro": "Во время игры накапливается снабжение.<br><br>Когда оно будет готово, возле базы появится кнопка получения награды.",
                "tutorial.save_intro": "Запчасти улучшают турели во время обороны.<br><br>Модули нужны для постоянной прокачки базы между забегами.<br><br>Прогресс сохраняется автоматически.",
                "tutorial.start_game": "НАЧАТЬ ИГРУ",
                "hint.modules": "Модули дают постоянные улучшения базы между всеми забегами.",
                "hint.legendary": "Получено легендарное оружие.<br><br>Легендарные турели значительно сильнее обычных.",
                "hint.mega": "Появился мега-босс.<br><br>За победу можно получить легендарное оружие. Во время выбора игра поставлена на паузу.",
                "hint.horde": "Бесконечная орда позволяет поставить новый рекорд выживания.",
                "hint.crisis_air": "С 8 волны экстренный авиаудар доступен за рекламу один раз за день в течение 60 секунд.",
                "legendary.trophies": "Легендарные трофеи",
                "common.back_desc": "Вернуться к меню",
                "base.repair_base": "Ремонт базы",
                "base.repair_wire": "Ремонт колючки",
                "base.supply": "Снабжение",
                "base.supply_desc": "Ремонт и боезапас",
                "base.supply_ready": "СНАБЖЕНИЕ ГОТОВО",
                "base.supply_received": "Получено снабжение",
                "base.emergency_supply": "Экстренное снабжение",
                "base.ad_supply_desc": "За рекламу<br>Деньги, запчасти и ремонт",
                "base.wall": "Стена",
                "base.wall_desc": "Больше HP базы",
                "base.wire": "Колючка",
                "base.wire_desc": "HP и защита, пока цела",
                "base.supply_unavailable": "СНАБЖЕНИЕ НЕДОСТУПНО",
                "store.airstrike": "Авиаудар",
                "store.airstrike_desc": "Сбрасывает семь бомб вдоль всей дороги.",
                "store.get_airstrike": "Получить авиаудар",
                "store.crisis_air_desc": "За рекламу<br>1 раз за день",
                "store.airstrike_ready": "АВИАУДАР ГОТОВ",
                "store.airstrike_unavailable": "АВИАУДАР НЕДОСТУПЕН",
                "store.grenade": "Граната",
                "store.grenade_desc": "Наносит урон в небольшой области.",
                "store.cassette": "Кассетная граната",
                "store.cassette_desc": "Наносит высокий урон по большой площади.",
                "store.decoy": "Приманка",
                "store.decoy_desc": "Отвлекает врагов в выбранную точку.",
                "store.repair_kit": "Ремкомплект",
                "store.stock": "Запас",
                "store.max_reached": "МАКСИМУМ",
                "store.crisis_air_top": "АВИАУДАР ЗА РЕКЛАМУ",
                "orders.focus": "Фокус огня",
                "orders.focus_desc": "16 секунд бить врага с наибольшим здоровьем",
                "orders.conserve": "Экономить патроны",
                "orders.conserve_desc": "18 секунд: точнее, урон +30%, темп −20%",
                "orders.active": "Действует",
                "orders.last_stand": "Последний рубеж",
                "orders.last_stand_desc": "14 секунд: урон +30%, темп стрельбы выше",
                "unit.slots": "Места",
                "unit.damage": "Урон",
                "unit.range": "Дальность",
                "unit.magazine": "Обойма",
                "unit.reload": "Перезарядка",
                "turret.build": "Построить",
                "turret.machine_desc": "Настенный пулемёт, перегрев",
                "turret.tesla_desc": "Оглушение, цепь, перегрев",
                "combat.enemies": "Враги",
                "combat.wire_broken": "КОЛЮЧКА СЛОМАНА",
                "combat.overheat": "ПЕРЕГРЕВ",
                "combat.spare_parts_plus": "ЗАПЧАСТИ +{value}",
                "combat.supply_plus": "СНАБЖЕНИЕ +{value}",
                "combat.airstrike_plus": "АВИАУДАР +1",
                "combat.grenade_plus": "ГРАНАТА +1",
                "combat.decoy_plus": "ПРИМАНКА +1",
                "combat.money_plus": "ДЕНЬГИ +{value}",
                "combat.repair_kit": "РЕМКОМПЛЕКТ",
                "combat.grenade": "ГРАНАТА",
                "combat.ammo": "БОЕПРИПАСЫ",
                "combat.where_throw": "КУДА БРОСИТЬ?",
                "combat.where_cassette": "КУДА БРОСИТЬ КАССЕТУ?",
                "combat.where_decoy": "КУДА БРОСИТЬ ПРИМАНКУ?",
                "combat.where_place": "КУДА ПОСТАВИТЬ?",
                "combat.onslaught": "НАТИСК {day}",
                "combat.boss_approaches": "БОСС ПРИБЛИЖАЕТСЯ",
                "combat.cassette": "КАССЕТА",
                "combat.throw": "БРОСОК",
                "combat.decoy": "ПРИМАНКА",
                "combat.shards": "ОСКОЛКИ",
                "combat.boom": "БУМ",
                "combat.broken": "СЛОМАНА",
                "combat.placement": "РАССТАНОВКА",
                "combat.acid_spit": "КИСЛОТНЫЙ ПЛЕВОК",
                "combat.acid_damage": "КИСЛОТА -{value}",
                "combat.weak_spot": "СЛАБОЕ МЕСТО",
                "combat.shield": "ЩИТ",
                "combat.prep_plus": "ПОДГОТОВКА +{value}",
                "combat.second_chance": "ВТОРОЙ ШАНС\nЩИТ 3 СЕК.",
                "combat.reward_x2": "НАГРАДА x2",
                "combat.cooling": "ОСТЫВАНИЕ",
                "combat.road_click_airstrike": "КЛИК ПО ДОРОГЕ - АВИАУДАР",
                "combat.road_click_decoy": "КЛИК ПО ДОРОГЕ - ПРИМАНКА",
                "combat.road_click_cassette": "КЛИК ПО ДОРОГЕ - КАССЕТНАЯ ГРАНАТА",
                "combat.road_click_grenade": "КЛИК ПО ДОРОГЕ - БРОСОК ГРАНАТЫ",
                "combat.road_click_throw": "КЛИК ПО ДОРОГЕ - БРОСОК",
                "achievement.prefix": "Достижение: ",
                "achievement.engineer": "Инженер",
                "achievement.defender": "Защитник",
                "achievement.supply": "Снабжение",
                "achievement.rich": "Богач",
                "achievement.first_blood": "Первая кровь",
                "achievement.wave5": "Волна 5",
                "achievement.victory": "Победа",
                "meta.received": "Получено",
                "meta.received_ad": "Получено за рекламу",
                "meta.daily_title": "Ежедневная награда",
                "meta.daily_text": "Бесплатный запас Сектора 17 уже на складе.",
                "meta.improved_title": "Улучшенная награда",
                "meta.improved_text": "Усиленный запас добавлен на склад.",
                "meta.reserve_explain": "Резерв {metal}. Увеличивает стартовые +{cash} {moneyUnit} и +{hp} HP базы.",
                "meta.reward_unavailable": "НАГРАДА НЕДОСТУПНА",
                "meta.modules_title": "Модули базы",
                "meta.modules_text": "Постоянные улучшения Сектора 17. Работают во всех следующих забегах.",
                "meta.upgrade": "Улучшить",
                "meta.details": "модулей",
                "meta.back_to_results": "НАЗАД К РЕЗУЛЬТАТАМ",
                "meta.modules_counter": "<b>ДОСТУПНО МОДУЛЕЙ</b><span>{value}</span>",
                "meta.not_enough_modules": "НЕ ХВАТАЕТ МОДУЛЕЙ",
                "meta.squad_away": "Отряд в пути",
                "meta.returns_after_run": "Возвращение через: {time}",
                "meta.claim": "ЗАБРАТЬ",
                "meta.modules_done": "Постоянная прогрессия базы завершена. Модули больше не выдаются.",
                "meta.send": "Отправить",
                "meta.story_title": "Журнал Сектора 17",
                "meta.empty_gallery": "Галерея пуста",
                "meta.empty_gallery_desc": "Сюжетные кадры появятся здесь после пережитых дней.",
                "meta.day": "ДЕНЬ",
                "meta.frame": "КАДР",
                "meta.of": "ИЗ",
                "meta.next_day": "СЛЕДУЮЩИЙ ДЕНЬ",
                "event.emp.name": "EMP-ИМПУЛЬС",
                "event.emp.desc": "Турели отключены на 18 секунд. Держите линию бойцами.",
                "event.overload.name": "ПЕРЕГРУЗ ГЕНЕРАТОРА",
                "event.overload.desc": "На 24 секунды турели бьют сильнее и чаще, но быстрее греются.",
                "object.heat": "Нагрев",
                "object.speed": "Скорость",
                "object.stun": "Оглушение",
                "object.ammo": "Боезапас",
                "object.ammo_desc": "Больше патронов в магазине",
                "object.reload_desc": "Быстрее перезарядка и охлаждение пулемётчика",
                "object.range": "Радиус",
                "object.range_desc": "Дальность стрельбы, до +100%",
                "object.unit_damage_desc": "Больше урона каждым выстрелом",
                "object.turret_damage_desc": "Урон каждого попадания, до +85%",
                "object.turret_range_desc": "Радиус стрельбы, до +75%",
                "object.rate": "Скорострельность",
                "object.rate_desc": "Быстрее, но греется сильнее",
                "object.stun_desc": "Дольше стан и шире цепь",
                "object.maxed": "Достигнут лимит улучшения",
                "object.need_parts": "Недостаточно запчастей",
                "object.need_money": "Недостаточно денег",
                "object.game_paused": "Игра на паузе",
                "object.slots_full": "Все позиции заняты",
                "object.unavailable": "Недоступно",
                "unit.scavenger": "Ополченец",
                "unit.rifleman": "Штурмовик",
                "unit.gunner": "Пулемётчик",
                "turret.machine": "Пулемётная турель",
                "turret.tesla": "Тесла-турель",
                "enemy.runner": "Бегун",
                "enemy.raider": "Рейдер",
                "enemy.tank": "Танк-мутант",
                "enemy.miniboss": "Громила",
                "enemy.boss": "Владыка руин",
                "enemy.megaBoss": "Мега-босс",
                "enemy.raiderSoldier": "Камикадзе конвоя",
                "enemy.raiderBuggy": "Ржавый камикадзе",
                "enemy.raiderPickup": "Пулемётный пикап",
                "enemy.raiderRam": "Бронированный таран",
                "enemy.raiderTransport": "Транспортёр рейдеров",
                "vehicle.warning": "ОБНАРУЖЕН ВРАЖЕСКИЙ ТРАНСПОРТ",
                "vehicle.buggy_warning": "КАМИКАДЗЕ ПРИБЛИЖАЕТСЯ!",
                "vehicle.convoy_warning": "РЖАВЫЙ КОНВОЙ ПРИБЛИЖАЕТСЯ",
                "vehicle.intro.kicker": "НОВАЯ УГРОЗА · РЕЙДЕРЫ",
                "vehicle.intro.title": "РЖАВЫЙ КОНВОЙ",
                "vehicle.intro.desc": "Из руин выехали рейдеры на боевых машинах. Они атакуют базу, а транспортёр высаживает подрывников. Останавливай технику огнём до того, как она приблизится к колючке.",
                "vehicle.intro.buggy": "Камикадзе — быстрый подрыв у стены.",
                "vehicle.intro.pickup": "Пикап — пулемётный огонь по защитникам.",
                "vehicle.intro.ram": "Таран — тяжёлая бронированная машина.",
                "vehicle.intro.transport": "Транспортёр — привозит подрывников.",
                "vehicle.intro.continue": "ПРОДОЛЖИТЬ ОБОРОНУ",
                "legendary.minigun.name": "МИНИГАН «СЕВЕР»",
                "legendary.minigun.desc": "Экспериментальный миниган, обнаруженный после уничтожения гигантского мутанта. Военные архивы утверждают: оружие использовалось для обороны северного сектора в последние дни падения цивилизации.",
                "legendary.minigun.effect": "На крышу базы установлена автоматическая миниган-турель. Высокая скорострельность и плотный огонь против толпы.",
                "legendary.mortar.name": "МИНОМЁТ «ГРОМ»",
                "legendary.mortar.desc": "Тяжёлый осадный миномёт, собранный из фрагментов уничтоженной мутировавшей техники. Оружие создаёт разрушительные взрывы и уничтожает большие скопления врагов.",
                "legendary.mortar.effect": "На крышу базы установлен автоматический миномёт. Урон по площади, мощные взрывы, контроль толпы.",
                "legendary.tesla.name": "ТЕСЛА-ЯДРО «РАЗЛОМ»",
                "legendary.tesla.desc": "Экспериментальное энергетическое ядро, способное создавать нестабильные электрические разряды. Согласно уцелевшим записям, подобные технологии были запрещены ещё до падения мира.",
                "legendary.tesla.effect": "На крышу базы установлен Тесла-генератор. Цепная молния поражает несколько врагов и замедляет цели.",
                "module.radio.name": "Радиоузел",
                "module.radio.desc": "Увеличивает количество денег за завершение волн.",
                "module.workshop.name": "Мастерская",
                "module.workshop.desc": "Снижает стоимость ремонта базы и колючки.",
                "module.generator.name": "Генератор",
                "module.generator.desc": "Ускоряет охлаждение всех турелей.",
                "module.ammoDepot.name": "Склад боеприпасов",
                "module.ammoDepot.desc": "Увеличивает размер магазина всех бойцов.",
                "module.barrels.name": "Усиленные стволы",
                "module.barrels.desc": "Увеличивает урон всех бойцов.",
                "module.engineers.name": "Инженерный корпус",
                "module.engineers.desc": "Увеличивает максимальное здоровье колючки.",
                "module.level": "Уровень",
                "module.current_bonus": "Текущий бонус",
                "module.next_bonus": "Следующий уровень",
                "module.max_level": "МАКСИМАЛЬНЫЙ УРОВЕНЬ",
                "module.bonus.wave_money": "к деньгам за волны",
                "module.bonus.turret_cooling": "к охлаждению турелей",
                "module.bonus.repair_cost": "к стоимости ремонта",
                "module.bonus.magazine": "к магазину бойцов",
                "module.bonus.fighter_damage": "к урону бойцов",
                "module.bonus.wire_hp": "к здоровью колючки",
                "story.day01_signal.title": "Первый сигнал",
                "story.day01_signal.text": "Сектор 17 поймал короткий импульс из мёртвого эфира. Координаты повреждены, но голос повторяет одно: «Мы живы. Держите связь».",
                "story.day01_night.title": "Первая ночь",
                "story.day01_night.text": "К огням станции потянулась орда. Прожекторы режут дым, патроны уходят ящиками, а стена впервые узнаёт вес настоящей осады.",
                "story.day01_victory.title": "После первой победы",
                "story.day01_victory.text": "Утро не принесло тишины. Только пепел, следы у колючки и понимание: сигнал услышали не только люди.",
                "story.day02_rain.title": "Чёрный дождь",
                "story.day02_rain.text": "С неба пошёл тёмный химический дождь. Металл шипит, бетон темнеет, но рация продолжает цепляться за чужой голос.",
                "story.day02_tracks.title": "Следы у стены",
                "story.day02_tracks.text": "Утром разведчики нашли новые отпечатки. Они слишком глубокие для бегунов и слишком ровные для случайной твари.",
                "story.day02_second.title": "Второй сигнал",
                "story.day02_second.text": "Ответ пришёл с другого края города. Кто-то ведёт передачу через старую сеть, будто знает, что Сектор 17 ещё держится.",
                "story.day03_voices.title": "Голоса в эфире",
                "story.day03_voices.text": "Эфир наполнился обрывками фраз, стуком азбуки и чужими позывными. В шуме всё чаще звучит одно слово: «тоннели».",
                "story.day03_tunnels.title": "Тоннели под городом",
                "story.day03_tunnels.text": "Под Сектором 17 нашли старый технический ход. Оттуда идёт синий свет, горячий пар и запах сырого железа.",
                "story.day03_break.title": "Ночной прорыв",
                "story.day03_break.text": "Орда сменила маршрут и ударила через развалины. Это уже не голод. Это приказ, который кто-то передаёт им из глубины.",
                "story.day04_swarm.title": "Рой",
                "story.day04_swarm.text": "К станции движется не толпа, а поток. Они обходят воронки, держат направление и давят числом, пока стена не начинает дрожать.",
                "story.day04_factory.title": "Старый завод",
                "story.day04_factory.text": "Разведка подтвердила источник сигнала: завод U-16 всё ещё работает. Его конвейеры давно должны были умереть.",
                "story.day05_miniboss.title": "Мини-босс у стены",
                "story.day05_miniboss.text": "Первый тяжёлый мутант дошёл почти до линии обороны. После него стало ясно: завод учится на каждой нашей победе.",
                "story.day05_victory.title": "Тяжёлая победа",
                "story.day05_victory.text": "Пятый день закончился не победным криком, а молчанием. Люди считают патроны, ремонтники варят сталь, рация снова зовёт.",
                "story.day06.title": "День 6",
                "story.day06.text": "На горизонте вспыхнули новые пожары. Сектор 17 стал маяком, и теперь к нему идут все, кто боится тишины.",
                "story.day07.title": "День 7",
                "story.day07.text": "Орда нашла мосты через провалы. Если они дойдут до стен плотной массой, одной колючки уже не хватит.",
                "story.day08.title": "День 8",
                "story.day08.text": "Турели перегреваются быстрее, чем остывают стволы. Командование разрешило стрелять до красного металла.",
                "story.day09.title": "День 9",
                "story.day09.text": "Склад снабжения найден, но вокруг него уже бродят твари. Всё, что удастся вынести, может решить следующую ночь.",
                "story.day10.title": "День 10",
                "story.day10.text": "Десятая ночь показала цену связи. Каждый прожектор, каждый солдат и каждый патрон теперь работают на расшифровку координат.",
                "story.day15.title": "День 15",
                "story.day15.text": "Станция держится дольше, чем кто-либо ожидал. В эфире появились новые позывные: значит, мы не последние.",
                "story.day20.title": "День 20",
                "story.day20.text": "Сигнал спасения стал чище. Где-то за городом есть путь, но завод под руинами тоже слышит каждую нашу передачу.",
                "story.day25.title": "День 25",
                "story.day25.text": "Стена покрыта следами ремонтов, ожогов и ударов. Сектор 17 уже не просто база. Это доказательство, что люди ещё сопротивляются.",
                "story.day30.title": "День 30",
                "story.day30.text": "Тридцатый день открыл полные координаты. Но выбор тяжелее, чем казалось: уйти к сигналу или остаться маяком для остальных.",
                "story.after30.title": "После 30 дня",
                "story.after30.text": "Осада не закончилась. Теперь каждая новая ночь — это не путь к финалу, а проверка, сколько ещё сможет прожить Сектор 17."
          },
          "en": {
                "module.ammoStorage.name": "Ammo Bunker",
                "module.ammoStorage.desc": "Increases ammo storage capacity without increasing purchases or raid loot.",
                "module.barbedDamage.name": "Spiked Perimeter",
                "module.barbedDamage.desc": "Intact barbed wire hurts enemies each time they strike it. Bosses take half damage.",
                "module.baseArmor.name": "Armor Plating",
                "module.baseArmor.desc": "Increases the base's maximum durability.",
                "module.turretRange.name": "Rangefinders",
                "module.turretRange.desc": "Increases firing range of all turrets.",
                "module.bonus.storage_capacity": "ammo storage capacity",
                "module.bonus.wire_retaliation": "barbed-wire retaliation damage",
                "module.bonus.base_hp": "base durability",
                "module.bonus.turret_range": "turret range",
                "app.title": "Postapoc Defense",
                "loading.text": "Loading...",
                "loading.error": "Failed to load resources. Refresh the page or check the game archive.",
                "menu.subtitle": "Hold the base, upgrade your fighters, survive 10 waves, and keep the horde away from the wire.",
                "menu.best": "Best",
                "menu.wins": "Wins",
                "menu.losses": "Losses",
                "menu.continue_run": "CONTINUE",
                "menu.continue_info": "Day {day} / Wave {wave}",
                "menu.start_run": "START RUN",
                "menu.continue_day": "CONTINUE: DAY {day}",
                "menu.new_game_confirm_title": "Start a new game?",
                "menu.new_game_confirm_text": "Current run progress will be deleted.",
                "menu.save_corrupted": "Save data is corrupted. Start a new game.",
                "menu.new_run": "NEW RUN",
                "menu.next_onslaught": "NEXT ASSAULT",
                "menu.finish_run": "END RUN",
                "menu.to_menu": "TO MENU",
                "menu.upgrade_modules": "UPGRADE MODULES",
                "menu.signal_intercept": "INTERCEPT SIGNAL",
                "menu.signal_intercept_new": "INTERCEPT SIGNAL (NEW)",
                "menu.modules": "UPGRADE MODULES",
                "menu.daily": "DAILY REWARD",
                "menu.daily_claimed": "DAILY CLAIMED",
                "menu.daily_ad": "80 MODULES FOR AD",
                "menu.daily_ad_claimed": "MODULES CLAIMED",
                "menu.reserve_info": "Reserve {metal} → start +{cash} {moneyUnit}, +{hp} HP",
                "menu.story": "SECTOR 17 LOG",
                "menu.radio": "RADIO INTERCEPTS",
                "other_games.button": "OUR GAMES",
                "other_games.short": "MORE WORLDS TO EXPLORE",
                "other_games.kicker": "WORLD ARCHIVE / DEVELOPER CHANNEL",
                "other_games.title": "OUR GAMES",
                "other_games.subtitle": "More games from the developer.",
                "other_games.loading": "LOADING GAMES...",
                "other_games.unavailable": "Games are available on Yandex Games.",
                "other_games.error": "Could not load games. Please try again.",
                "other_games.empty": "No other games yet.",
                "other_games.play": "PLAY ↗",
                "other_games.new_tab": "The game opens in a new tab.",
                "other_games.all": "ALL DEVELOPER GAMES ↗",
                "bonus.button": "BONUSES",
                "bonus.button_hint": "WASTELAND SIGNAL",
                "update.title": "UPDATE 2.0",
                "update.supply_run": "New Supply Run mode: armored truck, ammo scavenging, and return to base.",
                "update.modules": "New modules: Ammo Bunker, Spiked Perimeter, Armor Plates, and Rangefinders.",
                "update.abductor": "Flying monster that can abduct soldiers.",
                "update.balance": "Rebalanced ammo, soldiers, turrets, and waves.",
                "update.interface": "Updated shop, modules, and combat interface.",
                "update.combat": "Improved animations, shooting, and enemy behavior.",
                "update.ad_rewards": "New optional ad rewards.",
                "bonus.kicker": "ENCRYPTED CHANNEL / SECTOR 17",
                "bonus.title": "WASTELAND SIGNAL",
                "bonus.subtitle": "Three channels, three cards for the next run. Resources arrive at the start; combat effects last 15 minutes of active combat.",
                "bonus.combat": "COMBAT CHANNEL",
                "bonus.resources": "RESOURCE CHANNEL",
                "bonus.tactics": "DEFENSE CHANNEL",
                "bonus.combat_hint": "Fighter weapons",
                "bonus.resources_hint": "Money, spare parts and modules",
                "bonus.tactics_hint": "Turrets and base defense",
                "bonus.free": "CLAIM FREE SIGNAL",
                "bonus.ad": "REROLL FOR AD",
                "bonus.ad_vip": "REROLL · VIP NO AD",
                "bonus.boost_vip": "LEGENDARY CHANCE {chance}% · VIP",
                "bonus.vip_note": "VIP active: all ad rerolls are instant, without watching ads.",
                "bonus.catalog_button": "POSSIBLE REWARDS",
                "bonus.catalog_back": "BACK TO REELS",
                "bonus.catalog_title": "SIGNAL REWARDS",
                "bonus.catalog_intro": "Odds apply to the rarity color, not each individual reward. Each set has one card from every channel. Boosted spins have a 50%, 75%, or 100% chance of at least one legendary card.",
                "bonus.catalog_chance": "Rarity chance {chance}%",
                "bonus.free_countdown": "FREE IN {time}",
                "bonus.boost": "LEGENDARY CHANCE {chance}% · AD",
                "bonus.boost_done": "BOOSTED REROLLS USED",
                "bonus.note": "Normal spin: green 79% · blue 20% · yellow 1% per card. Free once per 24 hours; one normal ad reroll per day. Three boosted ad rerolls per day give a 50%, then 75%, then 100% chance of at least one legendary card. Each reroll replaces the set.",
                "bonus.ready": "Free signal ready",
                "bonus.cooldown": "Next free signal in {time}",
                "bonus.active": "Boosts active: {time}",
                "bonus.pending": "Set saved for the next run",
                "bonus.hud_label": "ROULETTE BOOSTS",
                "bonus.hud_count": "ACTIVE: {count}",
                "bonus.rarity.standard": "STANDARD",
                "bonus.rarity.medium": "MEDIUM",
                "bonus.rarity.legendary": "LEGENDARY",
                "bonus.spinning": "Scanning signal...",
                "bonus.received": "Set saved for the next run",
                "bonus.combat_damage_standard": "Fighter damage +15%",
                "bonus.combat_rate_standard": "Fighter fire rate +12%",
                "bonus.combat_damage_medium": "Fighter damage +30%",
                "bonus.combat_rate_medium": "Fighter fire rate +25%",
                "bonus.combat_damage_legendary": "All weapon damage +60%",
                "bonus.combat_rate_legendary": "All weapon fire rate +35%",
                "bonus.money_standard": "Kill money +25%",
                "bonus.spares_standard": "+10 spare parts at run start",
                "bonus.modules_standard": "+3 modules at run start",
                "bonus.money_medium": "Kill money +50%",
                "bonus.spares_medium": "+30 spare parts at run start",
                "bonus.modules_medium": "+8 modules at run start",
                "bonus.money_legendary": "Kill money ×2",
                "bonus.spares_legendary": "+100 spare parts at run start",
                "bonus.modules_legendary": "+20 modules at run start",
                "bonus.base_hp_standard": "Base: +200 HP for 15 minutes",
                "bonus.wire_hp_standard": "Wire: +250 HP for 15 minutes",
                "bonus.turret_damage_standard": "Turret damage +15%",
                "bonus.base_hp_medium": "Base: +500 HP for 15 minutes",
                "bonus.wire_hp_medium": "Wire: +600 HP for 15 minutes",
                "bonus.turret_damage_medium": "Turret damage +30%",
                "bonus.armor_medium": "Base and wire damage −20%",
                "bonus.base_hp_legendary": "Base: +1000 HP for 15 minutes",
                "bonus.wire_hp_legendary": "Wire: +1000 HP for 15 minutes",
                "bonus.shield_legendary": "Base invulnerability for 12 seconds",
                "bonus.free_used": "Free signal already claimed",
                "bonus.ad_used": "Today's ad reroll has been used",
                "bonus.ad_unavailable": "Ad unavailable. Try again later.",
                "bonus.combat_damage": "Fighter damage +20%",
                "bonus.combat_rate": "Fire rate +15%",
                "bonus.resources_cash": "Kill cash +30%",
                "bonus.resources_income": "Passive income +50%",
                "bonus.tactics_turret": "Turret damage +20%",
                "bonus.tactics_armor": "Base and wire damage −20%",
                "shop.title": "SHOP",
                "shop.open": "SHOP",
                "shop.kicker": "TRADING POST · WASTELAND DEFENSE",
                "shop.intro": "Equipment, supplies and lasting upgrades for your base.",
                "shop.tab_all": "ALL",
                "shop.tab_weapons": "WEAPONS",
                "shop.tab_permanent": "PERMANENT",
                "shop.tab_consumables": "SUPPLIES",
                "shop.section_weapons": "ARSENAL",
                "shop.section_permanent": "PERMANENT UPGRADES",
                "shop.section_consumables": "RUN SUPPLIES",
                "shop.section_weapons_desc": "Weapons that stay in the arsenal forever.",
                "shop.section_permanent_desc": "Unlocked once and kept between runs.",
                "shop.section_consumables_desc": "Stock and boosts for this run or the next.",
                "shop.lifetime_permanent": "PERMANENT PURCHASE",
                "shop.lifetime_consumable": "RESTOCK",
                "shop.lifetime_run": "ONE RUN",
                "shop.buy_label": "BUY",
                "shop.catalog_unavailable": "Purchases become available when connected to the platform",
                "shop.unlock_day10": "Unlock day 10 first",
                "shop.modules_max_name": "MODULES MAX",
                "shop.modules_max_desc": "All modules to level 10",
                "shop.revive_name": "REVIVE ×1",
                "shop.revive_desc": "Revive after defeat without ads",
                "shop.revive_action": "BUY REVIVE",
                "shop.revive_no_stock": "BUY REVIVE IN SHOP",
                "shop.booster_pending": "Boosters will apply next run",
                "shop.vip_name": "REMOVE ADS",
                "shop.vip_desc": "Removes interstitial ads and the sticky banner. Ad rewards are granted without watching videos. Permanent.",
                "shop.arsenal_name": "LEGENDARY ARSENAL",
                "shop.arsenal_desc": "Unlocks all legendary weapons forever",
                "shop.modules_name": "MODULES ×50",
                "shop.modules_desc": "50 modules for base upgrades",
                "shop.revive_action": "BUY REVIVE",
                "ads.revive_stock": "REVIVE",
                "ads.revive_stock_desc": "In stock: {stock}",
                "shop.fanfire_name": "FAN FIRE",
                "shop.fanfire_desc": "Per run: all fighters fire fan shots",
                "shop.acid_name": "ACID ROUNDS",
                "shop.acid_desc": "Per run: +30% dmg + slow enemies",
                "shop.double_money_name": "×2 MONEY",
                "shop.double_money_desc": "Per run: x2 money from kills/waves",
                "shop.turret_overload_name": "OVERLOAD",
                "shop.turret_overload_desc": "Per run: turrets never overheat",
                "shop.start_day10_name": "START AT DAY 10",
                "shop.start_day10_desc": "Skip 9 days. Permanent",
                "shop.start_day20_name": "START AT DAY 20",
                "shop.start_day20_desc": "Skip 19 days. Permanent",
                "menu.start_day": "START FROM DAY {day}",
                "shop.already_owned": "Already owned",
                "shop.purchase_success": "Purchase successful!",
                "shop.purchase_error": "Purchase error",
                "shop.currency": "",
                "shop.price_vip": "299",
                "shop.price_arsenal": "199",
                "shop.price_modules": "49",
                "leaderboard.widget_title": "SURVIVOR RANKING",
                "leaderboard.wave": "WAVE",
                "leaderboard.day": "DAY",
                "leaderboard.kills": "KILLS",
                "leaderboard.horde": "HORDE",
                "leaderboard.wave_title": "BEST WAVE",
                "leaderboard.day_title": "BEST DAY",
                "leaderboard.kills_title": "TOTAL KILLS",
                "leaderboard.horde_title": "HORDE RECORD",
                "leaderboard.loading": "LOADING...",
                "leaderboard.unavailable": "Ranking unavailable",
                "leaderboard.yandex_only": "Ranking is available only on Yandex Games",
                "leaderboard.empty": "No results yet",
                "leaderboard.player": "Player",
                "leaderboard.place_header": "RANK",
                "leaderboard.score_header": "SCORE",
                "leaderboard.my_result": "MY RESULT",
                "leaderboard.place": "Rank #{rank}",
                "tabs.defense": "DEFENSE",
                "tabs.base": "BASE",
                "tabs.store": "DEPOT",
                "tabs.orders": "ORDERS",
                "common.pause": "PAUSE",
                "common.resume": "RESUME",
                "common.next": "NEXT",
                "common.back": "BACK",
                "common.close": "CLOSE",
                "common.activated": "ACTIVATED",
                "common.decline": "DECLINE",
                "common.yes": "YES",
                "common.no": "NO",
                "common.price": "Price",
                "common.free": "Free",
                "common.buy": "Buy",
                "common.ready": "Ready",
                "common.repair": "Repair",
                "common.hint": "Hint",
                "common.level": "Lv.",
                "common.cooldown": "Cooldown",
                "editor.title": "UNIT EDITOR",
                "editor.close_title": "Close",
                "editor.unit_label": "UNIT",
                "editor.slot_label": "SLOT",
                "editor.size_label": "SIZE",
                "editor.starter1": "STARTER 1",
                "editor.starter2": "STARTER 2",
                "editor.move_unit": "MOVE UNIT",
                "editor.muzzle_point": "MUZZLE POINT",
                "editor.default_hint": "Drag the yellow fighter point. The muzzle point moves with it.",
                "editor.unit_hint": "Drag the yellow point. Unit, click target, menu and muzzle point move together.",
                "editor.muzzle_hint": "Drag the blue point separately to align shots with the barrel.",
                "editor.save": "SAVE COORDINATES",
                "editor.reset_size": "RESET SIZE",
                "editor.export": "DOWNLOAD COORDINATE FILE",
                "editor.saved": "SAVED",
                "editor.file_downloaded": "FILE DOWNLOADED",
                "resources.money": "Money",
                "resources.reserve": "Base Reserve",
                "resources.parts": "Modules",
                "resources.spare_parts": "Spare parts",
                "resources.reward": "Reward",
                "resources.after_finish": "Granted after the run ends",
                "ads.revive": "REVIVE FOR AD",
                "ads.revive_desc": "50% base HP, wire repair, wall cleanup",
                "ads.double_reward": "DOUBLE REWARD FOR AD",
                "ads.double_reward_desc": "Modules x2",
                "ads.result_bundle": "AD REWARD",
                "ads.result_bundle_desc": "{rewards}",
                "ads.result_modules": "modules ×2",
                "ads.result_ammo": "+{value} ammo",
                "ads.result_reserve": "+{value} reserve",
                "ads.unavailable": "AD UNAVAILABLE",
                "ads.day_ammo": "GET +{value} AMMO FOR AN AD",
                "ads.raid_ammo": "EXTRA +{value} AMMO FOR AN AD",
                "ads.defense_cash": "GET +{value} RESERVE FOR AN AD",
                "ads.ammo_received": "Added {value} rounds to storage",
                "ads.cash_received": "Reserve increased by {value}",
                "ads.raid_return": "RAID COMPLETE",
                "ads.raid_return_text": "Found {found} rounds; {credited} stored.",
                "ammo.buy": "BUY · {cost}",
                "ammo.full": "Ammo storage is full",
                "ammo.need_money": "Need {cost} cash",
                "ammo.purchased": "Bought {value} rounds",
                "raid.offer_kicker": "AMMO RUNNING LOW",
                "raid.offer_title": "AMMO NEEDED",
                "raid.offer_text": "Supplies are nearly gone. The squad can head to an abandoned gas station.",
                "raid.offer_warning": "The squad will take a quarter of the remaining ammo.",
                "raid.accept": "START RAID",
                "raid.declined": "Raid postponed. You can buy ammo.",
                "raid.defeat_kicker": "TRUCK DESTROYED",
                "raid.defeat_title": "RAID FAILED",
                "raid.defeat_text": "Restore the truck to 50% health and continue the raid.",
                "raid.revive": "REVIVE FOR AN AD",
                "raid.confirm_title": "LOSE RAID PROGRESS?",
                "raid.confirm_text": "Found ammo and ammo brought along will be lost.",
                "raid.confirm_yes": "YES, TO MENU",
                "raid.confirm_no": "NO",
                "raid.road": "ON THE ROAD",
                "raid.station": "SEARCHING",
                "raid.return": "TO BASE",
                "raid.return_cinematic": "RETURNING TO BASE",
                "raid.vehicle": "TRUCK",
                "raid.ammo": "AMMO",
                "raid.speed": "SPEED",
                "raid.speed_unit": "KM/H",
                "raid.squad_on_road": "Squad on the road",
                "raid.maneuver": "DANGEROUS MANEUVER",
                "raid.maneuver_active": "RAM",
                "raid.maneuver_cooldown": "MANEUVER · {seconds} S",
                "raid.maneuver_message": "DANGEROUS MANEUVER — BRAKE AND RAM",
                "raid.vehicle_attacked": "Mutants are tearing into the truck",
                "raid.air_threat": "AIR THREAT — SHOOT IT DOWN!",
                "raid.abductor_down": "Abductor down",
                "raid.abductor_board": "The creature grabbed the truck!",
                "raid.abductor_above": "AIR THREAT — ABDUCTOR OVER THE ROAD",
                "raid.abductor_dive": "ABDUCTOR DIVING — SHOOT IT DOWN!",
                "raid.fighter_abducted": "{name} abducted",
                "module.tabs_aria": "Module categories",
                "shop.tabs_aria": "Shop categories",
                "ads.double_unavailable": "DOUBLE UNAVAILABLE",
                "events.mega_boss": "MEGA-BOSS",
                "events.horde": "ENDLESS HORDE",
                "horde.timer_label": "PRESSURE {pressure}% · NEXT CHOICE",
                "horde.modal_title": "EMERGENCY ASSAULT",
                "horde.modal_text": "The assault builds gradually. More enemies arrive after 4:20 — survive until the five-minute mark.",
                "horde.modal_danger": "Hold out until the operation ends. Failure returns defense to the original wave.",
                "horde.accept": "ACCEPT ASSAULT",
                "horde.finish": "FINISH",
                "horde.continue_title": "HORDE ESCALATES",
                "horde.continue_text": "You survived 5 minutes. Next stage: {pressure}% pressure. Continue?",
                "horde.continue_danger": "The assault does not ease up after continuing and grows more dangerous. You can finish now and claim your reward.",
                "horde.continue_accept": "CONTINUE 5 MORE MINUTES",
                "horde.continued": "HORDE ESCALATES\nA new assault sector has begun",
                "horde.start": "HORDE MODE ACTIVATED\nSurvive for 5 minutes.",
                "horde.win": "ASSAULT REPELLED\nScrap +{scrap}\nModule parts +{parts}",
                "horde.fail": "HORDE BROKE THROUGH\nReturning to the original wave",
                "horde.reward_risk": "Claim the card now or continue: each extra 5 minutes adds another 5 minutes. Losing burns the card.",
                "horde.reward_kicker": "LEGENDARY HORDE REWARD",
                "horde.reward_time": "After exit: {minutes} min of active combat",
                "horde.reward_exit": "CLAIM AND EXIT",
                "horde.reward_ammo_name": "ENDLESS BELT",
                "horde.reward_ammo_desc": "All fighters fire without reloading.",
                "horde.reward_bastion_name": "LIVING BASTION",
                "horde.reward_bastion_desc": "Base and wire restore 3% of maximum HP every 30 seconds.",
                "horde.reward_burst_name": "EXPLOSIVE AMMO",
                "horde.reward_burst_desc": "Every sixth fighter shot deals 25% damage to up to four enemies within radius 70.",
                "horde.reward_cooling_name": "COLD CIRCUIT",
                "horde.reward_cooling_desc": "Turrets deal 30% more damage and cool 35% faster.",
                "horde.reward_pulse_name": "SUPPRESSION PULSE",
                "horde.reward_pulse_desc": "Every 45 seconds, a pulse stops regular enemies for 1.2 seconds and elites for 0.6 seconds. Bosses resist it.",
                "emergency_rescue.title": "CRITICAL CONDITION",
                "emergency_rescue.text": "The gates are rigged with explosives. The blast will destroy enemies near the wire and buy the base a short breather.",
                "emergency_rescue.danger": "Activate emergency detonation for an ad?",
                "emergency_rescue.watch_ad": "WATCH AD",
                "emergency_rescue.surrender": "SURRENDER",
                "emergency_rescue.banner": "EMERGENCY DETONATION",
                "emergency_rescue.saved": "BASE SAVED",
                "mega.modal_title": "HIGH-VALUE THREAT DETECTED",
                "mega.modal_text": "A mega-boss is entering the road.",
                "mega.modal_danger": "Victory grants a permanent legendary reward and 8 module parts. Failure destroys the wire and leaves 25% of the base's current durability.",
                "mega.accept": "ACCEPT FIGHT",
                "mega.approaches": "MEGA-BOSS APPROACHING",
                "mega.defeated_reward": "MEGA-BOSS DESTROYED\nLEGENDARY TROPHY ACQUIRED\nEXPERIMENTAL SIGNAL ATTRACTS MUTANTS",
                "mega.defeated_all": "MEGA-BOSS DESTROYED\nALL TROPHIES COLLECTED",
                "mega.breached": "MEGA-BOSS BROKE THROUGH\nBASE CRITICALLY DAMAGED",
                "radio.title": "RADIO INTERCEPTS",
                "radio.archive_tab": "RADIO ARCHIVE",
                "radio.weapons_tab": "SECRET WEAPONS",
                "radio.close": "CLOSE ARCHIVE",
                "radio.header": "MILITARY ARCHIVE / SECTOR 17",
                "radio.signal": "SIGNAL UNCONFIRMED",
                "radio.message1": "“Emergency radio channels keep reporting a giant mutant near the ruined defense sectors.<br><br>Some survivors claim:<br>unknown experimental technology remains after the creature is destroyed.<br><br>The report is still unconfirmed.”",
                "radio.locked": "ACCESS RESTRICTED",
                "radio.locked_desc": "Destroy a<br>high-value target<br>to unlock this archive.",
                "radio.weapons_intro": "Secret archive of experimental weapons. Recovered technologies are installed on the base forever.",
                "radio.classified": "DATA CLASSIFIED",
                "radio.not_found": "NOT FOUND",
                "radio.unknown_desc": "A technology silhouette was found in damaged military records. A mega-boss trophy is required for decryption.",
                "radio.unknown_effect": "Effect unknown.",
                "legendary.reward_received": "LEGENDARY REWARD ACQUIRED",
                "legendary.claim": "CLAIM TROPHY",
                "legendary.choose_title": "CHOOSE LEGENDARY WEAPON",
                "legendary.choose_text": "The mega-boss is destroyed. Choose a technology that will permanently reinforce the base.",
                "legendary.choose": "CHOOSE",
                "legendary.close_file": "CLOSE DOSSIER",
                "legendary.rarity": "LEGENDARY",
                "end.base_destroyed": "Base Destroyed",
                "end.sector_held": "Sector Held",
                "end.base_critical": "Base on the Brink",
                "end.onslaught_reflected": "Assault {day} Repelled",
                "end.onslaught_text": "You held another 10 waves. More enemies will come, stronger and meaner. Money in reserve: {money}.",
                "end.revive_text": "Defense collapsed, but the emergency crew can still raise the wall. One second chance per run.",
                "end.win_text": "You survived 10 waves. Wins: {wins}. Money in reserve: {money}.",
                "end.lose_text": "You reached wave {wave}. Losses: {losses}. Money in reserve: {money}.",
                "end.run_finished": "RUN ENDED",
                "end.run_finished_text": "Progress was recorded on wave {wave}. You can start a new run.",
                "stats.day": "Day",
                "stats.wave": "Wave",
                "stats.kills": "Kills",
                "stats.resources": "Resources",
                "stats.best_combo": "Best combo",
                "stats.time": "Time",
                "stats.revive": "Revive",
                "stats.used": "used",
                "stats.available": "available",
                "tutorial.defense": "Tap “Defense” to hire fighters",
                "tutorial.rifleman": "Hire an assault fighter to protect the base",
                "tutorial.selectUnit": "Tap a fighter to open upgrades",
                "tutorial.damageUpgrade": "Upgrade fighters during battle",
                "tutorial.store": "Combat consumables are stored in the depot",
                "tutorial.grenade": "Use grenades against enemy crowds",
                "tutorial.throwGrenade": "Aim at the field and tap to throw",
                "tutorial.done": "Defense is ready. Hold out as long as you can",
                "tutorial.base_intro": "Defend the base against waves of infected.<br><br>If the base is destroyed, the run is over.",
                "tutorial.store_intro": "The depot lets you buy grenades, decoys, and airstrikes.<br><br>They help you survive hard waves.",
                "tutorial.quick_intro": "Use keys 1-6 for quick access to consumables and repairs.<br><br>1 - Grenade<br>2 - Cluster grenade<br>3 - Airstrike<br>4 - Decoy<br>5 - Repair base<br>6 - Repair wire",
                "tutorial.supply_intro": "Supply builds up during the run.<br><br>When it is ready, a reward button appears near the base.",
                "tutorial.save_intro": "Spare parts upgrade turrets during defense.<br><br>Modules are used for permanent base upgrades between runs.<br><br>Progress is saved automatically.",
                "tutorial.start_game": "START GAME",
                "hint.modules": "Modules give permanent base upgrades between all runs.",
                "hint.legendary": "Legendary weapon acquired.<br><br>Legendary turrets are much stronger than regular ones.",
                "hint.mega": "Mega-boss appeared.<br><br>Defeat it to earn legendary weapon. The game is paused while you choose.",
                "hint.horde": "Endless Horde lets you set a new survival record.",
                "hint.crisis_air": "From wave 8, an emergency airstrike is available for an ad once per day for 60 seconds.",
                "legendary.trophies": "Legendary trophies",
                "common.back_desc": "Return to menu",
                "base.repair_base": "Repair Base",
                "base.repair_wire": "Repair Wire",
                "base.supply": "Supply",
                "base.supply_desc": "Repair and ammo",
                "base.supply_ready": "SUPPLY READY",
                "base.supply_received": "Supply received",
                "base.emergency_supply": "Emergency Supply",
                "base.ad_supply_desc": "For an ad<br>Money, spare parts and repair",
                "base.wall": "Wall",
                "base.wall_desc": "More base HP",
                "base.wire": "Barbed Wire",
                "base.wire_desc": "HP and protection while intact",
                "base.supply_unavailable": "SUPPLY UNAVAILABLE",
                "store.airstrike": "Airstrike",
                "store.airstrike_desc": "Drops seven bombs along the whole road.",
                "store.get_airstrike": "Get Airstrike",
                "store.crisis_air_desc": "For an ad<br>Once per day",
                "store.airstrike_ready": "AIRSTRIKE READY",
                "store.airstrike_unavailable": "AIRSTRIKE UNAVAILABLE",
                "store.grenade": "Grenade",
                "store.grenade_desc": "Deals damage in a small area.",
                "store.cassette": "Cluster Grenade",
                "store.cassette_desc": "Deals high damage across a large area.",
                "store.decoy": "Decoy",
                "store.decoy_desc": "Distracts enemies to a selected point.",
                "store.repair_kit": "Repair Kit",
                "store.stock": "Stock",
                "store.max_reached": "MAXIMUM",
                "store.crisis_air_top": "AD AIRSTRIKE",
                "orders.focus": "Focus Fire",
                "orders.focus_desc": "Target the toughest enemy for 16 seconds",
                "orders.conserve": "Conserve Ammo",
                "orders.conserve_desc": "18 seconds: more accurate, +30% damage, −20% fire rate",
                "orders.active": "Active",
                "orders.last_stand": "Last Stand",
                "orders.last_stand_desc": "14 seconds: +30% damage and faster fire",
                "unit.slots": "Slots",
                "unit.damage": "Damage",
                "unit.range": "Range",
                "unit.magazine": "Magazine",
                "unit.reload": "Reload",
                "turret.build": "Build",
                "turret.machine_desc": "Wall machine gun, overheats",
                "turret.tesla_desc": "Stun, chain, overheat",
                "combat.enemies": "Enemies",
                "combat.wire_broken": "WIRE BROKEN",
                "combat.overheat": "OVERHEAT",
                "combat.spare_parts_plus": "SPARE PARTS +{value}",
                "combat.supply_plus": "SUPPLY +{value}",
                "combat.airstrike_plus": "AIRSTRIKE +1",
                "combat.grenade_plus": "GRENADE +1",
                "combat.decoy_plus": "DECOY +1",
                "combat.money_plus": "MONEY +{value}",
                "combat.repair_kit": "REPAIR KIT",
                "combat.grenade": "GRENADE",
                "combat.ammo": "AMMO",
                "combat.where_throw": "WHERE TO THROW?",
                "combat.where_cassette": "WHERE TO THROW CLUSTER?",
                "combat.where_decoy": "WHERE TO THROW DECOY?",
                "combat.where_place": "WHERE TO PLACE?",
                "combat.onslaught": "ASSAULT {day}",
                "combat.boss_approaches": "BOSS APPROACHING",
                "combat.cassette": "CLUSTER",
                "combat.throw": "THROW",
                "combat.decoy": "DECOY",
                "combat.shards": "SHARDS",
                "combat.boom": "BOOM",
                "combat.broken": "BROKEN",
                "combat.placement": "PLACEMENT",
                "combat.acid_spit": "ACID SPIT",
                "combat.acid_damage": "ACID -{value}",
                "combat.weak_spot": "WEAK SPOT",
                "combat.shield": "SHIELD",
                "combat.prep_plus": "PREP +{value}",
                "combat.second_chance": "SECOND CHANCE\n3 SEC SHIELD",
                "combat.reward_x2": "REWARD x2",
                "combat.cooling": "COOLING",
                "combat.road_click_airstrike": "CLICK ROAD - AIRSTRIKE",
                "combat.road_click_decoy": "CLICK ROAD - DECOY",
                "combat.road_click_cassette": "CLICK ROAD - CLUSTER GRENADE",
                "combat.road_click_grenade": "CLICK ROAD - THROW GRENADE",
                "combat.road_click_throw": "CLICK ROAD - THROW",
                "achievement.prefix": "Achievement: ",
                "achievement.engineer": "Engineer",
                "achievement.defender": "Defender",
                "achievement.supply": "Supply",
                "achievement.rich": "Rich",
                "achievement.first_blood": "First Blood",
                "achievement.wave5": "Wave 5",
                "achievement.victory": "Victory",
                "meta.received": "Received",
                "meta.received_ad": "Received for ad",
                "meta.daily_title": "Daily Reward",
                "meta.daily_text": "Sector 17's free supply is already in storage.",
                "meta.improved_title": "Upgraded Reward",
                "meta.improved_text": "Improved supply added to storage.",
                "meta.reserve_explain": "Reserve {metal}. Boosts starting +{cash} {moneyUnit} and +{hp} base HP.",
                "meta.reward_unavailable": "REWARD UNAVAILABLE",
                "meta.modules_title": "Base Modules",
                "meta.modules_text": "Permanent Sector 17 upgrades. Active in all future runs.",
                "meta.upgrade": "Upgrade",
                "meta.details": "modules",
                "meta.back_to_results": "BACK TO RESULTS",
                "meta.modules_counter": "<b>AVAILABLE MODULES</b><span>{value}</span>",
                "meta.not_enough_modules": "NOT ENOUGH MODULES",
                "meta.squad_away": "Squad away",
                "meta.returns_after_run": "Returns in: {time}",
                "meta.claim": "CLAIM",
                "meta.modules_done": "Permanent base progression is complete. Modules are no longer awarded.",
                "meta.send": "Send",
                "meta.story_title": "Sector 17 Log",
                "meta.empty_gallery": "Gallery Empty",
                "meta.empty_gallery_desc": "Story images will appear here after survived days.",
                "meta.day": "DAY",
                "meta.frame": "FRAME",
                "meta.of": "OF",
                "meta.next_day": "NEXT DAY",
                "event.emp.name": "EMP PULSE",
                "event.emp.desc": "Turrets are disabled for 18 seconds. Hold the line with fighters.",
                "event.overload.name": "GENERATOR OVERLOAD",
                "event.overload.desc": "For 24 seconds turrets hit harder and fire faster, but build heat faster.",
                "object.heat": "Heat",
                "object.speed": "Speed",
                "object.stun": "Stun",
                "object.ammo": "Ammo",
                "object.ammo_desc": "More rounds in the magazine",
                "object.reload_desc": "Faster reload and gunner cooling",
                "object.range": "Radius",
                "object.range_desc": "Fire range, up to +100%",
                "object.unit_damage_desc": "More damage with each shot",
                "object.turret_damage_desc": "Damage per hit, up to +85%",
                "object.turret_range_desc": "Fire range, up to +75%",
                "object.rate": "Fire Rate",
                "object.rate_desc": "Faster, but heats up more",
                "object.stun_desc": "Longer stun and wider chain",
                "object.maxed": "Upgrade limit reached",
                "object.need_parts": "Not enough spare parts",
                "object.need_money": "Not enough money",
                "object.game_paused": "Game paused",
                "object.slots_full": "All positions occupied",
                "object.unavailable": "Unavailable",
                "unit.scavenger": "Militiaman",
                "unit.rifleman": "Assault",
                "unit.gunner": "Machine Gunner",
                "turret.machine": "Machine-Gun Turret",
                "turret.tesla": "Tesla Turret",
                "enemy.runner": "Runner",
                "enemy.raider": "Raider",
                "enemy.tank": "Mutant Tank",
                "enemy.miniboss": "Bruiser",
                "enemy.boss": "Lord of Ruins",
                "enemy.megaBoss": "Mega-Boss",
                "enemy.raiderSoldier": "Convoy Kamikaze",
                "enemy.raiderBuggy": "Rusty Kamikaze",
                "enemy.raiderPickup": "Gun Pickup",
                "enemy.raiderRam": "Armored Ram",
                "enemy.raiderTransport": "Raider Transport",
                "vehicle.warning": "HOSTILE VEHICLE DETECTED",
                "vehicle.buggy_warning": "KAMIKAZE INCOMING!",
                "vehicle.convoy_warning": "THE RUSTED CONVOY IS APPROACHING",
                "vehicle.intro.kicker": "NEW THREAT · RAIDERS",
                "vehicle.intro.title": "THE RUSTED CONVOY",
                "vehicle.intro.desc": "Raiders have rolled out of the ruins in war machines. They attack the base, while the transport drops off demolition runners. Stop the vehicles before they reach the wire.",
                "vehicle.intro.buggy": "Kamikaze buggy — fast blast at the wall.",
                "vehicle.intro.pickup": "Pickup — machine-gun fire on defenders.",
                "vehicle.intro.ram": "Armored ram — a heavy assault vehicle.",
                "vehicle.intro.transport": "Transport — delivers demolition runners.",
                "vehicle.intro.continue": "CONTINUE DEFENSE",
                "legendary.minigun.name": "MINIGUN “NORTH”",
                "legendary.minigun.desc": "An experimental minigun recovered after destroying a giant mutant. Military archives claim it defended the northern sector during the final days of civilization.",
                "legendary.minigun.effect": "An automatic minigun turret is installed on the base roof. High fire rate and dense crowd-suppression fire.",
                "legendary.mortar.name": "MORTAR “THUNDER”",
                "legendary.mortar.desc": "A heavy siege mortar assembled from fragments of destroyed mutated machinery. It creates devastating explosions and wipes out large enemy clusters.",
                "legendary.mortar.effect": "An automatic mortar is installed on the base roof. Area damage, heavy explosions, crowd control.",
                "legendary.tesla.name": "TESLA CORE “RIFT”",
                "legendary.tesla.desc": "An experimental energy core capable of creating unstable electrical discharges. Surviving records say this technology was banned before the world collapsed.",
                "legendary.tesla.effect": "A Tesla generator is installed on the base roof. Chain lightning hits multiple enemies and slows targets.",
                "module.radio.name": "Radio Node",
                "module.radio.desc": "Increases money earned for completing waves.",
                "module.workshop.name": "Workshop",
                "module.workshop.desc": "Reduces base and barbed wire repair costs.",
                "module.generator.name": "Generator",
                "module.generator.desc": "Speeds up cooling for all turrets.",
                "module.ammoDepot.name": "Ammo Depot",
                "module.ammoDepot.desc": "Increases magazine size for all fighters.",
                "module.barrels.name": "Reinforced Barrels",
                "module.barrels.desc": "Increases damage for all fighters.",
                "module.engineers.name": "Engineering Corps",
                "module.engineers.desc": "Increases maximum barbed wire health.",
                "module.level": "Level",
                "module.current_bonus": "Current bonus",
                "module.next_bonus": "Next level",
                "module.max_level": "MAX LEVEL",
                "module.bonus.wave_money": "to wave money",
                "module.bonus.turret_cooling": "to turret cooling",
                "module.bonus.repair_cost": "to repair cost",
                "module.bonus.magazine": "to fighter magazines",
                "module.bonus.fighter_damage": "to fighter damage",
                "module.bonus.wire_hp": "to barbed wire health",
                "story.day01_signal.title": "First Signal",
                "story.day01_signal.text": "Sector 17 caught a short pulse from the dead air. The coordinates are damaged, but the voice repeats one thing: ?We are alive. Keep the line.?",
                "story.day01_night.title": "First Night",
                "story.day01_night.text": "The horde moved toward the station lights. Searchlights cut through smoke, ammo leaves by the crate, and the wall learns the weight of a real siege.",
                "story.day01_victory.title": "After the First Victory",
                "story.day01_victory.text": "Morning brought no silence. Only ash, tracks near the wire, and the understanding that the signal was heard by more than people.",
                "story.day02_rain.title": "Black Rain",
                "story.day02_rain.text": "Dark chemical rain falls from the sky. Metal hisses, concrete blackens, but the radio keeps clinging to an unknown voice.",
                "story.day02_tracks.title": "Tracks at the Wall",
                "story.day02_tracks.text": "At dawn, scouts found new prints. Too deep for runners and too even for a random beast.",
                "story.day02_second.title": "Second Signal",
                "story.day02_second.text": "The answer came from the other edge of the city. Someone is transmitting through the old network, as if they know Sector 17 still holds.",
                "story.day03_voices.title": "Voices in the Static",
                "story.day03_voices.text": "The air fills with broken phrases, code taps, and unknown callsigns. One word appears more often in the noise: ?tunnels.?",
                "story.day03_tunnels.title": "Tunnels Below the City",
                "story.day03_tunnels.text": "An old service passage was found beneath Sector 17. Blue light, hot steam, and the smell of wet iron rise from below.",
                "story.day03_break.title": "Night Breach",
                "story.day03_break.text": "The horde changed route and hit through the ruins. This is no longer hunger. It is an order coming from the depths.",
                "story.day04_swarm.title": "The Swarm",
                "story.day04_swarm.text": "What moves toward the station is not a crowd, but a current. They avoid craters, hold direction, and press with numbers until the wall shakes.",
                "story.day04_factory.title": "Old Factory",
                "story.day04_factory.text": "Recon confirmed the signal source: Factory U-16 is still running. Its conveyors should have died long ago.",
                "story.day05_miniboss.title": "Mini-Boss at the Wall",
                "story.day05_miniboss.text": "The first heavy mutant nearly reached the defense line. After that, it became clear: the factory learns from every victory.",
                "story.day05_victory.title": "Hard Victory",
                "story.day05_victory.text": "The fifth day ended not with a cheer, but with silence. People count ammo, repair crews weld steel, and the radio calls again.",
                "story.day06.title": "Day 6",
                "story.day06.text": "New fires flare on the horizon. Sector 17 has become a beacon, and now everything afraid of silence is coming toward it.",
                "story.day07.title": "Day 7",
                "story.day07.text": "The horde found bridges over the gaps. If they reach the walls in a dense mass, barbed wire alone will not be enough.",
                "story.day08.title": "Day 8",
                "story.day08.text": "Turrets overheat faster than barrels cool. Command authorizes firing until the metal glows red.",
                "story.day09.title": "Day 9",
                "story.day09.text": "A supply warehouse was found, but creatures already roam around it. Whatever can be carried out may decide the next night.",
                "story.day10.title": "Day 10",
                "story.day10.text": "The tenth night showed the price of communication. Every searchlight, soldier, and round now works to decode the coordinates.",
                "story.day15.title": "Day 15",
                "story.day15.text": "The station has held longer than anyone expected. New callsigns appeared in the air: that means we are not the last.",
                "story.day20.title": "Day 20",
                "story.day20.text": "The rescue signal is clearer. Somewhere beyond the city there is a way out, but the factory beneath the ruins hears every transmission too.",
                "story.day25.title": "Day 25",
                "story.day25.text": "The wall is covered in repairs, burns, and impact marks. Sector 17 is no longer just a base. It is proof that people still resist.",
                "story.day30.title": "Day 30",
                "story.day30.text": "The thirtieth day revealed the full coordinates. But the choice is heavier than it seemed: leave for the signal, or remain a beacon for others.",
                "story.after30.title": "After Day 30",
                "story.after30.text": "The siege did not end. Every new night is no longer a path to the finale, but a test of how long Sector 17 can still live."
          }
    };
    function safeStorageGet(key) {
      try { return localStorage.getItem(key); } catch (error) { return null; }
    }
    function safeStorageSet(key, value) {
      try { localStorage.setItem(key, value); return true; } catch (error) { return false; }
    }
    function showLoadingProblem(reason) {
      const loading = document.getElementById("loadingScreen");
      if (!loading) return;
      const card = loading.querySelector(".loading-card");
      const text = loading.querySelector("p");
      if (card) card.classList.add("error");
      const message = t("loading.error");
      if (text) text.textContent = message === "loading.error" ? "Failed to load resources. Refresh the page." : message;
      document.body.classList.add("app-localized");
      loading.style.display = "grid";
      loading.classList.remove("hidden");
      console.log("[Boot] loading problem", reason || "");
    }
    function emergencyStopLoading(reason) {
      try {
        console.error("[Runtime]", reason || "unknown error");
        if (document.body.classList.contains("app-loading")) showLoadingProblem(reason);
      } catch (error) {}
    }
    window.addEventListener("error", event => emergencyStopLoading(event && event.message));
    window.addEventListener("unhandledrejection", event => emergencyStopLoading(event && event.reason));
    let currentLang = normalizeLang(safeStorageGet(LANG_STORAGE_KEY) || navigator.language || "ru");
    let locale = Object.assign({}, EMBEDDED_LOCALES[currentLang]);
    function normalizeLang(lang) {
      lang = String(lang || "ru").toLowerCase();
      return lang.indexOf("ru") === 0 ? "ru" : "en";
    }
    function t(key, vars) {
      let value = (locale && locale[key]) || (EMBEDDED_LOCALES[currentLang] && EMBEDDED_LOCALES[currentLang][key]) || (EMBEDDED_LOCALES.ru && EMBEDDED_LOCALES.ru[key]) || key;
      if (vars) Object.keys(vars).forEach(name => { value = value.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]); });
      return value;
    }
    function loadLocale(lang) {
      currentLang = normalizeLang(lang);
      locale = Object.assign({}, EMBEDDED_LOCALES[currentLang]);
      if (location.protocol === "file:") return Promise.resolve();
      const localeRequest = fetch("locales/" + currentLang + ".json")
        .then(response => response.ok ? response.json() : null)
        .then(data => { if (data) locale = Object.assign({}, locale, data); });
      return Promise.race([
        localeRequest,
        new Promise(resolve => setTimeout(resolve, 1200))
      ]).catch(() => {});
    }
    function applyStaticLocalization() {
      document.documentElement.lang = currentLang;
      document.title = t("app.title");
      document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = t(node.getAttribute("data-i18n")); });
      document.querySelectorAll("[data-i18n-aria-label]").forEach(node => { node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria-label"))); });
      if (ui.ourGamesClose) ui.ourGamesClose.setAttribute("aria-label", t("common.close"));
      if (ui.bonusClose) ui.bonusClose.setAttribute("aria-label", t("common.close"));
      if (ui.shopClose) ui.shopClose.setAttribute("aria-label", t("common.close"));
      const ownerStashClose = document.getElementById("ownerStashClose");
      if (ownerStashClose) ownerStashClose.setAttribute("aria-label", t("common.close"));
      if (ui.langBtn) ui.langBtn.textContent = currentLang === "ru" ? "EN" : "RU";
      if (ui.scrapText && ui.scrapText.parentElement) ui.scrapText.parentElement.firstChild.nodeValue = t("resources.money").toUpperCase() + " ";
      if (ui.leaderboardTitle && typeof LEADERBOARD_CONFIG !== "undefined") ui.leaderboardTitle.textContent = t(LEADERBOARD_CONFIG[leaderboardWidgetState.activeName].titleKey);
      localizeUnitEditorStatic();
      document.body.classList.add("app-localized");
    }
    function setElementText(el, value) {
      if (el) el.textContent = value;
    }
    function setLabelText(label, value) {
      if (!label || !label.childNodes.length) return;
      label.childNodes[0].nodeValue = value + " ";
    }
    function localizeUnitEditorStatic() {
      if (!ui.unitEditorPanel) return;
      setElementText(ui.unitEditorPanel.querySelector(".unit-editor-head b"), t("editor.title"));
      if (ui.unitEditorClose) ui.unitEditorClose.title = t("editor.close_title");
      const labels = ui.unitEditorPanel.querySelectorAll("label");
      setLabelText(labels[0], t("editor.unit_label"));
      setLabelText(labels[1], t("editor.slot_label"));
      setLabelText(labels[4], t("editor.size_label"));
      if (ui.unitEditorKind) {
        const names = {
          starter1: t("editor.starter1"),
          starter2: t("editor.starter2"),
          scavenger: t("unit.scavenger"),
          rifleman: t("unit.rifleman"),
          gunner: t("unit.gunner")
        };
        Array.from(ui.unitEditorKind.options).forEach(option => {
          if (names[option.value]) option.textContent = names[option.value];
        });
      }
      document.querySelectorAll("[data-unit-editor-mode]").forEach(button => {
        button.textContent = button.dataset.unitEditorMode === "muzzle" ? t("editor.muzzle_point") : t("editor.move_unit");
      });
      setElementText(ui.unitEditorHint, t("editor.default_hint"));
      setElementText(ui.unitEditorSave, t("editor.save"));
      setElementText(ui.unitEditorReset, t("editor.reset_size"));
      setElementText(ui.unitEditorExport, t("editor.export"));
    }

    // CONFIG
    const CONFIG = {
      width: 1280,
      height: 720,
      roadY: 505,
      wallX: 380,
      defenseHitX: 405,
      spawnX: 1240,
      roofY: 250,
      baseVisual: { x: -40, y: 112, w: 380, h: 570 },
      baseHpBar: { x: 12, y: 8, w: 350, h: 72 },
      uiLayout: {
        status: { x: 12, y: 8, w: 350, h: 72 },
        root: { x: 20, y: 430, w: 178, h: 154 },
        panel: { x: 18, y: 408, w: 250, h: 214 }
      },
      maxWave: 10,
      maxParticles: 210,
      saveKey: "postapoc-defense-save-v2",
      units: {
        scavenger: { name: "Ополченец", cost: 35, dmg: 9, range: 440, rate: .6, acc: .78, color: "#d8b070", limit: 9 },
        rifleman: { name: "Штурмовик", cost: 75, dmg: 22, range: 500, rate: 1.05, acc: .90, color: "#9fd0b8", limit: 9 },
        gunner: { name: "Пулемётчик", cost: 145, dmg: 11, range: 430, rate: .18, acc: .60, color: "#f59a4c", limit: 9 }
      },
      ammo: {
        scavenger: { magazine: 15, reload: 2.1 },
        rifleman: { magazine: 30, reload: 3 },
        gunner: { magazine: 80, reload: 4.7 }
      },
      turrets: {
        machine: { name: "Пулемётная турель", cost: 1800, dmg: 14, range: 430, rate: .30, color: "#d8e1e6", splash: 0, heatPerShot: 5.04, heatCool: 11, overheatCoolMult: 1.7, resumeHeat: 30 },
        tesla: { name: "Тесла-турель", cost: 4200, dmg: 22, range: 390, rate: 1.15, color: "#4ed7ff", splash: 70, stun: .32, heatPerShot: 21.84, heatCool: 11, overheatCoolMult: 1.55, resumeHeat: 25 }
      },
      turretLimits: { machine: 2, tesla: 2 },
      balance: {
        rangeSteps: [0, .20, .38, .56, .72, .88],
        rateSteps: [1, .91, .83, .76, .70, .65],
        reloadSteps: [1, .82, .68, .56, .46, .40],
        damageSteps: [1, 1.18, 1.34, 1.49, 1.62, 1.73, 1.82],
        unitRangeSteps: [0, .20, .38, .55, .70, .85, 1],
        unitDamageSteps: [1, 1.20, 1.38, 1.55, 1.70, 1.82, 1.95],
        maxUnitRangeLevel: 6,
        maxTurretRangeLevel: 5,
        maxTurretRateLevel: 5,
        maxUnitReloadLevel: 5,
        maxDamageLevel: 6,
        gunnerHeatPerShot: 3.1,
        gunnerHeatCool: 18,
        empDuration: 18,
        generatorOverloadDuration: 24,
        generatorOverloadHeatMult: 1.15,
        barbedHpPerLevel: 80,
        barbedDamageReductionPerLevel: .05,
        barbedLeakReductionPerLevel: .02
      },
      enemies: {
        runner: { name: "Бегун", hp: 32, speed: 88, dmg: 6, reward: 10, r: 14, color: "#a9dd57" },
        raider: { name: "Рейдер", hp: 78, speed: 50, dmg: 13, reward: 18, r: 18, color: "#d8664c" },
        tank: { name: "Танк-мутант", hp: 260, speed: 25, dmg: 34, reward: 45, r: 28, color: "#8f78cf" },
        miniboss: { name: "Громила", hp: 850, speed: 19, dmg: 75, reward: 140, r: 40, color: "#d99a4a" },
        boss: { name: "Владыка руин", hp: 3000, speed: 12, dmg: 160, reward: 750, r: 82, color: "#8d1717" },
        megaBoss: { name: "Мега-босс", hp: 24000, speed: 8.5, dmg: 400, abilityDamageMult: 1.05, reward: 0, r: 118, color: "#ff2d24" },
        raiderBuggy: { name: "Ржавый камикадзе", hp: 150, speed: 175, dmg: 1, reward: 54, r: 37, color: "#ae5038" },
        raiderPickup: { name: "Пулемётный пикап", hp: 350, speed: 85, dmg: 1, reward: 90, r: 48, color: "#987348" },
        raiderRam: { name: "Бронированный таран", hp: 650, speed: 60, dmg: 1, reward: 144, r: 57, color: "#677071" },
        raiderTransport: { name: "Транспортёр рейдеров", hp: 500, speed: 74, dmg: 1, reward: 108, r: 57, color: "#81745e" },
        raiderSoldier: { name: "Камикадзе конвоя", hp: 68, speed: 105, dmg: 5, reward: 16, r: 17, color: "#ba8862" }
      },
      legendaryRewards: [
        {
          id: "north_minigun",
          art: "minigun",
          name: "МИНИГАН «СЕВЕР»",
          rarity: "ЛЕГЕНДАРНОЕ",
          desc: "Экспериментальный миниган, обнаруженный после уничтожения гигантского мутанта. Военные архивы утверждают: оружие использовалось для обороны северного сектора в последние дни падения цивилизации.",
          effect: "На крышу базы установлена автоматическая миниган-турель. Высокая скорострельность и плотный огонь против толпы."
        },
        {
          id: "thunder_mortar",
          art: "mortar",
          name: "МИНОМЁТ «ГРОМ»",
          rarity: "ЛЕГЕНДАРНОЕ",
          desc: "Тяжёлый осадный миномёт, собранный из фрагментов уничтоженной мутировавшей техники. Оружие создаёт разрушительные взрывы и уничтожает большие скопления врагов.",
          effect: "На крышу базы установлен автоматический миномёт. Урон по площади, мощные взрывы, контроль толпы."
        },
        {
          id: "rift_tesla_core",
          art: "tesla",
          name: "ТЕСЛА-ЯДРО «РАЗЛОМ»",
          rarity: "ЛЕГЕНДАРНОЕ",
          desc: "Экспериментальное энергетическое ядро, способное создавать нестабильные электрические разряды. Согласно уцелевшим записям, подобные технологии были запрещены ещё до падения мира.",
          effect: "На крышу базы установлен Тесла-генератор. Цепная молния поражает несколько врагов и замедляет цели."
        }
      ],
      legendaryWeapons: {
        minigun: {
          damage: 16,
          rate: .075,
          range: 855,
          spread: 22,
          heatPerShot: 1.15,
          heatCool: 16,
          overheatCool: 24,
          overheatAt: 100,
          resumeAt: 28,
          bossDamageMult: .72
        },
        mortar: {
          damage: 248,
          radius: 248,
          rate: 6.2,
          range: 660,
          scatter: 42,
          duration: .9,
          bossDamageMult: .55
        },
        teslaCore: {
          damage: 86,
          rate: 2.15,
          range: 945,
          jumpRange: 210,
          maxTargets: 8,
          chainMult: [1, .92, .82, .72, .62, .52, .44, .36],
          slowMult: .86,
          slowTime: .85,
          bossDamageMult: .72
        }
      },
      waveTargets: [0, 10, 13, 16, 19, 22, 25, 29, 32, 35, 24],
      waveRewards: [0, 55, 70, 90, 110, 135, 160, 260, 295, 265, 320],
      killCashMultiplier: .7,
      grenade: { cost: 250, max: 10, cooldown: 15, damage: 250, radius: 125, fuse: .65, bossDamage: .5 },
      cassetteGrenade: { cost: 430, max: 5, cooldown: 25, damage: 175, radius: 105, fuse: .55, bomblets: 5, spread: 100, bossDamage: .42 },
      airstrike: { cost: 720, max: 3, damage: 480, radius: 155, delay: 1.15, cooldown: 30, bossDamage: .55 },
      decoy: { cost: 310, max: 5, cooldown: 20, hp: 260, duration: 8, radius: 250 },
      repairKit: { cost: 350, base: 260, barbed: 240 },
      moduleCosts: { cheap: [5, 8, 12, 16, 21, 27, 34, 42, 51, 61], medium: [7, 11, 16, 22, 29, 37, 46, 56, 67, 79], expensive: [10, 15, 22, 30, 40, 51, 63, 76, 90, 105] },
      moduleCostTier: { ammoStorage: "medium", barbedDamage: "medium", baseArmor: "cheap", turretRange: "cheap", radio: "cheap", generator: "medium", workshop: "cheap", ammoDepot: "medium", barrels: "expensive", engineers: "medium" },
      modules: {
        ammoStorage: { max: 10, step: 5, bonus: "storage_capacity", sign: "+" },
        barbedDamage: { max: 10, step: 4, bonus: "wire_retaliation", sign: "+", unit: "damage" },
        baseArmor: { max: 10, step: 2, bonus: "base_hp", sign: "+" },
        turretRange: { max: 10, step: 1.5, bonus: "turret_range", sign: "+" },
        radio: { name: "Радиоузел", desc: "Увеличивает количество денег за завершение волн.", max: 10, step: 3, bonus: "wave_money", sign: "+" },
        generator: { name: "Генератор", desc: "Ускоряет охлаждение всех турелей.", max: 10, step: 5, bonus: "turret_cooling", sign: "+" },
        workshop: { name: "Мастерская", desc: "Снижает стоимость ремонта базы и колючки.", max: 10, step: 3, bonus: "repair_cost", sign: "-" },
        ammoDepot: { name: "Склад боеприпасов", desc: "Увеличивает размер магазина всех бойцов.", max: 10, step: 5, bonus: "magazine", sign: "+" },
        barrels: { name: "Усиленные стволы", desc: "Увеличивает урон всех бойцов.", max: 10, step: 3, bonus: "fighter_damage", sign: "+" },
        engineers: { name: "Инженерный корпус", desc: "Увеличивает максимальное здоровье колючки.", max: 10, step: 5, bonus: "wire_hp", sign: "+" }
      },
      story: [
        { day: "День 1: Первый натиск", text: "Сигнал принят. Это не спасатели. Это кто-то просит помощи." },
        { day: "День 2: Чёрный дождь", text: "Враги идут не случайно. Их что-то ведёт через руины прямо к станции." },
        { day: "День 3: Сигнал из тоннелей", text: "Под городом слышен ответный импульс. Под руинами работает старый военный интеллект." },
        { day: "День 4: Рой", text: "Завод под городом выпускает новых тварей. Боссы больше не случайность." },
        { day: "День 5: Военная машина", text: "Координаты почти собраны. Нужно решить: уходить к конвою или держать Сектор 17." },
        { day: "День 6+: Бесконечная осада", text: "Станция стала маяком. Пока она передаёт, к ней будут идти все, кто слышит сигнал." }
      ],
      storyScenes: [
        { id: "day01_signal", day: 1, file: "assets/story/day01_01_signal.webp", title: "Первый сигнал", text: "Сектор 17 поймал короткий импульс из мёртвого эфира. Координаты повреждены, но голос повторяет одно: «Мы живы. Держите связь»." },
        { id: "day01_night", day: 1, file: "assets/story/day01_02_night.webp", title: "Первая ночь", text: "К огням станции потянулась орда. Прожекторы режут дым, патроны уходят ящиками, а стена впервые узнаёт вес настоящей осады." },
        { id: "day01_victory", day: 1, file: "assets/story/day01_03_victory.webp", title: "После первой победы", text: "Утро не принесло тишины. Только пепел, следы у колючки и понимание: сигнал услышали не только люди." },
        { id: "day02_rain", day: 2, file: "assets/story/day02_01_black_rain.webp", title: "Чёрный дождь", text: "С неба пошёл тёмный химический дождь. Металл шипит, бетон темнеет, но рация продолжает цепляться за чужой голос." },
        { id: "day02_tracks", day: 2, file: "assets/story/day02_02_tracks.webp", title: "Следы у стены", text: "Утром разведчики нашли новые отпечатки. Они слишком глубокие для бегунов и слишком ровные для случайной твари." },
        { id: "day02_second", day: 2, file: "assets/story/day02_03_second_signal.webp", title: "Второй сигнал", text: "Ответ пришёл с другого края города. Кто-то ведёт передачу через старую сеть, будто знает, что Сектор 17 ещё держится." },
        { id: "day03_voices", day: 3, file: "assets/story/day03_01_radio_voices.webp", title: "Голоса в эфире", text: "Эфир наполнился обрывками фраз, стуком азбуки и чужими позывными. В шуме всё чаще звучит одно слово: «тоннели»." },
        { id: "day03_tunnels", day: 3, file: "assets/story/day03_02_tunnels.webp", title: "Тоннели под городом", text: "Под Сектором 17 нашли старый технический ход. Оттуда идёт синий свет, горячий пар и запах сырого железа." },
        { id: "day03_break", day: 3, file: "assets/story/day03_03_night_break.webp", title: "Ночной прорыв", text: "Орда сменила маршрут и ударила через развалины. Это уже не голод. Это приказ, который кто-то передаёт им из глубины." },
        { id: "day04_swarm", day: 4, file: "assets/story/day04_01_swarm.webp", title: "Рой", text: "К станции движется не толпа, а поток. Они обходят воронки, держат направление и давят числом, пока стена не начинает дрожать." },
        { id: "day04_factory", day: 4, file: "assets/story/day04_02_old_factory.webp", title: "Старый завод", text: "Разведка подтвердила источник сигнала: завод U-16 всё ещё работает. Его конвейеры давно должны были умереть." },
        { id: "day05_miniboss", day: 5, file: "assets/story/day05_01_miniboss_wall.webp", title: "Мини-босс у стены", text: "Первый тяжёлый мутант дошёл почти до линии обороны. После него стало ясно: завод учится на каждой нашей победе." },
        { id: "day05_victory", day: 5, file: "assets/story/day05_02_hard_victory.webp", title: "Тяжёлая победа", text: "Пятый день закончился не победным криком, а молчанием. Люди считают патроны, ремонтники варят сталь, рация снова зовёт." },
        { id: "day06", day: 6, file: "assets/story/day06.webp", title: "День 6", text: "На горизонте вспыхнули новые пожары. Сектор 17 стал маяком, и теперь к нему идут все, кто боится тишины." },
        { id: "day07", day: 7, file: "assets/story/day07.webp", title: "День 7", text: "Орда нашла мосты через провалы. Если они дойдут до стен плотной массой, одной колючки уже не хватит." },
        { id: "day08", day: 8, file: "assets/story/day08.webp", title: "День 8", text: "Турели перегреваются быстрее, чем остывают стволы. Командование разрешило стрелять до красного металла." },
        { id: "day09", day: 9, file: "assets/story/day09.webp", title: "День 9", text: "Склад снабжения найден, но вокруг него уже бродят твари. Всё, что удастся вынести, может решить следующую ночь." },
        { id: "day10", day: 10, file: "assets/story/day10.webp", title: "День 10", text: "Десятая ночь показала цену связи. Каждый прожектор, каждый солдат и каждый патрон теперь работают на расшифровку координат." },
        { id: "day15", day: 15, file: "assets/story/day15.webp", title: "День 15", text: "Станция держится дольше, чем кто-либо ожидал. В эфире появились новые позывные: значит, мы не последние." },
        { id: "day20", day: 20, file: "assets/story/day20.webp", title: "День 20", text: "Сигнал спасения стал чище. Где-то за городом есть путь, но завод под руинами тоже слышит каждую нашу передачу." },
        { id: "day25", day: 25, file: "assets/story/day25.webp", title: "День 25", text: "Стена покрыта следами ремонтов, ожогов и ударов. Сектор 17 уже не просто база. Это доказательство, что люди ещё сопротивляются." },
        { id: "day30", day: 30, file: "assets/story/day30.webp", title: "День 30", text: "Тридцатый день открыл полные координаты. Но выбор тяжелее, чем казалось: уйти к сигналу или остаться маяком для остальных." },
        { id: "after30", day: 31, file: "assets/story/after30.webp", title: "После 30 дня", text: "Осада не закончилась. Теперь каждая новая ночь — это не путь к финалу, а проверка, сколько ещё сможет прожить Сектор 17." }
      ]
    };
    const VIEW_SAFE_PADDING = 10;
    const TUNING = { supplyInterval: 120, passiveIncome: 1.2, leaderboardTop: 20, leaderboardEnabled: true };
    const RAID_CONFIG = Object.freeze({
      ammoCapacity: 10000,
      startingAmmo: 9000,
      ammoCapacityPerDay: 1300,
      lowAmmoRatio: .25,
      carriedRatio: .25,
      purchaseRatio: .20,
      purchaseCost: 220,
      roadDuration: 60,
      searchDuration: 30,
      vehicleHp: 1000,
      maneuverCooldown: 34,
      maneuverDamageRatio: .05,
      abductorChance: .20
    });
    let configuredStartingAmmo = RAID_CONFIG.startingAmmo;
    function ammoCapacityForWave(wave) {
      const day = onslaughtNumber(Math.max(1, wave));
      const endlessDays = Math.max(0, day - 30);
      return RAID_CONFIG.ammoCapacity + RAID_CONFIG.ammoCapacityPerDay * (day - 1) + 10 * endlessDays * endlessDays;
    }
    function ammoSupplyBasisForWave(wave) {
      // Buying, raid rewards and raid offers follow the day's baseline,
      // independently of the storage-capacity upgrade.
      return ammoCapacityForWave(wave);
    }
    function effectiveAmmoCapacityForWave(wave) {
      return Math.round(ammoCapacityForWave(wave) * (1 + moduleLevel("ammoStorage") * .05));
    }

    // STATE
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");
    const bgCanvas = document.createElement("canvas");
    const bgCtx = bgCanvas.getContext("2d");
    let assetsDirty = true;
    const images = {
      background: loadImage("assets/background.webp", true),
      road: loadImage("assets/road.webp", true),
      base: loadImage("assets/base.webp", true),
      decoy: loadImage("assets/decoy.webp"),
      grenade: loadImage("assets/grenade.webp"),
      cassetteGrenade: loadImage("assets/cassette_grenade.webp"),
      grenadeExplosion: loadImage("assets/grenade_explosion.webp"),
      cassetteExplosion: loadImage("assets/cassette_explosion.webp"),
      emergencyGateExplosion: loadImage("assets/emergency_gate_explosion.webp"),
      fighter: loadImage("assets/fighter.webp"),
      bomb: loadImage("assets/bomb.webp"),
      airstrikeExplosion: loadImage("assets/airstrike_explosion.webp"),
      wallMachine: loadImage("assets/wall_machine_turret.webp"),
      wallTesla: loadImage("assets/wall_tesla_turret.webp"),
      legendaryMinigunBody: loadImage("assets/legendary_minigun_body.webp"),
      legendaryMinigunBarrel: loadImage("assets/legendary_minigun_barrel.webp"),
      legendaryMortar: loadImage("assets/legendary_mortar.webp"),
      legendaryMortarShell: loadImage("assets/legendary_mortar_shell.webp"),
      legendaryTesla: loadImage("assets/legendary_tesla.webp"),
      barbedWire: loadImage("assets/barbed_wire.webp"),
      raidTruck: loadImage("assets/raid/convoy_body.webp"),
      raidWheel: loadImage("assets/raid/convoy_wheel.webp"),
      raiderBuggy: loadImage("assets/enemies/raider_buggy.webp"),
      raiderPickup: loadImage("assets/enemies/raider_pickup.webp"),
      raiderRam: loadImage("assets/enemies/raider_ram.webp"),
      raiderTransport: loadImage("assets/enemies/raider_transport.webp"),
      raiderKamikazeRun: loadImage("assets/enemies/raider_kamikaze_run.webp"),
      raidRegion1: loadImage("assets/raid/region_1.webp"),
      raidRegion2: loadImage("assets/raid/region_2.webp"),
      raidRegion3: loadImage("assets/raid/region_3.webp"),
      raidForegroundBarrier: loadImage("assets/raid/foreground_barrier.webp"),
      raidForegroundBush: loadImage("assets/raid/foreground_bush.webp"),
      raidForegroundRubble: loadImage("assets/raid/foreground_rubble.webp"),
      raidForegroundSign: loadImage("assets/raid/foreground_sign.webp"),
      raidGasStation: loadImage("assets/raid/gas_station.webp"),
      raidAbductorClean01: loadImage("assets/raid/flying_mutant_clean_01.webp"),
      raidAbductorClean02: loadImage("assets/raid/flying_mutant_clean_02.webp"),
      raidAbductorClean03: loadImage("assets/raid/flying_mutant_clean_03.webp"),
      raidAbductorClean04: loadImage("assets/raid/flying_mutant_clean_04.webp"),
      raidAbductorClean05: loadImage("assets/raid/flying_mutant_clean_05.webp"),
      raidAbductorClean06: loadImage("assets/raid/flying_mutant_clean_06.webp"),
      raidAbductorClean07: loadImage("assets/raid/flying_mutant_clean_07.webp"),
      raidAbductorClean08: loadImage("assets/raid/flying_mutant_clean_08.webp"),
      raidAbductorCarryClean01: loadImage("assets/raid/flying_mutant_carry_clean_01.webp"),
      raidAbductorCarryClean02: loadImage("assets/raid/flying_mutant_carry_clean_02.webp"),
      raidAbductorCarryClean03: loadImage("assets/raid/flying_mutant_carry_clean_03.webp"),
      raidAbductorCarryClean04: loadImage("assets/raid/flying_mutant_carry_clean_04.webp"),
      raidAbductorCarryClean05: loadImage("assets/raid/flying_mutant_carry_clean_05.webp"),
      raidAbductorCarryClean06: loadImage("assets/raid/flying_mutant_carry_clean_06.webp"),
      raidAbductorCarryClean07: loadImage("assets/raid/flying_mutant_carry_clean_07.webp"),
      raidAbductorCarryClean08: loadImage("assets/raid/flying_mutant_carry_clean_08.webp"),
      raidCaptiveScavenger: loadImage("assets/raid/fighter_scavenger_captive.webp"),
      raidCaptiveRifleman: loadImage("assets/raid/fighter_rifleman_captive.webp"),
      raidCaptiveGunner: loadImage("assets/raid/fighter_gunner_captive.webp"),
      raidFighterGunner: loadImage("assets/raid/fighter_gunner.webp"),
      raidFighterRiflewoman: loadImage("assets/raid/fighter_riflewoman.webp"),
      raidFighterHood: loadImage("assets/raid/fighter_hood.webp")
    };
    const sounds = {
      scavenger: loadSound("assets/audio/scavenger.mp3", .15),
      rifleman: loadSound("assets/audio/rifleman.mp3", .15),
      gunner: loadSound("assets/audio/gunner.mp3", .15),
      reloadScavenger: loadSound("assets/audio/reload_scavenger.mp3", .24),
      reloadRifleman: loadSound("assets/audio/reload_rifleman.mp3", .23),
      reloadGunner: loadSound("assets/audio/reload_gunner.mp3", .22),
      fighterFlyby: loadSound("assets/audio/fighter_flyby.mp3", .34),
      explosionBig: loadSound("assets/audio/explosion_big.mp3", .36),
      emergencyExplosion: loadSound("assets/audio/emergency_gate_explosion.mp3", .48),
      explosionCassette: loadSound("assets/audio/explosion_cassette.mp3", .30),
      ambience: loadSound("assets/audio/battlefield_ambience.mp3", .10, true),
      monsters: loadSound("assets/audio/monster_ambience.mp3", .15, true)
    };
    const soundGate = { scavenger: 0, rifleman: 0, gunner: 0 };
    const soundDelay = { scavenger: .18, rifleman: .16, gunner: .55 };
    let audioUnlocked = false;
    let gameAudioCtx = null;
    let gameAudioMasterGain = null;
    let pageAudioMuted = !!document.hidden;
    let pageWindowBlurred = false;
    let pageAudioPauseTimer = 0;
    const activeSoundClips = [];
    const runnerAnimations = [
      loadSpriteFrames("assets/sprites/runner_walk/runner_walk_", 16),
      loadSpriteFrames("assets/sprites/runner_walk_injured/runner_walk_", 16),
      loadSpriteFrames("assets/sprites/runner_walk_injured_alt/runner_walk_", 16)
    ];
    const runnerAttackFrames = loadSpriteFrames("assets/sprites/runner_attack/runner_walk_", 16);
    const runnerDeathFrames = loadSpriteFrames("assets/sprites/runner_death/runner_walk_", 16);
    const raiderAnimations = [
      loadSpriteFrames("assets/sprites/raider_walk_1/runner_walk_", 16),
      loadSpriteFrames("assets/sprites/raider_walk_2/runner_walk_", 16),
      loadSpriteFrames("assets/sprites/raider_walk_3/runner_walk_", 16)
    ];
    const raiderAttackFrames = loadSpriteFrames("assets/sprites/raider_attack/runner_walk_", 16);
    const raiderDeathFrames = loadSpriteFrames("assets/sprites/raider_death/runner_walk_", 16);
    const tankAnimations = [
      loadSpriteFrames("assets/sprites/tank_walk_1/runner_walk_", 16),
      loadSpriteFrames("assets/sprites/tank_walk_2/runner_walk_", 16)
    ];
    const tankAttackFrames = loadSpriteFrames("assets/sprites/tank_attack/runner_walk_", 16);
    const tankDeathFrames = loadSpriteFrames("assets/sprites/tank_death/runner_walk_", 16);
    const minibossAnimations = [
      loadSpriteFrames("assets/sprites/miniboss_walk/runner_walk_", 16)
    ];
    const minibossAttackFrames = loadSpriteFrames("assets/sprites/miniboss_attack/runner_walk_", 16);
    const minibossDeathFrames = loadSpriteFrames("assets/sprites/miniboss_death/runner_walk_", 16);
    const bossAnimations = [
      loadSpriteFrames("assets/sprites/boss_walk/runner_walk_", 16)
    ];
    const bossAttackFrames = loadSpriteFrames("assets/sprites/boss_attack/runner_walk_", 16);
    const bossDeathFrames = loadSpriteFrames("assets/sprites/boss_death/runner_walk_", 16);
    const unitScavengerFrames = loadSpriteFrames("assets/sprites/unit_scavenger_v2/runner_walk_", 1);
    const unitRiflemanFrames = loadSpriteFrames("assets/sprites/unit_rifleman_v2/runner_walk_", 1);
    const unitGunnerFrames = loadSpriteFrames("assets/sprites/unit_gunner_v2/runner_walk_", 1);
    const spriteFrameSets = [
      ...runnerAnimations, runnerAttackFrames, runnerDeathFrames,
      ...raiderAnimations, raiderAttackFrames, raiderDeathFrames,
      ...tankAnimations, tankAttackFrames, tankDeathFrames,
      ...minibossAnimations, minibossAttackFrames, minibossDeathFrames,
      ...bossAnimations, bossAttackFrames, bossDeathFrames,
      unitScavengerFrames, unitRiflemanFrames, unitGunnerFrames
    ];
    const ui = {
      viewport: document.getElementById("game-viewport"),
      stage: document.getElementById("game-stage"),
      hpText: document.getElementById("hpText"),
      hpBar: document.getElementById("hpBar"),
      actionPanel: document.getElementById("actionPanel"),
      tutorialLayer: document.getElementById("tutorialLayer"),
      tutorialHole: document.getElementById("tutorialHole"),
      tutorialArrow: document.getElementById("tutorialArrow"),
      tutorialTip: document.getElementById("tutorialTip"),
      speedBtn: document.getElementById("speedBtn"),
      commandBtn: document.getElementById("commandBtn"),
      bottom: document.querySelector(".bottom"),
      unitSummary: document.getElementById("unitSummary"),
      storeSummary: document.getElementById("storeSummary"),
      baseSummary: document.getElementById("baseSummary"),
      objectMenu: document.getElementById("objectMenu"),
      waveText: document.getElementById("waveText"),
      waveProg: document.getElementById("waveProg"),
      scrapText: document.getElementById("scrapText"),
      bestText: document.getElementById("bestText"),
      ammoReservePanel: document.getElementById("ammoReservePanel"),
      ammoReserveText: document.getElementById("ammoReserveText"),
      ammoReserveBar: document.getElementById("ammoReserveBar"),
      buyAmmoBtn: document.getElementById("buyAmmoBtn"),
      raidHud: document.getElementById("raidHud"),
      raidPhaseLabel: document.getElementById("raidPhaseLabel"),
      raidTimerText: document.getElementById("raidTimerText"),
      raidHealthText: document.getElementById("raidHealthText"),
      raidHealthBar: document.getElementById("raidHealthBar"),
      raidAmmoText: document.getElementById("raidAmmoText"),
      raidSpeedText: document.getElementById("raidSpeedText"),
      raidSearchBar: document.getElementById("raidSearchBar"),
      raidMessage: document.getElementById("raidMessage"),
      raidManeuverBtn: document.getElementById("raidManeuverBtn"),
      raidAbductionTestBtn: document.getElementById("raidAbductionTestBtn"),
      spriteCalibrator: document.getElementById("spriteCalibrator"),
      spriteCalibratorCanvas: document.getElementById("spriteCalibratorCanvas"),
      spriteCalibratorClose: document.getElementById("spriteCalibratorClose"),
      spriteCalibratorMode: document.getElementById("spriteCalibratorMode"),
      spriteCalibratorPrevious: document.getElementById("spriteCalibratorPrevious"),
      spriteCalibratorNext: document.getElementById("spriteCalibratorNext"),
      spriteCalibratorTarget: document.getElementById("spriteCalibratorTarget"),
      spriteCalibratorCoordinates: document.getElementById("spriteCalibratorCoordinates"),
      spriteCalibratorHelp: document.getElementById("spriteCalibratorHelp"),
      spriteCalibratorDirection: document.getElementById("spriteCalibratorDirection"),
      spriteCalibratorTest: document.getElementById("spriteCalibratorTest"),
      spriteCalibratorSize: document.getElementById("spriteCalibratorSize"),
      spriteCalibratorSizeText: document.getElementById("spriteCalibratorSizeText"),
      spriteCalibratorSizeDown: document.getElementById("spriteCalibratorSizeDown"),
      spriteCalibratorSizeUp: document.getElementById("spriteCalibratorSizeUp"),
      spriteCalibratorReset: document.getElementById("spriteCalibratorReset"),
      spriteCalibratorJson: document.getElementById("spriteCalibratorJson"),
      spriteCalibratorSave: document.getElementById("spriteCalibratorSave"),
      spriteCalibratorCopy: document.getElementById("spriteCalibratorCopy"),
      spriteCalibratorDownload: document.getElementById("spriteCalibratorDownload"),
      raidOfferModal: document.getElementById("raidOfferModal"),
      raidAcceptBtn: document.getElementById("raidAcceptBtn"),
      raidDeclineBtn: document.getElementById("raidDeclineBtn"),
      raidDefeatModal: document.getElementById("raidDefeatModal"),
      raidReviveBtn: document.getElementById("raidReviveBtn"),
      raidSurrenderBtn: document.getElementById("raidSurrenderBtn"),
      raidConfirmModal: document.getElementById("raidConfirmModal"),
      raidConfirmYes: document.getElementById("raidConfirmYes"),
      raidConfirmNo: document.getElementById("raidConfirmNo"),
      modal: document.getElementById("modal"),
      endTitle: document.getElementById("endTitle"),
      endText: document.getElementById("endText"),
      banner: document.getElementById("banner"),
      megaWarning: document.getElementById("megaWarning"),
      megaThreatBtn: document.getElementById("megaThreatBtn"),
      megaThreatTime: document.getElementById("megaThreatTime"),
      megaModal: document.getElementById("megaModal"),
      megaAcceptBtn: document.getElementById("megaAcceptBtn"),
      megaDeclineBtn: document.getElementById("megaDeclineBtn"),
      crisisAirTopBtn: document.getElementById("crisisAirTopBtn"),
      hordeThreatBtn: document.getElementById("hordeThreatBtn"),
      hordeThreatTime: document.getElementById("hordeThreatTime"),
      hordeModal: document.getElementById("hordeModal"),
      hordeRewardCard: document.getElementById("hordeRewardCard"),
      hordeRewardKicker: document.getElementById("hordeRewardKicker"),
      hordeRewardIcon: document.getElementById("hordeRewardIcon"),
      hordeRewardName: document.getElementById("hordeRewardName"),
      hordeRewardDesc: document.getElementById("hordeRewardDesc"),
      hordeRewardTime: document.getElementById("hordeRewardTime"),
      hordeRewardHud: document.getElementById("hordeRewardHud"),
      hordeAcceptBtn: document.getElementById("hordeAcceptBtn"),
      hordeDeclineBtn: document.getElementById("hordeDeclineBtn"),
      emergencyRescueModal: document.getElementById("emergencyRescueModal"),
      emergencyRescueAdBtn: document.getElementById("emergencyRescueAdBtn"),
      emergencyRescueSurrenderBtn: document.getElementById("emergencyRescueSurrenderBtn"),
      hordeTimer: document.getElementById("hordeTimer"),
      hordeTimerLabel: document.getElementById("hordeTimerLabel"),
      hordeTimerText: document.getElementById("hordeTimerText"),
      placePanel: null,
      placeOutput: null,
      unitEditorPanel: document.getElementById("unitEditorPanel"),
      unitEditorClose: document.getElementById("unitEditorClose"),
      unitEditorKind: document.getElementById("unitEditorKind"),
      unitEditorSlot: document.getElementById("unitEditorSlot"),
      unitEditorX: document.getElementById("unitEditorX"),
      unitEditorY: document.getElementById("unitEditorY"),
      unitEditorSize: document.getElementById("unitEditorSize"),
      unitEditorSave: document.getElementById("unitEditorSave"),
      unitEditorExport: document.getElementById("unitEditorExport"),
      unitEditorReset: document.getElementById("unitEditorReset"),
      unitEditorHint: document.getElementById("unitEditorHint"),
      unitEditorStatus: document.getElementById("unitEditorStatus"),
      pauseBtn: document.getElementById("pauseBtn"),
      finishRunBtn: document.getElementById("finishRunBtn"),
      repairBtn: document.getElementById("repairBtn"),
      loadingScreen: document.getElementById("loadingScreen"),
      startMenu: document.getElementById("startMenu"),
      updateNotice: document.getElementById("updateNotice"),
      leaderboardWidget: document.getElementById("leaderboardWidget"),
      leaderboardTitle: document.getElementById("leaderboardTitle"),
      leaderboardStatus: document.getElementById("leaderboardStatus"),
      leaderboardScroll: document.getElementById("leaderboardScroll"),
      leaderboardList: document.getElementById("leaderboardList"),
      leaderboardMine: document.getElementById("leaderboardMine"),
      startRun: document.getElementById("startRun"),
      continueRun: document.getElementById("continueRun"),
      continueInfo: document.getElementById("continueInfo"),
      langBtn: document.getElementById("langBtn"),
      helpBtn: document.getElementById("helpBtn"),
      ourGamesBtn: document.getElementById("ourGamesBtn"),
      ourGamesModal: document.getElementById("ourGamesModal"),
      ourGamesClose: document.getElementById("ourGamesClose"),
      ourGamesStatus: document.getElementById("ourGamesStatus"),
      ourGamesGrid: document.getElementById("ourGamesGrid"),
      ourGamesDeveloper: document.getElementById("ourGamesDeveloper"),
      bonusBtn: document.getElementById("bonusBtn"),
      bonusModal: document.getElementById("bonusModal"),
      bonusClose: document.getElementById("bonusClose"),
      bonusCatalogBtn: document.getElementById("bonusCatalogBtn"),
      bonusCatalog: document.getElementById("bonusCatalog"),
      bonusCatalogGrid: document.getElementById("bonusCatalogGrid"),
      bonusBody: document.getElementById("bonusBody"),
      bonusVipNote: document.getElementById("bonusVipNote"),
      bonusStatus: document.getElementById("bonusStatus"),
      bonusFreeBtn: document.getElementById("bonusFreeBtn"),
      bonusAdBtn: document.getElementById("bonusAdBtn"),
      bonusBoostBtn: document.getElementById("bonusBoostBtn"),
      helpModal: document.getElementById("helpModal"),
      helpClose: document.getElementById("helpClose"),
      archiveRadioTab: document.getElementById("archiveRadioTab"),
      archiveWeaponTab: document.getElementById("archiveWeaponTab"),
      archiveContent: document.getElementById("archiveContent"),
      toMenu: document.getElementById("toMenu"),
      modulesBtn: document.getElementById("modulesBtn"),
      storyBtn: document.getElementById("storyBtn"),
      metaModal: document.getElementById("metaModal"),
      metaTitle: document.getElementById("metaTitle"),
      metaText: document.getElementById("metaText"),
      metaModuleTabs: document.getElementById("metaModuleTabs"),
      metaList: document.getElementById("metaList"),
      metaClose: document.getElementById("metaClose"),
      metaModulesCounter: document.getElementById("metaModulesCounter"),
      legendaryModal: document.getElementById("legendaryModal"),
      legendaryArt: document.getElementById("legendaryArt"),
      legendaryName: document.getElementById("legendaryName"),
      legendaryRarity: document.getElementById("legendaryRarity"),
      legendaryDesc: document.getElementById("legendaryDesc"),
      legendaryEffect: document.getElementById("legendaryEffect"),
      legendaryClose: document.getElementById("legendaryClose"),
      artifactModal: document.getElementById("artifactModal"),
      artifactTitle: document.getElementById("artifactTitle"),
      artifactRarity: document.getElementById("artifactRarity"),
      artifactImage: document.getElementById("artifactImage"),
      artifactDesc: document.getElementById("artifactDesc"),
      artifactClose: document.getElementById("artifactClose"),
      runStats: document.getElementById("runStats"),
      reviveAdBtn: document.getElementById("reviveAdBtn"),
      reviveStockBtn: document.getElementById("reviveStockBtn"),
      doubleRewardAdBtn: document.getElementById("doubleRewardAdBtn"),
      resultRewardActions: document.getElementById("resultRewardActions"),
      storySignalBtn: document.getElementById("storySignalBtn"),
      dailyBtn: document.getElementById("dailyBtn"),
      dailyAdBtn: document.getElementById("dailyAdBtn"),
      storyOverlay: document.getElementById("storyOverlay"),
      storyImage: document.getElementById("storyImage"),
      storyKicker: document.getElementById("storyKicker"),
      storyTitle: document.getElementById("storyTitle"),
      storyText: document.getElementById("storyText"),
      storyNext: document.getElementById("storyNext"),
      storyBack: document.getElementById("storyBack"),
      storyPrev: document.getElementById("storyPrev"),
      storyNextSide: document.getElementById("storyNextSide"),
      quickConsumables: document.getElementById("quickConsumables"),
      bonusCombatTimer: document.getElementById("bonusCombatTimer"),
      bonusCombatTime: document.getElementById("bonusCombatTime"),
      bonusCombatCount: document.getElementById("bonusCombatCount"),
      quickGrenadeBtn: document.getElementById("quickGrenadeBtn"),
      quickCassetteBtn: document.getElementById("quickCassetteBtn"),
      quickAirstrikeBtn: document.getElementById("quickAirstrikeBtn"),
      quickDecoyBtn: document.getElementById("quickDecoyBtn"),
      quickRepairBaseBtn: document.getElementById("quickRepairBaseBtn"),
      quickRepairWireBtn: document.getElementById("quickRepairWireBtn"),
      supplyReadyBtn: document.getElementById("supplyReadyBtn"),
      toast: document.getElementById("toast"),
      shopBtn: document.getElementById("shopBtn"),
      shopModal: document.getElementById("shopModal"),
      shopModalTitle: document.getElementById("shopModalTitle"),
      shopClose: document.getElementById("shopClose"),
      shopList: document.getElementById("shopList")
    };
    function setButtonMainText(button, text) {
      if (!button) return;
      const label = button.querySelector("span");
      if (label) label.textContent = text;
      else button.firstChild.nodeValue = text;
    }
    function setPauseButtonText() {
      setButtonMainText(ui.pauseBtn, game && game.paused ? t("common.resume") : t("common.pause"));
      if (ui.ammoReservePanel) ui.ammoReservePanel.hidden = !(game && game.started && !game.inMenu && !game.over);
      if (ui.finishRunBtn) {
        const visible = !!(game && game.started && !game.inMenu && !game.over);
        ui.finishRunBtn.style.display = visible ? "block" : "none";
      }
    }
    ui.scrapText.parentElement.firstChild.nodeValue = t("resources.money").toUpperCase() + " ";
    let activeTab = "root";
    const PLACEMENT_VERSION = 6;
    const HEAT_BAR_LAYOUT_VERSION = 1;
    const RUN_SAVE_VERSION = 1;
    // Для будущих правок: один флаг возвращает F6/F7 и тестовые инструменты.
    const DEV_TOOLS_ENABLED = false;
    // F2 доступна только в локальной сборке; в опубликованной игре не активируется.
    const VEHICLE_TEST_ENABLED = location.protocol === "file:";
    let vehicleTestActive = false;
    let vehicleTestIndex = -1;
    let vehicleTestSaveSnapshot = null;
    const UNIT_EDITOR_ENABLED = DEV_TOOLS_ENABLED;
    const CLOUD_SAVE_KEY = "postapocDefenseSaveV2";
    const CLOUD_SAVE_VERSION = 1;
    const UPDATE_NOTICE_VERSION = "2.0";
    const UPDATE_NOTICE_DURATION_MS = 24 * 60 * 60 * 1000;
    const BONUS_DURATION = 15 * 60;
    const HORDE_SEGMENT_SECONDS = 5 * 60;
    const HORDE_ENEMY_LIMIT = 32;
    const HORDE_REWARDS = Object.freeze([
      { id: "ammo", icon: "∞" }, { id: "bastion", icon: "⬡" },
      { id: "burst", icon: "✦" }, { id: "cooling", icon: "❄" }, { id: "pulse", icon: "ϟ" }
    ]);
    const BONUS_FREE_COOLDOWN = 24 * 60 * 60 * 1000;
    const BONUS_RARITIES = Object.freeze({ standard: .79, medium: .20, legendary: .01 });
    const BONUS_BOOST_CHANCES = Object.freeze([.5, .75, 1]);
    const BONUS_CHANNELS = Object.freeze({
      combat: {
        standard: ["combat_damage_standard", "combat_rate_standard"],
        medium: ["combat_damage_medium", "combat_rate_medium"],
        legendary: ["combat_damage_legendary", "combat_rate_legendary"]
      },
      resources: {
        standard: ["money_standard", "spares_standard", "modules_standard"],
        medium: ["money_medium", "spares_medium", "modules_medium"],
        legendary: ["money_legendary", "spares_legendary", "modules_legendary"]
      },
      tactics: {
        standard: ["base_hp_standard", "wire_hp_standard", "turret_damage_standard"],
        medium: ["base_hp_medium", "wire_hp_medium", "turret_damage_medium", "armor_medium"],
        legendary: ["base_hp_legendary", "wire_hp_legendary", "shield_legendary"]
      }
    });
    const BONUS_EFFECT_IDS = Object.values(BONUS_CHANNELS).flatMap(pool => Object.values(pool).flat());
    const BONUS_LEGACY_IDS = Object.freeze({ combat_damage: "combat_damage_standard", combat_rate: "combat_rate_standard", resources_cash: "money_standard", resources_income: "money_medium", tactics_turret: "turret_damage_standard", tactics_armor: "armor_medium" });
    const BONUS_SPARE_GRANTS = Object.freeze({ spares_standard: 10, spares_medium: 30, spares_legendary: 100 });
    const BONUS_MODULE_GRANTS = Object.freeze({ modules_standard: 3, modules_medium: 8, modules_legendary: 20 });
    const UNIT_SPRITE_DEFAULTS = { starter1: 102, starter2: 102, scavenger: 102, rifleman: 92, gunner: 98 };
    const placement = loadPlacement();
    let placementDrag = null;
    const unitEditor = {
      active: false,
      kind: "starter1",
      index: 0,
      mode: "unit",
      drag: null,
      previousPaused: false,
      startMenuVisibility: ""
    };
    const RAID_FIGHTER_CALIBRATION_KEY = "postapoc-defense-raid-fighters-v6";
    const RAID_FIGHTER_DEFAULTS = Object.freeze({
      scavenger: Object.freeze({ muzzle:Object.freeze({ x:.208978,y:.210074 }),flashScale:.6 }),
      rifleman: Object.freeze({ muzzle:Object.freeze({ x:.094132,y:.221808 }),flashScale:.6 }),
      gunner: Object.freeze({ muzzle:Object.freeze({ x:.173082,y:.204208 }),flashScale:.6 })
    });
    const RAID_ENEMY_AIM_DEFAULTS = Object.freeze({
      runner:Object.freeze({ aim:Object.freeze({ x:.561017,y:.303011 }) }),
      raider:Object.freeze({ aim:Object.freeze({ x:.505803,y:.317312 }) }),
      tank:Object.freeze({ aim:Object.freeze({ x:.557862,y:.319354 }) }),
      miniboss:Object.freeze({ aim:Object.freeze({ x:.513691,y:.278496 }) }),
      boss:Object.freeze({ aim:Object.freeze({ x:.50,y:.29 }) })
    });
    const RAID_AERIAL_FLIGHT_FRAMES = Object.freeze([
      "raidAbductorClean01","raidAbductorClean02","raidAbductorClean03","raidAbductorClean04",
      "raidAbductorClean05","raidAbductorClean06","raidAbductorClean07","raidAbductorClean08"
    ].map(asset=>Object.freeze({asset,anchorX:.5,anchorY:.5,gripX:.59,gripY:.82,headX:.17,headY:.44})));
    const RAID_AERIAL_CARRY_FRAMES = Object.freeze([
      "raidAbductorCarryClean01","raidAbductorCarryClean02","raidAbductorCarryClean03","raidAbductorCarryClean04",
      "raidAbductorCarryClean05","raidAbductorCarryClean06","raidAbductorCarryClean07","raidAbductorCarryClean08"
    ].map(asset=>Object.freeze({asset,anchorX:.5,anchorY:.5,gripX:.5,gripY:.89,headX:.17,headY:.45})));
    const raidFighterCalibration = loadRaidFighterCalibration();
    const spriteCalibrator = { active:false,mode:"fighters",index:0,facingLeft:true,dragging:false,previousPaused:false,previewRect:null,testStartedAt:-Infinity,animationFrame:0,saved:false };
    const save = loadSave();
    const cloudSaveSync = {
      ready: false,
      loading: false,
      applying: false,
      dirty: false,
      timer: 0,
      activePromise: null,
      pendingFlush: false,
      lastSentAt: 0
    };
    normalizeLegendaryItems(save);
    const LEADERBOARD_FIELDS = Object.freeze({
      bestwave: "bestWave",
      bestday: "bestDay",
      totalkills: "totalKills",
      horderecord: "hordeRecord"
    });
    const LEADERBOARD_CONFIG = Object.freeze({
      bestwave: { titleKey: "leaderboard.wave_title", labelKey: "leaderboard.wave", minimum: 1 },
      bestday: { titleKey: "leaderboard.day_title", labelKey: "leaderboard.day", minimum: 1 },
      totalkills: { titleKey: "leaderboard.kills_title", labelKey: "leaderboard.kills", minimum: 0 },
      horderecord: { titleKey: "leaderboard.horde_title", labelKey: "leaderboard.horde", minimum: 0 }
    });
    const leaderboardSync = createLeaderboardSyncState(save);
    const leaderboardWidgetState = {
      activeName: "bestwave",
      requestId: 0,
      refreshTimer: 0,
      cache: Object.create(null)
    };
    let ourGamesRequestId = 0;
    const OUR_GAMES_FALLBACK_IDS = [513236, 564918];
    if (ui.startMenu && ui.leaderboardWidget) {
      const startCard = ui.startMenu.querySelector(".start-card");
      if (startCard) {
        const syncLeaderboardHeight = () => {
          if (startCard.offsetHeight) ui.startMenu.style.setProperty("--leaderboard-card-height", startCard.offsetHeight + "px");
        };
        if (typeof ResizeObserver !== "undefined") new ResizeObserver(syncLeaderboardHeight).observe(startCard);
        syncLeaderboardHeight();
      }
    }
    persistLocalSave();
    const game = {
      scrap: 160,
      hp: 650,
      maxHp: 650,
      wave: 1,
      kills: 0,
      cleared: 0,
      target: waveTarget(1),
      spawned: 0,
      spawnTimer: 0,
      prepTimer: 2.2,
      started: false,
      inMenu: true,
      timeScale: 1,
      barbedHp: 360,
      barbedMaxHp: 360,
      barbedBroken: false,
      barbedHitFlash: 0,
      event: null,
      eventTimer: 0,
      bannerTimer: 0,
      lastEventWave: -99,
      eventRewardMult: 1,
      eventEnemySpeedMult: 1,
      turretDisabledTimer: 0,
      generatorOverloadTimer: 0,
      commandMode: "nearest",
      focusTimer: 0,
      commandCooldown: 0,
      commandUiTick: 0,
      lastStandTimer: 0,
      conserveTimer: 0,
      supplyTimer: 0,
      supplyInterval: TUNING.supplyInterval,
      supplyReady: false,
      supplyBoost: 0,
      supplyUiTick: 0,
      ammoReserve: configuredStartingAmmo,
      ammoCapacity: effectiveAmmoCapacityForWave(1),
      raidPromptedWave: 0,
      raid: null,
      defenseAbductor: null,
      defenseAbductorDay: 0,
      defenseAbductorWave: 0,
      defenseAbductorSpawnAt: 0,
      prepMax: 0,
      prepTick: 0,
      prepSoundTick: 0,
      spareParts: 0,
      reviveUsed: false,
      runFinalized: false,
      runRecordBase: Math.max(1, Number(save.bestWave) || 1),
      rewardDoubled: false,
      adBonusClaims: {},
      runKills: 0,
      runScrapEarned: 0,
      bestCombo: 0,
      combo: 0,
      comboTimer: 0,
      shieldTimer: 0,
      emergencySupplyUses: 0,
      emergencySupplyNextAt: 0,
      emergencyBaseRescueUsed: false,
      emergencyBaseRescueOffered: false,
      crisisAirOfferUsed: false,
      crisisAirOfferState: "waiting",
      crisisAirOfferDeadline: 0,
      megaOfferState: "hidden",
      megaOfferTimer: 0,
      megaSpawnTimer: 0,
      megaBossActive: false,
      megaBossDone: false,
      megaBossOffered: false,
      megaBossEnemy: null,
      megaProjectiles: [],
      hordeOfferState: "hidden",
      hordeOfferTimer: 0,
      hordeOffered: false,
      hordeDone: false,
      hordeActive: false,
      hordeTimer: 0,
      hordeSpawnTimer: 0,
      hordeKills: 0,
      hordeElapsed: 0,
      hordeSegment: 1,
      hordeContinuePrompt: false,
      hordePrize: null,
      hordeReward: null,
      hordeRewardPulse: 0,
      hordeExitPending: false,
      hordeSnapshot: null,
      specialEventPending: "",
      megaLastOfferWave: -99,
      hordeLastOfferWave: -99,
      specialLastOfferWave: -99,
      megaPity: 0,
      hordePity: 0,
      adActive: false,
      adPausedBefore: false,
      externalPause: false,
      externalPausedBefore: false,
      lastMetaReward: null,
      boosterFanFire: false,
      boosterAcidRounds: false,
      boosterDoubleMoney: false,
      boosterTurretOverload: false,
      wallLvl: 0,
      income: TUNING.passiveIncome,
      nextId: 1,
      over: false,
      win: false,
      paused: false,
      shake: 0,
      time: 0,
      autoSaveTick: 0,
      fps: 0,
      fpsAcc: 0,
      fpsFrames: 0,
      units: [],
      turrets: [],
      enemies: [],
      shots: [],
      particles: [],
      texts: [],
      corpses: [],
      grenades: [],
      grenadeProjectiles: [],
      explosionSprites: [],
      airstrikes: [],
      airstrikeRuns: [],
      airstrikeBombs: [],
      airstrikeExplosions: [],
      decoys: [],
      decoyProjectiles: [],
      grenadeStock: 0,
      cassetteStock: 0,
      airstrikeStock: 0,
      grenadeCooldown: 0,
      cassetteCooldown: 0,
      airstrikeCooldown: 0,
      decoyCooldown: 0,
      decoyStock: 0,
      legendaryCooldowns: { north_minigun: 0, thunder_mortar: 0, rift_tesla_core: 0 },
      legendaryFx: { minigunSpin: 0, minigunBarrel: 0, minigunRecoil: [0, 0], minigunFlash: [0, 0], minigunFlashAngle: [0, 0], minigunAim: 0, minigunAimTarget: 0, minigunBurst: 0, minigunHeat: 0, minigunOverheated: false, minigunSmoke: 0, mortarRecoil: 0, mortarFlash: 0, teslaCharge: 0, teslaFlash: 0 },
      legendaryShells: [],
      legendaryBolts: [],
      legendaryPausedBefore: false,
      grenadeAim: false,
      aimItem: "",
      shotPool: [],
      particlePool: [],
      textPool: [],
      smoke: [],
      uiDirty: true,
      barbedLvl: 0
    };
    const ownerStash = { code: "5552467890", buffer: "", vip: false, arsenal: false };
    function effectiveNoAds() { return !!save.noAds || ownerStash.vip; }
    function normalizeLegendaryItems(data) {
      if (!Array.isArray(data.legendaryItems)) data.legendaryItems = [];
      if (data.legendaryItems.indexOf("mega_core") !== -1 && data.legendaryItems.indexOf("north_minigun") === -1) data.legendaryItems.push("north_minigun");
      data.legendaryItems = data.legendaryItems.filter((id, index, arr) => id !== "mega_core" && arr.indexOf(id) === index);
    }
    let selectedObject = null;
    let storyQueue = [];
    let storyIndex = 0;
    let storyAfterDone = null;
    let storyReturnMode = false;
    let storyOpenedFromResults = false;
    const tutorial = {
      active: false,
      step: "",
      unit: null,
      freeGrenade: false,
      messageTimer: 0,
      targetPoint: null,
      pausedBefore: false
    };
    applyPlacementLayout();

    // SAVE
    function moduleDefaults() {
      const defaults = {};
      Object.keys(CONFIG.modules).forEach(key => { defaults[key] = 0; });
      return defaults;
    }
    function normalizeModules(raw) {
      const normalized = moduleDefaults();
      const source = raw || {};
      Object.keys(CONFIG.modules).forEach(key => {
        const max = CONFIG.modules[key].max || 10;
        const value = Math.floor(Number(source[key]) || 0);
        normalized[key] = Math.max(0, Math.min(max, value));
      });
      return normalized;
    }
    function completedStoryDayForSave(data) {
      const source = data || {};
      const bestWave = Math.max(1, Math.floor(Number(source.bestWave) || 1));
      const completedByWave = Math.floor(bestWave / CONFIG.maxWave);
      const legacyCompleted = Math.max(0, Math.floor(Number(source.storyUnlocked) || 0));
      return Math.min(31, completedByWave > 0 ? completedByWave : legacyCompleted);
    }
    function normalizeStoryProgress(data) {
      const completedDay = completedStoryDayForSave(data);
      const hadSeenList = Array.isArray(data.storySeen);
      const previousImages = uniqueIds(data.storyImages);
      const previousSeen = hadSeenList ? uniqueIds(data.storySeen) : previousImages;
      const availableIds = CONFIG.storyScenes
        .filter(scene => scene.day <= completedDay)
        .map(scene => scene.id);
      const availableSet = new Set(availableIds);
      data.storyUnlocked = completedDay;
      data.storyImages = availableIds;
      data.storySeen = hadSeenList
        ? previousSeen.filter(id => availableSet.has(id))
        : availableIds.slice();
      return data;
    }
    function saveDefaults() {
      return {
          cloudVersion: CLOUD_SAVE_VERSION,
          revision: 0,
          updatedAt: 0,
          bestWave: 1,
          bestDay: 1,
          totalKills: 0,
          hordeRecord: 0,
          metal: 0,
          spareParts: 0,
          wins: 0,
          losses: 0,
          achievements: [],
          parts: 0,
          lastModuleRewardDay: 0,
          lastModuleConsolationDay: 0,
          legendaryItems: [],
          storyUnlocked: 0,
          storyImages: [],
          storySeen: null,
          tutorialCompleted: false,
          raiderIntroSeen: false,
          updateNoticeVersion: "",
          updateNoticeFirstShownAt: 0,
          hints: {},
          dailyStamp: "",
          improvedDailyStamp: "",
          bonusFreeAt: 0,
          bonusAdStamp: "",
          bonusBoostStamp: "",
          bonusBoostStage: 0,
          bonusRemaining: 0,
          bonusDurationVersion: 2,
          bonusEffects: [],
          bonusPending: false,
          bonusShieldUsed: false,
          reviveStock: 0,
          maxDayUnlock: 0,
          modules: moduleDefaults(),
          noAds: false,
          legendaryPurchased: false,
          processedPurchaseTokens: [],
          runSave: null
      };
    }
    function normalizeSaveData(raw) {
        const data = Object.assign(saveDefaults(), raw && typeof raw === "object" ? raw : {});
        if (!Array.isArray(data.achievements)) data.achievements = [];
        if (!Array.isArray(data.legendaryItems)) data.legendaryItems = [];
        if (!Array.isArray(data.processedPurchaseTokens)) data.processedPurchaseTokens = [];
        data.processedPurchaseTokens = uniqueIds(data.processedPurchaseTokens).slice(-120);
        normalizeStoryProgress(data);
        data.hints = Object.assign({}, data.hints || {});
        data.updateNoticeVersion = typeof data.updateNoticeVersion === "string" ? data.updateNoticeVersion : "";
        data.updateNoticeFirstShownAt = Math.max(0, Math.floor(Number(data.updateNoticeFirstShownAt) || 0));
        data.bestWave = Math.max(1, Math.floor(Number(data.bestWave) || 1));
        data.bestDay = Math.max(1, Math.floor(Number(data.bestDay) || 1));
        data.lastModuleRewardDay = Math.max(0, Math.floor(Number(data.lastModuleRewardDay) || 0));
        data.lastModuleConsolationDay = Math.max(0, Math.floor(Number(data.lastModuleConsolationDay) || 0));
        data.totalKills = Math.max(0, Math.floor(Number(data.totalKills) || 0));
        data.hordeRecord = Math.max(0, Math.floor(Number(data.hordeRecord) || 0));
        data.hordeRecordDay = Math.max(0, Math.floor(Number(data.hordeRecordDay) || 0));
        data.hordeRecordKills = Math.max(0, Math.floor(Number(data.hordeRecordKills) || 0));
        data.spareParts = Math.max(0, Math.floor(Number(data.spareParts) || 0));
        data.bonusFreeAt = Math.max(0, Math.floor(Number(data.bonusFreeAt) || 0));
        data.bonusAdStamp = typeof data.bonusAdStamp === "string" ? data.bonusAdStamp : "";
        data.bonusBoostStamp = typeof data.bonusBoostStamp === "string" ? data.bonusBoostStamp : "";
        data.bonusBoostStage = Math.max(0, Math.min(BONUS_BOOST_CHANCES.length, Math.floor(Number(data.bonusBoostStage) || 0)));
        data.bonusRemaining = Math.max(0, Math.min(BONUS_DURATION, Number(data.bonusRemaining) || 0));
        data.bonusEffects = Array.isArray(data.bonusEffects) ? data.bonusEffects.map(id => BONUS_LEGACY_IDS[id] || id).filter(id => BONUS_EFFECT_IDS.includes(id)).slice(0, 3) : [];
        data.bonusPending = !!data.bonusPending;
        data.bonusShieldUsed = !!data.bonusShieldUsed;
        data.raiderIntroSeen = !!data.raiderIntroSeen;
        if (data.bonusRemaining > 0 && data.bonusEffects.length && Number(raw && raw.bonusDurationVersion) !== 2) {
          data.bonusRemaining = data.bonusPending ? BONUS_DURATION : Math.min(BONUS_DURATION, data.bonusRemaining + BONUS_DURATION - 60);
        }
        data.bonusDurationVersion = 2;
        if (data.bonusRemaining <= 0) { data.bonusEffects = []; data.bonusPending = false; data.bonusShieldUsed = false; }
        delete data.schematics;
        delete data.tokens;
        delete data["fu" + "el"];
        delete data["expedi" + "tion"];
        delete data.ownerStashUsed;
        if (data.shopPurchases) {
          if (data.shopPurchases.vip) data.noAds = true;
          if (data.shopPurchases.arsenal) data.legendaryPurchased = true;
          delete data.shopPurchases;
        }
        data.modules = normalizeModules(data.modules);
        data.cloudVersion = CLOUD_SAVE_VERSION;
        data.revision = Math.max(0, Math.floor(Number(data.revision) || 0));
        data.updatedAt = Math.max(0, Math.floor(Number(data.updatedAt) || 0));
        if (!data.runSave || data.runSave.saveVersion !== RUN_SAVE_VERSION) data.runSave = null;
        if (data.runSave && data.runSave.flags) delete data.runSave.flags.ownerModified;
        return data;
    }
    function loadSave() {
      try {
        return normalizeSaveData(JSON.parse(safeStorageGet(CONFIG.saveKey) || "{}"));
      } catch (error) {
        return normalizeSaveData({});
      }
    }
    function leaderboardScoresFromSave(data) {
      const scores = {};
      Object.keys(LEADERBOARD_FIELDS).forEach(name => {
        const field = LEADERBOARD_FIELDS[name];
        const config = LEADERBOARD_CONFIG[name];
        const value = Math.floor(Number(data && data[field]));
        scores[name] = Number.isFinite(value) ? Math.max(config.minimum, value) : config.minimum;
      });
      return scores;
    }
    function createLeaderboardSyncState(data) {
      return {
        observed: leaderboardScoresFromSave(data),
        pending: Object.create(null),
        active: false,
        lastRequestAt: 0
      };
    }
    function syncLeaderboardRecords() {
      try {
        const current = leaderboardScoresFromSave(save);
        Object.keys(current).forEach(name => {
          const previous = leaderboardSync.observed[name] || 0;
          const score = current[name];
          if (score <= previous) return;
          leaderboardSync.observed[name] = score;
          leaderboardSync.pending[name] = Math.max(leaderboardSync.pending[name] || 0, score);
        });
        scheduleLeaderboardDrain();
      } catch (error) {}
    }
    function syncAllLeaderboardRecords() {
      try {
        const current = leaderboardScoresFromSave(save);
        Object.keys(current).forEach(name => {
          leaderboardSync.observed[name] = Math.max(leaderboardSync.observed[name] || 0, current[name]);
          leaderboardSync.pending[name] = Math.max(leaderboardSync.pending[name] || 0, current[name]);
        });
        scheduleLeaderboardDrain();
      } catch (error) {}
    }
    function scheduleLeaderboardDrain() {
      if (leaderboardSync.active || !Object.keys(leaderboardSync.pending).length) return;
      leaderboardSync.active = true;
      Promise.resolve()
        .then(drainLeaderboardScores)
        .catch(() => {})
        .finally(() => {
          leaderboardSync.active = false;
          if (Object.keys(leaderboardSync.pending).length) scheduleLeaderboardDrain();
        });
    }
    async function drainLeaderboardScores() {
      while (Object.keys(leaderboardSync.pending).length) {
        const name = Object.keys(leaderboardSync.pending)[0];
        const score = leaderboardSync.pending[name];
        delete leaderboardSync.pending[name];
        const waitMs = 1050 - (Date.now() - leaderboardSync.lastRequestAt);
        if (waitMs > 0) await new Promise(resolve => setTimeout(resolve, waitMs));
        leaderboardSync.lastRequestAt = Date.now();
        const synchronized = await yandexPlatform.setLeaderboardScore(name, score);
        if (synchronized) scheduleLeaderboardWidgetRefresh(name);
      }
    }
    function persistLocalSave() {
      if (vehicleTestActive) return;
      try {
        safeStorageSet(CONFIG.saveKey, JSON.stringify(save));
      } catch (error) {}
    }
    function saveGame(options) {
      if (vehicleTestActive) return Promise.resolve(false);
      const settings = options && typeof options === "object" ? options : {};
      if (!cloudSaveSync.applying) {
        save.cloudVersion = CLOUD_SAVE_VERSION;
        save.revision = Math.max(0, Math.floor(Number(save.revision) || 0)) + 1;
        save.updatedAt = Date.now();
      }
      persistLocalSave();
      syncLeaderboardRecords();
      if (!cloudSaveSync.ready || cloudSaveSync.applying) {
        if (!cloudSaveSync.ready && !cloudSaveSync.loading && !cloudSaveSync.applying) initializeCloudSave();
        return Promise.resolve(false);
      }
      cloudSaveSync.dirty = true;
      return settings.flush ? flushCloudSave(true) : scheduleCloudSave();
    }
    function cloneSaveObject(value) {
      try { return JSON.parse(JSON.stringify(value || {})); } catch (error) { return {}; }
    }
    function saveProgressWeight(data) {
      const modules = Object.keys(CONFIG.modules).reduce((sum, key) => sum + (Number(data && data.modules && data.modules[key]) || 0), 0);
      return (Number(data && data.bestWave) || 0) * 1000000 +
        modules * 10000 +
        (Number(data && data.wins) || 0) * 1000 +
        (Number(data && data.parts) || 0) * 10 +
        (Number(data && data.metal) || 0);
    }
    function mergeCloudSave(localData, remoteData) {
      const local = normalizeSaveData(cloneSaveObject(localData));
      const remote = normalizeSaveData(cloneSaveObject(remoteData));
      const localStamp = Math.max(0, Number(local.updatedAt) || 0);
      const remoteStamp = Math.max(0, Number(remote.updatedAt) || 0);
      const preferRemote = remoteStamp > localStamp || (remoteStamp === localStamp && saveProgressWeight(remote) > saveProgressWeight(local));
      const merged = normalizeSaveData(cloneSaveObject(preferRemote ? remote : local));
      const maxFields = ["bestWave", "bestDay", "totalKills", "hordeRecord", "hordeRecordDay", "hordeRecordKills", "wins", "losses", "storyUnlocked", "lastModuleRewardDay", "lastModuleConsolationDay"];
      maxFields.forEach(key => { merged[key] = Math.max(Number(local[key]) || 0, Number(remote[key]) || 0); });
      merged.noAds = !!(local.noAds || remote.noAds);
      merged.legendaryPurchased = !!(local.legendaryPurchased || remote.legendaryPurchased);
      merged.tutorialCompleted = !!(local.tutorialCompleted || remote.tutorialCompleted);
      const noticeTimes = [local, remote]
        .filter(source => source.updateNoticeVersion === UPDATE_NOTICE_VERSION && source.updateNoticeFirstShownAt > 0)
        .map(source => source.updateNoticeFirstShownAt);
      if (noticeTimes.length) {
        merged.updateNoticeVersion = UPDATE_NOTICE_VERSION;
        merged.updateNoticeFirstShownAt = Math.min(...noticeTimes);
      }
      merged.achievements = uniqueIds([...(local.achievements || []), ...(remote.achievements || [])]);
      merged.legendaryItems = uniqueIds([...(local.legendaryItems || []), ...(remote.legendaryItems || [])]);
      merged.storySeen = uniqueIds([...(local.storySeen || []), ...(remote.storySeen || [])]);
      merged.processedPurchaseTokens = uniqueIds([...(local.processedPurchaseTokens || []), ...(remote.processedPurchaseTokens || [])]).slice(-120);
      merged.hints = Object.assign({}, local.hints || {}, remote.hints || {});
      Object.keys(CONFIG.modules).forEach(key => {
        merged.modules[key] = Math.max(Number(local.modules && local.modules[key]) || 0, Number(remote.modules && remote.modules[key]) || 0);
      });
      ["dailyStamp", "improvedDailyStamp"].forEach(key => {
        merged[key] = String(local[key] || "") > String(remote[key] || "") ? local[key] : remote[key];
      });
      merged.bonusFreeAt = Math.max(Number(local.bonusFreeAt) || 0, Number(remote.bonusFreeAt) || 0);
      merged.bonusAdStamp = String(local.bonusAdStamp || "") > String(remote.bonusAdStamp || "") ? local.bonusAdStamp : remote.bonusAdStamp;
      merged.bonusBoostStamp = String(local.bonusBoostStamp || "") > String(remote.bonusBoostStamp || "") ? local.bonusBoostStamp : remote.bonusBoostStamp;
      merged.bonusBoostStage = Math.max(local.bonusBoostStamp === merged.bonusBoostStamp ? Number(local.bonusBoostStage) || 0 : 0, remote.bonusBoostStamp === merged.bonusBoostStamp ? Number(remote.bonusBoostStage) || 0 : 0);
      merged.metal = Math.max(Number(local.metal) || 0, Number(remote.metal) || 0);
      merged.parts = Math.max(Number(local.parts) || 0, Number(remote.parts) || 0);
      merged.spareParts = Math.max(Number(local.spareParts) || 0, Number(remote.spareParts) || 0);
      merged.maxDayUnlock = Math.max(Number(local.maxDayUnlock) || 0, Number(remote.maxDayUnlock) || 0);
      merged.reviveStock = Math.max(Number(local.reviveStock) || 0, Number(remote.reviveStock) || 0);
      merged.pendingBoosters = Object.assign({}, remote.pendingBoosters || {}, local.pendingBoosters || {});
      const localRunStamp = Number(local.runSave && local.runSave.savedAt) || 0;
      const remoteRunStamp = Number(remote.runSave && remote.runSave.savedAt) || 0;
      merged.runSave = cloneSaveObject(remoteRunStamp > localRunStamp ? remote.runSave : local.runSave) || null;
      if (!merged.runSave || merged.runSave.saveVersion !== RUN_SAVE_VERSION) merged.runSave = null;
      merged.revision = Math.max(Number(local.revision) || 0, Number(remote.revision) || 0);
      merged.updatedAt = Math.max(localStamp, remoteStamp);
      normalizeStoryProgress(merged);
      normalizeLegendaryItems(merged);
      return merged;
    }
    function replaceLiveSave(data) {
      cloudSaveSync.applying = true;
      try {
        Object.keys(save).forEach(key => { delete save[key]; });
        Object.assign(save, normalizeSaveData(data));
        normalizeLegendaryItems(save);
        persistLocalSave();
      } finally {
        cloudSaveSync.applying = false;
      }
    }
    async function initializeCloudSave() {
      if (cloudSaveSync.ready || cloudSaveSync.loading) return;
      cloudSaveSync.loading = true;
      try {
        const remote = await yandexPlatform.getCloudSave();
        if (remote && typeof remote === "object") {
          const merged = mergeCloudSave(save, remote);
          const remoteSnapshot = JSON.stringify(normalizeSaveData(cloneSaveObject(remote)));
          replaceLiveSave(merged);
          cloudSaveSync.ready = true;
          cloudSaveSync.retryCount = 0;
          if (JSON.stringify(merged) !== remoteSnapshot || !merged.updatedAt) {
            await saveGame({ flush: true });
          }
        } else {
          cloudSaveSync.ready = true;
          cloudSaveSync.retryCount = 0;
          await saveGame({ flush: true });
        }
      } catch (error) {
        cloudSaveSync.ready = false;
        console.warn("[CloudSave] load failed", error);
        if (!yandexPlatform.ysdk) {
          yandexPlatform.initPromise = null;
          yandexPlatform.playerPromise = null;
        }
        scheduleCloudSaveRetry();
      } finally {
        cloudSaveSync.loading = false;
      }
    }
    function scheduleCloudSaveRetry() {
      cloudSaveSync.retryCount = (cloudSaveSync.retryCount || 0) + 1;
      if (cloudSaveSync.retryCount > 12) return;
      clearTimeout(cloudSaveSync.retryTimer);
      const delay = Math.min(60000, 3000 * Math.pow(2, cloudSaveSync.retryCount - 1));
      cloudSaveSync.retryTimer = setTimeout(() => {
        if (!cloudSaveSync.ready && !cloudSaveSync.loading) initializeCloudSave();
      }, delay);
    }
    function tunedNumber(value, min, max, fallback) {
      const n = Number(value);
      if (!Number.isFinite(n)) return fallback;
      return Math.min(max, Math.max(min, n));
    }
    async function applyRemoteFlags() {
      const defaults = {
        boss_base_hp: String(CONFIG.enemies.boss.hp),
        kill_cash_mult: String(CONFIG.killCashMultiplier),
        machine_turret_cost: String(CONFIG.turrets.machine.cost),
        tesla_turret_cost: String(CONFIG.turrets.tesla.cost),
        starting_ammo: String(configuredStartingAmmo),
        supply_interval: String(TUNING.supplyInterval),
        passive_income: String(TUNING.passiveIncome),
        leaderboard_enabled: "1"
      };
      try {
        const flags = await yandexPlatform.getFlags({ defaultFlags: defaults });
        if (!flags || typeof flags !== "object") return;
        CONFIG.enemies.boss.hp = tunedNumber(flags.boss_base_hp, 1500, 15000, CONFIG.enemies.boss.hp);
        CONFIG.killCashMultiplier = tunedNumber(flags.kill_cash_mult, .3, 2, CONFIG.killCashMultiplier);
        CONFIG.turrets.machine.cost = Math.round(tunedNumber(flags.machine_turret_cost, 500, 9900, CONFIG.turrets.machine.cost));
        CONFIG.turrets.tesla.cost = Math.round(tunedNumber(flags.tesla_turret_cost, 500, 9900, CONFIG.turrets.tesla.cost));
        configuredStartingAmmo = Math.round(tunedNumber(flags.starting_ammo, 500, RAID_CONFIG.ammoCapacity, configuredStartingAmmo));
        TUNING.supplyInterval = tunedNumber(flags.supply_interval, 30, 300, TUNING.supplyInterval);
        TUNING.passiveIncome = tunedNumber(flags.passive_income, 0, 10, TUNING.passiveIncome);
        TUNING.leaderboardEnabled = String(flags.leaderboard_enabled) !== "0" && String(flags.leaderboard_enabled).toLowerCase() !== "false";
      } catch (error) {}
    }
    function kickCloudSaveSync() {
      if (!cloudSaveSync.ready) {
        cloudSaveSync.retryCount = 0;
        if (!cloudSaveSync.loading && !cloudSaveSync.applying) initializeCloudSave();
      } else if (cloudSaveSync.dirty) {
        flushCloudSave(false);
      }
    }
    function scheduleCloudSave() {
      cloudSaveSync.dirty = true;
      clearTimeout(cloudSaveSync.timer);
      const requestDelay = Math.max(1400, 3200 - (Date.now() - cloudSaveSync.lastSentAt));
      cloudSaveSync.timer = setTimeout(() => flushCloudSave(false), requestDelay);
      return Promise.resolve(true);
    }
    function flushCloudSave(force) {
      if (!cloudSaveSync.ready) return Promise.resolve(false);
      clearTimeout(cloudSaveSync.timer);
      cloudSaveSync.timer = 0;
      if (cloudSaveSync.activePromise) {
        cloudSaveSync.pendingFlush = cloudSaveSync.pendingFlush || !!force;
        return cloudSaveSync.activePromise.then(() => cloudSaveSync.dirty ? flushCloudSave(cloudSaveSync.pendingFlush || !!force) : true);
      }
      if (!cloudSaveSync.dirty) return Promise.resolve(true);
      const snapshot = cloneSaveObject(save);
      cloudSaveSync.dirty = false;
      cloudSaveSync.pendingFlush = false;
      cloudSaveSync.activePromise = yandexPlatform.setCloudSave(snapshot, !!force)
        .then(() => {
          cloudSaveSync.lastSentAt = Date.now();
          return true;
        })
        .catch(error => {
          cloudSaveSync.dirty = true;
          console.warn("[CloudSave] save failed", error);
          return false;
        })
        .finally(() => {
          cloudSaveSync.activePromise = null;
          if (cloudSaveSync.dirty) scheduleCloudSave();
        });
      return cloudSaveSync.activePromise;
    }
    function leaderboardWidgetVisible() {
      return !!(ui.leaderboardWidget && ui.startMenu && ui.startMenu.style.display === "grid");
    }
    function sdkGameUrl(value) {
      try {
        const raw = String(value || "").trim();
        if (!raw) return "";
        const url = new URL(raw, location.href);
        // SDK mocks may return HTTP test links. Do not discard them.
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
      } catch (error) {
        return "";
      }
    }
    function closeOurGamesModal() {
      ourGamesRequestId++;
      if (ui.ourGamesModal) ui.ourGamesModal.style.display = "none";
    }
    async function getOurGamesCatalog() {
      const catalog = await yandexPlatform.getAllGames().catch(() => null);
      // The mock catalog is authoritative, even when it is empty. Do not
      // replace it with real-game fallback links during moderation checks.
      if (catalog && Array.isArray(catalog.games)) {
        return {
          games: catalog.games.filter(gameInfo =>
            gameInfo && String(gameInfo.appID) !== "534895" && sdkGameUrl(gameInfo.url)),
          developerURL: catalog.developerURL
        };
      }
      const fallback = await Promise.all(OUR_GAMES_FALLBACK_IDS.map(id =>
        yandexPlatform.getGameByID(id).catch(() => null)));
      const available = fallback.filter(result =>
        result && result.game && result.isAvailable !== false && sdkGameUrl(result.game.url))
        .map(result => result.game);
      return fallback.some(Boolean) ? { games: available, developerURL: "" } : null;
    }
    function renderOurGames(data) {
      if (!ui.ourGamesGrid || !ui.ourGamesStatus || !ui.ourGamesDeveloper) return;
      const games = Array.isArray(data && data.games) ? data.games : [];
      const fragment = document.createDocumentFragment();
      games.forEach(gameInfo => {
        const url = sdkGameUrl(gameInfo && gameInfo.url);
        if (!url) return;
        const card = document.createElement("a");
        card.className = "our-game-card";
        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        const cover = document.createElement("div");
        cover.className = "our-game-cover";
        const imageUrl = sdkGameUrl(gameInfo && gameInfo.coverURL) || sdkGameUrl(gameInfo && gameInfo.iconURL);
        if (imageUrl) {
          const image = document.createElement("img");
          image.src = imageUrl;
          image.alt = "";
          image.loading = "lazy";
          image.onerror = () => image.remove();
          cover.appendChild(image);
        }
        const info = document.createElement("div");
        info.className = "our-game-info";
        const title = document.createElement("b");
        title.textContent = gameInfo && gameInfo.title || t("other_games.title");
        const action = document.createElement("span");
        action.textContent = t("other_games.play");
        info.append(title, action);
        card.append(cover, info);
        fragment.appendChild(card);
      });
      ui.ourGamesGrid.replaceChildren(fragment);
      ui.ourGamesStatus.textContent = ui.ourGamesGrid.childElementCount ? "" : t("other_games.empty");
      const developerUrl = sdkGameUrl(data && data.developerURL);
      ui.ourGamesDeveloper.hidden = !developerUrl;
      if (developerUrl) ui.ourGamesDeveloper.href = developerUrl;
      else ui.ourGamesDeveloper.removeAttribute("href");
    }
    function openOurGamesModal() {
      if (!ui.ourGamesModal || !ui.ourGamesStatus || !ui.ourGamesGrid) return;
      const requestId = ++ourGamesRequestId;
      ui.ourGamesModal.style.display = "grid";
      ui.ourGamesGrid.replaceChildren();
      ui.ourGamesStatus.textContent = t("other_games.loading");
      ui.ourGamesDeveloper.hidden = true;
      getOurGamesCatalog().then(data => {
        if (requestId !== ourGamesRequestId) return;
        if (!data) {
          ui.ourGamesStatus.textContent = t("other_games.unavailable");
          return;
        }
        renderOurGames(data);
      }).catch(() => {
        if (requestId === ourGamesRequestId) ui.ourGamesStatus.textContent = t("other_games.error");
      });
    }
    let bonusBusy = false;
    let bonusUiTimer = 0;
    function bonusActive(id) {
      return !save.bonusPending && save.bonusRemaining > 0 && save.bonusEffects.includes(id);
    }
    function bonusFighterDamageMultiplier() {
      return bonusActive("combat_damage_legendary") ? 1.6 : bonusActive("combat_damage_medium") ? 1.3 : bonusActive("combat_damage_standard") ? 1.15 : 1;
    }
    function bonusFighterFireRateMultiplier() {
      return bonusActive("combat_rate_legendary") ? 1.35 : bonusActive("combat_rate_medium") ? 1.25 : bonusActive("combat_rate_standard") ? 1.12 : 1;
    }
    function bonusKillMoneyMultiplier() {
      return bonusActive("money_legendary") ? 2 : bonusActive("money_medium") ? 1.5 : bonusActive("money_standard") ? 1.25 : 1;
    }
    function bonusAllWeaponsDamageMultiplier() {
      return bonusActive("combat_damage_legendary") ? 1.6 : 1;
    }
    function bonusRarity(id) {
      return id && id.endsWith("_legendary") ? "legendary" : id && id.endsWith("_medium") ? "medium" : "standard";
    }
    function pickBonusCard(channel, allowLegendary = true) {
      const roll = Math.random();
      const rarity = allowLegendary
        ? roll < BONUS_RARITIES.standard ? "standard" : roll < BONUS_RARITIES.standard + BONUS_RARITIES.medium ? "medium" : "legendary"
        : roll < BONUS_RARITIES.standard / (BONUS_RARITIES.standard + BONUS_RARITIES.medium) ? "standard" : "medium";
      const pool = BONUS_CHANNELS[channel][rarity].filter(id => !id.startsWith("modules_") || !allModulesMaxed());
      return pool[Math.floor(Math.random() * pool.length)];
    }
    function rollBonusSet(legendaryChance = null) {
      const channels = Object.keys(BONUS_CHANNELS);
      if (legendaryChance === null) return channels.map(channel => pickBonusCard(channel));
      const legendaryChannel = Math.random() < legendaryChance ? Math.floor(Math.random() * channels.length) : -1;
      return channels.map((channel, index) => {
        if (index !== legendaryChannel) return pickBonusCard(channel, false);
        const pool = BONUS_CHANNELS[channel].legendary.filter(id => !id.startsWith("modules_") || !allModulesMaxed());
        return pool[Math.floor(Math.random() * pool.length)];
      });
    }
    function bonusBoostStageToday() {
      return save.bonusBoostStamp === todayStamp() ? save.bonusBoostStage : 0;
    }
    function createBonusIcon(id, className) {
      const icon = document.createElement("img");
      icon.className = className;
      const art = ({
        base_hp_standard: "fortification_art",
        base_hp_medium: "fortification_medium_art",
        base_hp_legendary: "fortification_legendary_art",
        wire_hp_standard: "wire_art",
        wire_hp_medium: "wire_medium_art",
        wire_hp_legendary: "wire_legendary_art",
        turret_damage_standard: "turret_art",
        turret_damage_medium: "turret_medium_art",
        armor_medium: "armor_art",
        shield_legendary: "shield_art"
      })[id] || id;
      icon.src = "assets/bonus/" + art + ".webp";
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      icon.decoding = "async";
      if (className === "bonus-catalog-icon") icon.loading = "lazy";
      return icon;
    }
    function createBonusReelItem(id) {
      const item = document.createElement("div");
      item.className = "bonus-reel-item" + (id ? " rarity-" + bonusRarity(id) : "");
      if (!id) { item.textContent = "✷  ·  ✷"; return item; }
      const rarity = document.createElement("small");
      rarity.className = "bonus-card-rarity";
      rarity.textContent = t("bonus.rarity." + bonusRarity(id));
      const title = document.createElement("strong");
      title.textContent = t("bonus." + id);
      item.append(rarity, createBonusIcon(id, "bonus-reel-icon"), title);
      return item;
    }
    function renderBonusCatalog() {
      if (!ui.bonusCatalogGrid) return;
      const fragment = document.createDocumentFragment();
      for (const rarity of ["standard", "medium", "legendary"]) {
        const column = document.createElement("section");
        column.className = "bonus-catalog-column rarity-" + rarity;
        const heading = document.createElement("div");
        heading.className = "bonus-catalog-column-heading";
        const title = document.createElement("h3");
        title.textContent = t("bonus.rarity." + rarity);
        const odds = document.createElement("strong");
        odds.textContent = t("bonus.catalog_chance", { chance: Math.round(BONUS_RARITIES[rarity] * 100) });
        heading.append(title, odds);
        column.appendChild(heading);
        for (const [channel, tiers] of Object.entries(BONUS_CHANNELS)) {
          const pool = tiers[rarity].filter(id => !id.startsWith("modules_") || !allModulesMaxed());
          if (!pool.length) continue;
          const group = document.createElement("div");
          group.className = "bonus-catalog-group";
          const groupTitle = document.createElement("h4");
          groupTitle.textContent = t("bonus." + channel);
          const list = document.createElement("ul");
          for (const id of pool) {
            const item = document.createElement("li");
            const description = document.createElement("span");
            description.textContent = t("bonus." + id);
            item.append(createBonusIcon(id, "bonus-catalog-icon"), description);
            list.appendChild(item);
          }
          group.append(groupTitle, list);
          column.appendChild(group);
        }
        fragment.appendChild(column);
      }
      ui.bonusCatalogGrid.replaceChildren(fragment);
    }
    function showBonusCatalog(visible) {
      if (!ui.bonusCatalog || !ui.bonusBody || !ui.bonusCatalogBtn) return;
      if (visible) renderBonusCatalog();
      ui.bonusCatalog.hidden = !visible;
      ui.bonusBody.hidden = visible;
      ui.bonusCatalogBtn.setAttribute("aria-expanded", String(visible));
      ui.bonusCatalogBtn.textContent = t(visible ? "bonus.catalog_back" : "bonus.catalog_button");
      if (visible) ui.bonusCatalog.scrollTop = 0;
    }
    function toggleBonusCatalog() {
      showBonusCatalog(ui.bonusCatalog.hidden);
    }
    function bonusTimeText(seconds) {
      const value = Math.max(0, Math.ceil(seconds));
      const hours = Math.floor(value / 3600);
      const minutes = Math.floor(value % 3600 / 60);
      const rest = value % 60;
      return hours ? hours + ":" + String(minutes).padStart(2, "0") + ":" + String(rest).padStart(2, "0") : minutes + ":" + String(rest).padStart(2, "0");
    }
    function bonusFreeReady() {
      return Date.now() - (Number(save.bonusFreeAt) || 0) >= BONUS_FREE_COOLDOWN;
    }
    function resetBonusReels() {
      if (!ui.bonusModal) return;
      Object.keys(BONUS_CHANNELS).forEach((channel, index) => {
        const reel = ui.bonusModal.querySelector('[data-bonus-reel="' + channel + '"]');
        if (!reel) return;
        const track = reel.querySelector(".bonus-reel-track");
        const result = reel.querySelector(".bonus-reel-result");
        const id = save.bonusRemaining > 0 && save.bonusEffects[index];
        reel.dataset.rarity = id ? bonusRarity(id) : "";
        track.style.transition = "none";
        track.style.transform = "translateY(0)";
        track.replaceChildren(createBonusReelItem(id));
        result.textContent = id ? "" : t("bonus." + channel + "_hint");
      });
    }
    function updateBonusUi() {
      if (!ui.bonusStatus || !ui.bonusFreeBtn || !ui.bonusAdBtn || !ui.bonusBoostBtn) return;
      const freeReady = bonusFreeReady();
      const countdown = bonusTimeText(((Number(save.bonusFreeAt) || 0) + BONUS_FREE_COOLDOWN - Date.now()) / 1000);
      const freeText = freeReady ? t("bonus.ready") : t("bonus.cooldown", { time: countdown });
      const stateText = save.bonusRemaining > 0 ? (save.bonusPending ? t("bonus.pending") : t("bonus.active", { time: bonusTimeText(save.bonusRemaining) })) + " · " : "";
      ui.bonusStatus.textContent = bonusBusy ? t("bonus.spinning") : stateText + freeText;
      ui.bonusFreeBtn.textContent = freeReady ? t("bonus.free") : t("bonus.free_countdown", { time: countdown });
      ui.bonusFreeBtn.disabled = bonusBusy || !freeReady;
      const adUsedToday = save.bonusAdStamp === todayStamp();
      ui.bonusAdBtn.disabled = bonusBusy || adUsedToday;
      ui.bonusAdBtn.textContent = adUsedToday ? t("bonus.ad_used") : t(effectiveNoAds() ? "bonus.ad_vip" : "bonus.ad");
      const boostStage = bonusBoostStageToday();
      ui.bonusBoostBtn.textContent = boostStage >= BONUS_BOOST_CHANCES.length ? t("bonus.boost_done") : t(effectiveNoAds() ? "bonus.boost_vip" : "bonus.boost", { chance: Math.round(BONUS_BOOST_CHANCES[boostStage] * 100) });
      ui.bonusBoostBtn.disabled = bonusBusy || boostStage >= BONUS_BOOST_CHANCES.length;
      if (ui.bonusVipNote) ui.bonusVipNote.hidden = !effectiveNoAds();
      ui.bonusBtn.classList.toggle("active", save.bonusRemaining > 0);
    }
    let bonusAwardedInModal = false;
    function closeBonusModal() {
      const showAd = ui.bonusModal?.style.display === "grid" && bonusAwardedInModal && !bonusBusy;
      if (ui.bonusModal) ui.bonusModal.style.display = "none";
      showBonusCatalog(false);
      clearInterval(bonusUiTimer);
      bonusUiTimer = 0;
      bonusAwardedInModal = false;
      if (showAd) atLeastOneAdPause("roulette-exit-" + game.wave, () => {});
    }
    function openBonusModal() {
      if (!ui.bonusModal) return;
      ui.bonusModal.style.display = "grid";
      showBonusCatalog(false);
      resetBonusReels();
      updateBonusUi();
      clearInterval(bonusUiTimer);
      bonusUiTimer = setInterval(updateBonusUi, 1000);
      ui.bonusClose.focus();
    }
    function spinBonusReels(effects) {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        bonusBusy = false;
        resetBonusReels();
        updateBonusUi();
        ui.bonusStatus.textContent = t("bonus.received");
        return;
      }
      Object.keys(BONUS_CHANNELS).forEach((channel, index) => {
        const reel = ui.bonusModal.querySelector('[data-bonus-reel="' + channel + '"]');
        if (!reel) return;
        reel.dataset.rarity = "";
        const track = reel.querySelector(".bonus-reel-track");
        const result = reel.querySelector(".bonus-reel-result");
        const fragment = document.createDocumentFragment();
        for (let step = 0; step < 14; step++) {
          fragment.appendChild(createBonusReelItem(pickBonusCard(channel)));
        }
        fragment.appendChild(createBonusReelItem(effects[index]));
        track.style.transition = "none";
        track.style.transform = "translateY(0)";
        track.replaceChildren(fragment);
        result.textContent = t("bonus.spinning");
        void track.offsetHeight;
        requestAnimationFrame(() => {
          track.style.transition = "transform " + (4600 + index * 400) + "ms cubic-bezier(.08,.68,.12,1)";
          track.style.transform = "translateY(-" + (track.firstElementChild.offsetHeight * 14) + "px)";
        });
      });
      setTimeout(() => {
        bonusBusy = false;
        if (ui.bonusModal && ui.bonusModal.style.display === "grid") {
          resetBonusReels();
          updateBonusUi();
          ui.bonusStatus.textContent = t("bonus.received");
        }
      }, 5700);
    }
    function awardBonus(source, legendaryChance = null) {
      bonusAwardedInModal = true;
      const effects = rollBonusSet(legendaryChance);
      removeBonusHealth();
      if (source === "free") save.bonusFreeAt = Date.now();
      else if (source === "ad") save.bonusAdStamp = todayStamp();
      else if (source === "boost") {
        save.bonusBoostStage = Math.min(BONUS_BOOST_CHANCES.length, bonusBoostStageToday() + 1);
        save.bonusBoostStamp = todayStamp();
      }
      save.bonusEffects = effects;
      save.bonusRemaining = BONUS_DURATION;
      save.bonusPending = true;
      save.bonusShieldUsed = false;
      bonusBusy = true;
      saveGame();
      updateBonusUi();
      spinBonusReels(effects);
    }
    function claimFreeBonus() {
      if (bonusBusy || !bonusFreeReady()) return;
      awardBonus("free");
    }
    function claimAdBonus() {
      if (bonusBusy || save.bonusAdStamp === todayStamp()) return;
      bonusBusy = true;
      updateBonusUi();
      const adPromise = effectiveNoAds() ? Promise.resolve() : yandexPlatform.init().then(() => yandexPlatform.showRewardedVideo());
      adPromise.then(() => awardBonus("ad")).catch(() => {
        bonusBusy = false;
        updateBonusUi();
        ui.bonusStatus.textContent = t("bonus.ad_unavailable");
      });
    }
    function claimBoostedBonus() {
      const stage = bonusBoostStageToday();
      if (bonusBusy || stage >= BONUS_BOOST_CHANCES.length) return;
      bonusBusy = true;
      updateBonusUi();
      const adPromise = effectiveNoAds() ? Promise.resolve() : yandexPlatform.init().then(() => yandexPlatform.showRewardedVideo());
      adPromise.then(() => awardBonus("boost", BONUS_BOOST_CHANCES[stage])).catch(() => {
        bonusBusy = false;
        updateBonusUi();
        ui.bonusStatus.textContent = t("bonus.ad_unavailable");
      });
    }
    function bonusHealthAmount(kind) {
      if (kind === "base") return bonusActive("base_hp_legendary") ? 1000 : bonusActive("base_hp_medium") ? 500 : bonusActive("base_hp_standard") ? 200 : 0;
      return bonusActive("wire_hp_legendary") ? 1000 : bonusActive("wire_hp_medium") ? 600 : bonusActive("wire_hp_standard") ? 250 : 0;
    }
    function removeBonusHealth() {
      if (game.bonusBaseHp > 0) {
        game.maxHp = Math.max(1, game.maxHp - game.bonusBaseHp);
        game.hp = Math.min(game.hp, game.maxHp);
        game.bonusBaseHp = 0;
      }
      if (game.bonusWireHp > 0) {
        game.barbedMaxHp = Math.max(1, game.barbedMaxHp - game.bonusWireHp);
        game.barbedHp = Math.min(game.barbedHp, game.barbedMaxHp);
        game.bonusWireHp = 0;
        game.barbedBroken = game.barbedHp <= 0;
      }
      markUiDirty();
    }
    function applyBonusRunStart() {
      if (save.bonusRemaining <= 0 || !save.bonusEffects.length) return;
      if (save.bonusPending) {
        save.bonusEffects.forEach(id => {
          if (BONUS_SPARE_GRANTS[id]) game.spareParts += BONUS_SPARE_GRANTS[id];
          if (BONUS_MODULE_GRANTS[id]) addModuleParts(BONUS_MODULE_GRANTS[id]);
        });
        save.spareParts = Math.floor(game.spareParts);
        save.bonusPending = false;
      }
      game.bonusBaseHp = bonusHealthAmount("base");
      game.bonusWireHp = bonusHealthAmount("wire");
      game.maxHp += game.bonusBaseHp;
      game.hp += game.bonusBaseHp;
      game.barbedMaxHp += game.bonusWireHp;
      game.barbedHp += game.bonusWireHp;
      if (bonusActive("shield_legendary") && !save.bonusShieldUsed) {
        game.shieldTimer = Math.max(game.shieldTimer, 12 + Math.max(0, game.prepTimer));
        save.bonusShieldUsed = true;
      }
      markUiDirty();
      updateBonusUi();
    }
    function updateBonusTimer(dt) {
      if (save.bonusPending || save.bonusRemaining <= 0) return;
      save.bonusRemaining = Math.max(0, save.bonusRemaining - dt);
      if (save.bonusRemaining === 0) {
        removeBonusHealth();
        save.bonusEffects = [];
        save.bonusPending = false;
        save.bonusShieldUsed = false;
        saveGame();
        updateBonusUi();
      }
    }
    function leaderboardScoreText(name, score) {
      const value = Math.max(0, Math.floor(Number(score) || 0));
      return name === "horderecord" ? formatClock(value) : String(value);
    }
    function setLeaderboardWidgetTab(name) {
      if (!LEADERBOARD_CONFIG[name]) return;
      if (ui.leaderboardScroll && leaderboardWidgetState.activeName !== name) ui.leaderboardScroll.scrollTop = 0;
      leaderboardWidgetState.activeName = name;
      document.querySelectorAll("[data-leaderboard-name]").forEach(button => {
        button.classList.toggle("active", button.dataset.leaderboardName === name);
      });
      loadLeaderboardWidget(name, false);
    }
    function scheduleLeaderboardWidgetRefresh(name) {
      if (!leaderboardWidgetVisible() || leaderboardWidgetState.activeName !== name) return;
      delete leaderboardWidgetState.cache[name];
      clearTimeout(leaderboardWidgetState.refreshTimer);
      leaderboardWidgetState.refreshTimer = setTimeout(() => loadLeaderboardWidget(name, true), 180);
    }
    function setLeaderboardWidgetMessage(message) {
      if (ui.leaderboardStatus) ui.leaderboardStatus.textContent = message;
      if (ui.leaderboardList) ui.leaderboardList.replaceChildren();
      if (ui.leaderboardMine) {
        ui.leaderboardMine.replaceChildren();
        ui.leaderboardMine.classList.remove("active");
      }
    }
    function renderLeaderboardMine(name, entry, fallbackRank) {
      if (!ui.leaderboardMine) return;
      ui.leaderboardMine.replaceChildren();
      ui.leaderboardMine.classList.remove("active");
      if (!entry) return;
      const score = Math.max(0, Math.floor(Number(entry.score) || 0));
      const rawRank = Number.isFinite(Number(entry.rank)) ? Number(entry.rank) : Number(fallbackRank);
      const rank = Math.max(1, Math.floor(Number(rawRank) || 1));
      const title = document.createElement("b");
      title.textContent = t("leaderboard.my_result");
      const result = document.createElement("div");
      result.textContent = t(LEADERBOARD_CONFIG[name].labelKey) + ": " + leaderboardScoreText(name, score);
      const place = document.createElement("div");
      place.textContent = t("leaderboard.place", { rank });
      ui.leaderboardMine.append(title, result, place);
      ui.leaderboardMine.classList.add("active");
    }
    function renderLeaderboardWidget(name, data) {
      if (!ui.leaderboardList || !ui.leaderboardStatus) return;
      const entries = Array.isArray(data && data.entries)
        ? data.entries.filter(entry => Number(entry && entry.rank) >= 1 && Number(entry.rank) <= TUNING.leaderboardTop).slice(0, TUNING.leaderboardTop)
        : [];
      ui.leaderboardList.replaceChildren();
      entries.forEach((entry, index) => {
        const row = document.createElement("li");
        const rank = document.createElement("span");
        const player = document.createElement("span");
        const score = document.createElement("span");
        rank.className = "leaderboard-rank";
        player.className = "leaderboard-player";
        score.className = "leaderboard-score";
        const rawRank = Number.isFinite(Number(entry && entry.rank)) ? Math.floor(Number(entry.rank)) : index + 1;
        rank.textContent = String(Math.max(1, rawRank)) + ".";
        player.textContent = entry && entry.player && entry.player.publicName ? entry.player.publicName : t("leaderboard.player");
        score.textContent = leaderboardScoreText(name, entry && entry.score);
        row.append(rank, player, score);
        ui.leaderboardList.appendChild(row);
      });
      ui.leaderboardStatus.textContent = entries.length ? "" : t("leaderboard.empty");
      renderLeaderboardMine(name, data && data.playerEntry, data && data.userRank);
    }
    function loadLeaderboardWidget(name, forceRefresh) {
      if (!TUNING.leaderboardEnabled) {
        if (ui.leaderboardWidget) ui.leaderboardWidget.style.display = "none";
        return Promise.resolve();
      }
      name = LEADERBOARD_CONFIG[name] ? name : "bestwave";
      leaderboardWidgetState.activeName = name;
      const requestId = ++leaderboardWidgetState.requestId;
      if (ui.leaderboardTitle) ui.leaderboardTitle.textContent = t(LEADERBOARD_CONFIG[name].titleKey);
      document.querySelectorAll("[data-leaderboard-name]").forEach(button => {
        button.classList.toggle("active", button.dataset.leaderboardName === name);
      });
      if (location.protocol === "file:") {
        setLeaderboardWidgetMessage(t("leaderboard.yandex_only"));
        return Promise.resolve();
      }
      const cached = leaderboardWidgetState.cache[name];
      if (!forceRefresh && cached && Date.now() - cached.savedAt < 30000) {
        renderLeaderboardWidget(name, cached.data);
        return Promise.resolve();
      }
      setLeaderboardWidgetMessage(t("leaderboard.loading"));
      return yandexPlatform.getLeaderboardData(name, Math.round(TUNING.leaderboardTop))
        .then(data => {
          if (requestId !== leaderboardWidgetState.requestId || leaderboardWidgetState.activeName !== name) return;
          leaderboardWidgetState.cache[name] = { savedAt: Date.now(), data };
          renderLeaderboardWidget(name, data);
        })
        .catch(() => {
          if (requestId !== leaderboardWidgetState.requestId || leaderboardWidgetState.activeName !== name) return;
          setLeaderboardWidgetMessage(t("leaderboard.unavailable"));
        });
    }
    function uniqueIds(list) {
      return Array.isArray(list) ? list.filter((id, index, arr) => typeof id === "string" && arr.indexOf(id) === index) : [];
    }
    function createRunSave() {
      if (!game.started || game.inMenu) return null;
      return {
        saveVersion: RUN_SAVE_VERSION,
        savedAt: Date.now(),
        day: onslaughtNumber(game.wave),
        wave: game.wave,
        localWave: localWave(game.wave),
        money: Math.floor(game.scrap),
        parts: Math.floor(game.spareParts || 0),
        moduleParts: Math.floor(save.parts || 0),
        baseHealth: Math.max(0, game.hp),
        baseMaxHealth: Math.max(1, game.maxHp),
        fenceHealth: Math.max(0, game.barbedHp),
        fenceMaxHealth: Math.max(1, game.barbedMaxHp),
        supplyProgress: game.supplyReady ? 1 : clamp(1 - (game.supplyTimer || 0) / Math.max(1, game.supplyInterval || 1), 0, 1),
        gameTime: game.time || 0,
        upgrades: {
          wall: game.wallLvl || 0,
          barbed: game.barbedLvl || 0
        },
        modules: Object.assign({}, save.modules || {}),
        turrets: clonePlain(game.turrets),
        defenders: clonePlain(game.units.filter(unit => !unit.test)),
        enemies: clonePlain(game.enemies),
        legendaryWeapons: uniqueIds(save.legendaryItems),
        consumables: {
          grenades: game.grenadeStock || 0,
          cassetteGrenades: game.cassetteStock || 0,
          decoys: game.decoyStock || 0,
          airstrikes: game.airstrikeStock || 0,
          grenadeCooldown: game.grenadeCooldown || 0,
          cassetteCooldown: game.cassetteCooldown || 0,
          decoyCooldown: game.decoyCooldown || 0,
          airstrikeCooldown: game.airstrikeCooldown || 0
        },
        runStats: {
          kills: game.kills || 0,
          cleared: game.cleared || 0,
          target: game.target || waveTarget(game.wave),
          spawned: game.spawned || 0,
          runKills: game.runKills || 0,
          runScrapEarned: game.runScrapEarned || 0,
          bestCombo: game.bestCombo || 0,
          combo: game.combo || 0,
          comboTimer: game.comboTimer || 0,
          reviveUsed: !!game.reviveUsed,
          recordBase: Math.max(1, Number(game.runRecordBase) || 1),
          rewardDoubled: !!game.rewardDoubled,
          adBonusClaims: Object.assign({}, game.adBonusClaims || {}),
          runFinalized: !!game.runFinalized,
          lastMetaReward: game.lastMetaReward || null
        },
        boosters: {
          fanFire: !!game.boosterFanFire,
          acidRounds: !!game.boosterAcidRounds,
          doubleMoney: !!game.boosterDoubleMoney,
          turretOverload: !!game.boosterTurretOverload
        },
        supply: {
          timer: game.supplyTimer || 0,
          interval: game.supplyInterval || 90,
          ready: !!game.supplyReady,
          boost: game.supplyBoost || 0
        },
        ammunition: {
          reserve: Math.max(0, Math.floor(game.ammoReserve || 0)),
          capacity: Math.max(1, Math.floor(game.ammoCapacity || RAID_CONFIG.ammoCapacity)),
          promptedWave: Math.max(0, Math.floor(game.raidPromptedWave || 0))
        },
        raid: game.raid && game.raid.active ? clonePlainObj(game.raid) : null,
        defenseAbductor: game.defenseAbductor ? clonePlainObj(game.defenseAbductor) : null,
        defenseAbductorDay: game.defenseAbductorDay || 0,
        defenseAbductorWave: game.defenseAbductorWave || 0,
        defenseAbductorSpawnAt: game.defenseAbductorSpawnAt || 0,
        flags: {
          hordeReward: game.hordeReward && game.hordeReward.remaining > 0 ? { id: game.hordeReward.id, remaining: game.hordeReward.remaining } : null,
          barbedBroken: !!game.barbedBroken,
          bonusBaseHp: game.bonusBaseHp || 0,
          bonusWireHp: game.bonusWireHp || 0,
          shieldTimer: game.shieldTimer || 0,
          emergencySupplyUses: game.emergencySupplyUses || 0,
          emergencySupplyNextAt: game.emergencySupplyNextAt || 0,
          emergencyBaseRescueUsed: !!game.emergencyBaseRescueUsed,
          emergencyBaseRescueOffered: !!game.emergencyBaseRescueOffered,
          crisisAirOfferUsed: !!game.crisisAirOfferUsed,
          crisisAirOfferState: game.crisisAirOfferState || "waiting",
          crisisAirOfferDeadline: Math.max(0, Number(game.crisisAirOfferDeadline) || 0),
          megaOfferState: game.megaOfferState || "hidden",
          megaBossDone: !!game.megaBossDone,
          megaBossOffered: !!game.megaBossOffered,
          hordeOfferState: game.hordeOfferState || "hidden",
          hordeOffered: !!game.hordeOffered,
          hordeDone: !!game.hordeDone,
          megaLastOfferWave: game.megaLastOfferWave || -99,
          hordeLastOfferWave: game.hordeLastOfferWave || -99,
          specialLastOfferWave: game.specialLastOfferWave || -99,
          megaPity: game.megaPity || 0,
          hordePity: game.hordePity || 0,
          lastEventWave: game.lastEventWave || -99,
          vehicleIntroPending: !!game.vehicleIntroPending,
          vehicleSpawnLaneIndex: game.vehicleSpawnLaneIndex || 0
        },
        settings: {
          lang: currentLang,
          timeScale: Math.max(1, game.timeScale || 1),
          commandMode: game.commandMode || "nearest"
        }
      };
    }
    function writeRunSave() {
      if (vehicleTestActive) return;
      if (!game.started || game.inMenu) return;
      if (game.hordeActive || game.adActive) return;
      const data = createRunSave();
      if (!data) return;
      save.runSave = data;
      save.spareParts = Math.max(0, Math.floor(game.spareParts || 0));
      saveGame();
    }
    function clearRunSave() {
      save.runSave = null;
      saveGame();
      updateStartMenu();
    }
    function hasRunSave() {
      return !!(save.runSave && save.runSave.saveVersion === RUN_SAVE_VERSION && save.runSave.wave >= 1 && !save.runSave.raid?.defeated);
    }
    function runSaveInfo() {
      const data = save.runSave || {};
      return {
        day: Math.max(1, Math.floor(Number(data.day) || onslaughtNumber(Number(data.wave) || 1))),
        wave: Math.max(1, Math.floor(Number(data.localWave) || localWave(Number(data.wave) || 1)))
      };
    }
    function normalizeLoadedUnit(unit, index) {
      if (!unit || !CONFIG.units[unit.kind]) return null;
      const slot = unit.slot !== undefined ? Number(unit.slot) : index;
      const placementKind = unit.starter ? (slot === 1 ? "starter2" : "starter1") : unit.kind;
      const placementIndex = placementKind === "starter1" || placementKind === "starter2" ? 0 : slot;
      const list = placement.points[placementKind] || [];
      const pos = list[Math.min(placementIndex, Math.max(0, list.length - 1))] || unitVisualPosition(unit.kind, slot);
      const base = createUnit(unit.kind, pos || { x: unit.x || 0, y: unit.y || 0 }, {
        starter: !!unit.starter,
        slot,
        placementKind,
        placementIndex
      });
      Object.assign(base, unit);
      if (pos) {
        base.x = pos.x;
        base.y = pos.y;
      }
      base.placementKind = placementKind;
      base.placementIndex = placementIndex;
      base.id = Number(base.id) || game.nextId++;
      base.stats = Object.assign({}, base.stats || {});
      base.baseStats = Object.assign({}, base.baseStats || {});
      base.upgrades = Object.assign({ damage: 0, magazine: 0, reload: 0, range: 0 }, base.upgrades || {});
      base.ammo = Math.max(0, Number(base.ammo) || 0);
      if (base.kind === "scavenger") {
        base.baseStats.range = CONFIG.units.scavenger.range;
        base.baseStats.fireRate = CONFIG.units.scavenger.rate;
        base.stats.fireRate = CONFIG.units.scavenger.rate;
      }
      base.stats.damage = objectBaseStat(base, "damage") * steppedMultiplier(CONFIG.balance.unitDamageSteps, base.upgrades.damage);
      base.stats.range = objectBaseStat(base, "range") * (1 + steppedMultiplier(CONFIG.balance.unitRangeSteps, base.upgrades.range));
      base.stats.reloadTime = Math.max(.85, objectBaseStat(base, "reloadTime") * steppedMultiplier(CONFIG.balance.reloadSteps, base.upgrades.reload));
      base.reloadTime = base.stats.reloadTime;
      base.stats.magazine = ammoStats(base.kind).magazine + unitMagazineBonus(base.kind) * base.upgrades.magazine;
      base.magazine = Math.max(1, base.stats.magazine);
      base.ammo = Math.min(base.ammo, base.magazine);
      base.reloadTimer = Math.max(0, Number(base.reloadTimer) || 0);
      return base;
    }
    function normalizeLoadedTurret(turret, index) {
      if (!turret || !CONFIG.turrets[turret.kind]) return null;
      const pos = turretVisualPosition(turret.kind, turret.slot || index);
      const cfg = CONFIG.turrets[turret.kind];
      const base = {
        id: Number(turret.id) || game.nextId++,
        kind: turret.kind,
        slot: turret.slot || index,
        x: pos && typeof pos.x === "number" ? pos.x : (turret.x || 0),
        y: pos && typeof pos.y === "number" ? pos.y : (turret.y || 0),
        r: pos && typeof pos.r === "number" ? pos.r : (turret.r || 0),
        s: pos && typeof pos.s === "number" ? pos.s : (turret.s || .45),
        flip: pos && typeof pos.flip === "number" ? pos.flip : (turret.flip || 1),
        cd: Math.max(0, Number(turret.cd) || 0),
        flash: 0,
        heat: Math.max(0, Number(turret.heat) || 0),
        overheated: !!turret.overheated,
        stats: Object.assign({ damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 }, turret.stats || {}),
        baseStats: Object.assign({ damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 }, turret.baseStats || {}),
        upgrades: Object.assign({ damage: 0, range: 0, rate: 0, stun: 0 }, turret.upgrades || {})
      };
      base.baseStats.fireRate = cfg.rate;
      if (base.kind === "tesla" && base.baseStats.damage > 19) base.baseStats.damage = 19;
      base.stats.damage = objectBaseStat(base, "damage") * steppedMultiplier(CONFIG.balance.damageSteps, base.upgrades.damage);
      base.stats.range = objectBaseStat(base, "range") * (1 + steppedMultiplier(CONFIG.balance.rangeSteps, base.upgrades.range) * .75);
      base.stats.fireRate = Math.max(.15, objectBaseStat(base, "fireRate") * steppedMultiplier(CONFIG.balance.rateSteps, base.upgrades.rate));
      if (base.kind === "tesla") {
        base.stats.stun = objectBaseStat(base, "stun") + base.upgrades.stun * .10;
        base.stats.splash = objectBaseStat(base, "splash") + base.upgrades.stun * 9;
      }
      return base;
    }
    function loadRunSave() {
      const data = save.runSave;
      if (!data || data.saveVersion !== RUN_SAVE_VERSION) return false;
      try {
        resetOwnerStashRun();
        unlockAudio();
        resetRunAudio();
        yandexPlatform.gameplay(true);
        const wave = Math.max(1, Math.floor(Number(data.wave) || 1));
        const upgrades = data.upgrades || {};
        const stats = data.runStats || {};
        const supply = data.supply || {};
        const ammunition = data.ammunition || {};
        save.modules = normalizeModules(data.modules || save.modules || {});
        const savedAmmoCapacity = Math.max(1, Number(ammunition.capacity) || 2400);
        const currentAmmoCapacity = effectiveAmmoCapacityForWave(wave);
        const savedAmmoReserve = Number.isFinite(Number(ammunition.reserve)) ? Number(ammunition.reserve) : savedAmmoCapacity < RAID_CONFIG.ammoCapacity ? 2100 : configuredStartingAmmo;
        const migratedAmmoReserve = savedAmmoCapacity < RAID_CONFIG.ammoCapacity
          ? Math.round(clamp(savedAmmoReserve, 0, savedAmmoCapacity) / savedAmmoCapacity * currentAmmoCapacity)
          : clamp(savedAmmoReserve, 0, currentAmmoCapacity);
        const flags = data.flags || {};
        const consumables = data.consumables || {};
        Object.assign(game, {
          scrap: Math.max(0, Number(data.money) || 0),
          spareParts: Math.max(0, Number(data.parts) || 0),
          hp: clamp(Number(data.baseHealth) || 1, 1, Number(data.baseMaxHealth) || 650),
          maxHp: Math.max(1, Number(data.baseMaxHealth) || 650),
          wave,
          kills: Math.max(0, Number(stats.kills) || 0),
          cleared: Math.max(0, Number(stats.cleared) || 0),
          target: Math.max(1, Number(stats.target) || waveTarget(wave)),
          spawned: Math.max(0, Number(stats.spawned) || 0),
          spawnTimer: .25,
          prepTimer: 0,
          prepMax: 0,
          prepTick: 0,
          prepSoundTick: 0,
          started: true,
          inMenu: false,
          timeScale: Math.max(1, Number(data.settings && data.settings.timeScale) || 1),
          barbedMaxHp: Math.max(1, Number(data.fenceMaxHealth) || 360),
          barbedHp: Math.max(0, Number(data.fenceHealth) || 0),
          barbedBroken: !!flags.barbedBroken || (Number(data.fenceHealth) || 0) <= 0,
          bonusBaseHp: Math.max(0, Number(flags.bonusBaseHp) || 0),
          bonusWireHp: Math.max(0, Number(flags.bonusWireHp) || 0),
          barbedHitFlash: 0,
          grenadeStock: Math.min(stockLimit("grenade"), Math.max(0, Number(consumables.grenades) || 0)),
          cassetteStock: Math.min(stockLimit("cassetteGrenade"), Math.max(0, Number(consumables.cassetteGrenades) || 0)),
          airstrikeStock: Math.min(stockLimit("airstrike"), Math.max(0, Number(consumables.airstrikes) || 0)),
          grenadeCooldown: Math.max(0, Number(consumables.grenadeCooldown) || 0),
          cassetteCooldown: Math.max(0, Number(consumables.cassetteCooldown) || 0),
          airstrikeCooldown: Math.max(0, Number(consumables.airstrikeCooldown) || 0),
          decoyCooldown: Math.max(0, Number(consumables.decoyCooldown) || 0),
          decoyStock: Math.min(stockLimit("decoy"), Math.max(0, Number(consumables.decoys) || 0)),
          supplyTimer: Math.max(0, Number(supply.timer) || 0),
          supplyInterval: TUNING.supplyInterval,
          supplyReady: !!supply.ready,
          supplyBoost: Math.max(0, Number(supply.boost) || 0),
          ammoCapacity: currentAmmoCapacity,
          ammoReserve: migratedAmmoReserve,
          raidPromptedWave: Math.max(0, Number(ammunition.promptedWave) || 0),
          raid: data.raid && data.raid.active ? normalizeRaidState(data.raid) : null,
          defenseAbductor: data.defenseAbductor && typeof data.defenseAbductor === "object" ? clonePlainObj(data.defenseAbductor) : null,
          defenseAbductorDay: Math.max(0, Number(data.defenseAbductorDay) || 0),
          defenseAbductorWave: Math.max(0, Number(data.defenseAbductorWave) || 0),
          defenseAbductorSpawnAt: Math.max(0, Number(data.defenseAbductorSpawnAt) || 0),
          reviveUsed: !!stats.reviveUsed,
          runFinalized: !!stats.runFinalized,
          runRecordBase: Math.max(1, Number(stats.recordBase) || Math.min(Number(save.bestWave) || wave, wave)),
          rewardDoubled: !!stats.rewardDoubled,
          adBonusClaims: Object.assign({}, stats.adBonusClaims || {}),
          runKills: Math.max(0, Number(stats.runKills) || 0),
          runScrapEarned: Math.max(0, Number(stats.runScrapEarned) || 0),
          bestCombo: Math.max(0, Number(stats.bestCombo) || 0),
          combo: Math.max(0, Number(stats.combo) || 0),
          comboTimer: Math.max(0, Number(stats.comboTimer) || 0),
          shieldTimer: Math.max(0, Number(flags.shieldTimer) || 0),
          emergencySupplyUses: Math.max(0, Number(flags.emergencySupplyUses) || 0),
          emergencySupplyNextAt: Math.max(0, Number(flags.emergencySupplyNextAt) || 0),
          emergencyBaseRescueUsed: !!flags.emergencyBaseRescueUsed,
          emergencyBaseRescueOffered: !!flags.emergencyBaseRescueOffered,
          crisisAirOfferUsed: !!flags.crisisAirOfferUsed,
          crisisAirOfferState: normalizeLoadedCrisisAirState(flags, wave),
          crisisAirOfferDeadline: normalizeLoadedCrisisAirDeadline(flags, wave),
          megaOfferState: flags.megaOfferState === "offered" ? "hidden" : (flags.megaOfferState || "hidden"),
          megaOfferTimer: 0,
          megaSpawnTimer: 0,
          megaBossActive: false,
          megaBossDone: !!flags.megaBossDone,
          megaBossOffered: !!flags.megaBossOffered,
          megaBossEnemy: null,
          megaProjectiles: [],
          hordeOfferState: flags.hordeOfferState === "offered" ? "hidden" : (flags.hordeOfferState || "hidden"),
          hordeReward: flags.hordeReward && HORDE_REWARDS.some(reward => reward.id === flags.hordeReward.id) && Number.isFinite(Number(flags.hordeReward.remaining)) && Number(flags.hordeReward.remaining) > 0 ? { id: flags.hordeReward.id, remaining: Number(flags.hordeReward.remaining) } : null,
          hordePrize: null,
          hordeRewardPulse: 0,
          hordeOfferTimer: 0,
          hordeOffered: !!flags.hordeOffered,
          hordeDone: !!flags.hordeDone,
          hordeActive: false,
          hordeTimer: 0,
          hordeSpawnTimer: 0,
          hordeKills: 0,
          hordeExitPending: false,
          hordeSnapshot: null,
          specialEventPending: "",
          megaLastOfferWave: Number(flags.megaLastOfferWave) || -99,
          hordeLastOfferWave: Number(flags.hordeLastOfferWave) || -99,
          specialLastOfferWave: Number(flags.specialLastOfferWave) || -99,
          megaPity: Number(flags.megaPity) || 0,
          hordePity: Number(flags.hordePity) || 0,
          lastMetaReward: stats.lastMetaReward || null,
          boosterFanFire: !!(data.boosters && data.boosters.fanFire),
          boosterAcidRounds: !!(data.boosters && data.boosters.acidRounds),
          boosterDoubleMoney: !!(data.boosters && data.boosters.doubleMoney),
          boosterTurretOverload: !!(data.boosters && data.boosters.turretOverload),
          event: null,
          eventTimer: 0,
          bannerTimer: 0,
          lastEventWave: Number(flags.lastEventWave) || -99,
          vehicleIntroPending: !!flags.vehicleIntroPending && !save.raiderIntroSeen,
          vehicleIntroActive: false,
          vehicleSpawnLaneIndex: Math.max(0, Math.floor(Number(flags.vehicleSpawnLaneIndex) || 0)),
          eventRewardMult: 1,
          eventEnemySpeedMult: 1,
          turretDisabledTimer: 0,
          commandMode: "nearest",
          focusTimer: 0,
          commandCooldown: 0,
          lastStandTimer: 0,
          conserveTimer: 0,
          shotAudioTimer: 0,
          supplyUiTick: 0,
          barbedLvl: Number(upgrades.barbed) || 0,
          wallLvl: Number(upgrades.wall) || 0,
          income: TUNING.passiveIncome,
          over: false,
          win: false,
          paused: false,
          shake: 0,
          time: Math.max(0, Number(data.gameTime) || 0),
          autoSaveTick: 0,
          uiDirty: true
        });
        save.parts = Math.max(0, Number(data.moduleParts) || 0, Number(save.parts) || 0);
        refreshBarbedMaxHp(true);
        if (save.bonusRemaining <= 0) removeBonusHealth();
        else if (save.bonusPending) {
          removeBonusHealth();
          applyBonusRunStart();
        }
        save.legendaryItems = uniqueIds(data.legendaryWeapons || save.legendaryItems);
        game.units = (Array.isArray(data.defenders) ? data.defenders : []).map(normalizeLoadedUnit).filter(Boolean);
        game.ammoReserve = Math.min(game.ammoReserve, Math.max(0, game.ammoCapacity - game.units.reduce((total, unit) => total + Math.max(0, Math.floor(unit.ammo || 0)), 0)));
        game.turrets = (Array.isArray(data.turrets) ? data.turrets : []).map(normalizeLoadedTurret).filter(Boolean);
        game.enemies = clonePlain(data.enemies).filter(enemy => enemy && enemy.kind && CONFIG.enemies[enemy.kind] && enemy.hp > 0);
        for (const enemy of game.enemies) {
          if (enemy.kind !== "boss") continue;
          const mult = enemyPowerMultiplier(wave, "boss");
          const progress = dayProgression(wave);
          const oldMaxHp = 3800 * mult * progress.hp;
          if (Math.abs(Number(enemy.maxHp) - oldMaxHp) > 1) continue;
          const healthRatio = clamp(enemy.hp / oldMaxHp, 0, 1);
          enemy.maxHp = CONFIG.enemies.boss.hp * mult * progress.hp;
          enemy.hp = Math.max(1, enemy.maxHp * healthRatio);
          enemy.dmg = CONFIG.enemies.boss.dmg * mult * progress.damage;
        }
        game.shots.length = 0;
        game.particles.length = 0;
        game.texts.length = 0;
        game.corpses.length = 0;
        game.grenades.length = 0;
        game.grenadeProjectiles.length = 0;
        game.explosionSprites.length = 0;
        game.airstrikes.length = 0;
        game.airstrikeRuns.length = 0;
        game.airstrikeBombs.length = 0;
        game.airstrikeExplosions.length = 0;
        game.decoys.length = 0;
        game.decoyProjectiles.length = 0;
        game.legendaryShells.length = 0;
        game.legendaryBolts.length = 0;
        game.nextId = Math.max(1, ...game.units.map(u => u.id || 0), ...game.turrets.map(tu => tu.id || 0), ...game.enemies.map(e => e.id || 0)) + 1;
        if (!game.units.length && !Array.isArray(data.defenders)) { addStarterUnit(0); addStarterUnit(1); }
        setRaidPresentation(!!game.raid?.active);
        if (game.raid?.defeated) {
          game.paused = true;
          if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "grid";
          if (ui.raidReviveBtn) ui.raidReviveBtn.disabled = !!game.raid.revived;
        }
        if (game.enemies.length <= 0 && game.spawned >= game.target && game.cleared < game.target) {
          game.spawned = Math.max(0, Math.min(game.cleared, game.target - 1));
          game.spawnTimer = .25;
        }
        activeTab = "root";
        clearObjectSelection();
        ui.startMenu.style.display = "none";
        ui.helpModal.style.display = "none";
        ui.modal.style.display = "none";
        if (ui.megaModal) ui.megaModal.style.display = "none";
        if (ui.hordeModal) ui.hordeModal.style.display = "none";
        if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
        if (ui.legendaryModal) ui.legendaryModal.style.display = "none";
        if (ui.artifactModal) ui.artifactModal.style.display = "none";
        ui.speedBtn.textContent = "x" + game.timeScale;
        if (ui.commandBtn) ui.commandBtn.style.display = "none";
        document.getElementById("restart").textContent = t("menu.new_run");
        setPauseButtonText();
        showBanner("");
        updateMegaThreatUi();
        updateHordeUi();
        updateAudioState();
        markUiDirty();
        updateHud();
        saveGame();
        return true;
      } catch (error) {
        save.runSave = null;
        saveGame();
        showMetaModal(t("menu.save_corrupted"), "", "");
        return false;
      }
    }
    function setLanguage(lang, persist) {
      lang = normalizeLang(lang);
      if (persist) {
        safeStorageSet(LANG_STORAGE_KEY, lang);
      }
      return loadLocale(lang).then(() => {
        applyStaticLocalization();
        if (ui.shopModal && ui.shopModal.style.display === "grid") renderShopCategory(activeShopTab);
        if (ui.bonusModal && ui.bonusModal.style.display === "grid") {
          showBonusCatalog(!ui.bonusCatalog.hidden);
          updateBonusUi();
          if (ui.bonusCatalog.hidden) resetBonusReels();
        }
        localizeConfigText();
        if (game.raid) game.raid.message = "";
        applyUiLabels();
        updateStartMenu();
        if (leaderboardWidgetVisible()) loadLeaderboardWidget(leaderboardWidgetState.activeName, false);
        markUiDirty();
        updateHud();
        if (ui.helpModal && ui.helpModal.style.display === "grid") showRadioArchive(ui.archiveWeaponTab && ui.archiveWeaponTab.classList.contains("active") ? "weapons" : "radio");
      });
    }
    function toggleLanguage() {
      setLanguage(currentLang === "ru" ? "en" : "ru", true);
    }
    function localizeConfigText() {
      CONFIG.units.scavenger.name = t("unit.scavenger");
      CONFIG.units.rifleman.name = t("unit.rifleman");
      CONFIG.units.gunner.name = t("unit.gunner");
      CONFIG.turrets.machine.name = t("turret.machine");
      CONFIG.turrets.tesla.name = t("turret.tesla");
      CONFIG.enemies.runner.name = t("enemy.runner");
      CONFIG.enemies.raider.name = t("enemy.raider");
      CONFIG.enemies.tank.name = t("enemy.tank");
      CONFIG.enemies.miniboss.name = t("enemy.miniboss");
      CONFIG.enemies.boss.name = t("enemy.boss");
      CONFIG.enemies.megaBoss.name = t("enemy.megaBoss");
      ["raiderBuggy", "raiderPickup", "raiderRam", "raiderTransport", "raiderSoldier"].forEach(kind => {
        CONFIG.enemies[kind].name = t("enemy." + kind);
      });
      CONFIG.legendaryRewards[0].name = t("legendary.minigun.name");
      CONFIG.legendaryRewards[0].rarity = t("legendary.rarity");
      CONFIG.legendaryRewards[0].desc = t("legendary.minigun.desc");
      CONFIG.legendaryRewards[0].effect = t("legendary.minigun.effect");
      CONFIG.legendaryRewards[1].name = t("legendary.mortar.name");
      CONFIG.legendaryRewards[1].rarity = t("legendary.rarity");
      CONFIG.legendaryRewards[1].desc = t("legendary.mortar.desc");
      CONFIG.legendaryRewards[1].effect = t("legendary.mortar.effect");
      CONFIG.legendaryRewards[2].name = t("legendary.tesla.name");
      CONFIG.legendaryRewards[2].rarity = t("legendary.rarity");
      CONFIG.legendaryRewards[2].desc = t("legendary.tesla.desc");
      CONFIG.legendaryRewards[2].effect = t("legendary.tesla.effect");
      Object.keys(CONFIG.modules).forEach(key => {
        CONFIG.modules[key].name = t("module." + key + ".name");
        CONFIG.modules[key].desc = t("module." + key + ".desc");
      });
      CONFIG.storyScenes.forEach(scene => {
        const title = t("story." + scene.id + ".title");
        const text = t("story." + scene.id + ".text");
        if (title !== "story." + scene.id + ".title") scene.title = title;
        if (text !== "story." + scene.id + ".text") scene.text = text;
      });
    }
    function loadPlacement() {
      const defaultUi = {
        status: Object.assign({}, CONFIG.uiLayout.status),
        root: Object.assign({}, CONFIG.uiLayout.root),
        panel: Object.assign({}, CONFIG.uiLayout.panel),
        base: { x: CONFIG.baseVisual.x, y: CONFIG.baseVisual.y, w: CONFIG.baseVisual.w, h: CONFIG.baseVisual.h },
        field: { x: 0, y: 0, w: CONFIG.width, h: CONFIG.height }
      };
      const defaultLabels = { defense: "ОБОРОНА", base: "БАЗА", pause: "ПАУЗА" };
      const points = {
        starter1: [
                {
                        x: 304,
                        y: 358,
                        size: 90,
                        spriteDx: 19,
                        spriteDy: -17
                }
        ],
        starter2: [
                {
                        x: 267,
                        y: 239,
                        size: 90,
                        spriteDx: 20,
                        spriteDy: -18
                }
        ],
        scavenger: [
                {
                        x: 212,
                        y: 251,
                        size: 102,
                        spriteDx: 104,
                        spriteDy: 100
                },
                {
                        x: 183,
                        y: 220,
                        size: 102,
                        spriteDx: 95,
                        spriteDy: 1
                },
                {
                        x: 250,
                        y: 360,
                        size: 90,
                        spriteDx: 23,
                        spriteDy: -18
                }
        ],
        rifleman: [
                {
                        x: 282,
                        y: 341,
                        size: 90,
                        spriteDx: 23,
                        spriteDy: -20
                },
                {
                        x: 185,
                        y: 247,
                        size: 90,
                        spriteDx: 26,
                        spriteDy: -21
                },
                {
                        x: 226,
                        y: 218,
                        size: 90,
                        spriteDx: 21,
                        spriteDy: -20
                }
        ],
        gunner: [
                {
                        x: 198,
                        y: 346,
                        size: 90,
                        spriteDx: 19,
                        spriteDy: -17
                },
                {
                        x: 155,
                        y: 333,
                        size: 90,
                        spriteDx: 17,
                        spriteDy: -22
                },
                {
                        x: 126,
                        y: 353,
                        size: 90,
                        spriteDx: 17,
                        spriteDy: -22
                }
        ],
        machineTurret: [
                {
                        x: 209,
                        y: 469,
                        r: 0,
                        s: 0.45,
                        flip: 1
                }
        ],
        teslaTurret: [
                {
                        x: 311,
                        y: 490,
                        r: 0,
                        s: 0.45,
                        flip: 1
                }
        ],
        barbedWire: [
                {
                        x: 366,
                        y: 581,
                        r: 0,
                        s: 0.6399999999999997,
                        flip: 1
                },
                {
                        x: 360,
                        y: 448,
                        r: 3.1200000000000014,
                        s: 0.6900000000000002,
                        flip: 1
                },
                {
                        x: 276,
                        y: 615,
                        r: 0,
                        s: 1,
                        flip: 1
                },
                {
                        x: 213,
                        y: 616,
                        r: 0,
                        s: 1,
                        flip: 1
                },
                {
                        x: 337,
                        y: 617,
                        r: 0,
                        s: 1,
                        flip: 1
                },
                {
                        x: 153,
                        y: 616,
                        r: 0,
                        s: 1,
                        flip: 1
                },
                {
                        x: 94,
                        y: 615,
                        r: 0,
                        s: 1,
                        flip: 1
                },
                {
                        x: 33,
                        y: 614,
                        r: 0,
                        s: 1,
                        flip: 1
                }
        ],
        legendaryMinigun: [
                {
                        x: 295,
                        y: 203,
                        r: 0.4,
                        s: 0.45,
                        flip: 1
                }
        ],
        legendaryMortar: [
                {
                        x: 94,
                        y: 236,
                        r: 0,
                        s: 1,
                        flip: 1
                }
        ],
        legendaryTesla: [
                {
                        x: 65,
                        y: 383,
                        r: 0,
                        s: 0.8799999999999999,
                        flip: 1
                }
        ],
        emergencyExplosion: [
                {
                        x: 331,
                        y: 533,
                        r: 0,
                        s: 1.16,
                        flip: 1
                }
        ]
};
      const defaultMuzzles = defaultMuzzlePoints(points);
      const embeddedMuzzles = {
        scavenger: [
                {
                        x: 331,
                        y: 339
                },
                {
                        x: 285,
                        y: 221
                },
                {
                        x: 270,
                        y: 342
                }
        ],
        rifleman: [
                {
                        x: 305,
                        y: 321
                },
                {
                        x: 211,
                        y: 226
                },
                {
                        x: 247,
                        y: 198
                }
        ],
        gunner: [
                {
                        x: 217,
                        y: 329
                },
                {
                        x: 172,
                        y: 311
                },
                {
                        x: 143,
                        y: 331
                }
        ],
        machine: [
                {
                        x: 278,
                        y: 450
                }
        ],
        tesla: [
                {
                        x: 369,
                        y: 456
                },
                {
                        x: 256,
                        y: 512
                }
        ],
        legendaryMinigun: [
                {
                        x: 347,
                        y: 215
                },
                {
                        x: 347,
                        y: 214
                }
        ],
        legendaryMortar: [
                {
                        x: 174,
                        y: 150
                }
        ],
        legendaryTesla: [
                {
                        x: 65,
                        y: 293
                }
        ]
};
      const defaultHeatBars = defaultHeatBarPoints(points);
      const embeddedHeatBars = {
        machine: [
                {
                        x: 230,
                        y: 430
                }
        ],
        tesla: [
                {
                        x: 332,
                        y: 451
                }
        ]
};
      try {
        const saved = JSON.parse(safeStorageGet("postapoc-defense-unit-placement") || "{}");
        const hasCurrentPlacement = saved && saved.version === PLACEMENT_VERSION;
        const source = hasCurrentPlacement ? saved : {};
        const mergedPoints = Object.assign({}, points, source.points || {});
        const mergedMuzzles = Object.assign({}, defaultMuzzles, embeddedMuzzles);
        const mergedHeatBars = Object.assign({}, defaultHeatBars, embeddedHeatBars);
        const savedHeatBars = source.heatBarLayoutVersion === HEAT_BAR_LAYOUT_VERSION
          ? source.heatBars
          : Object.assign({}, source.heatBars || {}, { tesla: defaultHeatBarPoints(mergedPoints).tesla });
        return { active: false, kind: "emergencyExplosion", points: mergedPoints, ui: defaultUi, labels: Object.assign({}, defaultLabels, source.labels || {}), muzzles: normalizeMuzzles(source.muzzles, mergedMuzzles), heatBars: normalizeHeatBars(savedHeatBars, mergedHeatBars) };
      } catch (error) {
        return { active: false, kind: "emergencyExplosion", points, ui: defaultUi, labels: defaultLabels, muzzles: Object.assign({}, defaultMuzzles, embeddedMuzzles), heatBars: Object.assign({}, defaultHeatBars, embeddedHeatBars) };
      }
    }
    function savePlacement() {
      return safeStorageSet("postapoc-defense-unit-placement", JSON.stringify({ version: PLACEMENT_VERSION, heatBarLayoutVersion: HEAT_BAR_LAYOUT_VERSION, points: placement.points, ui: placement.ui, labels: placement.labels, muzzles: placement.muzzles, heatBars: placement.heatBars }));
    }
    function defaultMuzzlePoints(points) {
      const fromList = (kind, dx, dy) => (points[kind] || []).map(p => ({ x: p.x + dx, y: p.y + dy }));
      const legendary = id => (points[id] && points[id][0]) || { x: 0, y: 0 };
      const minigun = legendary("legendaryMinigun");
      const mortar = legendary("legendaryMortar");
      const tesla = legendary("legendaryTesla");
      return {
        scavenger: fromList("scavenger", 37, -30),
        rifleman: fromList("rifleman", 38, -30),
        gunner: fromList("gunner", 42, -30),
        machine: (points.machineTurret && points.machineTurret.length ? points.machineTurret : [{ x: 246, y: 622 }]).map(p => ({ x: p.x + 162, y: p.y - 47 })),
        tesla: (points.teslaTurret && points.teslaTurret.length ? points.teslaTurret : [{ x: 318, y: 606 }]).map(p => ({ x: p.x + 128, y: p.y - 78 })),
        legendaryMinigun: [{ x: minigun.x + 126, y: minigun.y - 8 }, { x: minigun.x + 126, y: minigun.y + 2 }],
        legendaryMortar: [{ x: mortar.x + 82, y: mortar.y - 70 }],
        legendaryTesla: [{ x: tesla.x, y: tesla.y - 104 }]
      };
    }
    function defaultHeatBarPoints(points) {
      const alignWithMachine = list => list.map(p => ({ x: p.x + 21, y: p.y - 39 }));
      return {
        machine: alignWithMachine(points.machineTurret && points.machineTurret.length ? points.machineTurret : [{ x: 246, y: 622 }]),
        tesla: alignWithMachine(points.teslaTurret && points.teslaTurret.length ? points.teslaTurret : [{ x: 318, y: 606 }])
      };
    }
    function normalizeHeatBars(saved, defaults) {
      const result = {};
      ["machine", "tesla"].forEach(kind => {
        const value = saved && saved[kind];
        if (Array.isArray(value)) result[kind] = value.filter(p => p && typeof p.x === "number" && typeof p.y === "number");
        else result[kind] = defaults[kind] ? defaults[kind].slice() : [];
      });
      return result;
    }
    function normalizeMuzzles(saved, defaults) {
      const result = {};
      ["scavenger", "rifleman", "gunner", "machine", "tesla", "legendaryMinigun", "legendaryMortar", "legendaryTesla"].forEach(kind => {
        const value = saved && saved[kind];
        if (Array.isArray(value)) result[kind] = value.filter(p => p && typeof p.x === "number" && typeof p.y === "number");
        else if (value && typeof value.x === "number" && typeof value.y === "number") result[kind] = [value];
        else result[kind] = defaults[kind] ? defaults[kind].slice() : [];
      });
      return result;
    }
    function loadImage(src, affectsBackground) {
      const image = new Image();
      image.onload = () => {
        if (affectsBackground) assetsDirty = true;
      };
      image.onerror = () => {
        if (affectsBackground) assetsDirty = true;
      };
      image.src = src;
      return image;
    }
    function loadSound(src, volume, loop) {
      return { src, volume, loop: !!loop, buffer: null, promise: null, source: null, gain: null, paused: true, offset: 0, startedAt: 0 };
    }
    function clearBrowserMediaSession() {
      if (!("mediaSession" in navigator)) return;
      try {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = "none";
      } catch (error) {}
      ["play", "pause", "stop", "seekbackward", "seekforward", "seekto", "previoustrack", "nexttrack"].forEach(action => {
        try { navigator.mediaSession.setActionHandler(action, null); } catch (error) {}
      });
    }
    function ensureAudioContext() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!gameAudioCtx) {
        gameAudioCtx = new AudioContextClass();
        gameAudioMasterGain = gameAudioCtx.createGain();
        gameAudioMasterGain.gain.value = pageAudioMuted ? 0 : 1;
        gameAudioMasterGain.connect(gameAudioCtx.destination);
      }
      clearBrowserMediaSession();
      return gameAudioCtx;
    }
    function audioOutputNode(ctx) {
      ensureAudioContext();
      return gameAudioMasterGain || ctx.destination;
    }
    function setMasterAudioLevel(level, seconds) {
      if (!gameAudioCtx || !gameAudioMasterGain) return;
      const gain = gameAudioMasterGain.gain;
      const now = gameAudioCtx.currentTime;
      const target = clamp(level, 0, 1);
      try {
        gain.cancelScheduledValues(now);
        gain.setValueAtTime(gain.value, now);
        gain.linearRampToValueAtTime(target, now + Math.max(0, Number(seconds) || 0));
      } catch (error) {
        gain.value = target;
      }
    }
    function loadSoundBuffer(sound) {
      if (!sound || !sound.src) return Promise.resolve(null);
      if (sound.buffer) return Promise.resolve(sound.buffer);
      if (sound.promise) return sound.promise;
      const ctx = ensureAudioContext();
      if (!ctx || !window.fetch) return Promise.resolve(null);
      sound.promise = fetch(sound.src)
        .then(response => response.ok ? response.arrayBuffer() : null)
        .then(buffer => buffer ? ctx.decodeAudioData(buffer.slice(0)) : null)
        .then(buffer => {
          sound.buffer = buffer;
          return buffer;
        })
        .catch(() => null)
        .finally(() => { sound.promise = null; });
      return sound.promise;
    }
    function stopSoundSource(sound, resetOffset) {
      if (!sound) return;
      if (sound.source) {
        if (sound.loop && sound.buffer && gameAudioCtx) {
          const elapsed = Math.max(0, gameAudioCtx.currentTime - (sound.startedAt || 0));
          sound.offset = resetOffset ? 0 : (sound.offset + elapsed) % Math.max(.001, sound.buffer.duration || 1);
        }
        try { sound.source.stop(); } catch (error) {}
        try { sound.source.disconnect(); } catch (error) {}
        sound.source = null;
      }
      if (sound.gain) {
        try { sound.gain.disconnect(); } catch (error) {}
        sound.gain = null;
      }
      sound.paused = true;
      if (resetOffset) sound.offset = 0;
    }
    function playBufferSound(sound, volume, loop) {
      if (!sound || !canPlayGameAudio()) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      loadSoundBuffer(sound).then(buffer => {
        if (!buffer || !canPlayGameAudio()) return;
        if (loop && sound.source) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        source.loop = !!loop;
        gain.gain.value = volume === undefined ? sound.volume : volume;
        source.connect(gain);
        gain.connect(audioOutputNode(ctx));
        if (loop) {
          stopSoundSource(sound, false);
          sound.source = source;
          sound.gain = gain;
          sound.paused = false;
          sound.startedAt = ctx.currentTime - (sound.offset || 0);
          source.onended = () => {
            if (sound.source === source) {
              sound.source = null;
              sound.gain = null;
              sound.paused = true;
            }
          };
          source.start(0, (sound.offset || 0) % Math.max(.001, buffer.duration || 1));
        } else {
          const clip = { source, gain };
          activeSoundClips.push(clip);
          source.onended = () => {
            const index = activeSoundClips.indexOf(clip);
            if (index !== -1) activeSoundClips.splice(index, 1);
            try { gain.disconnect(); } catch (error) {}
          };
          source.start(0);
        }
      });
    }
    function unlockAudio() {
      if (audioUnlocked) return;
      audioUnlocked = true;
      const ctx = ensureAudioContext();
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      Object.keys(sounds).forEach(key => loadSoundBuffer(sounds[key]));
      updateAudioState();
    }
    function canPlayGameAudio() {
      return audioUnlocked && !pageAudioMuted && !document.hidden && game.started && !game.inMenu && !game.over && !game.paused && !game.adActive && !game.externalPause;
    }
    function playSound(name) {
      if (!canPlayGameAudio()) return;
      const base = sounds[name];
      if (!base) return;
      trimActiveSounds(14);
      const now = game.time || performance.now() / 1000;
      if (soundGate[name] !== undefined) {
        if (now < soundGate[name]) return;
        soundGate[name] = now + soundDelay[name];
      }
      try {
        playBufferSound(base, base.volume, false);
      } catch (error) {}
    }
    function playOneShot(name, volume, delay) {
      if (!canPlayGameAudio()) return;
      const base = sounds[name];
      if (!base) return;
      trimActiveSounds(14);
      setTimeout(() => {
        if (!canPlayGameAudio()) return;
        try {
          playBufferSound(base, volume === undefined ? base.volume : volume, false);
        } catch (error) {}
      }, Math.max(0, delay || 0) * 1000);
    }
    let vehicleSoundAt = 0;
    function playVehicleTone(type) {
      if (!canPlayGameAudio()) return;
      const nowMs = performance.now();
      if (nowMs - vehicleSoundAt < (type === "gun" ? 130 : 350)) return;
      vehicleSoundAt = nowMs;
      try {
        const audio = ensureAudioContext();
        if (!audio) return;
        const at = audio.currentTime;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = type === "gun" || type === "impact" ? "sawtooth" : "triangle";
        const pitch = type === "alarm" ? 570 : type === "gun" ? 180 : type === "impact" ? 95 : type === "brake" ? 145 : 72;
        oscillator.frequency.setValueAtTime(pitch, at);
        oscillator.frequency.exponentialRampToValueAtTime(type === "alarm" ? 240 : Math.max(38, pitch * .65), at + .16);
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.linearRampToValueAtTime(type === "alarm" ? .045 : .025, at + .018);
        gain.gain.exponentialRampToValueAtTime(.0001, at + .19);
        oscillator.connect(gain);
        gain.connect(audioOutputNode(audio));
        oscillator.start(at);
        oscillator.stop(at + .2);
      } catch (error) {}
    }
    function playPrepSound(strong) {
      if (!canPlayGameAudio()) return;
      try {
        const ctx = ensureAudioContext();
        if (!ctx) return;
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        const now = ctx.currentTime;
        const hits = strong ? 3 : 2;
        for (let i = 0; i < hits; i++) {
          const t = now + i * (strong ? .055 : .04);
          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(1250 + Math.random() * 850, t);
          filter.Q.setValueAtTime(5.5, t);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime((strong ? .18 : .105) * (1 - i * .14), t);
          gain.gain.exponentialRampToValueAtTime(.001, t + .085);
          filter.connect(gain);
          gain.connect(audioOutputNode(ctx));
          const osc = ctx.createOscillator();
          osc.type = i % 2 ? "triangle" : "square";
          osc.frequency.setValueAtTime(460 + Math.random() * 320, t);
          osc.frequency.exponentialRampToValueAtTime(90 + Math.random() * 90, t + .085);
          osc.connect(filter);
          osc.start(t);
          osc.stop(t + .09);
        }
      } catch (error) {}
    }
    function playReloadSound(kind, delay) {
      if (!canPlayGameAudio()) return;
      const key = kind === "gunner" ? "reloadGunner" : kind === "rifleman" ? "reloadRifleman" : "reloadScavenger";
      const base = sounds[key];
      if (!base) return;
      trimActiveSounds(14);
      setTimeout(() => {
        if (!canPlayGameAudio()) return;
        try {
          playBufferSound(base, base.volume, false);
        } catch (error) {}
      }, Math.max(0, delay || 0) * 1000);
    }
    function playWaveReloadSounds() {
      const seen = {};
      let delay = 0;
      for (let i = 0; i < game.units.length; i++) {
        const kind = game.units[i].kind;
        if (seen[kind]) continue;
        seen[kind] = true;
        playReloadSound(kind, delay);
        delay += .18;
      }
      if (!seen.scavenger && !seen.rifleman && !seen.gunner) playPrepSound(false);
    }
    function pauseAllAudio() {
      clearTimeout(pageAudioPauseTimer);
      pageAudioPauseTimer = 0;
      Object.keys(sounds).forEach(key => {
        stopSoundSource(sounds[key], false);
      });
      for (let i = activeSoundClips.length - 1; i >= 0; i--) {
        try {
          activeSoundClips[i].source.stop();
          activeSoundClips[i].source.disconnect();
          activeSoundClips[i].gain.disconnect();
        } catch (error) {}
        activeSoundClips.splice(i, 1);
      }
      clearBrowserMediaSession();
      try { if (gameAudioCtx && gameAudioCtx.state === "running") gameAudioCtx.suspend(); } catch (error) {}
    }
    function mutePageAudio() {
      pageAudioMuted = true;
      clearTimeout(pageAudioPauseTimer);
      setMasterAudioLevel(0, .08);
      pageAudioPauseTimer = setTimeout(() => {
        pageAudioPauseTimer = 0;
        if (pageAudioMuted) pauseAllAudio();
      }, 100);
    }
    function resumePageAudio() {
      pageAudioMuted = false;
      clearTimeout(pageAudioPauseTimer);
      pageAudioPauseTimer = 0;
      if (!gameAudioCtx) return;
      const resume = gameAudioCtx.state === "suspended" ? gameAudioCtx.resume().catch(() => {}) : Promise.resolve();
      resume.then(() => {
        if (pageAudioMuted) return;
        setMasterAudioLevel(1, .12);
        updateAudioState();
      });
    }
    function resetRunAudio() {
      Object.keys(soundGate).forEach(key => { soundGate[key] = 0; });
      for (let i = activeSoundClips.length - 1; i >= 0; i--) {
        try {
          activeSoundClips[i].source.stop();
          activeSoundClips[i].source.disconnect();
          activeSoundClips[i].gain.disconnect();
        } catch (error) {}
        activeSoundClips.splice(i, 1);
      }
      ["ambience", "monsters"].forEach(key => {
        const sound = sounds[key];
        if (!sound) return;
        stopSoundSource(sound, true);
      });
    }
    function trimActiveSounds(limit) {
      while (activeSoundClips.length > limit) {
        const clip = activeSoundClips.shift();
        try {
          clip.source.stop();
          clip.source.disconnect();
          clip.gain.disconnect();
        } catch (error) {}
      }
    }
    function markShotSound() {
      game.shotAudioTimer = .85;
    }
    function tutorialAllowsElement(el) {
      if (!tutorial.active || !el) return true;
      return el.id === "tutorialNextBtn";
    }
    function tutorialAllowsCanvas(point) {
      return !tutorial.active;
    }
    function updateAudioState() {
      if (!audioUnlocked) return;
      const ambience = sounds.ambience;
      const monsters = sounds.monsters;
      if (!canPlayGameAudio()) {
        pauseAllAudio();
        return;
      }
      try { if (gameAudioCtx && gameAudioCtx.state === "suspended") gameAudioCtx.resume(); } catch (error) {}
      const canPlayLoop = game.prepTimer <= 0;
      const shouldPlayShots = canPlayLoop && game.shotAudioTimer > 0;
      const shouldPlayMonsters = canPlayLoop && game.enemies.length > 0;
      if (shouldPlayShots) {
        ambience.volume = .10;
        if (ambience.paused) playBufferSound(ambience, .10, true);
      } else if (!ambience.paused) {
        stopSoundSource(ambience, false);
      }
      if (shouldPlayMonsters) {
        monsters.volume = .15;
        if (monsters.paused) playBufferSound(monsters, .15, true);
      } else if (!monsters.paused) {
        stopSoundSource(monsters, false);
      }
    }
    function loadSpriteFrames(prefix, count) {
      const frames = [];
      for (let i = 0; i < count; i++) {
        const image = new Image();
        image.src = prefix + String(i).padStart(2, "0") + ".webp";
        frames.push(image);
      }
      return frames;
    }
    function warmSpriteFrames() {
      const decode = () => {
        for (let i = 0; i < spriteFrameSets.length; i++) {
          const frames = spriteFrameSets[i];
          for (let j = 0; j < frames.length; j++) {
            const image = frames[j];
            if (image && image.decode) image.decode().catch(() => {});
          }
        }
      };
      if ("requestIdleCallback" in window) requestIdleCallback(decode, { timeout: 2500 });
      else setTimeout(decode, 700);
    }
    const yandexPlatform = {
      ysdk: null,
      initPromise: null,
      playerPromise: null,
      leaderboardsPromise: null,
      catalogPromise: null,
      gamesApiRetryPromise: null,
      paymentsPromise: null,
      readySent: false,
      gameplayActive: null,
      lifecycleBound: false,
      handlers: {},
      init() {
        if (this.initPromise) return this.initPromise;
        this.initPromise = this.loadSdk()
          .then(() => window.YaGames && window.YaGames.init ? window.YaGames.init() : null)
          .then(ysdk => {
            this.ysdk = ysdk;
            const lang = ysdk && ysdk.environment && ysdk.environment.i18n && ysdk.environment.i18n.lang;
            if (lang) document.documentElement.lang = lang;
            this.bindLifecycle();
            if (ysdk && document.body.classList.contains("app-ready") && !document.body.classList.contains("app-loading")) this.ready();
            return ysdk;
          })
          .catch(() => null);
        return this.initPromise;
      },
      loadSdk() {
        if (location.protocol === "file:" || (window.YaGames && window.YaGames.init)) return Promise.resolve();
        const existing = document.querySelector('script[data-yandex-sdk="true"]');
        if (existing) {
          if (existing.dataset.loaded === "true" || window.YaGames && window.YaGames.init) return Promise.resolve();
          if (existing.dataset.loadFailed === "true") return Promise.resolve();
          return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
              existing.dataset.loadFailed = "true";
              resolve();
            }, 8000);
            existing.addEventListener("load", () => {
              clearTimeout(timeout);
              existing.dataset.loaded = "true";
              resolve();
            }, { once: true });
            existing.addEventListener("error", () => {
              clearTimeout(timeout);
              existing.dataset.loadFailed = "true";
              resolve();
            }, { once: true });
          });
        }
        return new Promise(resolve => {
          const script = document.createElement("script");
          const timeout = setTimeout(() => {
            script.dataset.loadFailed = "true";
            resolve();
          }, 8000);
          script.src = "/sdk.js";
          script.async = true;
          script.dataset.yandexSdk = "true";
          script.onload = () => {
            clearTimeout(timeout);
            script.dataset.loaded = "true";
            resolve();
          };
          script.onerror = () => {
            clearTimeout(timeout);
            script.dataset.loadFailed = "true";
            resolve();
          };
          document.head.appendChild(script);
        });
      },
      bindLifecycle() {
        if (this.lifecycleBound || !this.ysdk || !this.ysdk.on) return;
        this.lifecycleBound = true;
        this.ysdk.on("game_api_pause", () => this.handlers.onPause && this.handlers.onPause());
        this.ysdk.on("game_api_resume", () => this.handlers.onResume && this.handlers.onResume());
      },
      getLanguage() {
        return this.ysdk && this.ysdk.environment && this.ysdk.environment.i18n && this.ysdk.environment.i18n.lang;
      },
      setHandlers(handlers) {
        this.handlers = handlers || {};
      },
      getPlayer() {
        if (this.playerPromise) return this.playerPromise;
        this.playerPromise = this.init()
          .then(ysdk => {
            if (!ysdk) return null;
            if (ysdk.player) return ysdk.player;
            if (typeof ysdk.getPlayer === "function") return ysdk.getPlayer();
            return null;
          })
          .catch(() => null);
        return this.playerPromise;
      },
      getCloudSave() {
        return this.getPlayer().then(player => {
          if (!player || typeof player.getData !== "function") throw new Error("Player cloud storage is unavailable");
          return Promise.resolve(player.getData([CLOUD_SAVE_KEY])).then(data => data && data[CLOUD_SAVE_KEY] ? data[CLOUD_SAVE_KEY] : null);
        });
      },
      setCloudSave(data, flush) {
        return this.getPlayer().then(player => {
          if (!player || typeof player.setData !== "function") throw new Error("Player cloud storage is unavailable");
          const payload = {};
          payload[CLOUD_SAVE_KEY] = data;
          return Promise.resolve(player.setData(payload, !!flush));
        });
      },
      ready() {
        if (this.readySent) return;
        const api = this.ysdk && this.ysdk.features && this.ysdk.features.LoadingAPI;
        if (!this.ysdk) return;
        if (!api || typeof api.ready !== "function") return;
        this.readySent = true;
        try {
          api.ready();
        } catch (error) {}
      },
      gameplay(active) {
        if (this.gameplayActive === active) return;
        this.gameplayActive = active;
        const api = this.ysdk && this.ysdk.features && this.ysdk.features.GameplayAPI;
        if (!api) return;
        try {
          if (active && api.start) api.start();
          if (!active && api.stop) api.stop();
        } catch (error) {}
      },
      getLeaderboards() {
        if (this.leaderboardsPromise) return this.leaderboardsPromise;
        this.leaderboardsPromise = this.init()
          .then(ysdk => {
            if (!ysdk) return null;
            if (ysdk.leaderboards) return { api: ysdk.leaderboards, legacy: false };
            if (typeof ysdk.getLeaderboards === "function") {
              return Promise.resolve(ysdk.getLeaderboards())
                .then(api => api ? { api, legacy: true } : null);
            }
            return null;
          })
          .catch(() => null);
        return this.leaderboardsPromise;
      },
      getLeaderboardPlayerEntry(connection, name) {
        if (!connection || !connection.api) return Promise.reject(new Error("Leaderboards unavailable"));
        if (connection.legacy && typeof connection.api.getLeaderboardPlayerEntry === "function") {
          return Promise.resolve(connection.api.getLeaderboardPlayerEntry(name));
        }
        if (!connection.legacy && typeof connection.api.getPlayerEntry === "function") {
          return Promise.resolve(connection.api.getPlayerEntry(name));
        }
        return Promise.reject(new Error("Player leaderboard entry unavailable"));
      },
      async getLeaderboardData(name, quantityTop) {
        const connection = await this.getLeaderboards();
        if (!connection || !connection.api) throw new Error("Leaderboards unavailable");
        const limit = Math.max(1, Math.min(20, Math.floor(Number(quantityTop) || 20)));
        let entriesPromise;
        if (connection.legacy && typeof connection.api.getLeaderboardEntries === "function") {
          entriesPromise = Promise.resolve(connection.api.getLeaderboardEntries(name, {
            quantityTop: limit,
            includeUser: true,
            quantityAround: 1
          }));
        } else if (!connection.legacy && typeof connection.api.getEntries === "function") {
          entriesPromise = Promise.resolve(connection.api.getEntries(name, {
            quantityTop: limit,
            includeUser: true,
            quantityAround: 1
          }));
        } else {
          throw new Error("Leaderboard entries unavailable");
        }
        const results = await Promise.all([
          entriesPromise,
          this.getLeaderboardPlayerEntry(connection, name).catch(() => null)
        ]);
        const board = results[0] || {};
        const entries = Array.isArray(board.entries) ? board.entries : [];
        return {
          entries,
          userRank: Math.max(1, Math.floor(Number(board.userRank) || 1)),
          playerEntry: results[1]
        };
      },
      async setLeaderboardScore(name, score) {
        try {
          const connection = await this.getLeaderboards();
          if (!connection || !connection.api) return false;
          const numericScore = Number(score);
          if (!Number.isFinite(numericScore) || numericScore < 0 || !LEADERBOARD_CONFIG[name]) return false;
          const value = Math.max(LEADERBOARD_CONFIG[name].minimum, Math.floor(numericScore));
          const playerEntry = await this.getLeaderboardPlayerEntry(connection, name).catch(() => null);
          if (playerEntry && value <= Math.floor(Number(playerEntry.score) || 0)) return true;
          if (connection.legacy && typeof connection.api.setLeaderboardScore === "function") {
            await Promise.resolve(connection.api.setLeaderboardScore(name, value));
            return true;
          }
          if (typeof connection.api.setScore !== "function") return false;
          if (this.ysdk && typeof this.ysdk.isAvailableMethod === "function") {
            const available = await this.ysdk.isAvailableMethod("leaderboards.setScore");
            if (!available) return false;
          }
          await Promise.resolve(connection.api.setScore(name, value));
          return true;
        } catch (error) {
          return false;
        }
      },
      showRewardedVideo() {
        const adv = this.ysdk && this.ysdk.adv;
        if (!adv || !adv.showRewardedVideo) return Promise.reject(new Error("Rewarded ads are unavailable"));
        return new Promise((resolve, reject) => {
          let rewarded = false;
          adv.showRewardedVideo({
            callbacks: {
              onOpen: () => handleAdOpen(),
              onRewarded: () => { rewarded = true; },
              onClose: () => {
                handleAdClose();
                rewarded ? resolve() : reject(new Error("Reward was not granted"));
              },
              onError: error => {
                handleAdClose();
                reject(error || new Error("Rewarded ad error"));
              }
            }
          });
        });
      },
      showFullscreenAd() {
        const adv = this.ysdk && this.ysdk.adv;
        if (!adv || !adv.showFullscreenAdv) return Promise.resolve(false);
        return new Promise(resolve => {
          let settled = false;
          let timeout;
          const finish = shown => {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            resolve(!!shown);
          };
          timeout = setTimeout(() => finish(false), 15000);
          try {
            adv.showFullscreenAdv({ callbacks: {
              onOpen: () => {
                clearTimeout(timeout);
                timeout = setTimeout(() => finish(false), 180000);
              },
              onClose: wasShown => finish(wasShown),
              onError: () => finish(false)
            } });
          } catch (error) { finish(false); }
        });
      },
      getPaymentsApi() {
        if (this.paymentsPromise) return this.paymentsPromise;
        this.paymentsPromise = this.init()
          .then(ysdk => {
            if (!ysdk) {
              this.paymentsPromise = null;
              return null;
            }
            if (typeof ysdk.getPayments === "function") {
              return Promise.resolve(ysdk.getPayments())
                .catch(() => ysdk.payments || null)
                .then(payments => {
                  payments = payments || ysdk.payments || null;
                  if (!payments) this.paymentsPromise = null;
                  return payments;
                });
            }
            return ysdk.payments || null;
          })
          .catch(() => {
            this.paymentsPromise = null;
            return null;
          });
        return this.paymentsPromise;
      },
      getFlags(params) {
        const fallback = params && params.defaultFlags ? params.defaultFlags : {};
        return this.init()
          .then(ysdk => {
            if (!ysdk || typeof ysdk.getFlags !== "function") return fallback;
            return Promise.resolve(ysdk.getFlags(params || {})).catch(() => fallback);
          })
          .catch(() => fallback);
      },
      async getGamesApi() {
        let ysdk = await this.init();
        if (!ysdk && window.YaGames && typeof window.YaGames.init === "function") {
          if (!this.gamesApiRetryPromise) {
            this.initPromise = null;
            this.gamesApiRetryPromise = this.init().finally(() => { this.gamesApiRetryPromise = null; });
          }
          ysdk = await this.gamesApiRetryPromise;
        }
        return ysdk && ysdk.features && ysdk.features.GamesAPI;
      },
      getAllGames() {
        return this.getGamesApi().then(gamesApi => {
          return gamesApi && typeof gamesApi.getAllGames === "function" ? gamesApi.getAllGames() : null;
        });
      },
      getGameByID(appId) {
        return this.getGamesApi().then(gamesApi => {
          return gamesApi && typeof gamesApi.getGameByID === "function" ? gamesApi.getGameByID(appId) : null;
        });
      },
      purchase(productId) {
        return this.getPaymentsApi().then(payments => {
          if (!payments || typeof payments.purchase !== "function") return Promise.reject(new Error("Payments are unavailable"));
          return Promise.resolve(payments.purchase({ id: productId }));
        });
      },
      getCatalog() {
        if (this.catalogPromise) return this.catalogPromise;
        this.catalogPromise = this.getPaymentsApi().then(payments => {
          if (!payments || typeof payments.getCatalog !== "function") {
            this.catalogPromise = null;
            return [];
          }
          return Promise.resolve(payments.getCatalog()).then(list => Array.isArray(list) ? list : []);
        }).catch(() => {
          this.catalogPromise = null;
          return [];
        });
        return this.catalogPromise;
      },
      getPurchases() {
        return this.getPaymentsApi().then(payments => {
          if (!payments || typeof payments.getPurchases !== "function") return Promise.resolve([]);
          return Promise.resolve(payments.getPurchases()).then(list => Array.isArray(list) ? list : []);
        }).catch(() => []);
      },
      consumePurchase(purchaseToken) {
        return this.getPaymentsApi().then(payments => {
          if (!payments || typeof payments.consumePurchase !== "function") throw new Error("Purchase consumption is unavailable");
          return Promise.resolve(payments.consumePurchase(purchaseToken));
        });
      }
    };
    let stickyBannerUpdate = Promise.resolve();
    function syncStickyBanner() {
      stickyBannerUpdate = stickyBannerUpdate.catch(() => {}).then(async () => {
        const ysdk = await yandexPlatform.init();
        const adv = ysdk && ysdk.adv;
        const method = effectiveNoAds() ? "hideBannerAdv" : "showBannerAdv";
        if (adv && typeof adv[method] === "function") {
          try { await adv[method](); }
          catch (error) { console.warn("[Ads] sticky banner update failed", error); }
        }
      });
      return stickyBannerUpdate;
    }
    function achievement(name) {
      if (save.achievements.indexOf(name) !== -1) return;
      save.achievements.push(name);
      save.metal += 25;
      spawnText(CONFIG.width * .5, 150, t("achievement.prefix") + achievementName(name), "#ffcf86", 4.2);
      saveGame();
    }
    function achievementName(name) {
      const keys = { "Инженер": "achievement.engineer", "Защитник": "achievement.defender", "Снабжение": "achievement.supply", "Богач": "achievement.rich", "Первая кровь": "achievement.first_blood", "Волна 5": "achievement.wave5", "Победа": "achievement.victory" };
      return keys[name] ? t(keys[name]) : name;
    }
    function handleAdOpen() {
      game.adPausedBefore = game.paused;
      game.adActive = true;
      game.paused = true;
      setPauseButtonText();
      pauseAllAudio();
      yandexPlatform.gameplay(false);
      markUiDirty();
    }
    function handleAdClose() {
      game.adActive = false;
      if (game.started && !game.inMenu && !game.over) game.paused = game.externalPause ? true : !!game.adPausedBefore;
      setPauseButtonText();
      yandexPlatform.gameplay(gameplayCanRun());
      updateAudioState();
      markUiDirty();
    }
    function gameplayCanRun() {
      return game.started && !game.inMenu && !game.paused && !game.over && !game.adActive && !document.hidden && !pageAudioMuted;
    }
    function applyPlatformPause(active) {
      const shouldPauseForPage = !!active || document.hidden || pageWindowBlurred;
      if (shouldPauseForPage) mutePageAudio();
      else resumePageAudio();
      if (game.adActive) return;
      if (shouldPauseForPage) {
        if (!game.externalPause) {
          game.externalPause = true;
          game.externalPausedBefore = !!game.paused;
        }
        if (game.started && !game.inMenu && !game.over) {
          game.paused = true;
          setPauseButtonText();
        }
        yandexPlatform.gameplay(false);
        markUiDirty();
        return;
      }
      if (game.externalPause) {
        game.externalPause = false;
        if (game.started && !game.inMenu && !game.over) game.paused = !!game.externalPausedBefore;
      }
      setPauseButtonText();
      updateAudioState();
      yandexPlatform.gameplay(gameplayCanRun());
      markUiDirty();
    }
    function watchRewardedAd(onReward, failText) {
      if (game.adActive || adGate.busy) return Promise.reject(new Error("Ad already active"));
      if (effectiveNoAds()) {
        if (onReward) onReward();
        saveGame();
        updateStartMenu();
        markUiDirty();
        return Promise.resolve();
      }
      adGate.busy = true;
      setAdButtonsDisabled(true);
      return yandexPlatform.init()
        .then(() => yandexPlatform.showRewardedVideo())
        .then(() => {
          if (onReward) onReward();
          saveGame();
          updateStartMenu();
          resumeGameplayAfterReward();
          markUiDirty();
        })
        .catch(() => {
          showAdNotice(failText || t("ads.unavailable"));
        })
        .finally(() => {
          adGate.busy = false;
          setAdButtonsDisabled(false);
        });
    }
    const adGate = { activeSeconds: 0, lastShownAt: 0, busy: false, transition: "", usedTransitions: new Set(), skipNextDayInterstitial: false };
    function atLeastOneAdPause(key, continuation) {
      if (adGate.busy) return;
      const safe = !effectiveNoAds() && !game.adActive && !document.hidden &&
        (game.inMenu || game.over || game.paused) && !adGate.usedTransitions.has(key) &&
        adGate.activeSeconds - adGate.lastShownAt >= 90 && yandexPlatform.ysdk;
      if (!safe) { continuation(); return; }
      adGate.busy = true;
      adGate.transition = key;
      adGate.usedTransitions.add(key);
      handleAdOpen();
      yandexPlatform.showFullscreenAd().then(shown => {
        if (shown) adGate.lastShownAt = adGate.activeSeconds;
      }).catch(() => {}).finally(() => {
        handleAdClose();
        adGate.busy = false;
        adGate.transition = "";
        continuation();
      });
    }
    function watchTransitionReward(onReward) {
      if (adGate.busy || game.adActive) return;
      if (effectiveNoAds()) {
        onReward();
        saveGame(); writeRunSave();
        return;
      }
      adGate.busy = true;
      setAdButtonsDisabled(true);
      yandexPlatform.init().then(() => yandexPlatform.showRewardedVideo()).then(() => {
        onReward();
        saveGame(); writeRunSave();
      }).catch(() => {
        if (game.raidReturnPending && ui.metaText) ui.metaText.textContent = t("ads.unavailable");
        else showAdNotice(t("ads.unavailable"));
      }).finally(() => {
        adGate.busy = false;
        setAdButtonsDisabled(false);
        updateEndAdButtons();
      });
    }
    function adAmmoAmount(ratio) {
      return Math.min(Math.max(0, game.ammoCapacity - ammoTotalAvailable()), Math.round(ammoSupplyBasisForWave(game.wave) * ratio));
    }
    function raidBonusAmmoAmount() {
      return Math.min(Math.max(0, game.ammoCapacity - ammoTotalAvailable()), Math.max(0, Math.floor(game.raidReturnResult?.bonusAmmo || 0)));
    }
    function claimTransitionAmmo(kind, ratio) {
      const day = onslaughtNumber(game.wave);
      const key = kind + day;
      if (game.adBonusClaims[key] || (kind === "raid" ? raidBonusAmmoAmount() : adAmmoAmount(ratio)) <= 0) return;
      watchTransitionReward(() => {
        const amount = kind === "raid" ? raidBonusAmmoAmount() : adAmmoAmount(ratio);
        game.adBonusClaims[key] = true;
        game.ammoReserve += amount;
        showBanner(t("ads.ammo_received", { value: amount }), 2.4);
        markUiDirty(); updateEndAdButtons();
        if (kind === "raid" && ui.metaModal?.style.display === "grid") showRaidReturnSummary();
      });
    }
    function showAdNotice(text) {
      if (game.inMenu || game.over || (ui.startMenu && ui.startMenu.style.display === "grid") || (ui.modal && ui.modal.style.display === "grid")) {
        showBanner("");
        showMetaModal(text, "", "");
        return;
      }
      showBanner(text, 1.4);
    }
    function resumeGameplayAfterReward() {
      game.adActive = false;
      setAdButtonsDisabled(false);
      if (game.started && !game.inMenu && !game.over) {
        setPauseButtonText();
        updateAudioState();
        yandexPlatform.gameplay(gameplayCanRun());
      }
    }
    function setAdButtonsDisabled(disabled) {
      if (ui.reviveAdBtn) ui.reviveAdBtn.disabled = disabled || !canReviveNow();
      if (ui.doubleRewardAdBtn) ui.doubleRewardAdBtn.disabled = disabled || !canClaimResultBundle();
      // The next-day button must not accept a click while the rewarded ad is closing.
      const nextDayButton = document.getElementById("restart");
      if (nextDayButton && game.over && game.win) nextDayButton.disabled = disabled;
      if (ui.storySignalBtn) ui.storySignalBtn.disabled = disabled || !resultStoryScenes().length;
      if (ui.dailyAdBtn) ui.dailyAdBtn.disabled = disabled || !canClaimImprovedDaily();
      if (ui.emergencySupplyBtn) ui.emergencySupplyBtn.disabled = disabled || !canUseEmergencySupply();
      if (ui.emergencyRescueAdBtn) ui.emergencyRescueAdBtn.disabled = disabled || !(game.emergencyBaseRescueOffered && !game.emergencyBaseRescueUsed);
      if (ui.raidReviveBtn) ui.raidReviveBtn.disabled = disabled || !game.raid?.defeated || !!game.raid?.revived;
    }
    function handleRestartButton() {
      if (game.over && game.win) {
        if (adGate.busy || game.adActive) return;
        // A rewarded video was already watched on this results screen.
        // Do not request another ad before starting the next day.
        if (adGate.skipNextDayInterstitial) {
          adGate.skipNextDayInterstitial = false;
          continueOnslaught();
        } else {
          atLeastOneAdPause((game.modulesViewedBetweenDays ? "modules-to-day-" : "day-") + game.wave, continueOnslaught);
        }
        return;
      }
      if (canReviveNow()) {
        finalizeRun(false);
        showFinalRunScreen(false);
        return;
      }
      finalizePendingRun(false);
      atLeastOneAdPause("defeat-retry-" + game.wave, restart);
    }
    function confirmNewRunIfNeeded() {
      if (!hasRunSave()) {
        clearRunSave();
        restart();
        return;
      }
      const html =
        "<div class=\"meta-item\"><b>" + t("menu.new_game_confirm_title") + "</b><br>" + t("menu.new_game_confirm_text") + "</div>" +
        "<div class=\"menu-row\"><button id=\"confirmNewRunYes\">" + t("common.yes") + "</button><button id=\"confirmNewRunNo\">" + t("common.no") + "</button></div>";
      showMetaModal(t("menu.new_game_confirm_title"), "", html);
      bindPress(document.getElementById("confirmNewRunYes"), () => {
        if (ui.metaModal) ui.metaModal.style.display = "none";
        clearRunSave();
        restart();
      });
      bindPress(document.getElementById("confirmNewRunNo"), () => {
        if (ui.metaModal) ui.metaModal.style.display = "none";
        updateStartMenu();
      });
    }

// GAME ACTIONS
    function countByKind(list, kind) {
      let count = 0;
      for (let i = 0; i < list.length; i++) if (list[i].kind === kind) count++;
      return count;
    }
    function unitPlacementKind(unit) {
      if (unit && unit.placementKind) return unit.placementKind;
      if (unit && unit.starter) return Number(unit.slot) === 1 ? "starter2" : "starter1";
      return unit && unit.kind ? unit.kind : "scavenger";
    }
    function unitPlacementIndex(unit) {
      const key = unitPlacementKind(unit);
      if (key === "starter1" || key === "starter2") return 0;
      if (Number.isFinite(Number(unit && unit.placementIndex))) return Number(unit.placementIndex);
      return Math.max(0, Number(unit && unit.slot) || 0);
    }
    function unitPlacementPoint(unit) {
      const key = unitPlacementKind(unit);
      const list = placement.points[key] || [];
      return list[unitPlacementIndex(unit)] || null;
    }
    function unitSpriteDefault(kind) {
      return UNIT_SPRITE_DEFAULTS[kind] || UNIT_SPRITE_DEFAULTS.scavenger;
    }
    function unitSpriteSize(unit) {
      const point = unitPlacementPoint(unit);
      const value = point && Number(point.size);
      return clamp(Number.isFinite(value) ? value : unitSpriteDefault(unitPlacementKind(unit)), 50, 180);
    }
    function unitDisplayPoint(unit) {
      return {
        x: unit.x,
        y: unit.y
      };
    }
    function unitHitRadius(unit) {
      return Math.max(36, unitSpriteSize(unit) * .5);
    }
    function unitMuzzleIndex(kind, index) {
      if (kind === "starter1") return 0;
      if (kind === "starter2") return 1;
      return index;
    }
    function unitMuzzleKind(kind) {
      return kind === "starter1" || kind === "starter2" ? "scavenger" : kind;
    }
    function unitSpriteAnchor(unit) {
      const point = unitPlacementPoint(unit);
      if (point && Number.isFinite(Number(point.spriteDx)) && Number.isFinite(Number(point.spriteDy))) {
        return {
          x: point.x + Number(point.spriteDx),
          y: point.y + Number(point.spriteDy)
        };
      }
      return shotOrigin(unit);
    }
    function fallbackUnitPoints(kind) {
      const points = {
        starter1: [{ x: 154, y: 246 }],
        starter2: [{ x: 202, y: 236 }],
        scavenger: [{ x: 130, y: 356 }, { x: 178, y: 348 }, { x: 226, y: 356 }],
        rifleman: [{ x: 120, y: 252 }, { x: 176, y: 244 }, { x: 232, y: 252 }],
        gunner: [{ x: 286, y: 382 }, { x: 318, y: 374 }, { x: 342, y: 388 }]
      };
      return points[kind] || points.scavenger;
    }
    function slotLimit(kind) {
      const list = placement.points[kind];
      return list && list.length ? list.length : fallbackUnitPoints(kind).length;
    }
    function occupiedUnitSlots(kind) {
      return countByKind(game.units, kind);
    }
    function firstFreeUnitSlot(kind) {
      const used = new Set(game.units.filter(unit => unit.kind === kind).map(unit => Number(unit.slot)));
      for (let slot = 0; slot < slotLimit(kind); slot++) if (!used.has(slot)) return slot;
      return -1;
    }
    function occupiedTurretSlots(kind) {
      return countByKind(game.turrets, kind);
    }
    function unitVisualPosition(kind, index) {
      const saved = placement.points[kind];
      const list = saved && saved.length ? saved : fallbackUnitPoints(kind);
      return list[Math.min(index, list.length - 1)] || fallbackUnitPoints(kind)[0];
    }
    function turretVisualPosition(kind, index) {
      const key = kind === "tesla" ? "teslaTurret" : "machineTurret";
      const list = placement.points[key];
      return list[Math.min(index || 0, list.length - 1)] || (kind === "tesla" ? { x: 318, y: 606, r: 0, s: .45, flip: 1 } : { x: 246, y: 622, r: 0, s: .45, flip: 1 });
    }
    function turretSlotLimit(kind) {
      const key = kind === "tesla" ? "teslaTurret" : "machineTurret";
      const list = placement.points[key];
      const savedLimit = list && list.length ? list.length : CONFIG.turretLimits[kind] || 1;
      return Math.min(CONFIG.turretLimits[kind] || savedLimit, savedLimit);
    }
    function turretCost(kind) {
      const cfg = CONFIG.turrets[kind];
      return Math.round(cfg.cost * dayProgression(game.wave).turretCost);
    }
    function coolTurret(turret, dt) {
      const cfg = CONFIG.turrets[turret.kind];
      const overheatCoolMult = turret.overheated ? (cfg.overheatCoolMult || 1.1) : 1;
      const coolSpeed = cfg.heatCool * (1 + moduleLevel("generator") * .05) * overheatCoolMult * (hordeRewardActive("cooling") ? 1.35 : 1);
      turret.heat = Math.max(0, (turret.heat || 0) - coolSpeed * dt);
      if (turret.overheated && turret.heat <= (cfg.resumeHeat || 0)) turret.overheated = false;
    }
    function heatTurret(turret) {
      if (game.boosterTurretOverload) return;
      const cfg = CONFIG.turrets[turret.kind];
      const overloadHeat = game.generatorOverloadTimer > 0 ? CONFIG.balance.generatorOverloadHeatMult : 1;
      const shotInterval = Math.max(.08, turret.cd || turretStat(turret, "fireRate"));
      // Faster firing changes heat per shot only slightly; sustained heat is balanced per second.
      const speedHeat = Math.pow(cfg.rate / shotInterval, .12);
      const heatPerSecond = cfg.heatPerShot / cfg.rate;
      turret.heat = Math.min(100, (turret.heat || 0) + heatPerSecond * shotInterval * overloadHeat * speedHeat);
      if (turret.heat >= 100 && !turret.overheated) {
        turret.heat = 100;
        turret.overheated = true;
        spawnText(turret.x, turret.y - 106, t("combat.overheat"), "#ff6b4a", 4);
      }
    }
    function coolUnitWeapon(unit, dt) {
      if (unit.kind !== "gunner") return;
      const reloadLevel = unit.upgrades && unit.upgrades.reload ? unit.upgrades.reload : 0;
      const coolingBonus = 1 + reloadLevel * .12;
      const cool = CONFIG.balance.gunnerHeatCool * coolingBonus * (unit.overheated ? 1.35 : 1);
      unit.heat = Math.max(0, (unit.heat || 0) - cool * dt);
      if (unit.overheated && unit.heat <= 0) {
        unit.overheated = false;
      }
    }
    function heatUnitWeapon(unit, rate) {
      if (unit.kind !== "gunner") return;
      const baseRate = objectBaseStat(unit, "fireRate") || CONFIG.units.gunner.rate;
      const speedHeat = Math.pow(baseRate / Math.max(.08, rate), 1.35);
      unit.heat = Math.min(100, (unit.heat || 0) + CONFIG.balance.gunnerHeatPerShot * speedHeat);
      if (unit.heat >= 100 && !unit.overheated) {
        unit.heat = 100;
        unit.overheated = true;
        unit.reloadTimer = Math.max(unit.reloadTimer, 2.2);
        const point = unitDisplayPoint(unit);
        spawnText(point.x, point.y - 58, t("combat.overheat"), "#ff6b4a", 4);
      }
    }
    function canAfford(cost) {
      return game.scrap >= cost;
    }
    function spend(cost) {
      if (!canAfford(cost)) return false;
      game.scrap -= cost;
      markUiDirty();
      writeRunSave();
      return true;
    }
    function markUiDirty() {
      game.uiDirty = true;
    }
    function moduleLevel(key) {
      const cfg = CONFIG.modules[key];
      if (!cfg) return 0;
      return Math.max(0, Math.min(cfg.max || 10, Math.floor(Number(save.modules && save.modules[key]) || 0)));
    }
    function baseArmorMultiplier(level = moduleLevel("baseArmor")) {
      return 1 + level * .02;
    }
    function startingBaseMaxHp() {
      return Math.round((650 + reserveHpBonus()) * baseArmorMultiplier());
    }
    function refreshBaseArmorHp(previousLevel) {
      if (!game.started) return;
      const oldMax = Math.max(1, game.maxHp);
      const bonusHp = Math.max(0, game.bonusBaseHp || 0);
      const structureHp = Math.max(1, oldMax - bonusHp);
      const ratio = clamp(game.hp / oldMax, 0, 1);
      game.maxHp = Math.round(structureHp / baseArmorMultiplier(previousLevel) * baseArmorMultiplier()) + bonusHp;
      game.hp = Math.min(game.maxHp, Math.round(game.maxHp * ratio));
      markUiDirty();
    }
    function ammoStats(kind) {
      const base = CONFIG.ammo[kind];
      return {
        magazine: Math.round(base.magazine * (1 + moduleLevel("ammoDepot") * .05)),
        reload: Math.max(.75, base.reload)
      };
    }
    function unitMagazineBonus(kind) {
      return kind === "gunner" ? 20 : kind === "rifleman" ? 10 : 5;
    }
    function unitStat(unit, key) {
      let value = unit.stats && unit.stats[key] !== undefined ? unit.stats[key] : CONFIG.units[unit.kind][key];
      if (key === "damage" && CONFIG.units[unit.kind]) value *= 1 + moduleLevel("barrels") * .03;
      return value;
    }
    function turretStat(turret, key) {
      const value = turret.stats && turret.stats[key] !== undefined ? turret.stats[key] : CONFIG.turrets[turret.kind][key];
      return key === "range" ? value * (1 + moduleLevel("turretRange") * .015) : value;
    }
    function steppedMultiplier(steps, level) {
      if (!steps || !steps.length) return 1;
      return steps[Math.min(Math.max(0, level || 0), steps.length - 1)];
    }
    function objectBaseStat(obj, key) {
      if (obj.baseStats && obj.baseStats[key] !== undefined) return obj.baseStats[key];
      const cfg = CONFIG.units[obj.kind] || CONFIG.turrets[obj.kind] || {};
      return cfg[key] !== undefined ? cfg[key] : obj.stats[key];
    }
    function objectUpgradeMax(obj, key) {
      const isTurret = obj.kind === "machine" || obj.kind === "tesla";
      if (key === "range") return isTurret ? CONFIG.balance.maxTurretRangeLevel : CONFIG.balance.maxUnitRangeLevel;
      if (key === "rate") return CONFIG.balance.maxTurretRateLevel;
      if (key === "reload") return CONFIG.balance.maxUnitReloadLevel;
      if (key === "damage") return CONFIG.balance.maxDamageLevel;
      if (key === "stun") return 4;
      if (key === "magazine") return 6;
      return 99;
    }
    function objectUpgradeAtMax(obj, key) {
      return (obj.upgrades && obj.upgrades[key] ? obj.upgrades[key] : 0) >= objectUpgradeMax(obj, key);
    }
    function createUnit(kind, pos, flags) {
      const cfg = CONFIG.units[kind];
      const ammo = ammoStats(kind);
      return Object.assign({
        id: game.nextId++,
        kind,
        slot: flags && flags.slot !== undefined ? flags.slot : countByKind(game.units, kind),
        x: pos.x,
        y: pos.y,
        cd: Math.random() * cfg.rate,
        flash: 0,
        heat: 0,
        overheated: false,
        ammo: ammo.magazine,
        magazine: ammo.magazine,
        reloadTime: ammo.reload,
        reloadTimer: 0,
        stats: {
          damage: cfg.dmg,
          range: cfg.range,
          fireRate: cfg.rate,
          accuracy: cfg.acc,
          magazine: ammo.magazine,
          reloadTime: ammo.reload
        },
        baseStats: { damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, reloadTime: ammo.reload },
        upgrades: { damage: 0, magazine: 0, reload: 0, range: 0 }
      }, flags || {});
    }
    function buyUnit(kind) {
      const cfg = CONFIG.units[kind];
      const freeTutorialBuy = tutorial.active && tutorial.step === "rifleman" && kind === "rifleman";
      if (game.over || game.paused || (!freeTutorialBuy && game.scrap < cfg.cost) || occupiedUnitSlots(kind) >= slotLimit(kind)) return;
      const slot = firstFreeUnitSlot(kind);
      if (slot < 0) return;
      const pos = unitVisualPosition(kind, slot);
      if (!pos || typeof pos.x !== "number" || typeof pos.y !== "number") return;
      if (!freeTutorialBuy) game.scrap -= cfg.cost;
      const unit = createUnit(kind, pos, { slot });
      chargeNewUnitAmmo(unit);
      game.units.push(unit);
      if (tutorial.active && tutorial.step === "rifleman" && kind === "rifleman") {
        tutorial.unit = unit;
        tutorialNext("selectUnit");
      }
      markUiDirty();
      writeRunSave();
    }
    function addStarterUnit(index) {
      const point = placement.points[index === 0 ? "starter1" : "starter2"][0] || unitVisualPosition("scavenger", index);
      const starter = createUnit("scavenger", point, {
        starter: true,
        slot: index,
        placementKind: index === 0 ? "starter1" : "starter2",
        placementIndex: 0
      });
      chargeNewUnitAmmo(starter);
      game.units.push(starter);
    }
    function buyTurret(kind) {
      const cfg = CONFIG.turrets[kind];
      const limit = turretSlotLimit(kind);
      const cost = turretCost(kind);
      if (game.over || game.paused || game.scrap < cost || occupiedTurretSlots(kind) >= limit) return;
      const pos = turretVisualPosition(kind, occupiedTurretSlots(kind));
      if (!pos || typeof pos.x !== "number" || typeof pos.y !== "number") return;
      game.scrap -= cost;
      game.turrets.push({
        id: game.nextId++,
        kind,
        slot: occupiedTurretSlots(kind),
        x: pos.x,
        y: pos.y,
        r: pos.r || 0,
        s: pos.s || .45,
        flip: pos.flip || 1,
        cd: Math.random() * cfg.rate,
        flash: 0,
        heat: 0,
        overheated: false,
        stats: { damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 },
        baseStats: { damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 },
        upgrades: { damage: 0, range: 0, rate: 0, stun: 0 }
      });
      if (game.turrets.length >= 2) achievement("Инженер");
      markUiDirty();
      writeRunSave();
    }
    function upgrade(type) {
      const level = upgradeLevel(type);
      const cost = upgradeCost(type);
      if (game.over || game.paused || game.scrap < cost || level >= 5) return;
      if (type !== "wall" && type !== "barbed") return;
      game.scrap -= cost;
      if (type === "barbed") {
        game.barbedLvl++;
        refreshBarbedMaxHp(true);
        game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + 150);
        game.barbedBroken = game.barbedHp <= 0;
      }
      if (type === "wall") { game.wallLvl++; game.maxHp += Math.round(115 * baseArmorMultiplier()); game.hp = Math.min(game.maxHp, game.hp + 155); }
      markUiDirty();
      writeRunSave();
    }
    function upgradeLevel(type) {
      if (type === "wall") return game.wallLvl;
      if (type === "barbed") return game.barbedLvl;
      return 0;
    }
    function upgradeCost(type) {
      const level = upgradeLevel(type);
      const base = 75 + level * 90;
      return Math.round(base * dayProgression(game.wave).upgradeCost);
    }
    function refreshUnitAmmoStats() {
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        const stats = ammoStats(unit.kind);
        const perShot = unitMagazineBonus(unit.kind);
        const magazineLevel = unit.upgrades && unit.upgrades.magazine ? unit.upgrades.magazine : 0;
        const magazine = stats.magazine + perShot * magazineLevel;
        if (unit.stats) unit.stats.magazine = magazine;
        unit.magazine = magazine;
        unit.ammo = Math.max(0, Math.min(unit.magazine, Math.floor(unit.ammo || 0)));
      }
    }
    function effectiveBarbedMaxHp() {
      return Math.round((360 + (game.barbedLvl || 0) * CONFIG.balance.barbedHpPerLevel) * (1 + moduleLevel("engineers") * .05)) + (game.bonusWireHp || 0);
    }
    function refreshBarbedMaxHp(preserveRatio) {
      const oldMax = Math.max(1, game.barbedMaxHp || 360);
      const ratio = preserveRatio ? Math.max(0, Math.min(1, (game.barbedHp || 0) / oldMax)) : 1;
      game.barbedMaxHp = effectiveBarbedMaxHp();
      game.barbedHp = Math.min(game.barbedMaxHp, Math.max(0, Math.round(game.barbedMaxHp * ratio)));
      game.barbedBroken = game.barbedHp <= 0;
    }
    function proportionalRepairCost(fullCost, amount, fullAmount) {
      if (amount <= 0) return 0;
      return Math.max(10, Math.round(fullCost * Math.min(1, amount / Math.max(1, fullAmount))));
    }
    function repairBaseAmount() {
      return Math.max(0, Math.min(150, game.maxHp - game.hp));
    }
    function repairBaseFullCost() {
      return Math.max(60, Math.round((140 + onslaughtPower(game.wave) * 35) * (1 - moduleLevel("workshop") * .03)));
    }
    function repairBaseCost() {
      return proportionalRepairCost(repairBaseFullCost(), repairBaseAmount(), 150);
    }
    function repairBarbedAmount() {
      return Math.max(0, Math.min(170 + game.barbedLvl * 35, game.barbedMaxHp - game.barbedHp));
    }
    function repairBarbedFullCost() {
      return Math.max(45, Math.round((90 + game.barbedLvl * 18 + onslaughtPower(game.wave) * 22) * (1 - moduleLevel("workshop") * .03)));
    }
    function repairBarbedCost() {
      return proportionalRepairCost(repairBarbedFullCost(), repairBarbedAmount(), 170 + game.barbedLvl * 35);
    }
    function repairKitAmounts() {
      return {
        base: Math.max(0, Math.min(CONFIG.repairKit.base, game.maxHp - game.hp)),
        barbed: Math.max(0, Math.min(CONFIG.repairKit.barbed, game.barbedMaxHp - game.barbedHp))
      };
    }
    function repairKitCost() {
      const amount = repairKitAmounts();
      if (amount.base <= 0 && amount.barbed <= 0) return 0;
      const baseEquivalent = amount.base / 150 * repairBaseFullCost();
      const wireFullAmount = 170 + game.barbedLvl * 35;
      const wireEquivalent = amount.barbed / wireFullAmount * repairBarbedFullCost();
      return Math.max(10, Math.round((baseEquivalent + wireEquivalent) * .946));
    }
    function repairBase() {
      const amount = repairBaseAmount();
      const cost = repairBaseCost();
      if (game.over || game.paused || game.scrap < cost || amount <= 0) return;
      game.scrap -= cost;
      game.hp = Math.min(game.maxHp, game.hp + amount);
      burst(CONFIG.wallX, CONFIG.roadY - 70, 24, "#9fd0b8");
      markUiDirty();
      writeRunSave();
    }
    function repairBarbed() {
      const amount = repairBarbedAmount();
      const cost = repairBarbedCost();
      if (game.over || game.paused || game.scrap < cost || amount <= 0) return;
      game.scrap -= cost;
      game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + amount);
      game.barbedBroken = game.barbedHp <= 0;
      game.barbedHitFlash = 1;
      burst(CONFIG.defenseHitX, CONFIG.roadY - 70, 18, "#ffcf86");
      achievement("Защитник");
      markUiDirty();
      writeRunSave();
    }
    // Запчасти выдаются только в пределах стоимости всех оставшихся улучшений
    // установленных турелей и свободных слотов под будущие турели.
    const TURRET_PART_COSTS = Object.freeze({
      damage: [8, 12, 17, 23, 30, 38],
      range: [6, 9, 13, 18, 24],
      rate: [10, 15, 21, 28, 36],
      stun: [12, 18, 25, 33]
    });
    function turretUpgradePartsCost(obj, key) {
      const costs = TURRET_PART_COSTS[key];
      const level = Math.max(0, Math.floor(Number(obj.upgrades && obj.upgrades[key]) || 0));
      return costs && level < costs.length ? costs[level] : 0;
    }
    function turretRemainingParts(obj) {
      const keys = obj.kind === "tesla" ? ["damage", "range", "rate", "stun"] : ["damage", "range", "rate"];
      return keys.reduce((sum, key) => {
        const costs = TURRET_PART_COSTS[key];
        const level = Math.max(0, Math.floor(Number(obj.upgrades && obj.upgrades[key]) || 0));
        return sum + costs.slice(level).reduce((total, cost) => total + cost, 0);
      }, 0);
    }
    function remainingTurretPartsBudget() {
      let remaining = 0;
      for (const kind of ["machine", "tesla"]) {
        const built = game.turrets.filter(turret => turret.kind === kind);
        for (const turret of built) remaining += turretRemainingParts(turret);
        const freeSlots = Math.max(0, turretSlotLimit(kind) - built.length);
        const freshCost = turretRemainingParts({ kind, upgrades: {} });
        remaining += freeSlots * freshCost;
      }
      return remaining;
    }
    function canReceiveTurretParts() {
      return (Number(game.spareParts) || 0) < remainingTurretPartsBudget();
    }
    function addNeededTurretParts(amount) {
      const missing = Math.max(0, remainingTurretPartsBudget() - (Number(game.spareParts) || 0));
      const credited = Math.min(missing, Math.max(0, Math.floor(amount)));
      game.spareParts += credited;
      return credited;
    }
    function updateSupply(dt) {
      if (game.supplyReady) return;
      game.supplyTimer += dt;
      game.supplyUiTick += dt;
      if (activeTab === "base" && game.supplyUiTick >= .5) {
        game.supplyUiTick = 0;
        markUiDirty();
      }
      const interval = Math.max(18, game.supplyInterval);
      if (game.supplyTimer >= interval) {
        game.supplyTimer = interval;
        game.supplyReady = true;
        markUiDirty();
      }
    }
    function supplyProgress() {
      const interval = Math.max(18, game.supplyInterval);
      return game.supplyReady ? 1 : clamp(game.supplyTimer / interval, 0, 1);
    }
    function updateRunModifiers(dt) {
      game.eventTimer = Math.max(0, game.eventTimer - dt);
      if (game.bannerTimer > 0) {
        game.bannerTimer = Math.max(0, game.bannerTimer - dt);
        if (game.bannerTimer <= 0) showBanner("");
      }
      game.turretDisabledTimer = Math.max(0, game.turretDisabledTimer - dt);
      game.commandCooldown = Math.max(0, game.commandCooldown - dt);
      game.focusTimer = Math.max(0, game.focusTimer - dt);
      if (game.focusTimer <= 0 && game.commandMode === "strong") game.commandMode = "nearest";
      game.grenadeCooldown = Math.max(0, (game.grenadeCooldown || 0) - dt);
      game.cassetteCooldown = Math.max(0, (game.cassetteCooldown || 0) - dt);
      game.airstrikeCooldown = Math.max(0, (game.airstrikeCooldown || 0) - dt);
      game.decoyCooldown = Math.max(0, (game.decoyCooldown || 0) - dt);
      game.lastStandTimer = Math.max(0, game.lastStandTimer - dt);
      game.conserveTimer = Math.max(0, game.conserveTimer - dt);
      game.comboTimer = Math.max(0, game.comboTimer - dt);
      if (game.comboTimer <= 0) game.combo = 0;
      game.shieldTimer = Math.max(0, game.shieldTimer - dt);
      updateHordeReward(dt);
      game.commandUiTick += dt;
      if ((activeTab === "orders" || activeTab === "store") && game.commandUiTick >= .5) {
        game.commandUiTick = 0;
        markUiDirty();
      }
      if (game.eventTimer <= 0 && game.event) {
        game.event = null;
        game.eventRewardMult = 1;
        game.eventEnemySpeedMult = 1;
        showBanner("");
        markUiDirty();
      }
    }
    function showToast(text, duration) {
      if (!ui.toast) return;
      placeToast();
      ui.toast.textContent = text || "";
      ui.toast.classList.toggle("active", !!text);
      clearTimeout(showToast.timer);
      clearTimeout(showToast.clearTimer);
      if (text) {
        showToast.timer = setTimeout(() => {
          if (!ui.toast) return;
          ui.toast.classList.remove("active");
          showToast.clearTimer = setTimeout(() => {
            if (ui.toast && !ui.toast.classList.contains("active")) ui.toast.textContent = "";
          }, 320);
        }, Math.max(500, (duration || 4) * 1000));
      }
    }
    function useSupply() {
      if (game.over || game.paused || !game.supplyReady) return;
      const cash = 100 + localWave(game.wave) * 10;
      const parts = Math.min(10, 6 + Math.floor(localWave(game.wave) / 4));
      const lines = [t("base.supply_received"), "+" + cash + "$"];
      const roll = Math.random();
      game.scrap += cash;
      game.runScrapEarned += cash;
      const creditedParts = addNeededTurretParts(parts);
      if (creditedParts > 0) lines.push("+" + creditedParts + " " + t("resources.spare_parts").toLowerCase());
      if (roll < .075) {
        if (addConsumableStock("grenade", "grenadeStock", 1) > 0) lines.push("+1 " + t("store.grenade").toLowerCase());
      } else if (roll < .095) {
        if (addConsumableStock("cassetteGrenade", "cassetteStock", 1) > 0) lines.push("+1 " + t("store.cassette").toLowerCase());
      } else if (roll < .115) {
        if (addConsumableStock("decoy", "decoyStock", 1) > 0) lines.push("+1 " + t("store.decoy").toLowerCase());
      }
        game.supplyBoost = 8;
      game.supplyReady = false;
      game.supplyTimer = 0;
      showToast(lines.join("\n"), 4);
      burst(CONFIG.baseVisual.x + 210, CONFIG.roadY - 140, 28, "#ffcf86");
      achievement("Снабжение");
      markUiDirty();
      writeRunSave();
    }
    function canUseEmergencySupply() {
      if (!game.started || game.inMenu || game.over || game.paused || game.adActive) return false;
      if (game.emergencySupplyUses >= 2) return false;
      return game.time >= (game.emergencySupplyNextAt || 0);
    }
    function watchEmergencySupplyAd() {
      if (!canUseEmergencySupply()) return;
      watchRewardedAd(() => {
        const cash = 70 + localWave(game.wave) * 8;
        const parts = 8 + Math.floor(localWave(game.wave) / 2);
        game.scrap += cash;
        game.runScrapEarned += cash;
        addNeededTurretParts(parts);
        game.hp = Math.min(game.maxHp, game.hp + 125);
        game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + 155);
        game.barbedBroken = game.barbedHp <= 0;
        game.emergencySupplyUses++;
        game.emergencySupplyNextAt = game.time + 300;
        spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 230, t("combat.supply_plus", { value: cash }), "#ffcf86", 1.2);
        burst(CONFIG.baseVisual.x + 210, CONFIG.roadY - 140, 28, "#ffcf86");
        writeRunSave();
      }, t("base.supply_unavailable"));
    }
    function normalizeLoadedCrisisAirState(flags, wave) {
      const state = flags && flags.crisisAirOfferState;
      if (state === "waiting" || state === "active" || state === "consumed" || state === "expired") return state;
      if (flags && flags.crisisAirOfferUsed) return "consumed";
      const promptWave = Number(flags && flags.crisisAirPromptWave);
      if (Number.isFinite(promptWave) && Number.isFinite(wave) && onslaughtNumber(promptWave) === onslaughtNumber(wave)) {
        return "expired";
      }
      return "waiting";
    }
    function normalizeLoadedCrisisAirDeadline(flags, wave) {
      return normalizeLoadedCrisisAirState(flags, wave) === "active"
        ? Math.max(0, Number(flags && flags.crisisAirOfferDeadline) || 0)
        : 0;
    }
    function crisisAirOfferAvailableNow() {
      return game.crisisAirOfferState === "active" &&
        game.crisisAirOfferDeadline > Date.now();
    }
    function crisisAirOfferModeEligible() {
      return game.hordeActive || localWave(game.wave) >= 8;
    }
    function crisisAirThreatActive() {
      const enemies = game.enemies.filter(enemy => enemy && enemy.hp > 0 && enemy.kind !== "megaBoss");
      const crowdThreshold = game.hordeActive ? 12 : Math.max(8, Math.min(14, Math.ceil(waveTarget(game.wave) * .22)));
      const closeThreshold = CONFIG.defenseHitX + (game.hordeActive ? 360 : 300);
      const closeEnemies = enemies.filter(enemy => enemy.x <= closeThreshold).length;
      const baseLow = game.hp <= game.maxHp * .45;
      const wireLow = game.barbedBroken || game.barbedHp <= game.barbedMaxHp * .30;
      return baseLow || wireLow || enemies.length >= crowdThreshold || closeEnemies >= 2;
    }
    function crisisAirOfferCanStart() {
      return game.crisisAirOfferState === "waiting" &&
        crisisAirOfferModeEligible() &&
        crisisAirThreatActive();
    }
    function startCrisisAirOffer() {
      if (!crisisAirOfferCanStart()) return false;
      game.crisisAirOfferState = "active";
      game.crisisAirOfferDeadline = Date.now() + 90000;
      game.crisisAirOfferUsed = false;
      writeRunSave();
      return true;
    }
    function expireCrisisAirOffer() {
      if (game.crisisAirOfferState !== "active") return false;
      game.crisisAirOfferState = "expired";
      game.crisisAirOfferDeadline = 0;
      if (ui.crisisAirTopBtn) ui.crisisAirTopBtn.classList.remove("active");
      writeRunSave();
      return true;
    }
    function canOfferCrisisAirstrike() {
      return canUseCrisisAirstrikeButton();
    }
    function crisisAirTopShouldShow() {
      if (!game.started || game.inMenu || game.over) return false;
      if (crisisAirOfferCanStart()) startCrisisAirOffer();
      if (game.crisisAirOfferState === "active" && game.crisisAirOfferDeadline <= Date.now()) {
        expireCrisisAirOffer();
      }
      return crisisAirOfferAvailableNow() && !game.adActive;
    }
    function updateCrisisAirTopButton() {
      if (!ui.crisisAirTopBtn) return;
      const show = crisisAirTopShouldShow();
      ui.crisisAirTopBtn.classList.toggle("active", show);
    }
    function canUseCrisisAirstrikeButton() {
      if (!game.started || game.inMenu || game.over || game.adActive) return false;
      if (game.crisisAirOfferState === "active" && game.crisisAirOfferDeadline <= Date.now()) {
        expireCrisisAirOffer();
      }
      return crisisAirOfferAvailableNow();
    }
    function consumeCrisisAirOffer() {
      if (!canUseCrisisAirstrikeButton()) return false;
      game.crisisAirOfferUsed = true;
      game.crisisAirOfferState = "consumed";
      game.crisisAirOfferDeadline = 0;
      if (ui.crisisAirTopBtn) ui.crisisAirTopBtn.classList.remove("active");
      writeRunSave();
      return true;
    }
    function grantCrisisAirstrikeReward() {
      launchAirstrikeRun();
      spawnText(CONFIG.baseVisual.x + 230, CONFIG.roadY - 260, t("store.airstrike").toUpperCase(), "#ffcf86", 1.2);
      showBanner(t("store.airstrike").toUpperCase(), 1.4);
      writeRunSave();
    }
    function watchCrisisAirstrikeAd() {
      if (!canUseCrisisAirstrikeButton()) {
        return;
      }
      game.crisisAirOfferDeadline = Math.max(game.crisisAirOfferDeadline, Date.now() + 120000);
      writeRunSave();
      const pausedBeforeAd = !!game.paused;
      return watchRewardedAd(() => {
        if (!consumeCrisisAirOffer()) return;
        grantCrisisAirstrikeReward();
      }, t("store.airstrike_unavailable")).finally(() => {
        if (pausedBeforeAd && game.started && !game.inMenu && !game.over) {
          game.paused = true;
          setPauseButtonText();
          updateAudioState();
          yandexPlatform.gameplay(false);
        }
      });
    }
    function useCommand(type) {
      if (game.over || game.paused || game.commandCooldown > 0) return;
      game.commandCooldown = 24;
      if (type === "strong") {
        game.commandMode = "strong";
        game.focusTimer = 16;
        showBanner(t("orders.focus").toUpperCase());
      } else if (type === "conserve") {
        game.conserveTimer = 18;
        showBanner(t("orders.conserve").toUpperCase());
      } else if (type === "lastStand") {
        game.lastStandTimer = 14;
        game.commandCooldown = 34;
        showBanner(t("orders.last_stand").toUpperCase());
      }
      markUiDirty();
      writeRunSave();
    }
    function buyGrenade() {
      if (!buyStoreStock("grenade", "grenadeStock")) return;
      addConsumableStock("grenade", "grenadeStock", 1);
      spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 230, t("combat.grenade_plus"), "#ffcf86", .9);
      markUiDirty();
      writeRunSave();
    }
    function buyCassetteGrenade() {
      if (!buyStoreStock("cassetteGrenade", "cassetteStock")) return;
      addConsumableStock("cassetteGrenade", "cassetteStock", 1);
      spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 240, t("combat.cassette"), "#ffcf86", .9);
      markUiDirty();
      writeRunSave();
    }
    function buyAirstrike() {
      if (!buyStoreStock("airstrike", "airstrikeStock")) return;
      addConsumableStock("airstrike", "airstrikeStock", 1);
      spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 252, t("combat.airstrike_plus"), "#ffcf86", .9);
      markUiDirty();
      writeRunSave();
    }
    function buyDecoy() {
      if (!buyStoreStock("decoy", "decoyStock")) return;
      addConsumableStock("decoy", "decoyStock", 1);
      spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 274, t("combat.decoy_plus"), "#ffcf86", .9);
      markUiDirty();
      writeRunSave();
    }
    function useRepairKit() {
      const cfg = CONFIG.repairKit;
      const amount = repairKitAmounts();
      const cost = repairKitCost();
      if (game.over || game.paused || game.scrap < cost || cost <= 0) return;
      game.scrap -= cost;
      game.hp = Math.min(game.maxHp, game.hp + amount.base);
      game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + amount.barbed);
      game.barbedBroken = game.barbedHp <= 0;
      game.barbedHitFlash = 1;
      spawnText(CONFIG.baseVisual.x + 210, CONFIG.roadY - 220, t("combat.repair_kit"), "#9fd0b8", 1.05);
      burst(CONFIG.defenseHitX, CONFIG.roadY - 70, 26, "#9fd0b8");
      markUiDirty();
      writeRunSave();
    }
    function buyStoreStock(kind, stockKey) {
      const cfg = CONFIG[kind];
      if (game[stockKey] >= stockLimit(kind)) {
        spawnText(CONFIG.baseVisual.x + 220, CONFIG.roadY - 230, t("store.max_reached"), "#ff735c", .8);
        return false;
      }
      if (game.over || game.paused || game.scrap < cfg.cost) return false;
      game.scrap -= cfg.cost;
      return true;
    }
    function stockLimit(kind) {
      return Math.max(0, Math.floor(CONFIG[kind] && CONFIG[kind].max || 0));
    }
    function stockMaxed(kind, stockKey) {
      return stockLimit(kind) > 0 && game[stockKey] >= stockLimit(kind);
    }
    function addConsumableStock(kind, stockKey, amount) {
      const before = Math.max(0, Math.floor(game[stockKey] || 0));
      const max = stockLimit(kind);
      const next = max ? Math.min(max, before + Math.max(0, amount || 0)) : before + Math.max(0, amount || 0);
      game[stockKey] = next;
      return next - before;
    }
    function stockStatus(kind, stockKey) {
      const max = stockLimit(kind);
      const text = t("store.stock") + ": " + Math.max(0, Math.floor(game[stockKey] || 0)) + (max ? "/" + max : "");
      return stockMaxed(kind, stockKey) ? text + "<br><b>" + t("store.max_reached") + "</b>" : text;
    }
    function startGrenadeAim() {
      if (game.over || game.paused || game.grenadeStock <= 0 || game.grenadeCooldown > 0) return;
      startStoreAim("grenade", t("combat.where_throw"));
    }
    function startCassetteAim() {
      if (game.over || game.paused || game.cassetteStock <= 0 || game.cassetteCooldown > 0) return;
      startStoreAim("cassette", t("combat.where_cassette"));
    }
    function startCommandGrenadeAim() {
      if (game.over || game.paused) return;
      if (game.grenadeCooldown > 0) return;
      if (game.grenadeStock <= 0) {
        if (tutorial.active && tutorial.step === "grenade" && tutorial.freeGrenade) {
          game.grenadeStock = 1;
          tutorial.freeGrenade = false;
        } else {
          return;
        }
      }
      startStoreAim("grenade", t("combat.where_throw"));
      if (tutorial.active && tutorial.step === "grenade") tutorialNext("throwGrenade");
      markUiDirty();
      writeRunSave();
    }
    function startCommandCassetteAim() {
      if (game.over || game.paused) return;
      if (game.cassetteStock <= 0 || game.cassetteCooldown > 0) return;
      startStoreAim("cassette", t("combat.where_cassette"));
      markUiDirty();
      writeRunSave();
    }
    function startCommandDecoyAim() {
      if (game.over || game.paused) return;
      if (game.decoyStock <= 0 || game.decoyCooldown > 0) return;
      startStoreAim("decoy", t("combat.where_decoy"));
      markUiDirty();
      writeRunSave();
    }
    function startAirstrikeAim() {
      if (game.over || game.paused || game.airstrikeStock <= 0 || game.airstrikeCooldown > 0) return;
      launchStockAirstrike();
    }
    function startCommandAirstrikeAim() {
      if (game.over || game.paused) return;
      if (game.airstrikeStock <= 0 || game.airstrikeCooldown > 0) return;
      launchStockAirstrike();
      markUiDirty();
      writeRunSave();
    }
    function startDecoyAim() {
      if (game.over || game.paused || game.decoyStock <= 0 || game.decoyCooldown > 0) return;
      startStoreAim("decoy", t("combat.where_place"));
    }
    function startStoreAim(kind, banner) {
      game.aimItem = kind;
      game.grenadeAim = kind === "grenade" || kind === "cassette";
      clearObjectSelection();
      showBanner(banner);
      markUiDirty();
    }
    function cancelStoreAim() {
      game.aimItem = "";
      game.grenadeAim = false;
      showBanner(t("combat.onslaught", { day: onslaughtNumber(game.wave) }));
      markUiDirty();
    }
    function cancelCurrentAction() {
      let cancelled = false;
      if (game.aimItem || game.grenadeAim) {
        game.aimItem = "";
        game.grenadeAim = false;
        showBanner("");
        cancelled = true;
      }
      if (selectedObject) {
        clearObjectSelection();
        cancelled = true;
      }
      if (cancelled) markUiDirty();
      return cancelled;
    }
    function cancelGrenadeAim() {
      cancelStoreAim();
    }
    function useAimedStoreItem(x, y) {
      if (game.aimItem === "grenade") throwGrenade(x, y);
      else if (game.aimItem === "cassette") throwCassetteGrenade(x, y);
      else if (game.aimItem === "airstrike") callAirstrike(x, y);
      else if (game.aimItem === "decoy") placeDecoy(x, y);
    }
    function endStoreAim() {
      game.aimItem = "";
      game.grenadeAim = false;
      if (localWave(game.wave) === CONFIG.maxWave) showBanner(t("combat.boss_approaches"));
      else showBanner("");
      markUiDirty();
    }
    function throwGrenade(x, y) {
      if (game.aimItem !== "grenade" || game.grenadeStock <= 0 || game.grenadeCooldown > 0) return;
      game.grenadeStock--;
      game.grenadeCooldown = CONFIG.grenade.cooldown;
      const target = {
        x: clamp(x, CONFIG.defenseHitX + 30, CONFIG.spawnX - 70),
        y: clamp(y, CONFIG.roadY - 75, CONFIG.roadY + 75)
      };
      const start = throwableLaunchPoint();
      game.grenadeProjectiles.push({
        sx: start.x,
        sy: start.y,
        tx: target.x,
        ty: target.y,
        x: start.x,
        y: start.y,
        t: 0,
        duration: .58,
        arc: Math.max(90, Math.min(165, Math.abs(target.x - start.x) * .16)),
        spin: Math.random() > .5 ? 1 : -1,
        trail: 0,
        tutorialComplete: tutorial.active && tutorial.step === "throwGrenade"
      });
      endStoreAim();
      writeRunSave();
      if (tutorial.active && tutorial.step === "throwGrenade") tutorialNext("grenadeFlight");
    }
    function throwableLaunchPoint() {
      return {
        x: CONFIG.baseVisual.x + CONFIG.baseVisual.w * .82,
        y: CONFIG.baseVisual.y + 132
      };
    }
    function armLandedGrenade(x, y, cassette, tutorialComplete) {
      const cfg = cassette ? CONFIG.cassetteGrenade : CONFIG.grenade;
      const fuse = cassette ? Math.max(.16, cfg.fuse * .34) : Math.max(.18, cfg.fuse * .32);
      game.grenades.push({ x, y, t: fuse, max: fuse, landed: .16, cassette: !!cassette, tutorialComplete: !!tutorialComplete });
      burst(x, y + 10, 8, "#d9c2a0");
    }
    function throwCassetteGrenade(x, y) {
      if (game.aimItem !== "cassette" || game.cassetteStock <= 0 || game.cassetteCooldown > 0) return;
      game.cassetteStock--;
      game.cassetteCooldown = CONFIG.cassetteGrenade.cooldown;
      const target = {
        x: clamp(x, CONFIG.defenseHitX + 30, CONFIG.spawnX - 70),
        y: clamp(y, CONFIG.roadY - 75, CONFIG.roadY + 75)
      };
      const start = throwableLaunchPoint();
      game.grenadeProjectiles.push({
        sx: start.x,
        sy: start.y,
        tx: target.x,
        ty: target.y,
        x: start.x,
        y: start.y,
        t: 0,
        duration: .68,
        arc: Math.max(105, Math.min(175, Math.abs(target.x - start.x) * .17)),
        spin: Math.random() > .5 ? 1 : -1,
        trail: 0,
        cassetteCluster: true
      });
      spawnText(start.x + 34, start.y - 38, t("combat.cassette"), "#ffcf86", .65);
      endStoreAim();
      writeRunSave();
    }
    function armLandedCassette(cx, cy) {
      const cfg = CONFIG.cassetteGrenade;
      burst(cx, cy + 8, 16, "#ffcf86");
      for (let i = 0; i < cfg.bomblets; i++) {
        const angle = -Math.PI * .75 + i * (Math.PI * 1.5 / Math.max(1, cfg.bomblets - 1));
        const spread = cfg.spread * (.45 + Math.random() * .65);
        const tx = clamp(cx + Math.cos(angle) * spread, CONFIG.defenseHitX + 30, CONFIG.spawnX - 70);
        const ty = clamp(cy + Math.sin(angle) * spread * .45, CONFIG.roadY - 75, CONFIG.roadY + 75);
        game.grenadeProjectiles.push({
          sx: cx,
          sy: cy - 18,
          tx,
          ty,
          x: cx,
          y: cy - 18,
          t: 0,
          duration: .30 + i * .035,
          arc: 28 + Math.random() * 22,
          spin: Math.random() > .5 ? 1 : -1,
          trail: .02,
          cassette: true
        });
      }
    }
    function callAirstrike(x, y) {
      if (game.aimItem !== "airstrike" || game.airstrikeStock <= 0 || game.airstrikeCooldown > 0) return;
      launchStockAirstrike();
      endStoreAim();
    }
    function launchStockAirstrike() {
      if (game.over || game.paused || game.airstrikeStock <= 0 || game.airstrikeCooldown > 0) return;
      game.airstrikeStock--;
      game.airstrikeCooldown = CONFIG.airstrike.cooldown;
      launchAirstrikeRun();
      showBanner(t("store.airstrike").toUpperCase(), 1.1);
      markUiDirty();
      writeRunSave();
    }
    function launchAirstrikeRun() {
      playOneShot("fighterFlyby", .34, 0);
      const run = {
        x0: -260,
        x1: CONFIG.width + 260,
        y: CONFIG.roadY - 325,
        t: 0,
        duration: 2.15,
        nextBomb: 0,
        bombIndex: 0,
        bombCount: 7,
        shake: 0
      };
      game.airstrikeRuns.push(run);
    }
    function dropAirstrikeBomb(run) {
      const i = run.bombIndex++;
      const ratio = run.bombCount <= 1 ? .5 : i / (run.bombCount - 1);
      const targetX = CONFIG.defenseHitX + 105 + (CONFIG.spawnX - CONFIG.defenseHitX - 245) * ratio;
      const lane = Math.sin(i * 1.7 + game.time) * 46 + (Math.random() * 18 - 9);
      const targetY = clamp(CONFIG.roadY + lane, CONFIG.roadY - 70, CONFIG.roadY + 70);
      const planeX = run.x0 + (run.x1 - run.x0) * clamp(run.t / run.duration, 0, 1);
      game.airstrikeBombs.push({
        sx: planeX - 18,
        sy: run.y + 38,
        x: planeX - 18,
        y: run.y + 38,
        tx: targetX,
        ty: targetY,
        t: 0,
        duration: .72 + Math.random() * .12,
        spin: Math.random() > .5 ? 1 : -1,
        trail: 0
      });
    }
    function placeDecoy(x, y) {
      if (game.aimItem !== "decoy" || game.decoyStock <= 0 || game.decoyCooldown > 0) return;
      const cfg = CONFIG.decoy;
      game.decoyStock--;
      game.decoyCooldown = CONFIG.decoy.cooldown;
      const target = {
        x: clamp(x, CONFIG.defenseHitX + 60, CONFIG.spawnX - 100),
        y: clamp(y, CONFIG.roadY - 60, CONFIG.roadY + 60)
      };
      const start = decoyLaunchPoint();
      game.decoyProjectiles.push({
        sx: start.x,
        sy: start.y,
        tx: target.x,
        ty: target.y,
        x: start.x,
        y: start.y,
        t: 0,
        duration: .82,
        arc: Math.max(105, Math.min(185, Math.abs(target.x - start.x) * .18)),
        spin: Math.random() > .5 ? 1 : -1,
        trail: 0
      });
      spawnText(start.x + 38, start.y - 42, t("combat.throw"), "#9fd0b8", .65);
      endStoreAim();
      writeRunSave();
    }
    function decoyLaunchPoint() {
      return {
        x: CONFIG.baseVisual.x + CONFIG.baseVisual.w * .78,
        y: CONFIG.baseVisual.y + 126
      };
    }
    function createActiveDecoy(x, y) {
      const cfg = CONFIG.decoy;
      const hp = Math.round(cfg.hp * dayProgression(game.wave).hp);
      game.decoys.push({ x, y, hp, maxHp: hp, t: cfg.duration, landed: .28 });
      game.shake = Math.max(game.shake, .7);
      burst(x, y + 16, 20, "#d9c2a0");
      burst(x, y - 10, 10, "#ffcf86");
      spawnText(x, y - 64, t("combat.decoy"), "#9fd0b8", .9);
    }
    function ordnanceProgressMultiplier() {
      return 1 + .6 * Math.max(0, dayProgression(game.wave).hp - 1);
    }
    function enemyBlastDistance(enemy, x, y, xScale) {
      const distance = Math.hypot((enemy.x - x) * xScale, enemy.y - y);
      return Math.max(0, distance - (isRaiderVehicle(enemy.kind) ? enemy.r * .55 : 0));
    }
    function explodeGrenade(grenade) {
      const cfg = grenade.cassette ? CONFIG.cassetteGrenade : CONFIG.grenade;
      playOneShot(grenade.cassette ? "explosionCassette" : "explosionBig", grenade.cassette ? .30 : .34, 0);
      game.explosionSprites.push({
        x: grenade.x,
        y: grenade.y,
        t: grenade.cassette ? .46 : .42,
        max: grenade.cassette ? .46 : .42,
        s: grenade.cassette ? .82 + Math.random() * .12 : 1.18 + Math.random() * .14,
        cassette: !!grenade.cassette
      });
      if (game.explosionSprites.length > 12) game.explosionSprites.shift();
      burst(grenade.x, grenade.y, grenade.cassette ? 28 : 44, "#ff8a3d");
      burst(grenade.x, grenade.y, grenade.cassette ? 14 : 26, "#d9c2a0");
      spawnText(grenade.x, grenade.y - 50, grenade.cassette ? t("combat.shards") : t("combat.boom"), "#ffcf86", .7);
      game.shake = Math.max(game.shake, grenade.cassette ? .8 : 1.35);
      if (grenade.tutorialComplete && tutorial.active) {
        save.tutorialCompleted = true;
        saveGame();
        tutorialNext("done");
      }
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];
        const dist = enemyBlastDistance(enemy, grenade.x, grenade.y, 1);
        if (dist > cfg.radius) continue;
        const falloff = 1 - dist / cfg.radius * .45;
      const bossMul = enemy.kind === "boss" || enemy.kind === "miniboss" || enemy.kind === "megaBoss" ? cfg.bossDamage : 1;
        hit(enemy, cfg.damage * falloff * bossMul * ordnanceProgressMultiplier() * bonusAllWeaponsDamageMultiplier(), "#ffcf86");
      }
    }
    function explodeAirstrike(strike) {
      const cfg = CONFIG.airstrike;
      playOneShot("explosionBig", .36, 0);
      for (let i = -1; i <= 1; i++) {
        const x = strike.x + i * 78;
        burst(x, strike.y, 58, "#ffcf86");
        burst(x, strike.y, 34, "#ff5b32");
      }
      spawnText(strike.x, strike.y - 80, t("store.airstrike").toUpperCase(), "#ffcf86", .9);
      game.shake = Math.max(game.shake, 2.2);
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];
        const dist = enemyBlastDistance(enemy, strike.x, strike.y, .72);
        if (dist > cfg.radius) continue;
        const falloff = 1 - dist / cfg.radius * .35;
        const bossMul = enemy.kind === "boss" || enemy.kind === "miniboss" || enemy.kind === "megaBoss" ? cfg.bossDamage : 1;
        hit(enemy, cfg.damage * falloff * bossMul * ordnanceProgressMultiplier() * bonusAllWeaponsDamageMultiplier(), "#ffcf86");
      }
    }
    function explodeAirstrikeBomb(bomb) {
      const cfg = CONFIG.airstrike;
      playOneShot("explosionBig", .24, 0);
      game.airstrikeExplosions.push({ x: bomb.tx, y: bomb.ty, t: .48, max: .48, s: 1.05 + Math.random() * .16 });
      if (game.airstrikeExplosions.length > 12) game.airstrikeExplosions.shift();
      burst(bomb.tx, bomb.ty, 46, "#ffcf86");
      burst(bomb.tx, bomb.ty, 42, "#ff5b32");
      burst(bomb.tx, bomb.ty + 18, 28, "#d9c2a0");
      game.shake = Math.max(game.shake, 1.45);
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];
        const dist = enemyBlastDistance(enemy, bomb.tx, bomb.ty, .78);
        if (dist > cfg.radius) continue;
        const falloff = 1 - dist / cfg.radius * .4;
        const bossMul = enemy.kind === "boss" || enemy.kind === "miniboss" || enemy.kind === "megaBoss" ? cfg.bossDamage : 1;
        hit(enemy, cfg.damage * .75 * falloff * bossMul * ordnanceProgressMultiplier() * bonusAllWeaponsDamageMultiplier(), "#ffcf86");
      }
    }
    function nearestDecoy(enemy) {
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < game.decoys.length; i++) {
        const decoy = game.decoys[i];
        if (decoy.hp <= 0 || decoy.x > enemy.x + 30) continue;
        const dist = Math.hypot(enemy.x - decoy.x, enemy.y - decoy.y);
        if (dist < CONFIG.decoy.radius && dist < bestDist) {
          best = decoy;
          bestDist = dist;
        }
      }
      return best;
    }
    function damageDecoy(enemy, decoy) {
      const dmg = Math.max(1, Math.round(enemy.dmg * .85));
      decoy.hp -= dmg;
      enemy.flash = .18;
      spawnText(decoy.x, decoy.y - 38, "-" + dmg, "#ffcf86", .5);
      if (decoy.hp <= 0) {
        burst(decoy.x, decoy.y, 18, "#d9c2a0");
        spawnText(decoy.x, decoy.y - 52, t("combat.broken"), "#ff735c", .7);
      }
      markUiDirty();
    }
    function togglePause() {
      if (game.over) return;
      if (game.vehicleIntroActive) return;
      if (ui.emergencyRescueModal && ui.emergencyRescueModal.style.display === "grid") return;
      if (document.getElementById("ownerStashModal")?.style.display === "grid") closeOwnerStash();
      game.paused = !game.paused;
      if (!game.paused) ownerStash.buffer = "";
      if (game.paused) { game.grenadeAim = false; game.aimItem = ""; }
      setPauseButtonText();
      showBanner(game.paused ? t("common.pause") : "");
      yandexPlatform.gameplay(!game.paused);
      updateAudioState();
    }
    ownerStash.boosters = Object.create(null);
    ownerStash.boosterPrevious = Object.create(null);
    function resetOwnerStashRun() {
      ownerStash.buffer = "";
      ownerStash.boosters = Object.create(null);
      ownerStash.boosterPrevious = Object.create(null);
      closeOwnerStash();
    }
    const OWNER_BOOSTERS = {
      fanfire: "boosterFanFire",
      acid: "boosterAcidRounds",
      doubleMoney: "boosterDoubleMoney",
      turretOverload: "boosterTurretOverload"
    };
    function ownerStashText(ru, en) { return currentLang === "en" ? en : ru; }
    function ownerStashButton(action, label, active, disabled) {
      return '<button type="button" data-owner-action="' + action + '"' + (active ? ' class="active"' : '') + (disabled ? ' disabled' : '') + '>' + label + (active ? ' ✓' : '') + '</button>';
    }
    function renderOwnerStash() {
      const content = document.getElementById("ownerStashContent");
      if (!content) return;
      const text = ownerStashText;
      const section = (title, buttons) => '<section class="owner-stash-section"><h2>' + title + '</h2><div class="owner-stash-grid">' + buttons.join("") + '</div></section>';
      document.getElementById("ownerStashKicker").textContent = text("ЛИЧНЫЙ ПРОТОКОЛ / СЕКТОР 17", "PRIVATE PROTOCOL / SECTOR 17");
      document.getElementById("ownerStashTitle").textContent = text("ТАЙНИК ВЛАДЕЛЬЦА", "OWNER'S STASH");
      document.getElementById("ownerStashSummary").textContent = text("Деньги " + Math.floor(game.scrap) + " · Запчасти " + Math.floor(game.spareParts) + " · Модули " + Math.floor(save.parts) + " · Возрождения " + Math.floor(save.reviveStock || 0), "Money " + Math.floor(game.scrap) + " · Parts " + Math.floor(game.spareParts) + " · Modules " + Math.floor(save.parts) + " · Revives " + Math.floor(save.reviveStock || 0));
      content.innerHTML =
        section(text("БОЕВЫЕ УСИЛЕНИЯ", "COMBAT BOOSTERS"), [
          ownerStashButton("fanfire", text("Веерный огонь", "Fan fire"), ownerStash.boosters.fanfire),
          ownerStashButton("acid", text("Кислотные патроны", "Acid rounds"), ownerStash.boosters.acid),
          ownerStashButton("doubleMoney", text("Двойные деньги", "Double money"), ownerStash.boosters.doubleMoney),
          ownerStashButton("turretOverload", text("Турели без перегрева", "No turret overheat"), ownerStash.boosters.turretOverload)
        ]) +
        section(text("ДОСТУП И СНАРЯЖЕНИЕ", "ACCESS AND EQUIPMENT"), [
          ownerStashButton("arsenal", text("Легендарный арсенал", "Legendary arsenal"), ownerStash.arsenal || !!save.legendaryPurchased, !!save.legendaryPurchased),
          ownerStashButton("vip", text("VIP: без рекламы", "VIP: no ads"), effectiveNoAds(), !!save.noAds),
          ownerStashButton("fullKit", text("Полный гарнизон и турели MAX", "Full garrison and max turrets")),
          ownerStashButton("stocks", text("Пополнить все расходники", "Refill consumables")),
          ownerStashButton("heal", text("Восстановить базу и колючку", "Repair base and wire"))
        ]) +
        section(text("ЗАПАСЫ", "SUPPLIES"), [
          ownerStashButton("money", text("+10 000 денег", "+10,000 money")),
          ownerStashButton("parts", text("+500 запчастей", "+500 spare parts")),
          ownerStashButton("modules", text("+50 модулей", "+50 modules"), false, allModulesMaxed()),
          ownerStashButton("revives", text("+5 возрождений", "+5 revives"))
        ]) +
        section(text("ПОСТОЯННЫЕ МОДУЛИ", "PERMANENT MODULES"), [
          ownerStashButton("maxModules", text("Все модули: уровень 10", "All modules: level 10"), allModulesMaxed(), allModulesMaxed())
        ]);
    }
    function openOwnerStash() {
      if (!game.started || game.inMenu || game.over || !game.paused) return;
      const modal = document.getElementById("ownerStashModal");
      if (!modal) return;
      ownerStash.buffer = "";
      renderOwnerStash();
      modal.style.display = "grid";
      document.getElementById("ownerStashStatus").textContent = ownerStashText("Протокол принят. Выберите усиление.", "Protocol accepted. Select an upgrade.");
      document.getElementById("ownerStashClose").focus();
    }
    function closeOwnerStash() {
      const modal = document.getElementById("ownerStashModal");
      if (modal) modal.style.display = "none";
      ownerStash.buffer = "";
    }
    function handleOwnerStashKey(event) {
      const modal = document.getElementById("ownerStashModal");
      if (modal && modal.style.display === "grid") {
        if (event.key === "Escape" || event.code === "Space") closeOwnerStash();
        if (event.key === "Tab" || event.key === "Enter") return false;
        event.preventDefault();
        return true;
      }
      if (!game.started || game.inMenu || game.over || !game.paused || event.ctrlKey || event.altKey || event.metaKey) {
        ownerStash.buffer = "";
        return false;
      }
      if (!/^(Digit|Numpad)[0-9]$/.test(event.code)) return false;
      const digit = event.code.slice(-1);
      const next = ownerStash.buffer + digit;
      ownerStash.buffer = ownerStash.code.startsWith(next) ? next : (ownerStash.code.startsWith(digit) ? digit : "");
      if (ownerStash.buffer === ownerStash.code) openOwnerStash();
      event.preventDefault();
      return true;
    }
    function applyOwnerStashAction(action) {
      if (!game.paused || !game.started || game.inMenu || game.over) return;
      const text = ownerStashText;
      if (OWNER_BOOSTERS[action]) {
        const key = OWNER_BOOSTERS[action];
        if (ownerStash.boosters[action]) {
          game[key] = !!ownerStash.boosterPrevious[action];
          delete ownerStash.boosters[action];
          delete ownerStash.boosterPrevious[action];
        } else {
          ownerStash.boosterPrevious[action] = !!game[key];
          ownerStash.boosters[action] = true;
          game[key] = true;
        }
      } else if (action === "vip" && !save.noAds) {
        ownerStash.vip = !ownerStash.vip;
        updateBonusUi();
      } else if (action === "arsenal" && !save.legendaryPurchased) {
        ownerStash.arsenal = !ownerStash.arsenal;
      } else if (action === "money") {
        game.scrap += 10000;
      } else if (action === "parts") {
        game.spareParts += 500;
      } else if (action === "modules") {
        addModuleParts(50);
      } else if (action === "revives") {
        save.reviveStock = Math.max(0, Number(save.reviveStock) || 0) + 5;
      } else if (action === "stocks") {
        [["grenade", "grenadeStock"], ["cassetteGrenade", "cassetteStock"], ["airstrike", "airstrikeStock"], ["decoy", "decoyStock"]].forEach(([kind, key]) => { game[key] = stockLimit(kind); });
      } else if (action === "fullKit") {
        ["scavenger", "rifleman", "gunner"].forEach(kind => {
          while (occupiedUnitSlots(kind) < slotLimit(kind)) {
            const slot = occupiedUnitSlots(kind);
            game.units.push(createUnit(kind, unitVisualPosition(kind, slot), { slot }));
          }
        });
        game.units.forEach(unit => maxOutUnit(unit));
        ["machine", "tesla"].forEach(kind => {
          while (occupiedTurretSlots(kind) < turretSlotLimit(kind)) {
            const slot = occupiedTurretSlots(kind);
            game.turrets.push(createMaxTurret(kind, turretVisualPosition(kind, slot), slot));
          }
        });
        game.turrets.forEach(turret => {
          const maxed = createMaxTurret(turret.kind, turret, turret.slot);
          turret.upgrades = maxed.upgrades;
          turret.stats = maxed.stats;
          turret.heat = 0;
          turret.overheated = false;
        });
        game.maxHp += Math.round(Math.max(0, 5 - game.wallLvl) * 115 * baseArmorMultiplier());
        game.wallLvl = 5;
        game.barbedLvl = 5;
        refreshBarbedMaxHp(true);
        game.hp = game.maxHp;
        game.barbedHp = game.barbedMaxHp;
        game.barbedBroken = false;
      } else if (action === "heal") {
        game.hp = game.maxHp;
        game.barbedHp = game.barbedMaxHp;
        game.barbedBroken = false;
      } else if (action === "maxModules" && !allModulesMaxed()) {
        const previousArmorLevel = moduleLevel("baseArmor");
        Object.keys(CONFIG.modules).forEach(key => { save.modules[key] = CONFIG.modules[key].max; });
        refreshBarbedMaxHp(true);
        refreshUnitAmmoStats();
        refreshBaseArmorHp(previousArmorLevel);
        game.ammoCapacity = effectiveAmmoCapacityForWave(game.wave);
      } else return;
      markUiDirty();
      writeRunSave();
      updateMetaModulesCounter();
      renderOwnerStash();
      document.getElementById("ownerStashStatus").textContent = text("Протокол обновлён. Изменение применено.", "Protocol updated. Change applied.");
    }
    function togglePlacementMode(force) {
      placement.active = false;
      placementDrag = null;
      markUiDirty();
    }
    function setPlacementKind(kind) {
      placement.kind = kind;
      updatePlacementUi();
    }
    function rectKey(kind) {
      return { uiStatus: "status", uiRoot: "root", uiPanel: "panel", baseRect: "base", fieldRect: "field" }[kind] || "";
    }
    function isRectPlacement(kind) {
      return !!rectKey(kind);
    }
    function isUnitPlacement(kind) {
      return kind === "rifleman" || kind === "scavenger" || kind === "gunner" || kind === "starter1" || kind === "starter2";
    }
    function muzzleKind(kind) {
      return {
        muzzleStarter1: "scavenger",
        muzzleStarter2: "scavenger",
        muzzleScavenger: "scavenger",
        muzzleRifleman: "rifleman",
        muzzleGunner: "gunner",
        muzzleMachine: "machine",
        muzzleTesla: "tesla",
        muzzleLegendaryMinigunA: "legendaryMinigun",
        muzzleLegendaryMinigunB: "legendaryMinigun",
        muzzleLegendaryMortar: "legendaryMortar",
        muzzleLegendaryTesla: "legendaryTesla"
      }[kind] || "";
    }
    function isMuzzlePlacement(kind) {
      return !!muzzleKind(kind);
    }
    function heatKind(kind) {
      return { heatMachine: "machine", heatTesla: "tesla" }[kind] || "";
    }
    function isHeatPlacement(kind) {
      return !!heatKind(kind);
    }
    function fixedMuzzleIndex(kind) {
      if (kind === "muzzleStarter1") return 0;
      if (kind === "muzzleStarter2") return 1;
      if (kind === "muzzleLegendaryMinigunA") return 0;
      if (kind === "muzzleLegendaryMinigunB") return 1;
      if (kind === "muzzleLegendaryMortar") return 0;
      if (kind === "muzzleLegendaryTesla") return 0;
      return -1;
    }
    function muzzleAnchor(kind) {
      if (kind === "machine" || kind === "tesla") return turretVisualPosition(kind, 0);
      if (kind.indexOf("legendary") === 0) return legendaryPoint(kind);
      return unitVisualPosition(kind, 0);
    }
    function muzzleSlotLimit(kind) {
      if (kind === "machine" || kind === "tesla") return turretSlotLimit(kind);
      if (kind === "legendaryMinigun") return 2;
      if (kind === "legendaryMortar" || kind === "legendaryTesla") return 1;
      return slotLimit(kind);
    }
    function muzzleList(kind) {
      if (!Array.isArray(placement.muzzles[kind])) placement.muzzles[kind] = normalizeMuzzles(placement.muzzles, defaultMuzzlePoints(placement.points))[kind] || [];
      return placement.muzzles[kind];
    }
    function heatBarList(kind) {
      if (!placement.heatBars) placement.heatBars = defaultHeatBarPoints(placement.points);
      if (!Array.isArray(placement.heatBars[kind])) placement.heatBars[kind] = normalizeHeatBars(placement.heatBars, defaultHeatBarPoints(placement.points))[kind] || [];
      return placement.heatBars[kind];
    }
    function muzzleWorldPoint(kind, index) {
      const list = muzzleList(kind);
      const fallback = defaultMuzzlePoints(placement.points)[kind] || [];
      return list[index] || fallback[index] || fallback[0] || { x: 0, y: 0 };
    }
    function setMuzzleWorldPoint(kind, index, x, y) {
      const list = muzzleList(kind);
      list[index] = { x: Math.round(x), y: Math.round(y) };
      placement.selected = { kind: "muzzle" + kind.charAt(0).toUpperCase() + kind.slice(1), index };
      updatePlacementUi();
    }
    function heatBarWorldPoint(kind, index) {
      const list = heatBarList(kind);
      const fallback = defaultHeatBarPoints(placement.points)[kind] || [];
      return list[index] || fallback[index] || fallback[0] || { x: 0, y: 0 };
    }
    function setHeatBarWorldPoint(kind, index, x, y) {
      const list = heatBarList(kind);
      list[index] = { x: Math.round(x), y: Math.round(y) };
      placement.selected = { kind: kind === "tesla" ? "heatTesla" : "heatMachine", index };
      updatePlacementUi();
    }
    function isPropPlacement(kind) {
      return kind === "machineTurret" || kind === "teslaTurret" || kind === "barbedWire" || kind === "legendaryMinigun" || kind === "legendaryMortar" || kind === "legendaryTesla" || kind === "emergencyExplosion";
    }
    function screenToWorld(clientX, clientY) {
      const view = stageView();
      return {
        x: Math.round((clientX - view.left) / view.scaleX),
        y: Math.round((clientY - view.top) / view.scaleY)
      };
    }
    function worldToScreen(x, y) {
      const view = stageView();
      return {
        x: view.left + x * view.scaleX,
        y: view.top + y * view.scaleY
      };
    }
    function screenRectToStage(rect) {
      const view = stageView();
      return {
        left: (rect.left - view.left) / view.scaleX,
        top: (rect.top - view.top) / view.scaleY,
        width: rect.width / view.scaleX,
        height: rect.height / view.scaleY,
        right: (rect.right - view.left) / view.scaleX,
        bottom: (rect.bottom - view.top) / view.scaleY
      };
    }
    function addPlacementPoint(x, y) {
      if (x < 0 || y < 0 || x > CONFIG.width || y > CONFIG.height) return;
      if (isMuzzlePlacement(placement.kind)) {
        const kind = muzzleKind(placement.kind);
        const fixedIndex = fixedMuzzleIndex(placement.kind);
        if (fixedIndex >= 0) {
          setMuzzleWorldPoint(kind, fixedIndex, x, y);
          placement.selected = { kind: placement.kind, index: fixedIndex };
          return;
        }
        const list = muzzleList(kind);
        const max = muzzleSlotLimit(kind);
        if (list.length >= max) list.shift();
        setMuzzleWorldPoint(kind, list.length, x, y);
        return;
      }
      if (isHeatPlacement(placement.kind)) {
        const kind = heatKind(placement.kind);
        const list = heatBarList(kind);
        const max = turretSlotLimit(kind);
        if (list.length >= max) list.shift();
        setHeatBarWorldPoint(kind, list.length, x, y);
        return;
      }
      const list = placement.points[placement.kind];
      const max = placement.kind.indexOf("starter") === 0 ? 1 : placement.kind === "machineTurret" ? turretSlotLimit("machine") : placement.kind === "teslaTurret" ? turretSlotLimit("tesla") : placement.kind.indexOf("legendary") === 0 || placement.kind === "emergencyExplosion" ? 1 : placement.kind === "barbedWire" ? 12 : 3;
      if (list.length >= max) list.shift();
      const point = isPropPlacement(placement.kind) ? { x, y, r: 0, s: 1, flip: 1 } : { x, y };
      list.push(point);
      placement.selected = { kind: placement.kind, index: list.length - 1 };
      updatePlacementUi();
    }
    function movePlacementPoint(kind, index, x, y) {
      if (isMuzzlePlacement(kind)) {
        setMuzzleWorldPoint(muzzleKind(kind), fixedMuzzleIndex(kind) >= 0 ? fixedMuzzleIndex(kind) : index, x, y);
        return;
      }
      if (isHeatPlacement(kind)) {
        setHeatBarWorldPoint(heatKind(kind), index, x, y);
        return;
      }
      const list = placement.points[kind];
      if (!list || !list[index]) return;
      list[index].x = clamp(Math.round(x), 0, CONFIG.width);
      list[index].y = clamp(Math.round(y), 0, CONFIG.height);
      updatePlacementUi();
    }
    function unitEditorKeys() {
      return ["starter1", "starter2", "scavenger", "rifleman", "gunner"];
    }
    function unitEditorMuzzlePoint(kind, index) {
      const muzzleKind = unitMuzzleKind(kind);
      const muzzleIndex = unitMuzzleIndex(kind, index);
      const list = muzzleList(muzzleKind);
      if (!list[muzzleIndex]) {
        const fallback = defaultMuzzlePoints(placement.points)[muzzleKind] || [];
        list[muzzleIndex] = Object.assign({}, fallback[muzzleIndex] || fallback[0] || { x: 0, y: 0 });
      }
      return list[muzzleIndex];
    }
    function unitEditorSelection() {
      const list = placement.points[unitEditor.kind] || [];
      const index = clamp(unitEditor.index, 0, Math.max(0, list.length - 1));
      const point = list[index] || null;
      return {
        kind: unitEditor.kind,
        index,
        point,
        muzzle: point ? unitEditorMuzzlePoint(unitEditor.kind, index) : null
      };
    }
    function ensureUnitEditorPointSettings() {
      unitEditorKeys().forEach(kind => {
        const list = placement.points[kind] || [];
        for (let index = 0; index < list.length; index++) {
          const point = list[index];
          const muzzle = unitEditorMuzzlePoint(kind, index);
          if (!Number.isFinite(Number(point.size))) point.size = unitSpriteDefault(kind);
          if (!Number.isFinite(Number(point.spriteDx))) point.spriteDx = Math.round(muzzle.x - point.x);
          if (!Number.isFinite(Number(point.spriteDy))) point.spriteDy = Math.round(muzzle.y - point.y);
        }
      });
    }
    function syncUnitEditorSlot(kind, index) {
      const point = placement.points[kind] && placement.points[kind][index];
      if (!point) return;
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        if (unitPlacementKind(unit) !== kind || unitPlacementIndex(unit) !== index) continue;
        unit.x = point.x;
        unit.y = point.y;
      }
    }
    function syncAllUnitEditorUnits() {
      unitEditorKeys().forEach(kind => {
        const list = placement.points[kind] || [];
        for (let index = 0; index < list.length; index++) syncUnitEditorSlot(kind, index);
      });
    }
    function ensureUnitEditorPreviewUnits() {
      clearPlacementTestUnits();
      unitEditorKeys().forEach(kind => {
        const list = placement.points[kind] || [];
        for (let index = 0; index < list.length; index++) {
          const represented = game.units.some(unit =>
            !unit.test &&
            unitPlacementKind(unit) === kind &&
            unitPlacementIndex(unit) === index
          );
          if (represented) continue;
          const point = list[index];
          const actualKind = kind === "starter1" || kind === "starter2" ? "scavenger" : kind;
          const slot = unitMuzzleIndex(kind, index);
          game.units.push(createUnit(actualKind, point, {
            test: true,
            starter: kind === "starter1" || kind === "starter2",
            placementKind: kind,
            placementIndex: index,
            slot
          }));
        }
      });
    }
    function setUnitEditorSelection(kind, index, mode) {
      if (unitEditorKeys().indexOf(kind) === -1) return;
      unitEditor.kind = kind;
      const list = placement.points[kind] || [];
      unitEditor.index = clamp(Number(index) || 0, 0, Math.max(0, list.length - 1));
      if (mode === "unit" || mode === "muzzle") unitEditor.mode = mode;
      refreshUnitEditorUi();
    }
    function setUnitEditorMode(mode) {
      if (mode !== "unit" && mode !== "muzzle") return;
      unitEditor.mode = mode;
      refreshUnitEditorUi();
    }
    function moveUnitEditorUnit(kind, index, x, y) {
      const point = placement.points[kind] && placement.points[kind][index];
      if (!point) return;
      const nextX = clamp(Math.round(x), 0, CONFIG.width);
      const nextY = clamp(Math.round(y), 0, CONFIG.height);
      const dx = nextX - point.x;
      const dy = nextY - point.y;
      point.x = nextX;
      point.y = nextY;
      const muzzle = unitEditorMuzzlePoint(kind, index);
      muzzle.x = clamp(Math.round(muzzle.x + dx), 0, CONFIG.width);
      muzzle.y = clamp(Math.round(muzzle.y + dy), 0, CONFIG.height);
      syncUnitEditorSlot(kind, index);
      refreshUnitEditorUi();
    }
    function moveUnitEditorMuzzle(kind, index, x, y) {
      const muzzle = unitEditorMuzzlePoint(kind, index);
      muzzle.x = clamp(Math.round(x), 0, CONFIG.width);
      muzzle.y = clamp(Math.round(y), 0, CONFIG.height);
      refreshUnitEditorUi();
    }
    function setUnitEditorSize(value) {
      const selected = unitEditorSelection();
      if (!selected.point) return;
      selected.point.size = clamp(Math.round(Number(value) || unitSpriteDefault(selected.kind)), 50, 180);
      refreshUnitEditorUi();
    }
    function applyUnitEditorValues() {
      const selected = unitEditorSelection();
      if (!selected.point) return;
      const x = Number(ui.unitEditorX.value);
      const y = Number(ui.unitEditorY.value);
      if (unitEditor.mode === "muzzle") moveUnitEditorMuzzle(selected.kind, selected.index, x, y);
      else moveUnitEditorUnit(selected.kind, selected.index, x, y);
      setUnitEditorSize(ui.unitEditorSize.value);
    }
    function nudgeUnitEditor(dx, dy) {
      const selected = unitEditorSelection();
      if (!selected.point) return;
      const target = unitEditor.mode === "muzzle" ? selected.muzzle : selected.point;
      const step = 1;
      if (unitEditor.mode === "muzzle") moveUnitEditorMuzzle(selected.kind, selected.index, target.x + dx * step, target.y + dy * step);
      else moveUnitEditorUnit(selected.kind, selected.index, target.x + dx * step, target.y + dy * step);
    }
    function saveUnitEditor() {
      ensureUnitEditorPointSettings();
      syncAllUnitEditorUnits();
      savePlacement();
      writeRunSave();
      if (ui.unitEditorStatus) ui.unitEditorStatus.textContent = t("editor.saved");
    }
    function exportUnitEditorFile() {
      ensureUnitEditorPointSettings();
      savePlacement();
      const fighters = {};
      unitEditorKeys().forEach(kind => {
        fighters[kind] = (placement.points[kind] || []).map((point, index) => {
          const muzzle = unitEditorMuzzlePoint(kind, index);
          return {
            slot: index + 1,
            x: Math.round(point.x),
            y: Math.round(point.y),
            size: Math.round(Number(point.size) || unitSpriteDefault(kind)),
            spriteDx: Math.round(Number(point.spriteDx) || 0),
            spriteDy: Math.round(Number(point.spriteDy) || 0),
            muzzleX: Math.round(muzzle.x),
            muzzleY: Math.round(muzzle.y)
          };
        });
      });
      const exported = {
        format: "postapoc-defense-unit-layout",
        version: 1,
        exportedAt: new Date().toISOString(),
        scene: { width: CONFIG.width, height: CONFIG.height },
        fighters,
        placement: {
          version: PLACEMENT_VERSION,
          heatBarLayoutVersion: HEAT_BAR_LAYOUT_VERSION,
          points: clonePlain(placement.points),
          muzzles: clonePlain(placement.muzzles),
          heatBars: clonePlain(placement.heatBars),
          ui: clonePlain(placement.ui),
          labels: clonePlain(placement.labels)
        }
      };
      const blob = new Blob([JSON.stringify(exported, null, 2)], {
        type: "application/json;charset=utf-8"
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      link.href = url;
      link.download = "fighter-coordinates-" + stamp + ".json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (ui.unitEditorStatus) ui.unitEditorStatus.textContent = t("editor.file_downloaded");
    }
    function resetUnitEditorSize() {
      const selected = unitEditorSelection();
      if (!selected.point) return;
      selected.point.size = unitSpriteDefault(selected.kind);
      refreshUnitEditorUi();
    }
    function refreshUnitEditorUi() {
      if (!ui.unitEditorPanel) return;
      const list = placement.points[unitEditor.kind] || [];
      if (ui.unitEditorKind.value !== unitEditor.kind) ui.unitEditorKind.value = unitEditor.kind;
      const slotCount = Math.max(1, list.length);
      if (ui.unitEditorSlot.options.length !== slotCount) {
        ui.unitEditorSlot.replaceChildren();
        for (let index = 0; index < slotCount; index++) {
          const option = document.createElement("option");
          option.value = String(index);
          option.textContent = String(index + 1);
          ui.unitEditorSlot.appendChild(option);
        }
      }
      unitEditor.index = clamp(unitEditor.index, 0, slotCount - 1);
      ui.unitEditorSlot.value = String(unitEditor.index);
      const selected = unitEditorSelection();
      const target = unitEditor.mode === "muzzle" ? selected.muzzle : selected.point;
      if (target) {
        ui.unitEditorX.value = String(Math.round(target.x));
        ui.unitEditorY.value = String(Math.round(target.y));
      }
      if (selected.point) ui.unitEditorSize.value = String(Math.round(Number(selected.point.size) || unitSpriteDefault(selected.kind)));
      document.querySelectorAll("[data-unit-editor-mode]").forEach(button => {
        button.classList.toggle("active", button.dataset.unitEditorMode === unitEditor.mode);
      });
      if (ui.unitEditorHint) {
        ui.unitEditorHint.textContent = unitEditor.mode === "unit"
          ? t("editor.unit_hint")
          : t("editor.muzzle_hint");
      }
      if (ui.unitEditorStatus) ui.unitEditorStatus.textContent = "";
    }
    function toggleUnitEditor(force) {
      if (!UNIT_EDITOR_ENABLED) return;
      const next = typeof force === "boolean" ? force : !unitEditor.active;
      if (next === unitEditor.active) return;
      unitEditor.active = next;
      unitEditor.drag = null;
      placement.active = false;
      placementDrag = null;
      if (next) {
        ensureUnitEditorPointSettings();
        unitEditor.previousPaused = !!game.paused;
        game.paused = true;
        unitEditor.startMenuVisibility = ui.startMenu ? ui.startMenu.style.visibility : "";
        if (ui.startMenu) ui.startMenu.style.visibility = "hidden";
        clearObjectSelection();
        syncAllUnitEditorUnits();
        ensureUnitEditorPreviewUnits();
        ui.unitEditorPanel.classList.add("active");
        refreshUnitEditorUi();
      } else {
        clearPlacementTestUnits();
        if (ui.startMenu) ui.startMenu.style.visibility = unitEditor.startMenuVisibility;
        ui.unitEditorPanel.classList.remove("active");
        game.paused = unitEditor.previousPaused;
      }
      setPauseButtonText();
      updateAudioState();
      markUiDirty();
    }
    function findUnitEditorHandle(x, y) {
      let best = null;
      let bestDistance = Infinity;
      unitEditorKeys().forEach(kind => {
        const list = placement.points[kind] || [];
        for (let index = 0; index < list.length; index++) {
          const point = list[index];
          const unitDistance = Math.hypot(point.x - x, point.y - y);
          if (unitDistance <= 24 && unitDistance < bestDistance) {
            best = { kind, index, mode: "unit" };
            bestDistance = unitDistance;
          }
          const muzzle = unitEditorMuzzlePoint(kind, index);
          const muzzleDistance = Math.hypot(muzzle.x - x, muzzle.y - y);
          if (muzzleDistance <= 18 && muzzleDistance < bestDistance) {
            best = { kind, index, mode: "muzzle" };
            bestDistance = muzzleDistance;
          }
        }
      });
      return best;
    }
    function startUnitEditorDrag(x, y) {
      const found = findUnitEditorHandle(x, y);
      const hit = found || {
        kind: unitEditor.kind,
        index: unitEditor.index,
        mode: unitEditor.mode
      };
      setUnitEditorSelection(hit.kind, hit.index, hit.mode);
      const selected = unitEditorSelection();
      const target = hit.mode === "muzzle" ? selected.muzzle : selected.point;
      unitEditor.drag = Object.assign({}, hit, {
        offsetX: found && target ? target.x - x : 0,
        offsetY: found && target ? target.y - y : 0
      });
      if (!found) moveUnitEditorDrag(x, y);
    }
    function moveUnitEditorDrag(x, y) {
      if (!unitEditor.drag) return;
      const drag = unitEditor.drag;
      const targetX = x + (drag.offsetX || 0);
      const targetY = y + (drag.offsetY || 0);
      if (drag.mode === "muzzle") moveUnitEditorMuzzle(drag.kind, drag.index, targetX, targetY);
      else moveUnitEditorUnit(drag.kind, drag.index, targetX, targetY);
    }
    function findPlacementMarker(x, y) {
      let best = null;
      let bestDist = Infinity;
      Object.keys(placement.points).forEach(kind => {
        if (!isUnitPlacement(kind) && !isPropPlacement(kind)) return;
        const list = placement.points[kind];
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dist = Math.hypot(p.x - x, p.y - y);
          const radius = isPropPlacement(kind) ? 48 : 18;
          if (dist <= radius && dist < bestDist) {
            best = { kind, index: i };
            bestDist = dist;
          }
        }
      });
      ["muzzleStarter1", "muzzleStarter2", "muzzleLegendaryMinigunA", "muzzleLegendaryMinigunB", "muzzleLegendaryMortar", "muzzleLegendaryTesla"].forEach(placeKind => {
        const kind = muzzleKind(placeKind);
        const index = fixedMuzzleIndex(placeKind);
        const p = muzzleWorldPoint(kind, index);
        const dist = Math.hypot(p.x - x, p.y - y);
        if (dist <= 18 && dist < bestDist) {
          best = { kind: placeKind, index };
          bestDist = dist;
        }
      });
      ["scavenger", "rifleman", "gunner", "machine", "tesla", "legendaryMinigun", "legendaryMortar", "legendaryTesla"].forEach(kind => {
        const list = muzzleList(kind);
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dist = Math.hypot(p.x - x, p.y - y);
          const placeKind = "muzzle" + kind.charAt(0).toUpperCase() + kind.slice(1);
          if (dist <= 18 && dist < bestDist) {
            best = { kind: placeKind, index: i };
            bestDist = dist;
          }
        }
      });
      ["machine", "tesla"].forEach(kind => {
        const list = heatBarList(kind);
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dist = Math.hypot(p.x - x, p.y - y);
          const placeKind = kind === "tesla" ? "heatTesla" : "heatMachine";
          if (dist <= 28 && dist < bestDist) {
            best = { kind: placeKind, index: i };
            bestDist = dist;
          }
        }
      });
      if (best) placement.selected = best;
      return best;
    }
    function selectedPlacementPoint() {
      const selected = placement.selected;
      if (!selected) return null;
      const list = placement.points[selected.kind];
      return list && list[selected.index] ? list[selected.index] : null;
    }
    function transformSelectedPlacement(rotationDelta, scaleDelta) {
      const point = selectedPlacementPoint();
      if (!point || !isPropPlacement(placement.selected.kind)) return;
      point.r = (point.r || 0) + rotationDelta;
      point.s = clamp((point.s || 1) + scaleDelta, .45, 2.2);
      updatePlacementUi();
    }
    function flipSelectedPlacement() {
      const point = selectedPlacementPoint();
      if (!point || !isPropPlacement(placement.selected.kind)) return;
      point.flip = -(point.flip || 1);
      updatePlacementUi();
    }
    function resetSelectedPlacementTransform() {
      const point = selectedPlacementPoint();
      if (!point || !isPropPlacement(placement.selected.kind)) return;
      point.r = 0;
      point.s = 1;
      point.flip = 1;
      updatePlacementUi();
    }
    function resizeSelectedRect(dw, dh) {
      if (!placement.selected || !isRectPlacement(placement.selected.kind)) return;
      const rect = placement.ui[rectKey(placement.selected.kind)];
      if (!rect) return;
      rect.w = clamp(Math.round(rect.w + dw), 80, 1800);
      rect.h = clamp(Math.round(rect.h + dh), 40, 1000);
      applyPlacementLayout();
      updatePlacementUi();
    }
    function nudgeSelectedRect(dx, dy) {
      if (!placement.selected || !isRectPlacement(placement.selected.kind)) return;
      const rect = placement.ui[rectKey(placement.selected.kind)];
      if (!rect) return;
      rect.x = clamp(Math.round(rect.x + dx), -400, CONFIG.width + 200);
      rect.y = clamp(Math.round(rect.y + dy), -200, CONFIG.height + 200);
      applyPlacementLayout();
      updatePlacementUi();
    }
    function resetUiLayout() {
      placement.ui.status = { x: 12, y: 8, w: 350, h: 72 };
      placement.ui.root = { x: 20, y: 430, w: 178, h: 154 };
      placement.ui.panel = { x: 18, y: 408, w: 250, h: 214 };
      placement.ui.base = { x: -40, y: 112, w: 380, h: 570 };
      placement.ui.field = { x: 0, y: 0, w: 1280, h: 720 };
      applyPlacementLayout();
      updatePlacementUi();
    }
    function applyUiLabels() {
      const defenseBtn = document.querySelector("[data-tab='defense']");
      const baseBtn = document.querySelector("[data-tab='base']");
      const storeBtn = document.querySelector("[data-tab='store']");
      if (defenseBtn) setButtonMainText(defenseBtn, t("tabs.defense"));
      if (baseBtn) setButtonMainText(baseBtn, t("tabs.base"));
      if (storeBtn) setButtonMainText(storeBtn, t("tabs.store"));
      setPauseButtonText();
    }
    function applyPlacementLayout() {
      if (!placement || !placement.ui) return;
      const status = placement.ui.status;
      const base = placement.ui.base;
      if (status) CONFIG.baseHpBar = status;
      if (base) CONFIG.baseVisual = base;
      assetsDirty = true;
      applyUiLabels();
      positionBaseUi();
    }
    function undoPlacementPoint() {
      if (isMuzzlePlacement(placement.kind)) return;
      if (isHeatPlacement(placement.kind)) {
        const list = heatBarList(heatKind(placement.kind));
        if (list.length) list.pop();
        updatePlacementUi();
        return;
      }
      if (isRectPlacement(placement.kind)) return;
      const list = placement.points[placement.kind];
      if (list.length) list.pop();
      updatePlacementUi();
    }
    function clearPlacementKind() {
      if (isMuzzlePlacement(placement.kind)) {
        placement.muzzles[muzzleKind(placement.kind)] = [];
        updatePlacementUi();
        return;
      }
      if (isHeatPlacement(placement.kind)) {
        placement.heatBars[heatKind(placement.kind)] = [];
        updatePlacementUi();
        return;
      }
      if (isRectPlacement(placement.kind)) return;
      placement.points[placement.kind] = [];
      if (placement.kind.indexOf("legendary") === 0) placement.muzzles[placement.kind] = [];
      updatePlacementUi();
    }
    function savePlacementFromUi() {
      savePlacement();
      updatePlacementUi();
      if (ui.placeOutput) ui.placeOutput.select();
    }
    function resetMuzzles() {
      placement.muzzles = defaultMuzzlePoints(placement.points);
      updatePlacementUi();
    }
    function resetHeatBars() {
      placement.heatBars = defaultHeatBarPoints(placement.points);
      updatePlacementUi();
    }
    function resetLegendaryPlacement() {
      placement.points.legendaryMinigun = [{ x: 270, y: 248, r: 0, s: 1, flip: 1 }];
      placement.points.legendaryMortar = [{ x: 190, y: 236, r: 0, s: 1, flip: 1 }];
      placement.points.legendaryTesla = [{ x: 324, y: 268, r: 0, s: 1, flip: 1 }];
      placement.muzzles.legendaryMinigun = defaultMuzzlePoints(placement.points).legendaryMinigun;
      placement.muzzles.legendaryMortar = defaultMuzzlePoints(placement.points).legendaryMortar;
      placement.muzzles.legendaryTesla = defaultMuzzlePoints(placement.points).legendaryTesla;
      updatePlacementUi();
    }
    function addPlacementTestUnit() {
      if (isRectPlacement(placement.kind)) return;
      if (isMuzzlePlacement(placement.kind) || isHeatPlacement(placement.kind)) return;
      const kind = placement.kind.indexOf("starter") === 0 ? "scavenger" : placement.kind;
      const source = placement.points[placement.kind.indexOf("starter") === 0 ? placement.kind : kind];
      const index = countByKind(game.units, kind) % Math.max(1, source.length);
      const point = source[index];
      if (!point) return;
      game.units.push(createUnit(kind, point, { test: true }));
    }
    function addAllPlacementTestUnits() {
      if (isRectPlacement(placement.kind)) return;
      clearPlacementTestUnits();
      ["starter1", "starter2"].forEach(key => {
        const point = placement.points[key][0];
        if (point) game.units.push(createUnit("scavenger", point, { test: true }));
      });
      ["rifleman", "scavenger", "gunner"].forEach(kind => {
        const list = placement.points[kind];
        for (let i = 0; i < list.length; i++) {
          const point = list[i];
          game.units.push(createUnit(kind, point, { test: true }));
        }
      });
    }
    function maxOutUnit(unit) {
      unit.upgrades.damage = objectUpgradeMax(unit, "damage");
      unit.upgrades.magazine = objectUpgradeMax(unit, "magazine");
      unit.upgrades.reload = objectUpgradeMax(unit, "reload");
      unit.upgrades.range = objectUpgradeMax(unit, "range");
      unit.stats.damage = objectBaseStat(unit, "damage") * steppedMultiplier(CONFIG.balance.unitDamageSteps, unit.upgrades.damage);
      const ammo = ammoStats(unit.kind);
      const add = unitMagazineBonus(unit.kind);
      unit.stats.magazine = ammo.magazine + add * unit.upgrades.magazine;
      unit.magazine = unit.stats.magazine;
      unit.ammo = unit.magazine;
      unit.stats.reloadTime = Math.max(.85, objectBaseStat(unit, "reloadTime") * steppedMultiplier(CONFIG.balance.reloadSteps, unit.upgrades.reload));
      unit.reloadTime = unit.stats.reloadTime;
      unit.stats.range = objectBaseStat(unit, "range") * (1 + steppedMultiplier(CONFIG.balance.unitRangeSteps, unit.upgrades.range));
    }
    function createMaxTurret(kind, point, slot) {
      const cfg = CONFIG.turrets[kind];
      const turret = {
        id: game.nextId++,
        kind,
        slot,
        x: point.x,
        y: point.y,
        r: point.r || 0,
        s: point.s || .45,
        flip: point.flip || 1,
        cd: 0,
        flash: 0,
        heat: 0,
        overheated: false,
        stats: { damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 },
        baseStats: { damage: cfg.dmg, range: cfg.range, fireRate: cfg.rate, stun: cfg.stun || 0, splash: cfg.splash || 0 },
        upgrades: { damage: objectUpgradeMax({ kind }, "damage"), range: objectUpgradeMax({ kind }, "range"), rate: objectUpgradeMax({ kind }, "rate"), stun: kind === "tesla" ? objectUpgradeMax({ kind }, "stun") : 0 }
      };
      turret.stats.damage = objectBaseStat(turret, "damage") * steppedMultiplier(CONFIG.balance.damageSteps, turret.upgrades.damage);
      turret.stats.range = objectBaseStat(turret, "range") * (1 + steppedMultiplier(CONFIG.balance.rangeSteps, turret.upgrades.range) * .75);
      turret.stats.fireRate = Math.max(.15, objectBaseStat(turret, "fireRate") * steppedMultiplier(CONFIG.balance.rateSteps, turret.upgrades.rate));
      if (kind === "tesla") {
        turret.stats.stun = objectBaseStat(turret, "stun") + turret.upgrades.stun * .10;
        turret.stats.splash = objectBaseStat(turret, "splash") + turret.upgrades.stun * 9;
      }
      return turret;
    }
    function clearPlacementTestUnits() {
      for (let i = game.units.length - 1; i >= 0; i--) {
        if (game.units[i].test) game.units.splice(i, 1);
      }
    }
    function placementCode() {
      const pointCode = p => "{ x: " + p.x + ", y: " + p.y + (p.r ? ", r: " + Number(p.r).toFixed(2) : "") + (p.s && p.s !== 1 ? ", s: " + Number(p.s).toFixed(2) : "") + (p.flip === -1 ? ", flip: -1" : "") + " }";
      const line = kind => kind + ": [" + placement.points[kind].map(pointCode).join(", ") + "]";
      const muzzleLine = kind => kind + ": [" + muzzleList(kind).map(p => "{ x: " + Math.round(p.x) + ", y: " + Math.round(p.y) + " }").join(", ") + "]";
      const heatLine = kind => kind + ": [" + heatBarList(kind).map(p => "{ x: " + Math.round(p.x) + ", y: " + Math.round(p.y) + " }").join(", ") + "]";
      return line("starter1") + ",\n" + line("starter2") + ",\n" + line("scavenger") + ",\n" + line("rifleman") + ",\n" + line("gunner") +
        "\n\nТурели и колючка:\n" + line("machineTurret") + "\n" + line("teslaTurret") + "\n" + line("barbedWire") +
        "\n\nЛегендарное оружие:\n" + line("legendaryMinigun") + "\n" + line("legendaryMortar") + "\n" + line("legendaryTesla") +
        "\n\nАварийный взрыв ворот:\n" + line("emergencyExplosion") +
        "\n\nТочки выстрела:\n" + muzzleLine("scavenger") + "\n" + muzzleLine("rifleman") + "\n" + muzzleLine("gunner") + "\n" + muzzleLine("machine") + "\n" + muzzleLine("tesla") +
        "\n\nТочки выстрела легендарного:\n" + muzzleLine("legendaryMinigun") + "\n" + muzzleLine("legendaryMortar") + "\n" + muzzleLine("legendaryTesla") +
        "\n\nШкалы перегрева:\n" + heatLine("machine") + "\n" + heatLine("tesla");
    }
    function updatePlacementUi() {
      document.querySelectorAll("[data-place-kind]").forEach(btn => btn.classList.toggle("active", btn.dataset.placeKind === placement.kind));
      if (ui.placeOutput) ui.placeOutput.value = placementCode();
    }
    function startFromDay(day) {
      if (!game.inMenu || (day === 20 && (save.maxDayUnlock || 0) < 20) || (day === 10 && (save.maxDayUnlock || 0) < 10)) return;
      save.bestWave = Math.max(save.bestWave || 1, (day - 1) * CONFIG.maxWave + 1);
      const resources = day === 20
        ? { scrap: 25000, parts: 250 }
        : { scrap: 10000, parts: 100 };
      if (day >= 10) {
        const keys = Object.keys(CONFIG.modules);
        for (let i = keys.length - 1; i >= 0; i--) {
          save.modules = Object.assign({}, save.modules || {});
          save.modules[keys[i]] = Math.max(save.modules[keys[i]] || 0, day >= 20 ? 10 : 5);
        }
        saveGame();
      }
      const bonusSpares = save.bonusPending ? save.bonusEffects.reduce((sum, id) => sum + (BONUS_SPARE_GRANTS[id] || 0), 0) : 0;
      restart();
      game.scrap = resources.scrap;
      game.spareParts = resources.parts + bonusSpares;
      game.wave = (day - 1) * CONFIG.maxWave + 1;
      game.ammoCapacity = effectiveAmmoCapacityForWave(game.wave);
      game.ammoReserve = Math.min(game.ammoCapacity, Math.round(ammoSupplyBasisForWave(game.wave) * configuredStartingAmmo / RAID_CONFIG.ammoCapacity));
      game.target = waveTarget(game.wave);
      writeRunSave();
    }
    function reserveCashBonus() {
      const m = Math.max(0, Math.floor(save.metal || 0));
      return Math.min(400, Math.floor(Math.min(m, 3000) * .06 + Math.max(0, m - 3000) * .01));
    }
    function reserveHpBonus() {
      const m = Math.max(0, Math.floor(save.metal || 0));
      return Math.min(500, Math.floor(Math.min(m, 2750) * .08 + Math.max(0, m - 2750) * .012));
    }
    function restart(options) {
      if (vehicleTestActive && !(options && options.vehicleTest)) restoreVehicleTestProfile();
      vehicleTestActive = !!(options && options.vehicleTest);
      adGate.usedTransitions.clear();
      game.modulesViewedBetweenDays = false;
      resetOwnerStashRun();
      unlockAudio();
      resetRunAudio();
      yandexPlatform.gameplay(true);
      Object.assign(game, {
        scrap: 160 + reserveCashBonus(),
        hp: startingBaseMaxHp(),
        maxHp: startingBaseMaxHp(),
        bonusBaseHp: 0,
        bonusWireHp: 0,
        wave: 1,
        kills: 0,
        cleared: 0,
        target: waveTarget(1),
        spawned: 0,
        spawnTimer: 0,
        prepTimer: .4,
        started: true,
        inMenu: false,
        timeScale: 1,
        barbedMaxHp: 360,
        barbedHp: 360,
        barbedBroken: false,
        barbedHitFlash: 0,
        grenadeStock: 0,
        cassetteStock: 0,
        grenadeCooldown: 0,
        cassetteCooldown: 0,
        airstrikeCooldown: 0,
        legendaryCooldowns: { north_minigun: 0, thunder_mortar: 0, rift_tesla_core: 0 },
        legendaryFx: { minigunSpin: 0, minigunBarrel: 0, minigunRecoil: [0, 0], minigunFlash: [0, 0], minigunFlashAngle: [0, 0], minigunAim: 0, minigunAimTarget: 0, minigunBurst: 0, minigunHeat: 0, minigunOverheated: false, minigunSmoke: 0, mortarRecoil: 0, mortarFlash: 0, teslaCharge: 0, teslaFlash: 0 },
        legendaryShells: [],
        legendaryBolts: [],
        legendaryPausedBefore: false,
        grenadeAim: false,
        aimItem: "",
        airstrikeStock: 0,
        decoyCooldown: 0,
        decoyStock: 0,
        crisisAirOfferState: "waiting",
        crisisAirOfferDeadline: 0,
        supplyTimer: 0,
        supplyInterval: TUNING.supplyInterval,
        supplyReady: false,
        supplyBoost: 0,
        prepMax: 0,
        prepTick: 0,
        prepSoundTick: 0,
        reviveUsed: false,
        runFinalized: false,
        runRecordBase: Math.max(1, Number(save.bestWave) || 1),
        rewardDoubled: false,
        adBonusClaims: {},
        runKills: 0,
        runScrapEarned: 0,
        bestCombo: 0,
        combo: 0,
        comboTimer: 0,
        shieldTimer: 0,
        emergencySupplyUses: 0,
        emergencySupplyNextAt: 0,
        emergencyBaseRescueUsed: false,
        emergencyBaseRescueOffered: false,
        crisisAirOfferUsed: false,
        megaOfferState: "hidden",
        megaOfferTimer: 0,
        megaSpawnTimer: 0,
        megaBossActive: false,
        megaBossDone: false,
        megaBossOffered: false,
        megaBossEnemy: null,
        megaProjectiles: [],
        hordeOfferState: "hidden",
        hordeOfferTimer: 0,
        hordeOffered: false,
        hordeDone: false,
        hordeActive: false,
        hordeTimer: 0,
        hordeSpawnTimer: 0,
        hordeKills: 0,
        hordeElapsed: 0,
        hordeSegment: 1,
        hordeContinuePrompt: false,
        hordePrize: null,
        hordeReward: null,
        hordeRewardPulse: 0,
        hordeExitPending: false,
        hordeSnapshot: null,
        specialEventPending: "",
        megaLastOfferWave: -99,
        hordeLastOfferWave: -99,
        specialLastOfferWave: -99,
        megaPity: 0,
        hordePity: 0,
        lastMetaReward: null,
        vehicleIntroPending: false,
        vehicleIntroActive: false,
        vehicleSpawnLaneIndex: 0,
        boosterFanFire: false,
        boosterAcidRounds: false,
        boosterDoubleMoney: false,
        boosterTurretOverload: false,
        generatorOverloadTimer: 0,
        spareParts: Math.max(0, Math.floor(save.spareParts || 0)),
        event: null,
        eventTimer: 0,
        bannerTimer: 0,
        lastEventWave: -99,
        eventRewardMult: 1,
        eventEnemySpeedMult: 1,
        turretDisabledTimer: 0,
        commandMode: "nearest",
        focusTimer: 0,
        commandCooldown: 0,
        commandUiTick: 0,
        lastStandTimer: 0,
        conserveTimer: 0,
        shotAudioTimer: 0,
        supplyUiTick: 0,
        ammoReserve: configuredStartingAmmo,
        ammoCapacity: effectiveAmmoCapacityForWave(1),
        raidPromptedWave: 0,
        raid: null,
        defenseAbductor: null,
        defenseAbductorDay: 0,
        defenseAbductorWave: 0,
        defenseAbductorSpawnAt: 0,
        uiDirty: true,
        barbedLvl: 0,
        wallLvl: 0,
        income: TUNING.passiveIncome,
        over: false,
        win: false,
        paused: false,
        shake: 0,
        time: 0,
        autoSaveTick: 0,
        uiDirty: true
      });
      refreshBarbedMaxHp(false);
      game.units.length = 0;
      game.turrets.length = 0;
      game.enemies.length = 0;
      game.shots.length = 0;
      game.particles.length = 0;
      game.texts.length = 0;
      game.corpses.length = 0;
      game.grenades.length = 0;
      game.grenadeProjectiles.length = 0;
      game.explosionSprites.length = 0;
      game.airstrikes.length = 0;
      game.airstrikeRuns.length = 0;
      game.airstrikeBombs.length = 0;
      game.airstrikeExplosions.length = 0;
      game.decoys.length = 0;
      game.decoyProjectiles.length = 0;
      game.megaProjectiles.length = 0;
      game.legendaryShells.length = 0;
      game.legendaryBolts.length = 0;
      clearObjectSelection();
      setRaidPresentation(false);
      addStarterUnit(0);
      addStarterUnit(1);
      applyBonusRunStart();
      const pending = save.pendingBoosters || {};
      if (pending.fanFire) { game.boosterFanFire = true; showBanner(t("shop.fanfire_name") + " " + t("common.activated"), 1.5); }
      if (pending.acidRounds) { game.boosterAcidRounds = true; showBanner(t("shop.acid_name") + " " + t("common.activated"), 1.5); }
      if (pending.doubleMoney) { game.boosterDoubleMoney = true; showBanner(t("shop.double_money_name") + " " + t("common.activated"), 1.5); }
      if (pending.turretOverload) { game.boosterTurretOverload = true; showBanner(t("shop.turret_overload_name") + " " + t("common.activated"), 1.5); }
      save.pendingBoosters = {};
      saveGame();
      ui.startMenu.style.display = "none";
      ui.helpModal.style.display = "none";
      ui.modal.style.display = "none";
      if (ui.megaModal) ui.megaModal.style.display = "none";
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
      if (ui.legendaryModal) ui.legendaryModal.style.display = "none";
      if (ui.artifactModal) ui.artifactModal.style.display = "none";
      ui.speedBtn.textContent = "x1";
      if (ui.commandBtn) ui.commandBtn.style.display = "none";
      document.getElementById("restart").textContent = t("menu.new_run");
      setPauseButtonText();
      showBanner("");
      updateMegaThreatUi();
      updateHordeUi();
      updateAudioState();
      startTutorialIfNeeded();
      writeRunSave();
    }
    function startVehicleTestWave() {
      if (!VEHICLE_TEST_ENABLED || game.adActive) return;
      if (!vehicleTestActive) {
        if (game.started && !game.inMenu && !game.over) writeRunSave();
        vehicleTestSaveSnapshot = cloneSaveObject(save);
      }
      const scenarios = [
        { wave: 23, kind: "raiderBuggy" },
        { wave: 33, kind: "raiderPickup" },
        { wave: 43, kind: "raiderRam" },
        { wave: 68, kind: "raiderTransport" }
      ];
      vehicleTestIndex = (vehicleTestIndex + 1) % scenarios.length;
      const scenario = scenarios[vehicleTestIndex];
      restart({ vehicleTest: true });
      if (tutorial.active) { tutorial.pausedBefore = false; hideTutorial(); }
      game.wave = scenario.wave;
      game.target = 12;
      game.spawned = 0;
      game.cleared = 0;
      game.prepTimer = 0;
      game.spawnTimer = 1.2;
      game.maxHp = Math.max(game.maxHp, 2800);
      game.hp = game.maxHp;
      game.barbedMaxHp = Math.max(game.barbedMaxHp, 1200);
      game.barbedHp = game.barbedMaxHp;
      game.barbedBroken = false;
      game.scrap = 6000;
      game.ammoCapacity = effectiveAmmoCapacityForWave(game.wave);
      game.ammoReserve = game.ammoCapacity;
      buyUnit("rifleman");
      buyUnit("gunner");
      buyUnit("gunner");
      const vehicle = createEnemy(scenario.kind, enemyPowerMultiplier(game.wave, scenario.kind), {
        x: scenario.kind === "raiderBuggy" ? 1030 : 940,
        y: CONFIG.roadY + 18,
        vehicleVelocity: 0,
        vehicleWheelAngle: 0,
        vehicleState: "approach",
        vehicleTimer: 0,
        vehicleFxTimer: 0
      });
      game.spawned++;
      for (let i = 0; i < 3; i++) {
        createEnemy(i === 2 ? "raider" : "runner", enemyPowerMultiplier(game.wave, i === 2 ? "raider" : "runner"), {
          x: CONFIG.spawnX - 90 + i * 75
        });
        game.spawned++;
      }
      game.paused = false;
      setPauseButtonText();
      yandexPlatform.gameplay(true);
      updateAudioState();
      showToast("F2: " + CONFIG.enemies[vehicle.kind].name + " · " + onslaughtNumber(game.wave) + "/" + localWave(game.wave), 3);
      markUiDirty();
    }
    function restoreVehicleTestProfile() {
      if (!vehicleTestActive || !vehicleTestSaveSnapshot) return;
      Object.keys(save).forEach(key => { delete save[key]; });
      Object.assign(save, vehicleTestSaveSnapshot);
      vehicleTestActive = false;
      vehicleTestSaveSnapshot = null;
      vehicleTestIndex = -1;
    }
    function continueOnslaught() {
      unlockAudio();
      game.modulesViewedBetweenDays = false;
      yandexPlatform.gameplay(true);
      const nextWave = game.wave + 1;
      Object.assign(game, {
        over: false,
        win: false,
        paused: false,
        wave: nextWave,
        ammoCapacity: effectiveAmmoCapacityForWave(nextWave),
        kills: 0,
        cleared: 0,
        spawned: 0,
        target: waveTarget(nextWave),
        spawnTimer: 0,
        prepTimer: 0,
        prepMax: 0,
        prepTick: 0,
        prepSoundTick: 0,
        hp: Math.min(game.maxHp, game.hp + 180),
        barbedHp: Math.min(game.barbedMaxHp, game.barbedHp + 220),
        barbedBroken: false,
        event: null,
        eventTimer: 0,
        bannerTimer: 0,
        lastEventWave: game.lastEventWave,
        eventRewardMult: 1,
        eventEnemySpeedMult: 1,
        turretDisabledTimer: 0,
        reviveUsed: false,
        runFinalized: false,
        runRecordBase: Math.max(1, Number(save.bestWave) || 1),
        rewardDoubled: false,
        runKills: 0,
        runScrapEarned: 0,
        bestCombo: 0,
        combo: 0,
        comboTimer: 0,
        shieldTimer: 0,
        emergencySupplyUses: 0,
        emergencySupplyNextAt: 0,
        emergencyBaseRescueUsed: false,
        emergencyBaseRescueOffered: false,
        crisisAirOfferUsed: false,
        crisisAirOfferState: "waiting",
        crisisAirOfferDeadline: 0,
        lastMetaReward: null,
        uiDirty: true
      });
      activeTab = "root";
      ui.modal.style.display = "none";
      ui.startMenu.style.display = "none";
      if (ui.megaModal) ui.megaModal.style.display = "none";
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
      game.inMenu = false;
      game.started = true;
      document.getElementById("restart").textContent = t("menu.new_run");
      setPauseButtonText();
      showBanner("");
      beginWavePrep(4);
      updateMegaThreatUi();
      updateHordeUi();
      markUiDirty();
      updateHud();
      updateAudioState();
      writeRunSave();
    }

    let updateNoticeTimer = 0;
    function refreshUpdateNotice() {
      if (!ui.updateNotice) return;
      clearTimeout(updateNoticeTimer);
      updateNoticeTimer = 0;
      const menuVisible = game.inMenu && ui.startMenu.style.display === "grid";
      if (menuVisible && (save.updateNoticeVersion !== UPDATE_NOTICE_VERSION || !save.updateNoticeFirstShownAt)) {
        save.updateNoticeVersion = UPDATE_NOTICE_VERSION;
        save.updateNoticeFirstShownAt = Date.now();
        saveGame();
      }
      const remaining = save.updateNoticeFirstShownAt + UPDATE_NOTICE_DURATION_MS - Date.now();
      const visible = menuVisible && save.updateNoticeVersion === UPDATE_NOTICE_VERSION && remaining > 0;
      ui.updateNotice.hidden = !visible;
      ui.startMenu.classList.toggle("has-update-notice", visible);
      if (visible) updateNoticeTimer = setTimeout(refreshUpdateNotice, remaining + 1);
    }
    function showStartMenu() {
      restoreVehicleTestProfile();
      yandexPlatform.gameplay(false);
      game.inMenu = true;
      game.started = false;
      game.paused = true;
      if (ui.ammoReservePanel) ui.ammoReservePanel.hidden = true;
      game.prepMax = 0;
      ui.modal.style.display = "none";
      if (ui.megaModal) ui.megaModal.style.display = "none";
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
      if (ui.legendaryModal) ui.legendaryModal.style.display = "none";
      if (ui.artifactModal) ui.artifactModal.style.display = "none";
      if (ui.metaModal) ui.metaModal.style.display = "none";
      if (ui.shopModal) ui.shopModal.style.display = "none";
      closeOurGamesModal();
      closeBonusModal();
      if (ui.storyOverlay) ui.storyOverlay.style.display = "none";
      ui.helpModal.style.display = "none";
      ui.startMenu.style.display = "grid";
      if (!shopCatalogReady) loadShopCatalog();
      ui.speedBtn.style.display = "none";
      if (ui.commandBtn) ui.commandBtn.style.display = "none";
      clearObjectSelection();
      showBanner("");
      updateMegaThreatUi();
      updateHordeUi();
      updateAudioState();
      updateStartMenu();
      refreshUpdateNotice();
      updateBonusUi();
      leaderboardWidgetState.cache = Object.create(null);
      syncAllLeaderboardRecords();
      loadLeaderboardWidget(leaderboardWidgetState.activeName, true);
    }
    function updateStartMenu() {
      if (game.over && game.win) {
        ui.startRun.textContent = t("menu.continue_day", { day: onslaughtNumber(game.wave + 1) });
      } else if ((save.maxDayUnlock || 0) >= 20) {
        ui.startRun.textContent = t("menu.start_day", { day: 20 });
      } else if ((save.maxDayUnlock || 0) >= 10) {
        ui.startRun.textContent = t("menu.start_day", { day: 10 });
      } else {
        ui.startRun.textContent = t("menu.start_run");
      }
      if (ui.continueRun && ui.continueInfo) {
        const visible = hasRunSave();
        ui.continueRun.style.display = visible ? "block" : "none";
        ui.continueInfo.style.display = visible ? "block" : "none";
        if (visible) {
          const info = runSaveInfo();
          ui.continueRun.textContent = t("menu.continue_run");
          ui.continueInfo.textContent = t("menu.continue_info", info);
        }
      }
      if (ui.dailyBtn) {
        ui.dailyBtn.disabled = !canClaimDaily();
        ui.dailyBtn.textContent = canClaimDaily() ? t("menu.daily") : t("menu.daily_claimed");
      }
      if (ui.dailyAdBtn) {
        ui.dailyAdBtn.disabled = !canClaimImprovedDaily();
        ui.dailyAdBtn.textContent = canClaimImprovedDaily() ? t("menu.daily_ad") : t("menu.daily_ad_claimed");
      }
    }
    function todayStamp() {
      const date = new Date();
      return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
    }
    function canClaimDaily() {
      return save.dailyStamp !== todayStamp();
    }
    function reserveNoteHtml() {
      const metal = Math.floor(save.metal || 0);
      const cash = reserveCashBonus();
      const hp = reserveHpBonus();
      return "<div class=\"meta-item\"><small>" + t("meta.reserve_explain", { metal: metal, cash: cash, hp: hp, moneyUnit: t("resources.money").toLowerCase() }) + "</small></div>";
    }
    function claimDailyReward() {
      if (!canClaimDaily()) return;
      save.dailyStamp = todayStamp();
      const money = 1500;
      save.metal += money;
      const parts = addModuleParts(8);
      saveGame();
      updateStartMenu();
      showMetaModal(t("meta.daily_title"), t("meta.daily_text"), "<div class=\"meta-item\"><b>" + t("meta.received") + "</b><br>" + t("resources.reserve") + " +" + money + (parts ? "<br>" + t("resources.parts") + " +" + parts : "") + "</div>" + reserveNoteHtml());
    }
    function canClaimImprovedDaily() {
      return save.improvedDailyStamp !== todayStamp();
    }
    function claimImprovedDailyReward() {
      if (!canClaimImprovedDaily()) return;
      watchRewardedAd(() => {
        save.improvedDailyStamp = todayStamp();
        const money = 3000;
        save.metal += money;
        const parts = 80;
        save.parts += parts;
        saveGame();
        updateStartMenu();
        showMetaModal(t("meta.improved_title"), t("meta.improved_text"), "<div class=\"meta-item\"><b>" + t("meta.received_ad") + "</b><br>" + t("resources.reserve") + " +" + money + (parts ? "<br>" + t("resources.parts") + " +" + parts : "") + "</div>" + reserveNoteHtml());
      }, t("meta.reward_unavailable"));
    }
    function showMetaModal(title, text, html) {
      ui.metaModal.classList.remove("modules-modal");
      ui.metaTitle.textContent = title;
      ui.metaText.textContent = text || "";
      ui.metaList.innerHTML = html || "";
      if (ui.metaModulesCounter) ui.metaModulesCounter.classList.remove("active");
      if (ui.metaClose) ui.metaClose.textContent = t("common.close");
      ui.metaModal.style.display = "grid";
      updateStartMenu();
    }
    function updateMetaModulesCounter() {
      if (!ui.metaModulesCounter) return;
      ui.metaModulesCounter.innerHTML = t("meta.modules_counter", { value: Math.floor(save.parts || 0) });
    }
    function contextHintHtml(flag, textKey) {
      save.hints = Object.assign({}, save.hints || {});
      if (save.hints[flag]) return "";
      save.hints[flag] = true;
      saveGame();
      return "<div class=\"meta-item\"><b>" + t("common.hint") + "</b><br>" + t(textKey) + "</div>";
    }
    function showContextHint(flag, title, textKey) {
      save.hints = Object.assign({}, save.hints || {});
      if (save.hints[flag]) return false;
      save.hints[flag] = true;
      saveGame();
      if (game.started && !game.inMenu && !game.over) {
        game.contextHintActive = true;
        game.contextHintPausedBefore = !!game.paused;
        game.paused = true;
        pauseAllAudio();
        setPauseButtonText();
        yandexPlatform.gameplay(false);
      }
      showMetaModal(title, "", "<div class=\"meta-item\">" + t(textKey) + "</div>");
      return true;
    }
    function closeMetaModal() {
      const raidReturn = !!game.raidReturnPending;
      if (ui.metaModal?.classList.contains("modules-modal") && game.metaReturnToResults && game.over && game.win) game.modulesViewedBetweenDays = true;
      if (raidReturn) game.raidReturnPending = false;
      if (ui.metaClose) ui.metaClose.style.display = "";
      ui.metaModal.style.display = "none";
      ui.metaModal.classList.remove("modules-modal");
      if (ui.metaModulesCounter) ui.metaModulesCounter.classList.remove("active");
      if (ui.metaClose) ui.metaClose.textContent = t("common.close");
      game.metaReturnToResults = false;
      if (game.contextHintActive) {
        game.contextHintActive = false;
        if (game.started && !game.inMenu && !game.over) {
          game.paused = !!game.contextHintPausedBefore;
          setPauseButtonText();
          yandexPlatform.gameplay(!game.paused);
        }
      }
      if (raidReturn) atLeastOneAdPause("raid-return-" + game.wave, () => {
        game.paused = false;
        setPauseButtonText();
        yandexPlatform.gameplay(gameplayCanRun());
        updateAudioState();
        writeRunSave();
      });
    }
    const SHOP_ITEMS = {
      vip: { id: "vip_status", priceLabel: "299", nameKey: "shop.vip_name", descKey: "shop.vip_desc", consumable: false, saveKey: "noAds" },
      arsenal: { id: "legendary_arsenal", priceLabel: "199", nameKey: "shop.arsenal_name", descKey: "shop.arsenal_desc", consumable: false, saveKey: "legendaryPurchased" },
      modules: { id: "modules_50", priceLabel: "49", nameKey: "shop.modules_name", descKey: "shop.modules_desc", consumable: true },
      modules_max: { id: "modules_max", priceLabel: "299", nameKey: "shop.modules_max_name", descKey: "shop.modules_max_desc", consumable: false },
      revive: { id: "revive_pack", priceLabel: "49", nameKey: "shop.revive_name", descKey: "shop.revive_desc", consumable: true },
      fanfire: { id: "run_fanfire", priceLabel: "99", nameKey: "shop.fanfire_name", descKey: "shop.fanfire_desc", consumable: true },
      acid: { id: "run_acid", priceLabel: "99", nameKey: "shop.acid_name", descKey: "shop.acid_desc", consumable: true },
      doubleMoney: { id: "run_double_money", priceLabel: "49", nameKey: "shop.double_money_name", descKey: "shop.double_money_desc", consumable: true },
      turretOverload: { id: "run_turret_overload", priceLabel: "39", nameKey: "shop.turret_overload_name", descKey: "shop.turret_overload_desc", consumable: true },
      startDay10: { id: "start_day10", priceLabel: "149", nameKey: "shop.start_day10_name", descKey: "shop.start_day10_desc", consumable: false },
      startDay20: { id: "start_day20", priceLabel: "199", nameKey: "shop.start_day20_name", descKey: "shop.start_day20_desc", consumable: false }
    };
    const shopCatalog = Object.create(null);
    let shopCatalogReady = false;
    const shopPurchaseInFlight = new Set();
    const SHOP_GROUPS = {
      weapons: ["arsenal"],
      permanent: ["vip", "modules_max", "startDay10", "startDay20"],
      consumables: ["modules", "revive", "fanfire", "acid", "doubleMoney", "turretOverload"]
    };
    Object.keys(SHOP_GROUPS).forEach(group => {
      const counter = document.querySelector('[data-shop-tab="' + group + '"] b');
      if (counter) counter.textContent = String(SHOP_GROUPS[group].length);
    });
    const allShopCounter = document.querySelector('[data-shop-tab="all"] b');
    if (allShopCounter) allShopCounter.textContent = String(Object.values(SHOP_GROUPS).reduce((count, items) => count + items.length, 0));
    const shopCards = Object.create(null);
    let activeShopTab = "all";
    if (ui.shopList) {
      ui.shopList.querySelectorAll(".shop-item").forEach(card => {
        const button = card.querySelector("[data-shop-id]");
        if (button) shopCards[button.dataset.shopId] = card;
      });
    }
    function renderShopCategory(tab) {
      if (!ui.shopList) return;
      activeShopTab = tab === "all" || SHOP_GROUPS[tab] ? tab : "all";
      document.querySelectorAll("[data-shop-tab]").forEach(button => {
        const selected = button.dataset.shopTab === activeShopTab;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-selected", String(selected));
      });
      const sections = activeShopTab === "all" ? Object.keys(SHOP_GROUPS) : [activeShopTab];
      const fragment = document.createDocumentFragment();
      sections.forEach(group => {
        const section = document.createElement("section");
        section.className = "shop-section shop-section-" + group;
        const heading = document.createElement("div");
        heading.className = "shop-section-heading";
        const title = document.createElement("h2");
        title.textContent = t("shop.section_" + group);
        const description = document.createElement("p");
        description.textContent = t("shop.section_" + group + "_desc");
        heading.append(title, description);
        const grid = document.createElement("div");
        grid.className = "shop-section-grid";
        SHOP_GROUPS[group].forEach(id => {
          const card = shopCards[id];
          if (!card) return;
          card.dataset.shopCategory = group;
          if (!card.querySelector(".shop-item-type")) {
            const detail = card.querySelector(".shop-item-name").parentElement;
            const type = document.createElement("small");
            type.className = "shop-item-type";
            detail.prepend(type);
            const lifetime = document.createElement("span");
            lifetime.className = "shop-item-lifetime";
            detail.append(lifetime);
            const action = card.querySelector(".shop-buy-btn");
            const actionLabel = document.createElement("span");
            actionLabel.className = "shop-buy-label";
            action.prepend(actionLabel);
          }
          const runBoost = ["fanfire", "acid", "doubleMoney", "turretOverload"].includes(id);
          const typeKey = group === "weapons" ? "shop.tab_weapons" : group === "permanent" ? "shop.tab_permanent" : "shop.tab_consumables";
          card.querySelector(".shop-item-type").textContent = t(typeKey);
          card.querySelector(".shop-item-lifetime").textContent = t(runBoost ? "shop.lifetime_run" : group === "consumables" ? "shop.lifetime_consumable" : "shop.lifetime_permanent");
          card.querySelector(".shop-buy-label").textContent = t("shop.buy_label");
          grid.appendChild(card);
        });
        section.append(heading, grid);
        fragment.appendChild(section);
      });
      ui.shopList.replaceChildren(fragment);
      ui.shopList.scrollTop = 0;
      updateShopItemButtons();
    }
    const shopTabs = document.getElementById("shopTabs");
    if (shopTabs) shopTabs.addEventListener("click", event => {
      const button = event.target.closest("[data-shop-tab]");
      if (button) renderShopCategory(button.dataset.shopTab);
    });
    function isItemPurchased(itemId) {
      if (itemId === "vip") return !!save.noAds;
      if (itemId === "arsenal") {
        return !!save.legendaryPurchased || CONFIG.legendaryRewards.every(reward => save.legendaryItems.indexOf(reward.id) !== -1);
      }
      if (itemId === "modules_max") return allModulesMaxed();
      if (itemId === "startDay10") return (save.maxDayUnlock || 0) >= 10;
      if (itemId === "startDay20") return (save.maxDayUnlock || 0) >= 20;
      return false;
    }
    let shopHadPurchase = false;
    function openShopModal() {
      if (!ui.shopModal) return;
      if (ui.shopModalTitle) ui.shopModalTitle.textContent = t("shop.title");
      renderShopCategory(activeShopTab);
      ui.shopModal.style.display = "grid";
      shopHadPurchase = false;
      if (!shopCatalogReady) loadShopCatalog();
    }
    function closeShopModal() {
      if (!ui.shopModal) return;
      const showAd = ui.shopModal.style.display === "grid" && shopHadPurchase;
      ui.shopModal.style.display = "none";
      shopHadPurchase = false;
      if (showAd) atLeastOneAdPause("shop-exit-" + game.wave, () => {});
    }
    function updateShopItemButtons() {
      if (!ui.shopList) return;
      const buttons = ui.shopList.querySelectorAll("[data-shop-id]");
      buttons.forEach(btn => {
        const id = btn.dataset.shopId;
        const priceSpan = btn.querySelector(".shop-price");
        const modulesComplete = (id === "modules" || id === "modules_max") && allModulesMaxed();
        if ((isItemPurchased(id) && !SHOP_ITEMS[id].consumable) || modulesComplete) {
          btn.classList.add("owned");
          btn.disabled = true;
          btn.title = t("shop.already_owned");
          if (priceSpan) priceSpan.textContent = modulesComplete ? t("shop.already_owned") : t("shop.already_owned");
        } else if (id === "startDay20" && (save.maxDayUnlock || 0) < 10) {
          btn.classList.remove("owned");
          btn.disabled = true;
          btn.title = t("shop.unlock_day10");
          const note = btn.closest(".shop-item").querySelector(".shop-item-lifetime");
          if (note) note.textContent = t("shop.unlock_day10");
          if (priceSpan) renderShopPrice(priceSpan, SHOP_ITEMS[id]);
        } else {
          btn.classList.remove("owned");
          btn.disabled = shopPurchaseInFlight.has(id) || !shopCatalog[SHOP_ITEMS[id].id];
          btn.title = shopCatalog[SHOP_ITEMS[id].id] ? "" : t("shop.catalog_unavailable");
          if (id === "startDay20") {
            const note = btn.closest(".shop-item").querySelector(".shop-item-lifetime");
            if (note) note.textContent = t("shop.lifetime_permanent");
          }
          if (priceSpan) renderShopPrice(priceSpan, SHOP_ITEMS[id]);
        }
      });
    }
    function loadShopCatalog() {
      return yandexPlatform.getCatalog().then(products => {
        const list = Array.isArray(products) ? products : [];
        if (list.length) {
          Object.keys(shopCatalog).forEach(key => { delete shopCatalog[key]; });
          list.forEach(product => {
            if (product && product.id) shopCatalog[product.id] = product;
          });
          shopCatalogReady = true;
        }
        updateShopItemButtons();
        return products;
      });
    }
    function renderShopPrice(element, item) {
      if (!element || !item) return;
      const product = shopCatalog[item.id];
      if (!product) {
        element.textContent = "—";
        return;
      }
      const value = String(product.priceValue || product.price || item.priceLabel);
      element.replaceChildren(document.createTextNode(value));
      if (typeof product.getPriceCurrencyImage !== "function") {
        element.textContent = String(product.price || (value + " " + (product.priceCurrencyCode || ""))).trim();
        return;
      }
      try {
        const src = product.getPriceCurrencyImage("small");
        if (!src) {
          element.textContent = String(product.price || (value + " " + (product.priceCurrencyCode || ""))).trim();
          return;
        }
        const icon = document.createElement("img");
        icon.className = "shop-currency-icon";
        icon.src = src;
        icon.alt = "";
        element.appendChild(icon);
      } catch (error) {
        element.textContent = String(product.price || (value + " " + (product.priceCurrencyCode || ""))).trim();
      }
    }
    function applyBooster(name) {
      if (game.started && !game.inMenu && !game.over) {
        if (name === "fanFire") { game.boosterFanFire = true; showBanner(t("shop.fanfire_name") + " " + t("common.activated"), 1.5); }
        else if (name === "acidRounds") { game.boosterAcidRounds = true; showBanner(t("shop.acid_name") + " " + t("common.activated"), 1.5); }
        else if (name === "doubleMoney") { game.boosterDoubleMoney = true; showBanner(t("shop.double_money_name") + " " + t("common.activated"), 1.5); }
        else if (name === "turretOverload") { game.boosterTurretOverload = true; showBanner(t("shop.turret_overload_name") + " " + t("common.activated"), 1.5); }
        writeRunSave();
      } else {
        save.pendingBoosters = Object.assign({}, save.pendingBoosters || {});
        save.pendingBoosters[name] = true;
        saveGame();
        showToast(t("shop.booster_pending"), 3);
      }
    }
    async function purchaseItem(itemId) {
      const item = SHOP_ITEMS[itemId];
      if (!item || shopPurchaseInFlight.has(itemId)) return;
      if (!item.consumable && isItemPurchased(itemId)) return;
      if (itemId === "modules" && allModulesMaxed()) return;
      if (itemId === "modules_max" && allModulesMaxed()) return;
      if (itemId === "startDay20" && (save.maxDayUnlock || 0) < 10) return;
      shopPurchaseInFlight.add(itemId);
      updateShopItemButtons();
      try {
        const purchase = await yandexPlatform.purchase(item.id);
        await deliverPurchase(itemId, purchase);
        shopHadPurchase = true;
        updateShopItemButtons();
        updateStartMenu();
        updateMetaModulesCounter();
        showToast(t("shop.purchase_success"), 2200);
      } catch (error) {
        showAdNotice(t("shop.purchase_error"));
      } finally {
        shopPurchaseInFlight.delete(itemId);
        updateShopItemButtons();
      }
    }
    function applyPurchaseEntitlement(itemId) {
      if (itemId === "vip") {
        save.noAds = true;
      }
      if (itemId === "arsenal") {
        save.legendaryPurchased = true;
        if (save.legendaryItems) {
          ["north_minigun", "thunder_mortar", "rift_tesla_core"].forEach(lid => {
            if (save.legendaryItems.indexOf(lid) === -1) save.legendaryItems.push(lid);
          });
        }
      }
      if (itemId === "modules") {
        addModuleParts(50);
      }
      if (itemId === "modules_max" && !allModulesMaxed()) {
        const keys = Object.keys(CONFIG.modules);
        for (let i = keys.length - 1; i >= 0; i--) {
          moduleLevelSetToMax(keys[i]);
        }
      }
      if (itemId === "revive") {
        save.reviveStock = Math.max(0, (save.reviveStock || 0)) + 1;
        saveGame();
      }
      if (itemId === "fanfire") { applyBooster("fanFire"); }
      if (itemId === "acid") { applyBooster("acidRounds"); }
      if (itemId === "doubleMoney") { applyBooster("doubleMoney"); }
      if (itemId === "turretOverload") { applyBooster("turretOverload"); }
      if (itemId === "startDay10") {
        save.maxDayUnlock = Math.max(save.maxDayUnlock || 0, 10);
        saveGame();
      }
      if (itemId === "startDay20") {
        save.maxDayUnlock = Math.max(save.maxDayUnlock || 0, 20);
        saveGame();
      }
    }
    function shopItemIdFromProduct(productID) {
      return Object.keys(SHOP_ITEMS).find(key => SHOP_ITEMS[key].id === productID) || "";
    }
    async function deliverPurchase(itemId, purchase) {
      const item = SHOP_ITEMS[itemId];
      if (!item) return false;
      const token = purchase && typeof purchase.purchaseToken === "string" ? purchase.purchaseToken : "";
      const alreadyProcessed = !!token && save.processedPurchaseTokens.indexOf(token) !== -1;
      if (!alreadyProcessed || (!item.consumable && !isItemPurchased(itemId))) {
        applyPurchaseEntitlement(itemId);
        if (token && !alreadyProcessed) {
          save.processedPurchaseTokens.push(token);
          save.processedPurchaseTokens = uniqueIds(save.processedPurchaseTokens).slice(-120);
        }
      }
      if (itemId === "vip") await syncStickyBanner();
      const synchronized = await saveGame({ flush: true });
      if (item.consumable && token && synchronized) {
        try {
          await yandexPlatform.consumePurchase(token);
        } catch (error) {
          console.warn("[Purchases] receipt consumption will be retried", error);
        }
      }
      return !alreadyProcessed;
    }
    async function processUnprocessedPurchases() {
      const purchases = await yandexPlatform.getPurchases();
      if (!purchases || !purchases.length) return;
      for (let i = 0; i < purchases.length; i++) {
        const purchase = purchases[i];
        const itemId = shopItemIdFromProduct(purchase && purchase.productID);
        if (!itemId) continue;
        await deliverPurchase(itemId, purchase);
      }
      updateShopItemButtons();
      updateStartMenu();
      updateMetaModulesCounter();
    }
    const SHOP_MODAL_BUY_CLICK_HANDLER = event => {
      const btn = event.target.closest("[data-shop-id]");
      if (!btn || btn.disabled) return;
      purchaseItem(btn.dataset.shopId);
    };
    if (ui.shopList) {
      ui.shopList.addEventListener("pointerup", event => {
        event.stopPropagation();
        SHOP_MODAL_BUY_CLICK_HANDLER(event);
      });
    }
    function allModulesMaxed() {
      return Object.keys(CONFIG.modules).every(key => moduleLevel(key) >= CONFIG.modules[key].max);
    }
    function moduleLevelSetToMax(key) {
      if (!CONFIG.modules[key]) return;
      const previousLevel = moduleLevel(key);
      save.modules = Object.assign({}, save.modules || {});
      save.modules[key] = CONFIG.modules[key].max;
      if (key === "ammoStorage") game.ammoCapacity = effectiveAmmoCapacityForWave(game.wave);
      if (key === "baseArmor") refreshBaseArmorHp(previousLevel);
      if (key === "ammoDepot" && game.started) refreshUnitAmmoStats();
      if (key === "engineers" && game.started) refreshBarbedMaxHp(true);
      markUiDirty();
      saveGame();
    }
    function addModuleParts(amount) {
      if (allModulesMaxed()) return 0;
      const value = Math.max(0, Math.floor(amount || 0));
      save.parts += value;
      return value;
    }
    function moduleCost(key) {
      const level = moduleLevel(key);
      return (CONFIG.moduleCosts[CONFIG.moduleCostTier[key]] || CONFIG.moduleCosts.medium)[level] || 0;
    }
    function moduleBonusText(key, level) {
      const mod = CONFIG.modules[key];
      const value = Math.max(0, level || 0) * (mod.step || 0);
      const sign = mod.sign === "-" ? "-" : "+";
      return sign + value + (mod.unit === "damage" ? " " : "% ") + t("module.bonus." + mod.bonus);
    }
    const moduleTabs = [
      { id: "supply", ru: "БОЕЗАПАС", en: "AMMO", keys: ["ammoDepot", "ammoStorage"] },
      { id: "fighters", ru: "БОЙЦЫ", en: "FIGHTERS", keys: ["barrels"] },
      { id: "base", ru: "БАЗА", en: "BASE", keys: ["workshop", "engineers", "barbedDamage", "baseArmor"] },
      { id: "systems", ru: "СИСТЕМЫ", en: "SYSTEMS", keys: ["radio", "generator", "turretRange"] }
    ];
    let activeModuleTab = "base";
    function showModulesMenu(fromResults) {
      game.metaReturnToResults = !!fromResults || !!game.metaReturnToResults;
      const hint = contextHintHtml("modules", "hint.modules");
      let html = hint ? `<div class="module-tip">${hint}</div>` : "";
      const selectedTab = moduleTabs.find(tab => tab.id === activeModuleTab) || moduleTabs[0];
      selectedTab.keys.forEach(key => {
        const mod = CONFIG.modules[key];
        const level = moduleLevel(key);
        const cost = moduleCost(key);
        const maxed = level >= mod.max;
        const canBuy = !maxed && save.parts >= cost;
        html += `<article class="module-card${maxed ? " is-maxed" : ""}">
          <div class="module-card-top">
            <div class="module-art"><img src="assets/modules/${key}.webp" alt="" loading="lazy"></div>
            <div class="module-copy">
              <div class="module-card-kicker">${currentLang === "en" ? "PERMANENT MODULE" : "ПОСТОЯННЫЙ МОДУЛЬ"}</div>
              <h2>${t("module." + key + ".name")}</h2>
              <p>${t("module." + key + ".desc")}</p>
              <span class="module-level">${t("module.level")} ${level} / ${mod.max}</span>
            </div>
          </div>
          <div class="module-progress" aria-hidden="true"><i style="width:${Math.round(level / mod.max * 100)}%"></i></div>
          <div class="module-bonuses">
            <div><small>${t("module.current_bonus")}</small><strong>${moduleBonusText(key, level)}</strong></div>
            <div><small>${maxed ? t("module.max_level") : t("module.next_bonus")}</small><strong>${maxed ? moduleBonusText(key, level) : moduleBonusText(key, level + 1)}</strong></div>
          </div>
          <div class="module-card-footer"><span>${maxed ? t("module.max_level") : `${t("common.price")}: ${cost} ${t("meta.details")}`}</span>
            <button data-module="${key}"${!canBuy ? " disabled" : ""}>${maxed ? t("module.max_level") : canBuy ? t("meta.upgrade") : t("meta.not_enough_modules")}</button>
          </div>
        </article>`;
      });
      showMetaModal(t("meta.modules_title"), t("meta.modules_text"), html);
      ui.metaModal.classList.add("modules-modal");
      if (ui.metaModuleTabs) {
        ui.metaModuleTabs.innerHTML = moduleTabs.map(tab => `<button type="button" role="tab" aria-controls="metaList" aria-selected="${tab.id === selectedTab.id}" data-module-tab="${tab.id}" class="${tab.id === selectedTab.id ? "active" : ""}">${currentLang === "en" ? tab.en : tab.ru}<span>${tab.keys.length}</span></button>`).join("");
        ui.metaModuleTabs.querySelectorAll("[data-module-tab]").forEach(btn => {
          bindPress(btn, () => {
            if (activeModuleTab === btn.dataset.moduleTab) return;
            activeModuleTab = btn.dataset.moduleTab;
            showModulesMenu(game.metaReturnToResults);
            ui.metaList.scrollTop = 0;
          });
        });
      }
      if (ui.metaModulesCounter) {
        updateMetaModulesCounter();
        ui.metaModulesCounter.classList.add("active");
      }
      if (ui.metaClose) ui.metaClose.textContent = game.metaReturnToResults ? t("meta.back_to_results") : t("common.close");
      ui.metaList.querySelectorAll("[data-module]").forEach(btn => {
        const key = btn.dataset.module;
        const level = moduleLevel(key);
        const cost = moduleCost(key);
        btn.disabled = level >= CONFIG.modules[key].max || save.parts < cost;
        bindPress(btn, () => {
          if (save.parts < cost || moduleLevel(key) >= CONFIG.modules[key].max) return;
          const scrollTop = ui.metaList.scrollTop;
          const previousLevel = moduleLevel(key);
          save.parts -= cost;
          save.modules[key] = previousLevel + 1;
          if (key === "ammoDepot") refreshUnitAmmoStats();
          if (key === "engineers") refreshBarbedMaxHp(true);
          if (key === "ammoStorage") game.ammoCapacity = effectiveAmmoCapacityForWave(game.wave);
          if (key === "baseArmor") refreshBaseArmorHp(previousLevel);
          markUiDirty();
          saveGame();
          writeRunSave();
          updateMetaModulesCounter();
          showModulesMenu(game.metaReturnToResults);
          ui.metaList.scrollTop = scrollTop;
        });
      });
    }
    function showStoryJournal() {
      let html = "";
      const opened = storyScenesUnlocked();
      if (opened.length) {
        html += "<div class=\"story-gallery images-only\">";
        for (let i = 0; i < opened.length; i++) {
          const scene = opened[i];
          html += "<button class=\"story-thumb\" data-story-id=\"" + scene.id + "\"><img src=\"" + scene.file + "\" alt=\"\"><span>" + scene.title + "</span></button>";
        }
        html += "</div>";
      } else {
        html += "<div class=\"meta-item\"><b>" + t("meta.empty_gallery") + "</b><br>" + t("meta.empty_gallery_desc") + "</div>";
      }
      showMetaModal(t("meta.story_title"), "", html);
      const thumbs = ui.metaList.querySelectorAll("[data-story-id]");
      thumbs.forEach(btn => {
        bindPress(btn, () => showStoryFromJournal(btn.getAttribute("data-story-id")));
      });
    }
    function showStoryFromJournal(id) {
      const opened = storyScenesUnlocked();
      const index = opened.findIndex(item => item.id === id);
      if (index === -1) return;
      showStorySlideshow(opened, () => showStartMenu(), true, index);
    }
    function storyScenesForDay(day) {
      const storyDay = Math.floor(Number(day) || 0);
      if (storyDay < 1 || storyDay > 31) return [];
      return CONFIG.storyScenes.filter(scene => scene.day === storyDay);
    }
    function completedStoryDay() {
      return completedStoryDayForSave(save);
    }
    function storyScenesUnlocked() {
      const completedDay = completedStoryDay();
      const ids = new Set(save.storyImages || []);
      return CONFIG.storyScenes.filter(scene => scene.day <= completedDay && ids.has(scene.id));
    }
    function unseenStoryScenes() {
      const seen = new Set(save.storySeen || []);
      return storyScenesUnlocked().filter(scene => !seen.has(scene.id));
    }
    function resultStoryDay() {
      const completedDay = completedStoryDay();
      if (game.over && game.win) return Math.min(completedDay, onslaughtNumber(game.wave));
      return completedDay;
    }
    function resultStoryScenes() {
      const day = resultStoryDay();
      const seen = new Set(save.storySeen || []);
      return storyScenesUnlocked().filter(scene => scene.day === day && !seen.has(scene.id));
    }
    function hasNewResultStory() {
      return resultStoryScenes().length > 0;
    }
    const storyImagePreloads = new Map();
    function preloadStoryImage(scene) {
      if (!scene || !scene.file) return Promise.resolve(false);
      if (storyImagePreloads.has(scene.file)) return storyImagePreloads.get(scene.file).ready;
      const image = new Image();
      const ready = new Promise(resolve => {
        const finish = () => {
          if (!image.naturalWidth) {
            resolve(false);
            return;
          }
          if (image.decode) image.decode().catch(() => {}).then(() => resolve(true));
          else resolve(true);
        };
        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", () => resolve(false), { once: true });
      });
      storyImagePreloads.set(scene.file, { image, ready });
      image.src = scene.file;
      return ready;
    }
    function preloadStoryScenes(scenes) {
      return Promise.all((scenes || []).map(preloadStoryImage));
    }
    function markStoryScenesViewed(scenes) {
      if (!Array.isArray(save.storySeen)) save.storySeen = [];
      for (let i = 0; i < scenes.length; i++) {
        if (save.storySeen.indexOf(scenes[i].id) === -1) save.storySeen.push(scenes[i].id);
      }
      save.storySeen = uniqueIds(save.storySeen);
      saveGame();
    }
    function unlockStoryScenesForDay(day) {
      normalizeStoryProgress(save);
      const scenes = storyScenesForDay(day);
      preloadStoryScenes(scenes);
      return scenes;
    }
    function openResultStorySignal() {
      const scenes = resultStoryScenes();
      if (!scenes.length) return;
      storyOpenedFromResults = true;
      showStorySlideshow(scenes, () => showOnslaughtCompleteModal());
    }
    function showStorySlideshow(scenes, onDone, returnMode, startIndex) {
      if (!scenes || !scenes.length) {
        if (onDone) onDone();
        return;
      }
      const preparedScenes = scenes.slice();
      const open = () => {
        storyQueue = preparedScenes;
        storyIndex = clamp(Math.floor(startIndex || 0), 0, storyQueue.length - 1);
        storyAfterDone = onDone || null;
        storyReturnMode = !!returnMode;
        ui.storyOverlay.style.display = "block";
        ui.modal.style.display = "none";
        ui.metaModal.style.display = "none";
        ui.startMenu.style.display = "none";
        pauseAllAudio();
        yandexPlatform.gameplay(false);
        renderStorySlide();
      };
      preloadStoryScenes(preparedScenes).then(open, open);
    }
    function renderStorySlide() {
      const scene = storyQueue[storyIndex];
      ui.storyImage.src = scene.file;
      ui.storyImage.style.animation = "none";
      void ui.storyImage.offsetWidth;
      ui.storyImage.style.animation = "storyKen 12s ease-in-out infinite alternate";
      ui.storyKicker.textContent = t("meta.day") + " " + (scene.day > 30 ? "30+" : scene.day) + " / " + t("meta.frame") + " " + (storyIndex + 1) + " " + t("meta.of") + " " + storyQueue.length;
      ui.storyTitle.textContent = scene.title;
      ui.storyText.textContent = scene.text;
      ui.storyNext.textContent = storyReturnMode && storyIndex >= storyQueue.length - 1 ? t("menu.to_menu") : (storyIndex >= storyQueue.length - 1 ? t("meta.next_day") : t("common.next"));
      if (ui.storyBack) {
        ui.storyBack.textContent = t("common.back");
        ui.storyBack.disabled = false;
      }
      if (storyOpenedFromResults && storyIndex >= storyQueue.length - 1) markStoryScenesViewed(storyQueue);
      if (ui.storyPrev) {
        ui.storyPrev.style.display = storyQueue.length > 1 ? "block" : "none";
        ui.storyPrev.disabled = storyIndex <= 0;
      }
      if (ui.storyNextSide) {
        ui.storyNextSide.style.display = storyQueue.length > 1 ? "block" : "none";
        ui.storyNextSide.disabled = storyIndex >= storyQueue.length - 1;
      }
    }
    function previousStorySlide() {
      if (!storyQueue.length || storyIndex <= 0) return;
      storyIndex--;
      renderStorySlide();
    }
    function nextStorySlide() {
      if (!storyQueue.length) return;
      storyIndex++;
      if (storyIndex < storyQueue.length) {
        renderStorySlide();
        return;
      }
      ui.storyOverlay.style.display = "none";
      const done = storyAfterDone;
      storyQueue = [];
      storyIndex = 0;
      storyAfterDone = null;
      storyReturnMode = false;
      storyOpenedFromResults = false;
      if (done) done();
    }
    function exitStorySlideshow() {
      if (!storyQueue.length) return;
      ui.storyOverlay.style.display = "none";
      const done = storyAfterDone;
      const returnToMenu = storyReturnMode;
      const returnToResults = storyOpenedFromResults;
      storyQueue = [];
      storyIndex = 0;
      storyAfterDone = null;
      storyReturnMode = false;
      storyOpenedFromResults = false;
      if (returnToResults) {
        showOnslaughtCompleteModal();
        return;
      }
      if (returnToMenu) showStartMenu();
      else if (done) done();
    }
    function beginWavePrep(duration) {
      game.prepTimer = duration;
      game.prepMax = duration;
      game.prepTick = Math.ceil(duration);
      game.prepSoundTick = 0;
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        unit.prepReloadTimer = duration;
        unit.prepReloadMax = duration;
        unit.reloadTimer = Math.min(unit.reloadTime || 1, Math.max(unit.reloadTimer || 0, .35 + Math.random() * .5));
        refillUnitFromReserve(unit);
        unit.heat = Math.max(0, (unit.heat || 0) - 22);
        unit.overheated = false;
      }
      for (let i = 0; i < game.turrets.length; i++) {
        const turret = game.turrets[i];
        turret.heat = Math.max(0, (turret.heat || 0) - 26);
        turret.overheated = false;
      }
      playWaveReloadSounds();
      markUiDirty();
    }
    function updatePrepPhase(dt) {
      game.prepTimer = Math.max(0, game.prepTimer - dt);
      game.prepSoundTick -= dt;
      const tick = Math.ceil(game.prepTimer);
      if (tick !== game.prepTick && tick > 0 && game.prepMax > 0) {
        game.prepTick = tick;
        if (tick <= 1) playWaveReloadSounds();
      } else if (game.prepSoundTick <= 0 && game.prepMax > 0) {
        game.prepSoundTick = 1.25 + Math.random() * .55;
      }
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        unit.prepReloadTimer = Math.max(0, (unit.prepReloadTimer || 0) - dt);
        unit.reloadTimer = Math.max(0, (unit.reloadTimer || 0) - dt * 1.7);
      }
      updateEffects(dt);
      if (game.prepTimer <= 0) {
        game.prepMax = 0;
        for (let i = 0; i < game.units.length; i++) game.units[i].prepReloadTimer = 0;
      }
    }

    function ammoInfinite() {
      return hordeRewardActive("ammo");
    }
    function spendTurretAmmo() {
      if (ammoInfinite()) return true;
      if (game.ammoReserve <= 0) return false;
      game.ammoReserve--;
      markUiDirty();
      return true;
    }
    function takeAmmo(pool, amount) {
      const available = Math.max(0, Math.floor(Number(pool.value) || 0));
      const taken = Math.min(available, Math.max(0, Math.ceil(amount || 0)));
      pool.value = available - taken;
      return taken;
    }
    function ammoTotalAvailable() {
      return Math.max(0, Math.floor(game.ammoReserve || 0)) + game.units.reduce((total, unit) => total + Math.max(0, Math.floor(unit.ammo || 0)), 0);
    }
    function refillUnitFromReserve(unit, raidPool) {
      if (!unit) return 0;
      const need = Math.max(0, Math.floor((unit.magazine || 1) - (unit.ammo || 0)));
      if (!need) return 0;
      if (ammoInfinite()) {
        unit.ammo = unit.magazine;
        return need;
      }
      const pool = raidPool || { value: game.ammoReserve || 0 };
      const loaded = takeAmmo(pool, need);
      unit.ammo = Math.max(0, Number(unit.ammo) || 0) + loaded;
      if (!raidPool) game.ammoReserve = pool.value;
      return loaded;
    }
    function chargeNewUnitAmmo(unit) {
      if (!unit) return;
      unit.ammo = 0;
      refillUnitFromReserve(unit);
    }
    function buyAmmunition() {
      if (!game.started || game.inMenu || game.raid?.active) return false;
      const capacity = Math.max(1, game.ammoCapacity || RAID_CONFIG.ammoCapacity);
      const supplyBasis = ammoSupplyBasisForWave(game.wave);
      if (ammoTotalAvailable() >= capacity) { showBanner(t("ammo.full"), 1.4); return false; }
      const cost = Math.round(RAID_CONFIG.purchaseCost * dayProgression(game.wave).upgradeCost * supplyBasis / RAID_CONFIG.ammoCapacity);
      if (game.scrap < cost) { showBanner(t("ammo.need_money", { cost }), 1.4); return false; }
      const amount = Math.max(1, Math.round(supplyBasis * RAID_CONFIG.purchaseRatio));
      const purchased = Math.min(amount, capacity - ammoTotalAvailable());
      game.scrap -= cost;
      game.ammoReserve += purchased;
      showBanner(t("ammo.purchased", { value: purchased }), 1.5);
      markUiDirty(); writeRunSave();
      return true;
    }
    function shouldOfferAmmoRaid() {
      if (vehicleTestActive) return false;
      if (!game.started || game.inMenu || game.over || game.raid?.active || tutorial.active) return false;
      if (game.raidPromptedWave > 0 && onslaughtNumber(game.raidPromptedWave) === onslaughtNumber(game.wave)) return false;
      return game.units.length > 0 && ammoTotalAvailable() <= ammoSupplyBasisForWave(game.wave) * RAID_CONFIG.lowAmmoRatio;
    }
    function offerAmmoRaid() {
      if (!shouldOfferAmmoRaid()) return false;
      game.raidPromptedWave = game.wave;
      game.paused = true;
      if (ui.raidOfferModal) ui.raidOfferModal.style.display = "grid";
      setPauseButtonText(); yandexPlatform.gameplay(false); writeRunSave();
      return true;
    }
    function declineAmmoRaid() {
      if (ui.raidOfferModal) ui.raidOfferModal.style.display = "none";
      atLeastOneAdPause("raid-decline-" + game.wave, () => {
        game.paused = false;
        setPauseButtonText(); yandexPlatform.gameplay(gameplayCanRun()); writeRunSave();
        showBanner(t("raid.declined"), 2);
      });
    }
    function normalizeRaidState(source) {
      const raid = Object.assign({
        active: true, phase: "road", timeLeft: RAID_CONFIG.roadDuration, elapsed: 0, phaseElapsed:0,
        health: RAID_CONFIG.vehicleHp, maxHealth: RAID_CONFIG.vehicleHp, ammoPool: 0,
        enemies: [], shots: [], spawnTimer: .8, roadOffset: 0, speed: 94,
        foregroundProps: [], foregroundSpawnTimer: 1.5 + Math.random() * 3.5,
        maneuverCooldown: 0, maneuverPhase: "", maneuverTime: 0, maneuverIntensity: 0,
        maneuverStartSpeed: 94, truckShift: 0,
        searcherIds: [], reward: 0, revived: false, defeated: false,
        background: 1, message: "", abductor: null, abductorAt: -1, previousTimeScale: 1
      }, source || {});
      raid.enemies = Array.isArray(raid.enemies) ? raid.enemies : [];
      raid.shots = Array.isArray(raid.shots) ? raid.shots : [];
      raid.searcherIds = Array.isArray(raid.searcherIds) ? raid.searcherIds : [];
      raid.foregroundProps = Array.isArray(raid.foregroundProps) ? raid.foregroundProps : [];
      if (!Number.isFinite(raid.foregroundSpawnTimer)) raid.foregroundSpawnTimer = 1.5 + Math.random() * 3.5;
      raid.message = "";
      return raid;
    }
    // Emergency departure is available only while scavenging at the station.
    const raidEscapeBtn = document.createElement("button");
    raidEscapeBtn.id = "raidEscapeBtn";
    raidEscapeBtn.type = "button";
    raidEscapeBtn.className = ui.raidManeuverBtn.className;
    raidEscapeBtn.textContent = "РВАНУТЬ!";
    raidEscapeBtn.hidden = true;
    ui.raidManeuverBtn.parentNode.appendChild(raidEscapeBtn);
    raidEscapeBtn.addEventListener("click", escapeAmmoRaid);
    function setRaidPresentation(active) {
      document.body.classList.toggle("raid-active", !!active);
      if (ui.raidHud) ui.raidHud.hidden = !active;
      if (!active) {
        if (ui.raidOfferModal) ui.raidOfferModal.style.display = "none";
        if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "none";
        if (ui.raidConfirmModal) ui.raidConfirmModal.style.display = "none";
      }
    }
    function startAmmoRaid(debug = false) {
      if (game.defenseAbductor) {
        finishDefenseAbduction(game.defenseAbductor);
        game.defenseAbductor = null;
        game.defenseAbductorDay = 0;
        game.defenseAbductorWave = game.wave;
        game.defenseAbductorSpawnAt = 0;
      }
      if (!game.units.length) return false;
      if (ui.raidOfferModal) ui.raidOfferModal.style.display = "none";
      const carried = debug ? Math.max(120,Math.ceil(game.ammoCapacity*RAID_CONFIG.carriedRatio)) : Math.min(game.ammoReserve, Math.max(0, Math.ceil(game.ammoReserve * RAID_CONFIG.carriedRatio)));
      if (!debug) game.ammoReserve -= carried;
      const day = onslaughtNumber(game.wave);
      const maxHealth = RAID_CONFIG.vehicleHp + Math.max(0, day - 1) * 25;
      const canAbduct = game.units.length > 1 && Math.random() < RAID_CONFIG.abductorChance;
      game.raid = normalizeRaidState({
        active: true, phase: "road", timeLeft: RAID_CONFIG.roadDuration, health: maxHealth,
        maxHealth, ammoPool: carried, background: 1 + Math.floor(Math.random() * 3),
        abductorAt: canAbduct ? 7 + Math.random() * 16 : -1,
        previousTimeScale: game.timeScale || 1, debug,
        debugUnitAmmo:debug?Object.fromEntries(game.units.map(unit=>[String(unit.id),unit.ammo])):null
      });
      ensureRaidFormation(true);
      for (const unit of game.units) {
        unit.raidCd = .12 + Math.random() * 1.65;
        unit.raidFireTempo = .82 + Math.random() * .5;
        unit.raidBurstSize = 2 + Math.floor(Math.random() * 5);
        unit.raidBurstLeft = 1 + Math.floor(Math.random() * unit.raidBurstSize);
        unit.flash = 0;
      }
      game.paused = false; game.timeScale = 1;
      if (ui.speedBtn) ui.speedBtn.textContent = "x1";
      clearObjectSelection(); setRaidPresentation(true); updateRaidHud();
      yandexPlatform.gameplay(true); writeRunSave();
      return true;
    }
    function startQuickAmmoRaid() {
      if (!game.started || game.inMenu || game.over || game.raid?.active) return false;
      return startAmmoRaid(false);
    }
    function loadRaidFighterCalibration() {
      let saved = {};
      try { saved = JSON.parse(safeStorageGet(RAID_FIGHTER_CALIBRATION_KEY) || "{}"); } catch (error) {}
      const result = {};
      for (const kind of ["scavenger","rifleman","gunner"]) {
        const fallback = RAID_FIGHTER_DEFAULTS[kind];
        const source = saved[kind] || {};
        const muzzle = source.muzzle || fallback.muzzle;
        const muzzleX=Number(muzzle.x),muzzleY=Number(muzzle.y),flashScale=Number(source.flashScale ?? source.scale);
        result[kind] = {
          muzzle:{ x:Number.isFinite(muzzleX)?clamp(muzzleX,0,1):fallback.muzzle.x,y:Number.isFinite(muzzleY)?clamp(muzzleY,0,1):fallback.muzzle.y },
          flashScale:Number.isFinite(flashScale)?clamp(flashScale,.3,2.5):fallback.flashScale
        };
      }
      result.enemies={};
      for(const kind of ["runner","raider","tank","miniboss","boss"]){
        const fallback=RAID_ENEMY_AIM_DEFAULTS[kind],source=saved.enemies?.[kind]||{},aim=source.aim||source||fallback.aim;
        const x=Number(aim.x),y=Number(aim.y);
        result.enemies[kind]={aim:{x:Number.isFinite(x)?clamp(x,0,1):fallback.aim.x,y:Number.isFinite(y)?clamp(y,0,1):fallback.aim.y}};
      }
      return result;
    }
    function serializeRaidFighterCalibration() {
      const result=Object.fromEntries(["scavenger","rifleman","gunner"].map(kind => {
        const data = raidFighterCalibration[kind];
        return [kind,{ muzzle:{ x:Number(data.muzzle.x.toFixed(6)),y:Number(data.muzzle.y.toFixed(6)) },flashScale:Number(data.flashScale.toFixed(3)) }];
      }));
      result.enemies=Object.fromEntries(["runner","raider","tank","miniboss","boss"].map(kind=>{
        const aim=raidFighterCalibration.enemies[kind].aim;
        return [kind,{aim:{x:Number(aim.x.toFixed(6)),y:Number(aim.y.toFixed(6))}}];
      }));
      return result;
    }
    function saveRaidFighterCalibration() {
      safeStorageSet(RAID_FIGHTER_CALIBRATION_KEY,JSON.stringify(serializeRaidFighterCalibration()));
    }
    function raidFighterCalibrationFor(kind) {
      return raidFighterCalibration[kind] || raidFighterCalibration.scavenger;
    }
    function raidEnemyCalibrationFor(kind){
      return raidFighterCalibration.enemies?.[kind]||RAID_ENEMY_AIM_DEFAULTS[kind]||RAID_ENEMY_AIM_DEFAULTS.runner;
    }
    function spriteCalibratorTargets() {
      if(spriteCalibrator.mode==="enemies")return [
        {type:"enemy",kind:"runner",title:"Бегун",image:runnerAnimations[0][0]},
        {type:"enemy",kind:"raider",title:"Рейдер",image:raiderAnimations[0][0]},
        {type:"enemy",kind:"tank",title:"Танк-мутант",image:tankAnimations[0][0]},
        {type:"enemy",kind:"miniboss",title:"Громила",image:minibossAnimations[0][0]},
        {type:"enemy",kind:"boss",title:"Владыка руин",image:bossAnimations[0][0]}
      ];
      return [
        {type:"fighter",kind:"scavenger",title:"Ополченец",image:images.raidFighterHood },
        {type:"fighter",kind:"rifleman",title:"Штурмовик",image:images.raidFighterRiflewoman },
        {type:"fighter",kind:"gunner",title:"Пулемётчик",image:images.raidFighterGunner }
      ];
    }
    function currentSpriteCalibratorTarget() { return spriteCalibratorTargets()[spriteCalibrator.index]; }
    function spriteCalibratorData(target=currentSpriteCalibratorTarget()){return target.type==="enemy"?raidEnemyCalibrationFor(target.kind):raidFighterCalibrationFor(target.kind);}
    function spriteCalibratorPoint(target=currentSpriteCalibratorTarget(),data=spriteCalibratorData(target)){return target.type==="enemy"?data.aim:data.muzzle;}
    function populateSpriteCalibratorTargets(){
      if(!ui.spriteCalibratorTarget)return;
      ui.spriteCalibratorTarget.textContent="";
      spriteCalibratorTargets().forEach((target,index)=>{const option=document.createElement("option");option.value=String(index);option.textContent=`${index+1}. ${target.title}`;ui.spriteCalibratorTarget.appendChild(option);});
    }
    function markSpriteCalibratorDirty(){spriteCalibrator.saved=false;if(ui.spriteCalibratorDownload)ui.spriteCalibratorDownload.disabled=true;if(ui.spriteCalibratorSave)ui.spriteCalibratorSave.textContent="СОХРАНИТЬ JSON";}
    function refreshSpriteCalibratorUi() {
      const target = currentSpriteCalibratorTarget();
      const data=spriteCalibratorData(target),point=spriteCalibratorPoint(target,data),enemy=target.type==="enemy";
      const image = target.image;
      if (ui.spriteCalibratorTarget) ui.spriteCalibratorTarget.value = String(spriteCalibrator.index);
      if(ui.spriteCalibratorMode){ui.spriteCalibratorMode.textContent=enemy?"БОЙЦЫ":"ВРАГИ";ui.spriteCalibratorMode.classList.toggle("is-active",enemy);}
      if (ui.spriteCalibratorCoordinates) ui.spriteCalibratorCoordinates.textContent = `x ${point.x.toFixed(6)} · y ${point.y.toFixed(6)} · ${Math.round(point.x*(image.naturalWidth||0))}×${Math.round(point.y*(image.naturalHeight||0))} px`;
      if (ui.spriteCalibratorDirection) ui.spriteCalibratorDirection.textContent = `НАПРАВЛЕНИЕ: ${spriteCalibrator.facingLeft ? "ВЛЕВО" : "ВПРАВО"}`;
      if(ui.spriteCalibratorHelp)ui.spriteCalibratorHelp.textContent=enemy?"Поставь точку на корпус мутанта. Все пули бойцов будут лететь точно в эту область.":"Поставь точку на конец ствола. Отсюда выходят пуля и вспышка.";
      if(ui.spriteCalibratorSize?.closest("label"))ui.spriteCalibratorSize.closest("label").hidden=enemy;
      if(ui.spriteCalibratorSizeDown?.parentElement)ui.spriteCalibratorSizeDown.parentElement.hidden=enemy;
      if(ui.spriteCalibratorSize&&!enemy)ui.spriteCalibratorSize.value=String(Math.round(data.flashScale*100));
      if(ui.spriteCalibratorSizeText&&!enemy)ui.spriteCalibratorSizeText.textContent=`${Math.round(data.flashScale*100)}%`;
      if(ui.spriteCalibratorReset)ui.spriteCalibratorReset.textContent=enemy?"СБРОСИТЬ ВРАГА":"СБРОСИТЬ БОЙЦА";
      if(ui.spriteCalibratorDownload)ui.spriteCalibratorDownload.disabled=!spriteCalibrator.saved;
      if (ui.spriteCalibratorJson) ui.spriteCalibratorJson.value = JSON.stringify(serializeRaidFighterCalibration(),null,2);
    }
    function toggleSpriteCalibratorMode(){spriteCalibrator.mode=spriteCalibrator.mode==="fighters"?"enemies":"fighters";spriteCalibrator.index=0;spriteCalibrator.testStartedAt=-Infinity;populateSpriteCalibratorTargets();refreshSpriteCalibratorUi();}
    function selectSpriteCalibrator(index) {
      const count = spriteCalibratorTargets().length;
      spriteCalibrator.index = (index+count)%count;
      spriteCalibrator.testStartedAt = -Infinity;
      refreshSpriteCalibratorUi();
    }
    function setSpriteCalibratorSize(percent) {
      const target = currentSpriteCalibratorTarget();
      if(target.type==="enemy")return;
      raidFighterCalibrationFor(target.kind).flashScale = clamp(Number(percent)/100,.3,2.5);
      spriteCalibrator.testStartedAt=performance.now();markSpriteCalibratorDirty();refreshSpriteCalibratorUi();
    }
    function nudgeSpriteCalibrator(dx,dy) {
      const target=currentSpriteCalibratorTarget(),image=target.image,point=spriteCalibratorPoint(target);
      point.x=clamp(point.x+dx/Math.max(1,image.naturalWidth),0,1);point.y=clamp(point.y+dy/Math.max(1,image.naturalHeight),0,1);
      markSpriteCalibratorDirty();refreshSpriteCalibratorUi();
    }
    function testSpriteCalibratorShot() { spriteCalibrator.testStartedAt=performance.now(); }
    function setSpriteCalibratorPoint(clientX,clientY) {
      const canvas=ui.spriteCalibratorCanvas,rect=spriteCalibrator.previewRect;if(!canvas||!rect)return;
      const bounds=canvas.getBoundingClientRect();
      const x=(clientX-bounds.left)*canvas.width/bounds.width,y=(clientY-bounds.top)*canvas.height/bounds.height;
      const viewX=clamp((x-rect.x)/rect.width,0,1),viewY=clamp((y-rect.y)/rect.height,0,1);
      const point=spriteCalibratorPoint();point.x=spriteCalibrator.facingLeft?viewX:1-viewX;point.y=viewY;
      spriteCalibrator.testStartedAt=performance.now();markSpriteCalibratorDirty();refreshSpriteCalibratorUi();
    }
    function drawSpriteCalibratorFlash(c,x,y,direction,profile,alpha) {
      c.save();c.translate(x,y);c.scale(direction*(profile.flashScale||1),profile.flashScale||1);c.globalCompositeOperation="lighter";c.globalAlpha=alpha;
      c.fillStyle="#fff7cc";c.beginPath();c.moveTo(-2,-2);c.lineTo(19,0);c.lineTo(-2,3);c.closePath();c.fill();
      c.fillStyle=profile.flashColor;c.beginPath();c.moveTo(0,-7);c.lineTo(28,0);c.lineTo(0,8);c.lineTo(7,0);c.closePath();c.fill();c.restore();
    }
    function drawSpriteCalibrator() {
      if(!spriteCalibrator.active)return;
      const canvas=ui.spriteCalibratorCanvas,c=canvas.getContext("2d"),target=currentSpriteCalibratorTarget(),image=target.image,data=spriteCalibratorData(target),point=spriteCalibratorPoint(target,data),enemy=target.type==="enemy";
      const tile=22;for(let y=0;y<canvas.height;y+=tile)for(let x=0;x<canvas.width;x+=tile){c.fillStyle=((x/tile+y/tile)%2)?"#182020":"#222b2a";c.fillRect(x,y,tile,tile);}
      if(image?.complete&&image.naturalWidth){
        const fit=Math.min((canvas.width-190)/image.naturalWidth,(canvas.height-80)/image.naturalHeight),scale=fit;
        const width=image.naturalWidth*scale,height=image.naturalHeight*scale,x=(canvas.width-width)/2,y=(canvas.height-height)/2;
        spriteCalibrator.previewRect={x,y,width,height};
        c.save();c.shadowColor="rgba(0,0,0,.8)";c.shadowBlur=24;
        if(!spriteCalibrator.facingLeft){c.translate(x+width,y);c.scale(-1,1);c.drawImage(image,0,0,width,height);}else c.drawImage(image,x,y,width,height);c.restore();
        const muzzleX=x+(spriteCalibrator.facingLeft?point.x:1-point.x)*width,muzzleY=y+point.y*height,direction=spriteCalibrator.facingLeft?-1:1;
        const age=(performance.now()-spriteCalibrator.testStartedAt)/1000;
        if(age>=0&&age<.75){const progress=Math.min(1,age/.22),fade=1-age/.75;c.strokeStyle=`rgba(255,202,92,${fade})`;c.lineWidth=4;c.beginPath();if(enemy){c.moveTo(muzzleX-direction*460*(1-progress),muzzleY-18*(1-progress));c.lineTo(muzzleX,muzzleY);}else{c.moveTo(muzzleX,muzzleY);c.lineTo(muzzleX+direction*460*progress,muzzleY-18*progress);}c.stroke();if(!enemy)drawSpriteCalibratorFlash(c,muzzleX,muzzleY,direction,raidFlashProfile(target.kind),fade);}
        c.strokeStyle="#ffad43";c.lineWidth=2;c.beginPath();c.moveTo(muzzleX-18,muzzleY);c.lineTo(muzzleX+18,muzzleY);c.moveTo(muzzleX,muzzleY-18);c.lineTo(muzzleX,muzzleY+18);c.stroke();c.fillStyle="#fff4c2";c.beginPath();c.arc(muzzleX,muzzleY,4,0,Math.PI*2);c.fill();
      }
      c.fillStyle="rgba(4,7,7,.78)";c.fillRect(12,canvas.height-36,canvas.width-24,24);c.fillStyle="#d8c9b4";c.font="700 13px Arial";c.textAlign="center";c.fillText(enemy?"Перетащи прицел в точку попадания пули":"Перетащи прицел на самый кончик ствола",canvas.width/2,canvas.height-19);
      spriteCalibrator.animationFrame=requestAnimationFrame(drawSpriteCalibrator);
    }
    function toggleSpriteCalibrator(force) {
      const next=typeof force==="boolean"?force:!spriteCalibrator.active;if(next===spriteCalibrator.active)return;
      spriteCalibrator.active=next;spriteCalibrator.dragging=false;cancelAnimationFrame(spriteCalibrator.animationFrame);
      if(next){if(unitEditor.active)toggleUnitEditor(false);spriteCalibrator.previousPaused=!!game.paused;spriteCalibrator.saved=false;game.paused=true;populateSpriteCalibratorTargets();ui.spriteCalibrator.hidden=false;refreshSpriteCalibratorUi();drawSpriteCalibrator();ui.spriteCalibrator.focus();}
      else{ui.spriteCalibrator.hidden=true;game.paused=spriteCalibrator.previousPaused;}
      setPauseButtonText();updateAudioState();markUiDirty();
    }
    function copySpriteCalibratorJson() {
      const json=JSON.stringify(serializeRaidFighterCalibration(),null,2);
      const fallback=()=>{ui.spriteCalibratorJson.focus();ui.spriteCalibratorJson.select();document.execCommand("copy");};
      if(navigator.clipboard?.writeText)navigator.clipboard.writeText(json).catch(fallback);else fallback();
      ui.spriteCalibratorCopy.textContent="СКОПИРОВАНО";setTimeout(()=>ui.spriteCalibratorCopy.textContent="КОПИРОВАТЬ JSON",1200);
    }
    function commitSpriteCalibratorJson(){saveRaidFighterCalibration();spriteCalibrator.saved=true;if(ui.spriteCalibratorSave)ui.spriteCalibratorSave.textContent="JSON СОХРАНЁН";if(ui.spriteCalibratorDownload)ui.spriteCalibratorDownload.disabled=false;refreshSpriteCalibratorUi();}
    function downloadSpriteCalibratorJson() {
      if(!spriteCalibrator.saved)return;
      const blob=new Blob([JSON.stringify(serializeRaidFighterCalibration(),null,2)],{type:"application/json"}),link=document.createElement("a");
      link.href=URL.createObjectURL(blob);link.download="raid-fighters.json";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),0);
    }
    function raidTruckLayout() {
      const raid = game.raid;
      const station = raid?.phase === "station" || raid?.phase === "return";
      const shift = raid?.truckShift || 0;
      const maneuverIntensity = station ? 0 : clamp(raid?.maneuverIntensity || 0,0,1);
      const healthRatio=raid?clamp(raid.health/Math.max(1,raid.maxHealth),0,1):1;
      const wheelFailure=clamp((.82-healthRatio)/.30,0,1);
      const scale = .65;
      const x = (station ? 374 : 735) + shift;
      const y = 390 + maneuverIntensity * 5 + wheelFailure * 13;
      const width = 820 * scale;
      const height = 338 * scale;
      return {
        x, y, scale,
        width,
        height,
        centerX:x + width * .5,
        centerY:y + height * .58,
        angle:-wheelFailure*.085+maneuverIntensity*.043,
        wheelFailure,
        wheelSize: 73,
        wheelY: y + 289 * scale,
        wheelXs: [119, 270, 657].map(value => x + value * scale),
        leftContact:x+12,
        rightContact:x+width-12,
        fighterCenterX: (station ? 629 : 990) + shift
      };
    }
    function raidTruckPoint(x,y,layout=raidTruckLayout()) {
      if (!layout.angle) return { x,y };
      const dx=x-layout.centerX,dy=y-layout.centerY,c=Math.cos(layout.angle),s=Math.sin(layout.angle);
      return { x:layout.centerX+dx*c-dy*s,y:layout.centerY+dx*s+dy*c };
    }
    function ensureRaidFormation(force = false) {
      const raid = game.raid;
      if (!raid) return;
      const ids = game.units.map(unit => String(unit.id));
      const current = raid.fighterLayout && typeof raid.fighterLayout === "object" ? raid.fighterLayout : null;
      for (const unit of game.units) {
        if (!Number.isFinite(unit.raidCd)) unit.raidCd = .12 + Math.random() * 1.65;
        if (!Number.isFinite(unit.raidFireTempo)) unit.raidFireTempo = .82 + Math.random() * .5;
        if (!Number.isFinite(unit.raidBurstSize)) unit.raidBurstSize = 2 + Math.floor(Math.random() * 5);
        if (!Number.isFinite(unit.raidBurstLeft)) unit.raidBurstLeft = 1 + Math.floor(Math.random() * unit.raidBurstSize);
      }
      if (!force && current && ids.every(id => current[id])) return;
      const layout = {};
      const units = [...game.units];
      for (let i = units.length - 1; i > 0; i--) {
        const swap = Math.floor(Math.random() * (i + 1));
        [units[i],units[swap]] = [units[swap],units[i]];
      }
      const rows = units.length > 15 ? 3 : units.length > 6 ? 2 : 1;
      const rowLists = Array.from({ length: rows }, () => []);
      units.forEach((unit,index) => rowLists[index % rows].push(unit));
      rowLists.forEach((rowUnits,row) => {
        const left = 67 + Math.random() * 16;
        const right = 305 - Math.random() * 12;
        rowUnits.forEach((unit,column) => {
          const ratio = rowUnits.length <= 1 ? .5 : column / (rowUnits.length - 1);
          layout[String(unit.id)] = {
            x: left + (right - left) * ratio + (Math.random() - .5) * 13,
            y: 548 - row * 28 + (Math.random() - .5) * 9,
            row,
            scale: .91 + Math.random() * .16
          };
        });
      });
      raid.fighterLayout = layout;
    }
    function raidFighterPosition(index, count) {
      const layout = raidTruckLayout();
      ensureRaidFormation();
      const unit = game.units[index];
      const slot = unit && game.raid?.fighterLayout?.[String(unit.id)];
      if (slot) {
        const point=raidTruckPoint(layout.x+clamp(slot.x,58,310),slot.y,layout);
        return { x:point.x,y:point.y,row:slot.row||0,scale:slot.scale||1,angle:layout.angle };
      }
      const fallbackWidth = Math.min(340, Math.max(0,(count - 1) * 55));
      const point=raidTruckPoint(layout.fighterCenterX-fallbackWidth/2+(count<=1?0:index/(count-1)*fallbackWidth),548,layout);
      return { x:point.x,y:point.y,row:0,scale:1,angle:layout.angle };
    }
    function raidFighterHeight(searching = false) {
      if (searching) return 122;
      return game.units.length > 16 ? 78 : game.units.length > 9 ? 94 : game.units.length > 6 ? 108 : 132;
    }
    function raidEnemyStats(kind) {
      const day = onslaughtNumber(game.wave);
      const source = CONFIG.enemies[kind] || CONFIG.enemies.runner;
      return { maxHp: source.hp * (1 + day * .085), speed: Math.max(kind === "boss" || kind === "miniboss" ? 85 : 110, source.speed * 1.65), damage: Math.max(3, source.dmg * .32), radius: source.r * 1.32 };
    }
    function spawnRaidEnemy() {
      const raid = game.raid;
      const progress=raid.phase==="road"?clamp(1-raid.timeLeft/RAID_CONFIG.roadDuration,0,1):1;
      const roll = Math.random();
      const day = onslaughtNumber(game.wave);
      const minibosses=raid.enemies.filter(enemy=>enemy.hp>0&&enemy.kind==="miniboss").length;
      const tanks=raid.enemies.filter(enemy=>enemy.hp>0&&enemy.kind==="tank").length;
      const bossChance=day>=10?.004*progress:0;
      const minibossChance=progress>=.55&&minibosses<1?.012:0;
      const tankChance=tanks<6?.06+.08*progress:0;
      const raiderChance=.24+.10*progress;
      let kind="runner";
      if(roll<bossChance)kind="boss";
      else if(roll<bossChance+minibossChance)kind="miniboss";
      else if(roll<bossChance+minibossChance+tankChance)kind="tank";
      else if(roll<bossChance+minibossChance+tankChance+raiderChance)kind="raider";
      const stats = raidEnemyStats(kind);
      const fromRight = raid.phase === "station" && Math.random() < .42;
      raid.enemies.push({ id: game.nextId++, kind, hp: stats.maxHp, maxHp: stats.maxHp, speed: stats.speed, speedVersion: 3, damage: stats.damage, radius: stats.radius, x: fromRight ? 1370 : -90, y: 586 + Math.random() * 54, side: fromRight ? 1 : -1, attackCd: .3 + Math.random() * .6, flash: 0 });
    }
    function startRaidAbductor() {
      const raid = game.raid;
      if (!raid || raid.abductor || game.units.length <= 1) return;
      const target = game.units[Math.floor(Math.random() * game.units.length)];
      const abductorHp = 1450 + onslaughtNumber(game.wave) * 110;
      raid.abductor = { phase:"approach",time:0,spawnedAt:raid.elapsed,hp:abductorHp,maxHp:abductorHp,targetId:target.id,targetKind:target.kind,captured:false,carrying:false,x:1380,y:100,targetX:1000,targetY:500,rotation:0 };
      raid.message = t("raid.air_threat");
    }
    function raidAbductorVisual(aerial,carry=aerial?.phase==="grab"||aerial?.carrying){
      const frames=carry?RAID_AERIAL_CARRY_FRAMES:RAID_AERIAL_FLIGHT_FRAMES;
      const flapRate=aerial?.phase==="escape"?11.5:aerial?.phase==="approach"?9.5:aerial?.phase==="grab"?7:4.5;
      const frameIndex=Math.floor(Math.max(0,aerial?.time||0)*flapRate)%frames.length,frame=frames[frameIndex],image=images[frame.asset];
      const scale=aerial?.phase==="approach"?.72+clamp((aerial?.time||0)/4.8,0,1)*.28:1;
      const height=260*scale,width=image?.naturalWidth?height*image.naturalWidth/Math.max(1,image.naturalHeight):330*scale;
      return {frames,frameIndex,frame,image,scale,height,width};
    }
    function raidAbductorGripPoint(aerial,visual=raidAbductorVisual(aerial)){
      return {x:aerial.x+visual.width*(visual.frame.gripX-visual.frame.anchorX),y:aerial.y+visual.height*(visual.frame.gripY-visual.frame.anchorY)};
    }
    function raidAbductorHeadPoint(aerial,visual=raidAbductorVisual(aerial)){
      return {x:aerial.x+visual.width*(visual.frame.headX-visual.frame.anchorX),y:aerial.y+visual.height*(visual.frame.headY-visual.frame.anchorY)};
    }
    function testRaidAbduction() {
      const raid=game.raid;
      if(!raid?.active||raid.phase!=="road"||raid.abductor||game.units.length<=1)return false;
      raid.abductorAt=-1;
      startRaidAbductor();
      updateRaidHud();
      return true;
    }
    function updateRaidAbductor(dt) {
      const raid = game.raid, aerial = raid?.abductor;
      if (!aerial) return;
      aerial.time += dt;
      aerial.flash=Math.max(0,(aerial.flash||0)-dt);
      if(aerial.phase==="escape"){
        aerial.x-=320*dt;aerial.y-=190*dt;aerial.rotation=Math.sin(aerial.time*5)*.025;
        if(aerial.x < -260 || aerial.y < -220)raid.abductor=null;
        return;
      }
      const targetIndex = game.units.findIndex(unit => unit.id === aerial.targetId);
      if (aerial.hp <= 0) {
        aerial.phase = "falling"; aerial.x -= 260 * dt; aerial.y += 330 * dt;
        if (aerial.y > 780) { raid.abductor = null; raid.message = t("raid.abductor_down"); }
        return;
      }
      if (targetIndex < 0 || game.units.length <= 1) { raid.abductor = null; return; }
      const target = raidFighterPosition(targetIndex, game.units.length);
      const fighterHeight=raidFighterHeight(false)*(target.scale||1),grabX=target.x,grabY=target.y-fighterHeight*.78;
      aerial.targetX=grabX;aerial.targetY=grabY;
      if (aerial.phase === "approach") {
        const visual=raidAbductorVisual(aerial,false),desiredX=grabX-visual.width*(visual.frame.gripX-visual.frame.anchorX),desiredY=grabY-visual.height*(visual.frame.gripY-visual.frame.anchorY);
        aerial.x += (desiredX - aerial.x) * Math.min(1, dt * .72);
        aerial.y += (desiredY - aerial.y) * Math.min(1, dt * .72);
        if (aerial.time >= 4.8) { aerial.phase = "grab"; aerial.time = 0; raid.message = t("raid.abductor_board"); }
      } else if (aerial.phase === "grab") {
        const visual=raidAbductorVisual(aerial,true);
        aerial.x=grabX-visual.width*(visual.frame.gripX-visual.frame.anchorX);
        aerial.y=grabY-visual.height*(visual.frame.gripY-visual.frame.anchorY);
        if (aerial.time >= 1.15) {
          const removed = game.units.splice(targetIndex, 1)[0];
          raid.message = t("raid.fighter_abducted", { name: CONFIG.units[removed.kind].name });
          aerial.phase = "escape"; aerial.time = 0; aerial.captured = true; aerial.carrying=true;
          writeRunSave();
        }
      } else if (aerial.phase === "escape") {
        aerial.x -= 320 * dt; aerial.y -= 190 * dt;
        if (aerial.x < -200 || aerial.y < -160) raid.abductor = null;
      }
    }
    function defenseAbductorVisibleUnits() {
      const visible = { scavenger: 0, rifleman: 0, gunner: 0 };
      return game.units.filter(unit => {
        if (unit.starter) return false;
        if (visible[unit.kind] === undefined || visible[unit.kind] >= 3) return false;
        visible[unit.kind]++;
        return true;
      });
    }
    function finishDefenseAbduction(aerial) {
      if (!aerial || (!aerial.captured && !(["grab", "escape"].includes(aerial.phase) && aerial.carrying))) return;
      const alreadyAbducted = !!aerial.abducted;
      const index = game.units.findIndex(unit => unit.id === aerial.targetId);
      if (alreadyAbducted && index < 0) return;
      const protectedStarter = index >= 0 && game.units[index].starter;
      if (protectedStarter) { aerial.captured = false; aerial.carrying = false; aerial.abducted = true; return; }
      const removed = index >= 0 ? game.units.splice(index, 1)[0] : null;
      if (removed && selectedObject?.ref === removed) clearObjectSelection();
      aerial.abducted = true;
      aerial.captured = false;
      aerial.carrying = !!removed || aerial.carrying;
      if (removed && !alreadyAbducted) showBanner(t("raid.fighter_abducted", { name: CONFIG.units[removed.kind].name }), 3);
      markUiDirty();
      writeRunSave();
    }
    function updateDefenseAbductor(dt) {
      if (vehicleTestActive) return;
      const aerial = game.defenseAbductor;
      if (!aerial) {
        const day = onslaughtNumber(game.wave), local = localWave(game.wave);
        if (day < 3 || game.defenseAbductorDay === day || local > 8 || game.prepTimer > 0 || game.hordeActive || game.megaBossActive || game.units.length < 5) return;
        if (onslaughtNumber(game.defenseAbductorWave || 0) !== day) {
          const firstWave = Math.max(4, local);
          game.defenseAbductorWave = (day - 1) * CONFIG.maxWave + firstWave + Math.floor(Math.random() * (9 - firstWave));
          game.defenseAbductorSpawnAt = 0;
        }
        if (game.wave !== game.defenseAbductorWave) return;
        if (!game.defenseAbductorSpawnAt) game.defenseAbductorSpawnAt = game.time + 4 + Math.random() * 3;
        if (game.time < game.defenseAbductorSpawnAt) return;
        const visibleUnits = defenseAbductorVisibleUnits();
        const damageMultiplier = bonusFighterDamageMultiplier() * (game.boosterAcidRounds ? 1.3 : 1);
        const fireRateMultiplier = bonusFighterFireRateMultiplier();
        const squadDps = visibleUnits.reduce((total, unit) => {
          const accuracy = Math.min(.98, unitStat(unit, "accuracy"));
          const averageHit = accuracy + (1 - accuracy) * .25;
          return total + unitStat(unit, "damage") * damageMultiplier * averageHit * fireRateMultiplier / Math.max(.12, unitStat(unit, "fireRate"));
        }, 0);
        // Randomize each visit: easy 30%, normal 45%, dangerous 20%, very dangerous 5%.
        const abductorRoll = Math.random();
        const abductorHpFactor = abductorRoll < .30 ? .40 : abductorRoll < .75 ? .70 : abductorRoll < .95 ? 1 : 1.30;
        const baseAbductorHp = Math.max(1200 + visibleUnits.length * 200 + Math.max(0, day - 3) * 125, Math.ceil(squadDps * 11));
        const maxHp = Math.max(1, Math.ceil(baseAbductorHp * abductorHpFactor));
        game.defenseAbductor = { kind: "defenseAbductor", phase: "entry", time: 0, x: CONFIG.width + 220, y: 185, hp: maxHp, maxHp, r: 75, flash: 0, targetId: 0, targetKind: "", captured: false, carrying: false, rotation: 0 };
        game.defenseAbductorDay = day;
        game.defenseAbductorSpawnAt = 0;
        showBanner(t("raid.abductor_above"), 2.5);
        return;
      }
      if (aerial.phase === "warning") {
        aerial.phase = "entry"; aerial.time = 0; aerial.x = CONFIG.width + 220; aerial.y = 185;
      }
      if (aerial.phase === "grab" || aerial.phase === "escape") finishDefenseAbduction(aerial);
      aerial.time += dt;
      aerial.flash = Math.max(0, (aerial.flash || 0) - dt);
      if (aerial.phase === "entry") {
        const p = clamp(aerial.time / 2.4, 0, 1);
        aerial.x = CONFIG.width + 220 + (1080 - CONFIG.width - 220) * p;
        aerial.y = 185 - 35 * Math.sin(p * Math.PI);
        if (p >= 1) { aerial.phase = "circle"; aerial.time = 0; aerial.x = 1080; aerial.y = 185; }
        return;
      }
      if (aerial.phase === "falling") {
        aerial.x -= 75 * dt; aerial.y += 320 * dt; aerial.rotation -= dt * 1.5;
        if (aerial.time >= 1.5 || aerial.y > CONFIG.height + 150) game.defenseAbductor = null;
        return;
      }
      if (aerial.phase === "circle") {
        aerial.x = 765 + 315 * Math.cos(aerial.time * .86);
        aerial.y = 185 + 55 * Math.sin(aerial.time * 1.35);
        if (aerial.time >= 7.5) {
          const visibleUnits = defenseAbductorVisibleUnits();
          const target = visibleUnits[Math.floor(Math.random() * visibleUnits.length)];
          if (!target) { game.defenseAbductor = null; return; }
          aerial.targetId = target.id; aerial.targetKind = target.kind;
          aerial.startX = aerial.x; aerial.startY = aerial.y;
          aerial.phase = "dive"; aerial.time = 0;
          showBanner(t("raid.abductor_dive"), 2.4);
        }
        return;
      }
      const target = game.units.find(unit => unit.id === aerial.targetId && !unit.starter);
      if (!target && aerial.phase === "dive") { aerial.phase = "escape"; aerial.captured = false; aerial.carrying = false; aerial.abducted = true; aerial.time = 0; }
      if (aerial.phase === "dive" && target) {
        const point = unitDisplayPoint(target), visual = raidAbductorVisual(aerial, false);
        const gripX = point.x, gripY = point.y - unitSpriteSize(target) * .68;
        const desiredX = gripX - visual.width * (visual.frame.gripX - visual.frame.anchorX);
        const desiredY = gripY - visual.height * (visual.frame.gripY - visual.frame.anchorY);
        const p = clamp(aerial.time / 2.6, 0, 1), eased = p * p * (3 - 2 * p);
        aerial.x = aerial.startX + (desiredX - aerial.startX) * eased;
        aerial.y = aerial.startY + (desiredY - aerial.startY) * eased;
        if (p >= 1) {
          aerial.phase = "grab"; aerial.time = 0; aerial.captured = true; aerial.carrying = true;
          const carryVisual = raidAbductorVisual(aerial, true);
          aerial.x = gripX - carryVisual.width * (carryVisual.frame.gripX - carryVisual.frame.anchorX);
          aerial.y = gripY - carryVisual.height * (carryVisual.frame.gripY - carryVisual.frame.anchorY);
          aerial.grabX = aerial.x; aerial.grabY = aerial.y;
          finishDefenseAbduction(aerial);
        }
      } else if (aerial.phase === "grab") {
        if (!Number.isFinite(aerial.grabX)) aerial.grabX = aerial.x;
        if (!Number.isFinite(aerial.grabY)) aerial.grabY = aerial.y;
        aerial.x = aerial.grabX;
        aerial.y = aerial.grabY - 20 * clamp(aerial.time / 1.25, 0, 1);
        if (aerial.time >= 1.25) {
          aerial.phase = "escape"; aerial.time = 0;
        }
      } else if (aerial.phase === "escape") {
        aerial.x -= 165 * dt; aerial.y -= 115 * dt;
        if (aerial.x < -190 || aerial.y < -170) {
          game.defenseAbductor = null;
          writeRunSave();
        }
      }
    }
    function hitDefenseAbductor(aerial, amount) {
      if (!aerial || aerial.hp <= 0 || aerial.phase === "warning" || aerial.phase === "falling" || aerial.phase === "escape") return;
      aerial.hp = Math.max(0, aerial.hp - amount);
      aerial.flash = .16;
      if (aerial.hp > 0) return;
      aerial.captured = false; aerial.carrying = false;
      aerial.phase = "falling"; aerial.time = 0;
      showBanner(t("raid.abductor_down"), 2.5);
      markUiDirty(); writeRunSave();
    }
    function raidTargetFor(unit) {
      const raid = game.raid;
      if (raid.abductor && ["approach", "grab"].includes(raid.abductor.phase) && raid.abductor.x <= CONFIG.width - 40) return raid.abductor;
      const position = raidFighterPosition(game.units.indexOf(unit), game.units.length);
      const range = unitStat(unit, "range") * 1.45;
      return raid.enemies.filter(enemy => enemy.hp > 0 && raidEnemyVisible(enemy) && Math.hypot(enemy.x - position.x, enemy.y - position.y) <= range)
        .sort((a,b) => Math.hypot(a.x-position.x,a.y-position.y)-Math.hypot(b.x-position.x,b.y-position.y))[0] || null;
    }
    function raidEnemyVisible(enemy) {
      const halfWidth = raidEnemyVisualMetrics(enemy).width * .5;
      return enemy.x >= halfWidth && enemy.x <= CONFIG.width - halfWidth;
    }
    function updateRaidFighters(dt) {
      const raid = game.raid;
      const pool = { value: raid.ammoPool };
      for (const unit of game.units) {
        if (raid.phase === "station" && raid.searcherIds.includes(unit.id)) continue;
        unit.raidCd = Math.max(0, (unit.raidCd || 0) - dt);
        unit.flash = Math.max(0,(unit.flash || 0) - dt * 8);
        if (ammoInfinite()) unit.ammo = unit.magazine;
        if (unit.reloadTimer > 0) {
          unit.reloadTimer -= dt;
          if (unit.reloadTimer <= 0) refillUnitFromReserve(unit, pool);
          continue;
        }
        if (unit.ammo <= 0) {
          if (pool.value <= 0 && !ammoInfinite()) continue;
          unit.reloadTimer = unit.reloadTime || 2;
          continue;
        }
        if (unit.raidCd > 0) continue;
        const target = raidTargetFor(unit);
        if (!target) continue;
        const baseRate = Math.max(.12,unitStat(unit,"fireRate") / bonusFighterFireRateMultiplier());
        unit.raidBurstLeft = Math.max(0,(unit.raidBurstLeft || 1) - 1);
        unit.raidCd = baseRate * (unit.raidFireTempo || 1) * (.72 + Math.random() * .62);
        if (unit.raidBurstLeft <= 0) {
          unit.raidBurstSize = 2 + Math.floor(Math.random() * 5);
          unit.raidBurstLeft = unit.raidBurstSize;
          unit.raidCd += .28 + Math.random() * .82;
        }
        unit.ammo--; unit.flash = 1;
        const hitDamage = Math.round(unitStat(unit, "damage") * bonusFighterDamageMultiplier() * (Math.random() <= unitStat(unit, "accuracy") ? 1 : .25) * 1000) / 1000;
        target.hp -= hitDamage;
        if (target.flash !== undefined) target.flash = .12;
        const pos = raidFighterPosition(game.units.indexOf(unit), game.units.length);
        const visual = raidFighterVisual(unit,pos,target);
        const hitPoint=target===raid.abductor?raidAbductorHeadPoint(target):raidEnemyAimPoint(target);
        raid.shots.push({ x: visual.muzzle.x, y: visual.muzzle.y, tx: hitPoint.x, ty: hitPoint.y, life: .14, max: .14, color: CONFIG.units[unit.kind].color, width: unit.kind === "gunner" ? 2 : 3, kind: "bullet", spark: Math.random() });
        playSound(unit.kind);
      }
      raid.ammoPool = pool.value;
    }
    function updateRaidEnemies(dt) {
      const raid = game.raid;
      raid.spawnTimer -= dt;
      if (raid.spawnTimer <= 0) {
        const activeRaidEnemies=raid.enemies.reduce((count,enemy)=>count+(enemy.hp>0?1:0),0);
        // Сохраняем плотный бой исходного рейда, немного увеличивая поток врагов.
        const enemyLimit = 52;
        if (activeRaidEnemies < enemyLimit) spawnRaidEnemy();
        const roadProgress = raid.phase === "road" ? clamp(1 - raid.timeLeft / RAID_CONFIG.roadDuration, 0, 1) : 1;
        const baseDelay = (1.28 - .13 * roadProgress) * .5 * (raid.phase === "station" ? 1.8 : 1);
        raid.spawnTimer = activeRaidEnemies >= enemyLimit ? .22 : Math.max(.18, baseDelay * .92 * (.82 + Math.random() * .36));
      }
      const layout = raidTruckLayout();
      const leftContact = layout.leftContact, rightContact = layout.rightContact;
      raid.hitFlash = Math.max(0, (raid.hitFlash || 0) - dt);
      for (const enemy of raid.enemies) {
        if (enemy.speedVersion !== 3) {
          enemy.speed = raidEnemyStats(enemy.kind).speed;
          enemy.speedVersion = 3;
        }
        enemy.flash = Math.max(0, enemy.flash - dt);
        if(enemy.hp<=0){
          if(!enemy.dead){enemy.dead=true;enemy.deathTime=0;enemy.deathSeed=Math.random()*10;}
          enemy.deathTime+=dt;
          if(raid.speed>0)enemy.x-=raid.speed*2.35*dt;
          continue;
        }
        const visualWidth=raidEnemyVisualMetrics(enemy).width;
        const contact = enemy.side > 0 ? rightContact+visualWidth*.34 : leftContact-visualWidth*.34;
        if (enemy.side > 0 ? enemy.x > contact : enemy.x < contact) {
          enemy.attacking = false;
          enemy.x += (enemy.side > 0 ? -1 : 1) * enemy.speed * (raid.phase === "station" ? .82 : 1) * dt;
        }
        else {
          enemy.attacking = true;
          enemy.attackCd -= dt;
          if (enemy.attackCd <= 0) {
            raid.health -= enemy.damage; enemy.attackCd = .75 + Math.random() * .45;
            raid.hitFlash = .22;
            raid.hitSide = enemy.side;
            raid.message = t("raid.vehicle_attacked");
          }
        }
      }
      raid.enemies = raid.enemies.filter(enemy=>enemy.dead?enemy.x>-360:enemy.x>-180&&enemy.x<1460);
      for (const shot of raid.shots) shot.life -= dt;
      raid.shots = raid.shots.filter(shot => shot.life > 0);
    }
    function activateRaidManeuver() {
      const raid = game.raid;
      if (!raid?.active || raid.defeated || raid.phase !== "road" || raid.maneuverCooldown > 0 || raid.maneuverPhase) return false;
      raid.maneuverPhase = "braking"; raid.maneuverTime = 0; raid.maneuverCooldown = RAID_CONFIG.maneuverCooldown;
      raid.maneuverStartSpeed=Math.max(18,raid.speed||94);raid.maneuverIntensity=0;
      for (const enemy of raid.enemies) enemy.rammed = false;
      raid.health = Math.max(1, raid.health - raid.maxHealth * RAID_CONFIG.maneuverDamageRatio);
      raid.message = t("raid.maneuver_message");
      return true;
    }
    function updateRaidManeuver(dt) {
      const raid = game.raid;
      raid.maneuverCooldown = Math.max(0, raid.maneuverCooldown - dt);
      if (!raid.maneuverPhase) {
        raid.speed+=(94-raid.speed)*Math.min(1,dt*1.45);
        raid.truckShift=0;raid.maneuverIntensity=0;
        return;
      }
      raid.maneuverTime += dt;
      if (raid.maneuverPhase === "braking") {
        const previousFront = raidTruckLayout().leftContact;
        const p=Math.min(1,raid.maneuverTime/.88),eased=1-Math.pow(1-p,3);
        raid.speed=raid.maneuverStartSpeed+(18-raid.maneuverStartSpeed)*eased;
        raid.truckShift=-470*eased;
        raid.maneuverIntensity=Math.sin(p*Math.PI);
        const currentFront = raidTruckLayout().leftContact;
        for (const enemy of raid.enemies) {
          if (enemy.side >= 0 || enemy.hp <= 0 || enemy.rammed || !raidEnemyVisible(enemy)) continue;
          const enemyRightEdge = enemy.x + raidEnemyVisualMetrics(enemy).width * .34;
          if (enemyRightEdge > previousFront + 25 || enemyRightEdge < currentFront - 25) continue;
          enemy.rammed = true;
          enemy.hp -= enemy.maxHp * (enemy.kind === "tank" || enemy.kind === "miniboss" ? .48 : 1.2);
          enemy.x -= 90;
        }
        if (p >= 1) { raid.maneuverPhase = "recovery"; raid.maneuverTime = 0; }
      } else {
        const p=Math.min(1,raid.maneuverTime/1.45),eased=p*p*(3-2*p);
        raid.speed=18+(94-18)*eased;
        raid.truckShift=-470*(1-eased);
        raid.maneuverIntensity=(1-p)*.34;
        if (p >= 1) { raid.maneuverPhase="";raid.truckShift=0;raid.speed=94;raid.maneuverIntensity=0; }
      }
    }
    function beginRaidStation() {
      const raid = game.raid; raid.phase = "station"; raid.timeLeft = RAID_CONFIG.searchDuration; raid.speed = 0; raid.truckShift = 0;
      const count = Math.min(2, Math.max(0, game.units.length - 1));
      raid.searcherIds = [...game.units].sort(() => Math.random() - .5).slice(0, count).map(unit => unit.id);
      raid.message = "";
      raid.enemies.length = 0; raid.foregroundProps.length = 0; raid.spawnTimer = .35;
      writeRunSave();
    }
    function beginRaidRoadExit(){
      const raid=game.raid;if(!raid)return;
      raid.phase="roadExit";raid.phaseElapsed=0;raid.timeLeft=0;raid.speed=Math.max(94,raid.speed||0);raid.truckShift=0;
      raid.enemies.length=0;raid.shots.length=0;raid.abductor=null;raid.message="";
    }
    function updateRaidRoadExit(dt){
      const raid=game.raid;if(!raid||raid.phase!=="roadExit")return;
      raid.phaseElapsed=(raid.phaseElapsed||0)+dt;
      const progress=clamp(raid.phaseElapsed/2.35,0,1),eased=progress*progress*(3-2*progress);
      raid.speed=94+38*eased;raid.truckShift=940*eased;
      updateRaidForeground(dt);
      if(progress>=1)beginRaidStation();
    }
    function escapeAmmoRaid() {
      const raid = game.raid;
      if (!raid?.active || raid.defeated || raid.phase !== "station" || game.paused || game.adActive) return;
      // Lose 1–2 hired fighters permanently for this run; starter fighters are protected.
      const hired = game.units.filter(unit => !unit.starter).sort(() => Math.random() - .5);
      const lost = hired.slice(0, Math.min(hired.length, 1 + Math.floor(Math.random() * 2)));
      const lostIds = new Set(lost.map(unit => unit.id));
      game.units = game.units.filter(unit => !lostIds.has(unit.id));
      raid.emergencyEscape = true;
      raid.escapeLostFighters = lost.length;
      raid.searcherIds = [];
      ensureRaidFormation(true);
      beginRaidReturn();
      writeRunSave();
    }
    function beginRaidReturn() {
      const raid=game.raid;if(!raid)return;
      raid.phase="return";raid.timeLeft=5;raid.speed=0;raid.truckShift=0;raid.searcherIds=[];raid.enemies.length=0;raid.shots.length=0;raid.abductor=null;raid.message="";
      writeRunSave();
    }
    function updateRaidReturn() {
      const raid=game.raid;if(!raid||raid.phase!=="return")return;
      const progress=clamp(1-raid.timeLeft/5,0,1),launch=progress*progress*progress;
      raid.speed=Math.round(15+125*Math.min(1,progress*2.4));raid.truckShift=1120*launch;
    }
    function completeAmmoRaid() {
      const raid = game.raid; if (!raid) return;
      // Разные по редкости находки: скудный, обычный или богатый склад.
      // Результат определяется заново для каждого рейда и не привязан к размеру склада.
      const lootRoll = Math.random();
      const lootMin = lootRoll < .25 ? 800 : lootRoll < .75 ? 2200 : 5000;
      const lootMax = lootRoll < .25 ? 2199 : lootRoll < .75 ? 4999 : 8500;
      const found = lootMin + Math.floor(Math.random() * (lootMax - lootMin + 1));
      const recovered = Math.round(found * (raid.emergencyEscape ? .6 : 1));
      const returned = raid.ammoPool;
      if(raid.debug){for(const unit of game.units){const savedAmmo=raid.debugUnitAmmo?.[String(unit.id)];if(Number.isFinite(savedAmmo))unit.ammo=savedAmmo;}}
      const capacityLeft = Math.max(0, game.ammoCapacity - game.units.reduce((total, unit) => total + Math.max(0, Math.floor(unit.ammo || 0)), 0));
      const afterReturn = Math.min(capacityLeft, game.ammoReserve + (raid.debug ? 0 : returned));
      const credited = Math.min(Math.max(0,capacityLeft - afterReturn), recovered);
      game.ammoReserve = afterReturn + credited;
      game.timeScale = raid.previousTimeScale || 1;
      restartCurrentWaveAfterRaid();
      game.raid = null; game.paused = true; setRaidPresentation(false);
      game.raidReturnPending = true;
      game.raidReturnResult = { found, credited, bonusAmmo: 150 + Math.floor(Math.random() * 251), debug: !!raid.debug };
      showRaidReturnSummary();
      yandexPlatform.gameplay(false); markUiDirty(); writeRunSave();
    }
    function showRaidReturnSummary() {
      const result = game.raidReturnResult || { found: 0, credited: 0 };
      const amount = result.debug ? 0 : raidBonusAmmoAmount();
      const key = "raid" + onslaughtNumber(game.wave);
      const html = amount > 0 && !game.adBonusClaims[key]
        ? `<div class="meta-item"><button id="raidExtraAmmoBtn" class="rewarded-button" type="button">${t("ads.raid_ammo", { value: amount })}</button></div>` : "";
      showMetaModal(t("ads.raid_return"), t("ads.raid_return_text", result), html);
      bindPress(document.getElementById("raidExtraAmmoBtn"), () => claimTransitionAmmo("raid", .08));
    }
    function restartCurrentWaveAfterRaid() {
      game.enemies.length=0;game.shots.length=0;game.particles.length=0;game.texts.length=0;game.corpses.length=0;
      game.grenades.length=0;game.grenadeProjectiles.length=0;game.explosionSprites.length=0;
      game.airstrikes.length=0;game.airstrikeRuns.length=0;game.airstrikeBombs.length=0;game.airstrikeExplosions.length=0;
      game.decoys.length=0;game.decoyProjectiles.length=0;game.megaProjectiles.length=0;
      game.legendaryShells.length=0;game.legendaryBolts.length=0;
      game.kills=0;game.cleared=0;game.spawned=0;game.target=waveTarget(game.wave);game.spawnTimer=0;
      game.event=null;game.eventTimer=0;game.eventRewardMult=1;game.eventEnemySpeedMult=1;game.turretDisabledTimer=0;
      beginWavePrep(localWave(game.wave)===CONFIG.maxWave?5:4);
    }
    function defeatAmmoRaid() {
      const raid = game.raid; if (!raid || raid.defeated) return;
      raid.defeated = true; raid.health = 0; game.paused = true;
      if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "grid";
      if (ui.raidReviveBtn) ui.raidReviveBtn.disabled = !!raid.revived;
      yandexPlatform.gameplay(false); clearRunSave();
    }
    function reviveAmmoRaid() {
      const raid = game.raid; if (!raid || raid.revived) return;
      watchRewardedAd(() => {
        raid.revived = true; raid.defeated = false; raid.health = Math.ceil(raid.maxHealth * .5); raid.enemies.length = 0; raid.spawnTimer = 1.2;
        // Do not restore the defeat pause when the rewarded ad closes.
        game.adPausedBefore = false;
        if (game.externalPause) game.externalPausedBefore = false;
        game.paused = !!game.externalPause;
        if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "none";
        yandexPlatform.gameplay(gameplayCanRun()); updateRaidHud(); writeRunSave();
      }, t("ads.unavailable"));
    }
    function abandonAmmoRaid() {
      game.raid = null;
      game.over = true;
      game.win = false;
      game.paused = true;
      setRaidPresentation(false);
      finalizeRun(false);
      showStartMenu();
    }
    function updateRaid(dt) {
      const raid = game.raid; if (!raid?.active || raid.defeated) return;
      raid.elapsed += dt;
      if(raid.phase!=="roadExit")raid.timeLeft = Math.max(0, raid.timeLeft - dt);
      raid.roadOffset += raid.speed * dt * 2.4;
      if(raid.phase==="roadExit"){updateRaidRoadExit(dt);updateRaidHud();return;}
      if(raid.phase==="return"){
        updateRaidReturn();updateRaidHud();
        if(raid.timeLeft<=0)completeAmmoRaid();
        return;
      }
      if (raid.phase === "road") {
        updateRaidManeuver(dt);
        updateRaidForeground(dt);
        if (raid.abductorAt >= 0 && raid.elapsed >= raid.abductorAt && !raid.abductor) { raid.abductorAt = -1; startRaidAbductor(); }
      }
      updateRaidAbductor(dt); updateRaidEnemies(dt); updateRaidFighters(dt);
      if (raid.health <= 0) { defeatAmmoRaid(); return; }
      if (raid.timeLeft <= 0) {
        if (raid.phase === "road") beginRaidRoadExit(); else beginRaidReturn();
      }
      updateRaidHud();
    }
    function updateRaidForeground(dt) {
      const raid = game.raid;
      if (!raid || (raid.phase !== "road" && raid.phase !== "roadExit")) return;
      raid.foregroundSpawnTimer -= dt;
      for (const prop of raid.foregroundProps) prop.x -= (raid.speed * 4.4 + prop.extraSpeed) * dt;
      raid.foregroundProps = raid.foregroundProps.filter(prop => prop.x > -prop.width - 80);
      if (raid.foregroundSpawnTimer > 0) return;

      const longGap = Math.random() < .24;
      raid.foregroundSpawnTimer = longGap ? 6.5 + Math.random() * 5.5 : 1.1 + Math.random() * 4.8;
      if (Math.random() < .30) return;

      const kinds = ["barrier","bush","rubble","sign"];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const baseWidths = { barrier:320, bush:220, rubble:245, sign:116 };
      const aspect = { barrier:805/1954, bush:1024/1536, rubble:887/1774, sign:1536/1024 };
      const scale = .72 + Math.random() * .52;
      const width = baseWidths[kind] * scale;
      raid.foregroundProps.push({
        kind, x:1340 + Math.random() * 230, y:716 + Math.random() * 16,
        width, height:width * aspect[kind], extraSpeed:25 + Math.random() * 105,
        flip:Math.random() < .5, alpha:.84 + Math.random() * .16
      });
    }
    function updateRaidHud() {
      const raid = game.raid; if (!raid || !ui.raidHud) return;
      ui.raidPhaseLabel.textContent = t(raid.phase === "road" || raid.phase === "roadExit" ? "raid.road" : raid.phase === "station" ? "raid.station" : "raid.return");
      ui.raidTimerText.textContent = raid.phase==="roadExit"?"—":`00:${Math.ceil(raid.timeLeft).toString().padStart(2,"0")}`;
      ui.raidHealthText.textContent = `${Math.ceil(raid.health)}/${raid.maxHealth}`;
      ui.raidHealthBar.style.width = `${clamp(raid.health / raid.maxHealth * 100,0,100)}%`;
      const loadedAmmo=game.units.reduce((sum,unit)=>sum+Math.max(0,Math.floor(Number(unit.ammo)||0)),0);
      ui.raidAmmoText.textContent=ammoInfinite()?"∞":`${Math.floor(raid.ammoPool)+loadedAmmo}`;ui.raidSpeedText.textContent=`${Math.round(raid.speed)}`;
      const routineMessage = !raid.message || raid.message === "Отряд в пути" || raid.message === t("raid.squad_on_road") || /ищ.+патрон/i.test(raid.message);
      ui.raidMessage.textContent = routineMessage ? "" : raid.message;
      ui.raidMessage.hidden = routineMessage;
      const duration = raid.phase === "station" ? RAID_CONFIG.searchDuration : raid.phase === "return" ? 5 : RAID_CONFIG.roadDuration;
      const progress = raid.phase === "return" ? 1 : clamp(1 - raid.timeLeft / duration,0,1);
      ui.raidSearchBar.style.width = `${progress*100}%`;
      ui.raidManeuverBtn.hidden = raid.phase !== "road";
      raidEscapeBtn.hidden = raid.phase !== "station" || raid.defeated;
      ui.raidManeuverBtn.disabled = raid.maneuverCooldown > 0 || !!raid.maneuverPhase;
      ui.raidManeuverBtn.textContent = raid.maneuverPhase ? t("raid.maneuver_active") : raid.maneuverCooldown > 0 ? t("raid.maneuver_cooldown", { seconds: Math.ceil(raid.maneuverCooldown) }) : t("raid.maneuver");
      if(ui.raidAbductionTestBtn){
        ui.raidAbductionTestBtn.hidden=!DEV_TOOLS_ENABLED||raid.phase!=="road";
        ui.raidAbductionTestBtn.disabled=!!raid.abductor||game.units.length<=1;
        ui.raidAbductionTestBtn.textContent=game.units.length<=1?"ПОХИЩЕНИЕ НЕДОСТУПНО":raid.abductor?"ПОХИТИТЕЛЬ В ВОЗДУХЕ":"ТЕСТ: ПОХИЩЕНИЕ БОЙЦА";
      }
    }

    // UPDATE
    function update(dt) {
      if (!game.started || game.inMenu || game.over || game.paused) return;
      if (!tutorial.active && (game.raid?.active ? ["road", "station"].includes(game.raid.phase) : game.prepTimer <= 0)) {
        adGate.activeSeconds += Math.min(.1, dt / Math.max(1, game.timeScale || 1));
      }
      if (game.raid?.active) {
        game.time += dt; game.autoSaveTick = (game.autoSaveTick || 0) + dt;
        if (game.autoSaveTick >= 8) { game.autoSaveTick = 0; writeRunSave(); }
        updateBonusTimer(dt);
        updateRaid(dt); return;
      }
      game.time += dt;
      game.autoSaveTick = (game.autoSaveTick || 0) + dt;
      if (game.autoSaveTick >= 8) {
        game.autoSaveTick = 0;
        writeRunSave();
      }
      if (tutorial.active && tutorial.step !== "done" && tutorial.step !== "grenadeFlight") {
        updateTutorialUi();
        updateAudioState();
        return;
      }
      if (tutorial.active && tutorial.step === "done") {
        tutorial.messageTimer -= dt;
        if (tutorial.messageTimer <= 0) hideTutorial();
      }
      if (game.prepTimer <= 0 || game.hordeActive || game.megaBossActive) updateBonusTimer(dt);
      game.scrap += game.income * dt;
      updateSupply(dt);
      updateRunModifiers(dt);
      updateMegaBossEvent(dt);
      updateHordeEvent(dt);
      game.shake = Math.max(0, game.shake - dt * 8);
      game.barbedHitFlash = Math.max(0, game.barbedHitFlash - dt * 5);
      game.supplyBoost = Math.max(0, game.supplyBoost - dt);
      game.generatorOverloadTimer = Math.max(0, (game.generatorOverloadTimer || 0) - dt);
      game.shotAudioTimer = Math.max(0, (game.shotAudioTimer || 0) - dt);
      updateAudioState();

      updateSmoke(dt);
      updateDefenseAbductor(dt);
      if (game.hordeActive) {
        updateHordeMode(dt);
        if (!game.hordeActive || game.hordeContinuePrompt || game.paused) return;
        updateEnemies(dt);
        if (!game.hordeActive) return;
        updateDefenders(dt);
        if (!game.hordeActive) return;
        updateEffects(dt);
        save.bestWave = Math.max(save.bestWave, game.wave);
        return;
      }
      if (game.megaOfferState === "pending" || game.megaOfferState === "spawning" || game.megaBossActive) {
        updateEnemies(dt);
        updateDefenders(dt);
        updateEffects(dt);
        save.bestWave = Math.max(save.bestWave, game.wave);
        return;
      }
      if (game.prepTimer > 0) {
        updatePrepPhase(dt);
        if (game.prepTimer <= 0) {
          startWaveEvent();
        }
        return;
      }

      spawnEnemy(dt);
      updateEnemies(dt);
      updateDefenders(dt);
      updateEffects(dt);
      checkWaveEnd();
      if (shouldOfferAmmoRaid()) offerAmmoRaid();

      save.bestWave = Math.max(save.bestWave, game.wave);
      if (save.metal >= 1000) achievement("Богач");
    }
    function localWave(wave) {
      return ((wave - 1) % CONFIG.maxWave) + 1;
    }
    function onslaughtNumber(wave) {
      return Math.floor((wave - 1) / CONFIG.maxWave) + 1;
    }
    function updateBestProgressRecords(wave) {
      const bestWave = Math.max(1, Math.floor(Number(wave || game.wave || save.bestWave || 1) || 1));
      save.bestWave = Math.max(save.bestWave || 1, bestWave);
      save.bestDay = Math.max(save.bestDay || 1, onslaughtNumber(save.bestWave));
    }
    function updateLocalProgressRecords(reason) {
      updateBestProgressRecords(game.wave);
    }
    function updateLocalHordeRecords(reason) {
      updateBestProgressRecords(game.wave);
    }
    function onslaughtPower(wave) {
      return onslaughtNumber(wave) - 1;
    }
    function dayProgression(wave) {
      const d = Math.max(0, onslaughtPower(wave));
      const story = Math.min(d, 29);
      const smoothStages = story * (5 / 29);
      const endless = Math.max(0, d - 29);
      const earlyCountDays = Math.min(d, 9);
      const laterCountDays = Math.max(0, d - 9);
      // Reward growth must keep pace with enemy durability in long runs.
      const rewardBase = 1 + story * .025;
      // Gentle onboarding: only day one is softened; later days keep their progression.
      const firstDay = d === 0;
      return {
        hp: (firstDay ? .86 : 1) + story * .075 + smoothStages * .05 + endless * .022,
        damage: (firstDay ? .90 : 1) + story * .045 + smoothStages * .03 + endless * .014,
        speed: 1 + Math.min(.20, story * .005) + Math.min(.15, endless * .003),
        count: 1 + earlyCountDays * .30 + Math.min(laterCountDays, 90) * .08 + Math.max(0, laterCountDays - 90) * .004,
        spawn: (firstDay ? .88 : 1) + Math.min(.45, story * .025) + Math.min(.22, endless * .004),
        killReward: rewardBase + endless * .014,
        upgradeCost: 1 + story * .014 + story * .006 + Math.min(endless, 70) * .010,
        turretCost: 1 + story * .017 + story * .007 + Math.min(endless, 70) * .012,
        waveReward: 1 + story * .07 + smoothStages * .04 + endless * .022
      };
    }
    function waveTarget(wave) {
      const local = localWave(wave);
      if (convoyWaveMode(wave) === "convoy") return Math.min(4, onslaughtNumber(wave) < 7 ? 2 : onslaughtNumber(wave) < 10 ? 3 : 4);
      const base = CONFIG.waveTargets[local] || CONFIG.waveTargets[CONFIG.maxWave];
      const legendaryCount = legendaryPressure().count;
      const scaled = Math.round(base * dayProgression(wave).count * legendaryCount);
      const guaranteedGrowth = Math.round(base * legendaryCount) + Math.min(onslaughtNumber(wave) - 1, 9);
      return Math.max(scaled, guaranteedGrowth);
    }
    function waveReward(wave) {
      const local = localWave(wave);
      return Math.round((CONFIG.waveRewards[local] || 90) * dayProgression(wave).waveReward * (1 + moduleLevel("radio") * .03));
    }
    function ownedLegendaryRewards() {
      return CONFIG.legendaryRewards.filter(item => save.legendaryItems.indexOf(item.id) !== -1);
    }
    function legendaryPressure() {
      const count = ownedLegendaryRewards().length;
      const tiers = [
        { count: 1, hp: 1, spawn: 1, eliteBias: 0 },
        { count: 1.10, hp: 1.05, spawn: 1.03, eliteBias: .04 },
        { count: 1.20, hp: 1.10, spawn: 1.08, eliteBias: .08 },
        { count: 1.30, hp: 1.15, spawn: 1.12, eliteBias: .12 }
      ];
      return tiers[Math.min(count, tiers.length - 1)];
    }
    function unownedLegendaryRewards() {
      return CONFIG.legendaryRewards.filter(item => save.legendaryItems.indexOf(item.id) === -1);
    }
    function grantRandomLegendaryReward() {
      const rewards = unownedLegendaryRewards();
      if (!rewards.length) return null;
      const reward = rewards[Math.floor(Math.random() * rewards.length)];
      save.legendaryItems.push(reward.id);
      saveGame();
      return reward;
    }
    function legendaryBossMultiplier() {
      const count = ownedLegendaryRewards().length;
      return [1, 1.15, 1.35, 1.6][Math.min(count, 3)];
    }
    function showLegendaryRewardCard(reward) {
      if (!reward || !ui.legendaryModal) return;
      let description = reward.desc;
      if (!save.hints || !save.hints.legendary) {
        save.hints = Object.assign({}, save.hints || {}, { legendary: true });
        saveGame();
        description += "\n\n" + t("hint.legendary").replace(/<br>/g, "\n");
      }
      game.legendaryPausedBefore = game.paused;
      game.paused = true;
      setPauseButtonText();
      ui.legendaryArt.className = "legendary-art has-image clickable " + reward.art;
      ui.legendaryArt.setAttribute("data-artifact-id", reward.id);
      ui.legendaryArt.innerHTML = "<img src=\"" + legendaryImageSrc(reward) + "\" alt=\"" + reward.name + "\">";
      bindPress(ui.legendaryArt, () => showArtifactViewer(reward.id));
      ui.legendaryName.textContent = reward.name;
      ui.legendaryRarity.textContent = reward.rarity;
      ui.legendaryDesc.textContent = description;
      ui.legendaryEffect.textContent = reward.effect;
      ui.legendaryModal.style.display = "grid";
      yandexPlatform.gameplay(false);
      playOneShot("explosionBig", .24, 0);
      if (ui.helpModal && ui.helpModal.style.display === "grid") showRadioArchive(ui.archiveWeaponTab && ui.archiveWeaponTab.classList.contains("active") ? "weapons" : "radio");
    }
    function legendaryImageSrc(reward) {
      if (!reward) return "";
      if (reward.id === "north_minigun") return "assets/legendary_minigun_body.webp";
      if (reward.id === "thunder_mortar") return "assets/legendary_mortar.webp";
      if (reward.id === "rift_tesla_core") return "assets/legendary_tesla.webp";
      return "";
    }
    function legendaryArtHtml(reward, owned, clickable) {
      const src = legendaryImageSrc(reward);
      const classes = "legendary-art has-image " + reward.art + (owned && clickable ? " clickable" : "");
      const attr = owned && clickable ? " data-artifact-id=\"" + reward.id + "\"" : "";
      if (src) return "<div class=\"" + classes + "\"" + attr + "><img src=\"" + src + "\" alt=\"" + reward.name + "\"></div>";
      return "<div class=\"legendary-art " + reward.art + "\"" + attr + "></div>";
    }
    function showRadioArchive(tab) {
      if (!ui.archiveContent) return;
      const mode = tab === "weapons" ? "weapons" : "radio";
      if (ui.archiveRadioTab) ui.archiveRadioTab.classList.toggle("active", mode === "radio");
      if (ui.archiveWeaponTab) {
        ui.archiveWeaponTab.classList.toggle("active", mode === "weapons");
        ui.archiveWeaponTab.classList.toggle("locked", ownedLegendaryRewards().length <= 0);
      }
      ui.archiveContent.innerHTML = mode === "weapons" ? renderSecretWeaponsArchive() : renderRadioArchive();
      ui.archiveContent.querySelectorAll("[data-artifact-id]").forEach(node => bindPress(node, () => showArtifactViewer(node.getAttribute("data-artifact-id"))));
    }
    function renderRadioArchive() {
      return "<div class=\"archive-entry\">" +
        "<b>" + t("radio.header") + "</b>" +
        "<b>" + t("radio.signal") + "</b>" +
        t("radio.message1") + " <span class=\"archive-cursor\">█</span>" +
      "</div>";
    }
    function renderSecretWeaponsArchive() {
      if (ownedLegendaryRewards().length <= 0) {
        return "<div class=\"archive-lock\"><div><b>" + t("radio.locked") + "</b>" + t("radio.locked_desc") + "</div></div>";
      }
      return "<p>" + t("radio.weapons_intro") + "</p>" +
        "<div class=\"legendary-grid\">" + CONFIG.legendaryRewards.map(reward => {
        const owned = save.legendaryItems.indexOf(reward.id) !== -1;
        const title = owned ? reward.name : t("radio.classified");
        const rarity = owned ? reward.rarity : t("radio.not_found");
        const desc = owned ? reward.desc : t("radio.unknown_desc");
        const effect = owned ? reward.effect : t("radio.unknown_effect");
        return "<div class=\"collection-card" + (owned ? "" : " locked") + "\">" +
          legendaryArtHtml(reward, owned, true) +
          "<h2>" + title + "</h2>" +
          "<div class=\"status\">" + rarity + "</div>" +
          "<p>" + desc + "</p>" +
          "<div class=\"legendary-effect\">" + effect + "</div>" +
        "</div>";
      }).join("") + "</div>";
    }
    function showArtifactViewer(id) {
      const reward = CONFIG.legendaryRewards.find(item => item.id === id);
      if (!reward || save.legendaryItems.indexOf(reward.id) === -1 || !ui.artifactModal) return;
      ui.artifactTitle.textContent = reward.name;
      ui.artifactRarity.textContent = reward.rarity;
      ui.artifactImage.src = legendaryImageSrc(reward);
      ui.artifactImage.alt = reward.name;
      ui.artifactDesc.textContent = reward.desc + " " + reward.effect;
      ui.artifactModal.style.display = "grid";
    }
    function updateMegaBossEvent(dt) {
      if (!game.started || game.inMenu || game.over || game.paused) return;
      if (game.hordeActive) return;
      if (game.megaOfferState === "offered") {
        game.megaOfferTimer = Math.max(0, game.megaOfferTimer - dt);
        if (game.megaOfferTimer <= 0) declineMegaBoss();
        updateMegaThreatUi();
      } else if (game.megaOfferState === "pending") {
        game.megaSpawnTimer = Math.max(0, game.megaSpawnTimer - dt);
        game.shake = Math.max(game.shake, .45);
        if (game.megaSpawnTimer <= 0) spawnMegaBoss();
      }
      if (game.megaBossActive && game.megaBossEnemy && game.megaBossEnemy.hp > 0 && game.shieldTimer <= 0 && game.megaBossEnemy.x <= CONFIG.defenseHitX + 32) {
        failMegaBoss();
      }
    }
    function updateHordeEvent(dt) {
      if (!game.started || game.inMenu || game.over || game.paused) return;
      if (game.hordeOfferState === "offered") {
        game.hordeOfferTimer = Math.max(0, game.hordeOfferTimer - dt);
        if (game.hordeOfferTimer <= 0) declineHordeEvent();
        updateHordeUi();
      }
    }
    function canOfferSpecialEvent() {
      if (vehicleTestActive) return false;
      return game.started && !game.inMenu && !game.over && !game.paused && !tutorial.active &&
        !game.hordeActive && !game.megaBossActive &&
        game.megaOfferState !== "offered" && game.megaOfferState !== "pending" && game.megaOfferState !== "active" &&
        game.hordeOfferState !== "offered" && game.hordeOfferState !== "active";
    }
    function rollSpecialEventAfterWave(nextWave) {
      if (!canOfferSpecialEvent()) return;
      const absoluteWave = nextWave || game.wave;
      const local = localWave(absoluteWave);
      const day = onslaughtNumber(absoluteWave);
      const sinceSpecial = absoluteWave - (Number.isFinite(game.specialLastOfferWave) ? game.specialLastOfferWave : -99);
      if (sinceSpecial < 2) return;
      const sinceMega = absoluteWave - (Number.isFinite(game.megaLastOfferWave) ? game.megaLastOfferWave : -99);
      const sinceHorde = absoluteWave - (Number.isFinite(game.hordeLastOfferWave) ? game.hordeLastOfferWave : -99);
      const longRun = absoluteWave > 10;

      if (day >= 6 && ownedLegendaryRewards().length < CONFIG.legendaryRewards.length && local >= 6 && sinceMega >= 4) {
        const megaChance = Math.min(longRun ? .18 : .14, (longRun ? .15 : .10) + (game.megaPity || 0));
        if (Math.random() < megaChance) {
          game.megaPity = 0;
          game.hordePity = Math.min(.05, (game.hordePity || 0) + .01);
          game.megaLastOfferWave = absoluteWave;
          game.specialLastOfferWave = absoluteWave;
          offerMegaBoss();
          return;
        }
        game.megaPity = Math.min(.06, (game.megaPity || 0) + .01);
      }

      if (day >= 2 && local >= 8 && sinceHorde >= 6 && sinceMega >= 2) {
        const hordeChance = Math.min(longRun ? .12 : .09, (longRun ? .10 : .06) + (game.hordePity || 0));
        if (Math.random() < hordeChance) {
          game.hordePity = 0;
          game.megaPity = Math.min(.06, (game.megaPity || 0) + .01);
          game.hordeLastOfferWave = absoluteWave;
          game.specialLastOfferWave = absoluteWave;
          offerHordeEvent();
          return;
        }
        game.hordePity = Math.min(.05, (game.hordePity || 0) + .01);
      }
    }
    function offerHordeEvent() {
      game.hordeOffered = true;
      game.hordeOfferState = "offered";
      game.hordeOfferTimer = 30;
      playPrepSound(true);
      updateHordeUi();
      if (ui.megaWarning) ui.megaWarning.classList.add("active");
      showContextHint("horde", t("events.horde"), "hint.horde");
    }
    function updateHordeUi() {
      if (ui.hordeThreatBtn) {
        const show = game.hordeOfferState === "offered" && game.started && !game.inMenu && !game.over;
        ui.hordeThreatBtn.classList.toggle("active", show);
        if (ui.hordeThreatTime) ui.hordeThreatTime.textContent = "00:" + String(Math.ceil(game.hordeOfferTimer)).padStart(2, "0");
      }
      if (ui.hordeTimer) ui.hordeTimer.classList.toggle("active", !!game.hordeActive);
      if (ui.hordeTimerLabel) ui.hordeTimerLabel.textContent = t("horde.timer_label", { pressure: hordePacing(game.hordeSegment || 1, game.hordeTimer || 0).pressure });
      if (ui.hordeTimerText) ui.hordeTimerText.textContent = formatClock(game.hordeTimer || 0);
      const gameplayVisible = game.started && !game.inMenu && !game.over;
      if (ui.megaWarning) ui.megaWarning.classList.toggle("active", gameplayVisible && (game.megaOfferState === "offered" || game.megaOfferState === "pending" || game.megaBossActive || game.hordeOfferState === "offered" || game.hordeActive));
    }
    function openHordeModal() {
      if (game.hordeOfferState !== "offered" || !ui.hordeModal) return;
      setHordeModalContent("offer");
      ui.hordeModal.style.display = "grid";
      playPrepSound(true);
    }
    function setHordeModalContent(mode) {
      if (!ui.hordeModal) return;
      const title = ui.hordeModal.querySelector("h1");
      const text = ui.hordeModal.querySelector("p");
      const danger = ui.hordeModal.querySelector(".danger");
      if (mode === "continue") {
        if (title) title.textContent = t("horde.continue_title");
        if (text) text.textContent = t("horde.continue_text", { pressure: hordePacing((game.hordeSegment || 1) + 1, HORDE_SEGMENT_SECONDS).pressure });
        if (danger) danger.textContent = t("horde.reward_risk");
        const reward = hordeRewardInfo(game.hordePrize && game.hordePrize.id);
        if (ui.hordeRewardCard) ui.hordeRewardCard.hidden = !reward;
        if (reward) {
          if (ui.hordeRewardKicker) ui.hordeRewardKicker.textContent = t("horde.reward_kicker");
          if (ui.hordeRewardIcon) ui.hordeRewardIcon.textContent = reward.icon;
          if (ui.hordeRewardName) ui.hordeRewardName.textContent = t("horde.reward_" + reward.id + "_name");
          if (ui.hordeRewardDesc) ui.hordeRewardDesc.textContent = t("horde.reward_" + reward.id + "_desc");
          if (ui.hordeRewardTime) ui.hordeRewardTime.textContent = t("horde.reward_time", { minutes: (game.hordePrize && game.hordePrize.segments || 1) * 5 });
        }
        if (ui.hordeAcceptBtn) ui.hordeAcceptBtn.textContent = t("horde.continue_accept");
        if (ui.hordeDeclineBtn) ui.hordeDeclineBtn.textContent = t("horde.reward_exit");
        return;
      }
      if (ui.hordeRewardCard) ui.hordeRewardCard.hidden = true;
      if (title) title.textContent = t("horde.modal_title");
      if (text) text.textContent = t("horde.modal_text");
      if (danger) danger.textContent = t("horde.modal_danger");
      if (ui.hordeAcceptBtn) ui.hordeAcceptBtn.textContent = t("horde.accept");
      if (ui.hordeDeclineBtn) ui.hordeDeclineBtn.textContent = t("common.decline");
    }
    function hordeRewardInfo(id) { return HORDE_REWARDS.find(reward => reward.id === id) || null; }
    function activeHordeRewardId() {
      if (game.hordeActive && game.hordePrize && hordeRewardInfo(game.hordePrize.id)) return game.hordePrize.id;
      return game.hordeReward && game.hordeReward.remaining > 0 ? game.hordeReward.id : "";
    }
    function hordeRewardActive(id) { return activeHordeRewardId() === id; }
    function updateHordeRewardHud() {
      if (!ui.hordeRewardHud) return;
      const id = activeHordeRewardId();
      const reward = hordeRewardInfo(id);
      ui.hordeRewardHud.classList.toggle("active", !!reward && !game.inMenu);
      if (!reward) return;
      const duration = game.hordeActive && game.hordePrize ? "" : " · " + formatClock(game.hordeReward.remaining);
      const label = reward.icon + " " + t("horde.reward_" + id + "_name") + duration;
      if (ui.hordeRewardHud.textContent !== label) ui.hordeRewardHud.textContent = label;
    }
    function updateHordeReward(dt) {
      if (game.prepTimer > 0 && !game.hordeActive) return;
      if (game.hordeReward && game.hordeReward.remaining > 0) {
        game.hordeReward.remaining = Math.max(0, game.hordeReward.remaining - dt);
        if (game.hordeReward.remaining <= 0) game.hordeReward = null;
      }
      const id = activeHordeRewardId();
      if (id === "bastion" || id === "pulse") {
        game.hordeRewardPulse = (game.hordeRewardPulse || 0) + dt;
        const interval = id === "bastion" ? 30 : 45;
        if (game.hordeRewardPulse >= interval) {
          game.hordeRewardPulse -= interval;
          if (id === "bastion") {
            game.hp = Math.min(game.maxHp, game.hp + Math.ceil(game.maxHp * .03));
            game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + Math.ceil(game.barbedMaxHp * .03));
            game.barbedBroken = game.barbedHp <= 0;
            burst(CONFIG.defenseHitX, CONFIG.roadY - 100, 9, "#ffd27c");
            markUiDirty();
          } else {
            for (const enemy of game.enemies) {
              if (enemy.hp <= 0 || enemy.kind === "boss" || enemy.kind === "megaBoss") continue;
              enemy.stun = Math.max(enemy.stun || 0, enemy.kind === "miniboss" || enemy.kind === "tank" ? .6 : 1.2);
            }
            burst(CONFIG.defenseHitX + 370, CONFIG.roadY - 85, 18, "#b9dcff");
          }
        }
      } else game.hordeRewardPulse = 0;
      updateHordeRewardHud();
    }
    function declineHordeEvent() {
      if (game.hordeContinuePrompt) {
        finishHordeModeReward();
        return;
      }
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      game.hordeOfferState = "declined";
      game.hordeOfferTimer = 0;
      updateHordeUi();
    }
    function acceptHordeEvent() {
      if (game.hordeContinuePrompt) {
        continueHordeMode();
        return;
      }
      if (game.hordeOfferState !== "offered") return;
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      if (ui.megaModal) ui.megaModal.style.display = "none";
      if (game.megaOfferState === "offered") {
        game.megaOfferState = "declined";
        game.megaOfferTimer = 0;
        updateMegaThreatUi();
      }
      game.hordeSnapshot = makeHordeSnapshot();
      game.hordeExitPending = false;
      game.hordeOfferState = "active";
      game.hordeActive = true;
      game.hordeTimer = HORDE_SEGMENT_SECONDS;
      game.hordeSpawnTimer = .45;
      game.hordeKills = 0;
      game.hordeElapsed = 0;
      game.hordeSegment = 1;
      game.hordeContinuePrompt = false;
      game.hordePrize = null;
      game.hordeRewardPulse = 0;
      game.spawnTimer = 999;
      game.prepTimer = 0;
      game.prepMax = 0;
      game.enemies.length = 0;
      game.shots.length = 0;
      game.grenades.length = 0;
      game.grenadeProjectiles.length = 0;
      game.airstrikes.length = 0;
      game.airstrikeRuns.length = 0;
      game.airstrikeBombs.length = 0;
      game.airstrikeExplosions.length = 0;
      game.decoys.length = 0;
      game.decoyProjectiles.length = 0;
      game.megaProjectiles.length = 0;
      game.legendaryShells.length = 0;
      game.legendaryBolts.length = 0;
      showBanner(t("horde.start"), 4.2);
      playPrepSound(true);
      updateHordeUi();
      writeRunSave();
      saveGame();
    }
    function makeHordeSnapshot() {
      return {
        wave: game.wave,
        target: game.target,
        spawned: game.spawned,
        cleared: game.cleared,
        spawnTimer: game.spawnTimer,
        prepTimer: game.prepTimer,
        prepMax: game.prepMax,
        hp: game.hp,
        barbedHp: game.barbedHp,
        barbedBroken: game.barbedBroken,
        scrap: game.scrap,
        spareParts: game.spareParts,
        grenadeStock: game.grenadeStock,
        cassetteStock: game.cassetteStock,
        airstrikeStock: game.airstrikeStock,
        airstrikeCooldown: game.airstrikeCooldown,
        decoyStock: game.decoyStock,
        runKills: game.runKills,
        runScrapEarned: game.runScrapEarned,
        saveMetal: save.metal,
        saveParts: save.parts,
        enemies: clonePlain(game.enemies),
        grenades: clonePlain(game.grenades),
        grenadeProjectiles: clonePlain(game.grenadeProjectiles),
        airstrikes: clonePlain(game.airstrikes),
        airstrikeRuns: clonePlain(game.airstrikeRuns),
        airstrikeBombs: clonePlain(game.airstrikeBombs),
        decoys: clonePlain(game.decoys),
        decoyProjectiles: clonePlain(game.decoyProjectiles),
        units: clonePlain(game.units),
        turrets: clonePlain(game.turrets),
        commandCooldown: game.commandCooldown,
        legendaryCooldowns: clonePlainObj(game.legendaryCooldowns),
        legendaryFx: clonePlainObj(game.legendaryFx),
        legendaryShells: clonePlain(game.legendaryShells),
        legendaryBolts: clonePlain(game.legendaryBolts)
      };
    }
    function clonePlain(value) {
      try { return JSON.parse(JSON.stringify(value || [])); } catch (error) { return []; }
    }
    function clonePlainObj(value) {
      try { return JSON.parse(JSON.stringify(value || {})); } catch (error) { return {}; }
    }
    function restoreHordeSnapshot(keepRewards) {
      const snap = game.hordeSnapshot;
      if (!snap) return false;
      const currentScrap = game.scrap;
      const currentSpareParts = game.spareParts;
      const currentGrenades = game.grenadeStock;
      const currentCassettes = game.cassetteStock;
      const currentAirstrikes = game.airstrikeStock;
      const currentDecoys = game.decoyStock;
      const currentModuleParts = save.parts;
      Object.assign(game, {
        wave: snap.wave,
        target: snap.target,
        spawned: snap.spawned,
        cleared: snap.cleared,
        spawnTimer: snap.spawnTimer,
        prepTimer: snap.prepTimer,
        prepMax: snap.prepMax,
        hp: Math.max(1, snap.hp),
        barbedHp: Math.max(0, snap.barbedHp),
        barbedBroken: !!snap.barbedBroken,
        scrap: keepRewards ? currentScrap : snap.scrap,
        spareParts: keepRewards ? currentSpareParts : snap.spareParts,
        grenadeStock: keepRewards ? currentGrenades : snap.grenadeStock,
        cassetteStock: keepRewards ? currentCassettes : snap.cassetteStock,
        airstrikeStock: keepRewards ? currentAirstrikes : snap.airstrikeStock,
        airstrikeCooldown: snap.airstrikeCooldown || 0,
        decoyStock: keepRewards ? currentDecoys : snap.decoyStock
      });
      game.units = clonePlain(snap.units);
      game.turrets = clonePlain(snap.turrets);
      game.commandCooldown = snap.commandCooldown || 0;
      game.legendaryCooldowns = clonePlainObj(snap.legendaryCooldowns);
      game.legendaryFx = clonePlainObj(snap.legendaryFx);
      game.legendaryShells = clonePlain(snap.legendaryShells);
      game.legendaryBolts = clonePlain(snap.legendaryBolts);
      if (keepRewards) {
        save.parts = currentModuleParts;
      } else {
        game.runKills = snap.runKills;
        game.runScrapEarned = snap.runScrapEarned;
        save.metal = snap.saveMetal;
        save.parts = snap.saveParts;
      }
      game.enemies = clonePlain(snap.enemies);
      game.grenades = clonePlain(snap.grenades);
      game.grenadeProjectiles = clonePlain(snap.grenadeProjectiles);
      game.airstrikes = clonePlain(snap.airstrikes);
      game.airstrikeRuns = clonePlain(snap.airstrikeRuns);
      game.airstrikeBombs = clonePlain(snap.airstrikeBombs);
      game.decoys = clonePlain(snap.decoys);
      game.decoyProjectiles = clonePlain(snap.decoyProjectiles);
      game.shots = [];
      game.corpses = [];
      game.particles = [];
      game.texts = [];
      game.megaProjectiles = [];
      game.legendaryShells = [];
      game.legendaryBolts = [];
      game.hordeSnapshot = null;
      return true;
    }
    function normalizeMainWaveAfterHorde(failed) {
      game.target = waveTarget(game.wave);
      game.over = false;
      game.win = false;
      game.paused = false;
      game.inMenu = false;
      game.started = true;
      game.hp = Math.max(1, game.hp);
      game.barbedHp = Math.max(0, game.barbedHp);
      game.barbedBroken = game.barbedHp <= 0;
      game.prepMax = 0;
      game.prepTick = 0;
      game.prepSoundTick = 0;
      game.prepTimer = Math.max(0, game.prepTimer || 0);
      if (game.spawnTimer > 6 || !Number.isFinite(game.spawnTimer)) game.spawnTimer = .35;
      if (game.enemies.length <= 0 && game.spawned >= game.target && game.cleared < game.target) {
        game.spawned = Math.max(0, Math.min(game.cleared, game.target - 1));
        game.spawnTimer = .35;
      }
      if (failed && game.enemies.length <= 0 && game.cleared >= game.target && game.spawned >= game.target) {
        game.cleared = Math.max(0, game.target - 1);
        game.spawned = Math.max(0, game.target - 1);
        game.spawnTimer = .35;
      }
    }
    function hordePacing(segment, remaining) {
      const elapsed = Math.max(0, Math.floor(Number(segment) || 1) - 1) * HORDE_SEGMENT_SECONDS
        + Math.max(0, Math.min(HORDE_SEGMENT_SECONDS, HORDE_SEGMENT_SECONDS - (Number(remaining) || 0)));
      const minutes = elapsed / 60;
      const progress = Math.min(1, elapsed / HORDE_SEGMENT_SECONDS);
      const surgeStart = Math.max(0, Math.min(1, (elapsed - 250) / 40));
      const surge = surgeStart * surgeStart * (3 - 2 * surgeStart);
      const rate = Math.min(210, (52 + 7.5 * minutes) * (1 + .65 * surge));
      return {
        progress,
        pressure: Math.round(rate / 52 * 100),
        power: .9 + .035 * minutes + .07 * Math.max(0, minutes - 5),
        speed: .96 + Math.min(.18, minutes * .018),
        delay: 60 / rate
      };
    }
    function updateHordeMode(dt) {
      const elapsed = Math.min(dt, game.hordeTimer);
      game.hordeTimer = Math.max(0, game.hordeTimer - dt);
      game.hordeElapsed = Math.max(0, (game.hordeElapsed || 0) + elapsed);
      if (game.hordeTimer <= 0) {
        promptHordeContinuation();
        updateHordeUi();
        return;
      }
      game.hordeSpawnTimer -= dt;
      if (game.hordeSpawnTimer <= 0) spawnHordeEnemy();
      updateHordeUi();
    }
    function spawnHordeEnemy() {
      const pacing = hordePacing(game.hordeSegment || 1, game.hordeTimer);
      if (game.enemies.length >= HORDE_ENEMY_LIMIT) {
        game.hordeSpawnTimer = .35;
        return;
      }
      const tanks = game.enemies.filter(enemy => enemy.kind === "tank").length;
      const minibosses = game.enemies.filter(enemy => enemy.kind === "miniboss").length;
      const roll = Math.random();
      const minibossChance = pacing.progress >= .55 ? .012 : 0;
      const tankChance = .06 + .08 * pacing.progress;
      const raiderChance = .24 + .10 * pacing.progress;
      let kind = "runner";
      if (roll < minibossChance && minibosses < 1) kind = "miniboss";
      else if (roll < minibossChance + tankChance && tanks < 6) kind = "tank";
      else if (roll < minibossChance + tankChance + raiderChance) kind = "raider";
      const cfg = CONFIG.enemies[kind];
      const reward = Math.max(1, Math.round(cfg.reward * .4));
      const enemy = createEnemy(kind, enemyPowerMultiplier(game.wave, kind) * pacing.power, { reward, hordeEnemy: true, x: CONFIG.spawnX + 100 + Math.random() * 130 });
      enemy.speed *= pacing.speed;
      game.hordeSpawnTimer = pacing.delay * (.88 + Math.random() * .24);
    }
    function hordeSurvivalSeconds() {
      return Math.max(0, Math.floor(game.hordeElapsed || 0));
    }
    function updateHordeRecord(seconds, kills) {
      const record = Math.max(save.hordeRecord || 0, Math.floor(seconds || 0));
      if (record > (save.hordeRecord || 0)) {
        save.hordeRecord = record;
        save.hordeRecordDay = onslaughtNumber(game.wave);
        save.hordeRecordKills = Math.max(0, Math.floor(kills || 0));
      }
    }
    function promptHordeContinuation() {
      if (!game.hordeActive || game.hordeContinuePrompt) return;
      if (!game.hordePrize) {
        const reward = HORDE_REWARDS[Math.floor(Math.random() * HORDE_REWARDS.length)];
        game.hordePrize = { id: reward.id, segments: 1 };
      } else game.hordePrize.segments++;
      game.hordeRewardPulse = 0;
      game.hordeContinuePrompt = true;
      game.paused = true;
      setPauseButtonText();
      updateHordeRecord(hordeSurvivalSeconds(), game.hordeKills || 0);
      saveGame();
      updateLocalHordeRecords("horde_segment_complete");
      setHordeModalContent("continue");
      if (ui.hordeModal) ui.hordeModal.style.display = "grid";
      yandexPlatform.gameplay(false);
    }
    function continueHordeMode() {
      if (!game.hordeActive || !game.hordeContinuePrompt) return;
      game.hordeContinuePrompt = false;
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      game.paused = false;
      setPauseButtonText();
      game.hordeSegment = Math.max(1, game.hordeSegment || 1) + 1;
      game.hordeTimer = HORDE_SEGMENT_SECONDS;
      game.hordeSpawnTimer = .8;
      showBanner(t("horde.continued"), 4);
      playPrepSound(true);
      yandexPlatform.gameplay(true);
      updateHordeUi();
    }
    function finishHordeModeReward() {
      if (!game.hordeActive) return;
      const kills = game.hordeKills || 0;
      const seconds = hordeSurvivalSeconds();
      const segment = Math.max(1, game.hordeSegment || 1);
      const parts = allModulesMaxed() ? 0 : Math.min(20, 8 + Math.min(6, Math.floor(kills / 24)) + Math.min(6, Math.max(0, segment - 1) * 2));
      const scrap = Math.round((260 + Math.min(520, kills * 3)) * (1 + (segment - 1) * .35));
      updateHordeRecord(seconds, kills);
      addModuleParts(parts);
      game.scrap += scrap;
      game.runScrapEarned += scrap;
      if (game.hordePrize) {
        game.hordeReward = { id: game.hordePrize.id, remaining: game.hordePrize.segments * HORDE_SEGMENT_SECONDS };
        game.hordePrize = null;
        game.hordeRewardPulse = 0;
      }
      atLeastOneAdPause("horde-complete-" + game.wave, () => {
        endHordeMode(true);
        showBanner(t("horde.win", { scrap, parts }), 3.4);
        playOneShot("explosionBig", .25, 0);
        saveGame();
        updateLocalHordeRecords("horde_complete");
      });
    }
    function completeHordeMode() {
      finishHordeModeReward();
    }
    function failHordeMode() {
      if (!game.hordeActive || game.hordeExitPending) return;
      game.hordePrize = null;
      game.hordeRewardPulse = 0;
      const kills = game.hordeKills || 0;
      updateHordeRecord(hordeSurvivalSeconds(), kills);
      saveGame();
      updateLocalHordeRecords("horde_failed");
      game.hordeExitPending = true;
      game.hordeActive = false;
      game.paused = true;
      yandexPlatform.gameplay(false);
      setTimeout(() => {
        atLeastOneAdPause("horde-end-" + game.wave, () => {
          endHordeMode(false);
          showBanner(t("horde.fail"), 3.2);
          playOneShot("explosionBig", .28, 0);
          if (game.started && !game.inMenu && !game.over && !game.paused) {
            if (game.enemies.length <= 0 && game.prepTimer <= 0 && game.spawnTimer > .5) game.spawnTimer = .1;
            markUiDirty();
            updateHud();
          }
        });
      }, 0);
    }
    function endHordeMode(success) {
      game.hordeActive = false;
      try {
        restoreHordeSnapshot(!!success);
      } catch (error) {
        console.error("[Horde] snapshot restore failed", error);
      } finally {
        game.hordeDone = true;
        game.hordeOfferState = success ? "completed" : "failed";
        game.hordeTimer = 0;
        game.hordeSpawnTimer = 0;
        game.hordeOfferTimer = 0;
        game.hordeKills = 0;
        game.hordeElapsed = 0;
        game.hordeSegment = 1;
        game.hordeContinuePrompt = false;
        game.hordePrize = null;
        game.hordeExitPending = false;
        game.hordeSnapshot = null;
        game.over = false;
        game.win = false;
        game.paused = false;
        game.adActive = false;
        game.externalPause = false;
        game.grenadeAim = false;
        game.aimItem = "";
        game.timeScale = Math.max(1, game.timeScale || 1);
        normalizeMainWaveAfterHorde(!success);
        if (ui.hordeModal) ui.hordeModal.style.display = "none";
        setHordeModalContent("offer");
        if (ui.modal) ui.modal.style.display = "none";
        if (ui.hordeThreatBtn) ui.hordeThreatBtn.classList.remove("active");
        if (ui.hordeTimer) ui.hordeTimer.classList.remove("active");
        if (ui.megaWarning) ui.megaWarning.classList.remove("active");
        setPauseButtonText();
        if (ui.speedBtn) ui.speedBtn.textContent = "x" + game.timeScale;
        markUiDirty();
        updateHordeUi();
        updateHud();
        updateAudioState();
        yandexPlatform.gameplay(true);
        writeRunSave();
        saveGame();
      }
    }
    function formatClock(seconds) {
      const total = Math.max(0, Math.ceil(seconds || 0));
      const minutes = Math.floor(total / 60);
      return String(minutes).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
    }
    function scheduleMegaBossSpit(enemy) {
      enemy.megaAttackTimer = 8 + Math.random() * 4;
    }
    function startMegaBossSpit(enemy) {
      enemy.megaAttackWindup = .9;
      enemy.megaAttackPause = 1.25;
      enemy.megaAttackTimer = 8 + Math.random() * 4;
      spawnText(enemy.x, enemy.y - 230, t("combat.acid_spit"), "#9cff57", .8);
      playPrepSound(true);
    }
    function launchMegaBossSpit(enemy) {
      const target = { x: CONFIG.defenseHitX - 8, y: CONFIG.roadY - 58 };
      game.megaProjectiles.push({
        sx: enemy.x - 48,
        sy: enemy.y - 150,
        tx: target.x,
        ty: target.y,
        x: enemy.x - 48,
        y: enemy.y - 150,
        t: 0,
        duration: 1.05,
        arc: Math.max(115, Math.min(210, Math.abs(enemy.x - target.x) * .16)),
        spin: Math.random() > .5 ? 1 : -1,
        trail: 0
      });
    }
    function impactMegaProjectile(p) {
      const pressure = 1 + (ownedLegendaryRewards().length * .12);
      const damageMult = CONFIG.enemies.megaBoss.abilityDamageMult;
      const baseDmg = Math.round(game.maxHp * .14 * pressure * damageMult);
      const wireDmg = Math.round(game.barbedMaxHp * .28 * pressure * damageMult);
      game.hp = Math.max(1, game.hp - baseDmg);
      if (game.barbedHp > 0) {
        game.barbedHp = Math.max(0, game.barbedHp - wireDmg);
        game.barbedBroken = game.barbedHp <= 0;
      }
      game.barbedHitFlash = 1;
      game.shake = Math.max(game.shake, 2.1);
      burst(p.tx, p.ty, 42, "#9cff57");
      burst(p.tx, p.ty + 18, 28, "#d9c2a0");
      spawnText(CONFIG.defenseHitX - 20, CONFIG.roadY - 92, t("combat.acid_damage", { value: baseDmg }), "#9cff57", .9);
      playOneShot("explosionCassette", .34, 0);
      markUiDirty();
      if (game.hp <= 0) endRun(false);
    }
    function offerMegaBoss() {
      if (ownedLegendaryRewards().length >= CONFIG.legendaryRewards.length) return;
      game.megaBossOffered = true;
      game.megaOfferState = "offered";
      game.megaOfferTimer = 30;
      playPrepSound(true);
      updateMegaThreatUi();
      if (ui.megaWarning) ui.megaWarning.classList.add("active");
      showContextHint("mega", t("events.mega_boss"), "hint.mega");
    }
    function updateMegaThreatUi() {
      if (!ui.megaThreatBtn) return;
      const show = game.megaOfferState === "offered" && ownedLegendaryRewards().length < CONFIG.legendaryRewards.length;
      ui.megaThreatBtn.classList.toggle("active", show);
      if (ui.megaThreatTime) ui.megaThreatTime.textContent = "00:" + String(Math.ceil(game.megaOfferTimer)).padStart(2, "0");
      if (ui.megaWarning) ui.megaWarning.classList.toggle("active", show || game.megaOfferState === "pending" || game.megaBossActive);
    }
    function openMegaBossModal() {
      if (game.megaOfferState !== "offered" || !ui.megaModal) return;
      ui.megaModal.style.display = "grid";
      playPrepSound(true);
    }
    function declineMegaBoss() {
      if (ui.megaModal) ui.megaModal.style.display = "none";
      game.megaOfferState = "declined";
      game.megaOfferTimer = 0;
      updateMegaThreatUi();
    }
    function acceptMegaBoss() {
      if (game.megaOfferState !== "offered") return;
      if (ui.megaModal) ui.megaModal.style.display = "none";
      if (ui.hordeModal) ui.hordeModal.style.display = "none";
      if (game.hordeOfferState === "offered") {
        game.hordeOfferState = "declined";
        game.hordeOfferTimer = 0;
        updateHordeUi();
      }
      game.megaOfferState = "pending";
      game.megaSpawnTimer = 2.6;
      game.spawnTimer = 999;
      game.prepTimer = 0;
      game.prepMax = 0;
      showBanner(t("mega.approaches"), 2.4);
      playPrepSound(true);
      updateMegaThreatUi();
    }
    function spawnMegaBoss() {
      const enemy = createEnemy("megaBoss", 1, { x: CONFIG.spawnX + 170, y: CONFIG.roadY + 8, megaBoss: true, megaAttackTimer: 4.5, megaAttackWindup: 0, megaAttackPause: 0 });
      const mult = legendaryBossMultiplier();
      enemy.hp = Math.round(enemy.hp * mult);
      enemy.maxHp = Math.round(enemy.maxHp * mult);
      enemy.dmg = Math.round(enemy.dmg * (1 + (mult - 1) * .75));
      enemy.speed *= 1 + (mult - 1) * .12;
      enemy.legendaryTier = ownedLegendaryRewards().length + 1;
      game.megaBossEnemy = enemy;
      game.megaBossActive = true;
      game.megaOfferState = "active";
      showBanner("");
      spawnText(CONFIG.width * .58, CONFIG.roadY - 145, t("events.mega_boss"), "#ff4c38", 1.3);
      game.shake = Math.max(game.shake, 2.3);
      playPrepSound(true);
      updateMegaThreatUi();
    }
    function completeMegaBoss(enemy) {
      game.megaBossActive = false;
      game.megaBossDone = true;
      game.megaBossEnemy = null;
      game.megaOfferState = "completed";
      const reward = grantRandomLegendaryReward();
      game.megaRewardAdPending = true;
      addModuleParts(8);
      saveGame();
      showBanner(reward ? t("mega.defeated_reward") : t("mega.defeated_all"), 4);
      burst(enemy.x, enemy.y, 120, "#ffcf86");
      burst(enemy.x, enemy.y - 50, 90, "#ff4c38");
      playOneShot("emergencyExplosion", .48, 0);
      if (reward) setTimeout(() => showLegendaryRewardCard(reward), 520);
      else setTimeout(() => {
        if (!game.megaRewardAdPending || game.over) return;
        game.megaRewardAdPending = false;
        game.paused = true;
        atLeastOneAdPause("mega-reward-" + game.wave, () => {
          game.paused = false;
          yandexPlatform.gameplay(gameplayCanRun());
        });
      }, 520);
      game.spawnTimer = .8;
      updateMegaThreatUi();
      writeRunSave();
    }
    function failMegaBoss() {
      const enemy = game.megaBossEnemy;
      game.hp = Math.max(1, Math.round(game.hp * .25));
      game.barbedHp = 0;
      game.barbedBroken = true;
      game.shake = Math.max(game.shake, 3);
      showBanner(t("mega.breached"), 3);
      if (enemy) {
        const index = game.enemies.indexOf(enemy);
        if (index !== -1) removeEnemyAt(index);
      }
      game.megaBossActive = false;
      game.megaBossDone = true;
      game.megaBossEnemy = null;
      game.megaOfferState = "failed";
      game.spawnTimer = .8;
      playOneShot("explosionBig", .38, 0);
      updateMegaThreatUi();
      markUiDirty();
    }
    // Raider faction: dedicated convoy waves and occasional three-sided battles.
    function convoyWaveMode(wave) {
      const day = onslaughtNumber(wave), local = localWave(wave);
      if (day < 3 || local === 5 || local === 10) return "";
      if (day >= 5 && (local === 4 || (day >= 7 && local === 8))) return "convoy";
      if (day >= 8 && local === 6) return "mixed";
      return "";
    }
    function vehicleDurabilityMultiplier(wave) {
      const day = onslaughtNumber(wave);
      return day < 3 ? 1 : 1.3 + Math.min(5, day - 3) * .28;
    }
    function showRaiderVehicleIntro() {
      if (save.raiderIntroSeen || game.vehicleIntroActive || vehicleTestActive) return;
      game.vehicleIntroPending = false;
      game.vehicleIntroActive = true;
      save.raiderIntroSeen = true;
      game.paused = true;
      yandexPlatform.gameplay(false);
      updateAudioState();
      const overlay = document.createElement("div");
      overlay.id = "raiderVehicleIntro";
      overlay.className = "raider-vehicle-intro";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      const panel = document.createElement("div");
      panel.className = "raider-vehicle-intro__panel";
      const kicker = document.createElement("div");
      kicker.textContent = t("vehicle.intro.kicker");
      kicker.style.cssText = "color:#f5ad56;font-size:12px;font-weight:900;letter-spacing:.18em;margin-bottom:8px";
      const title = document.createElement("h2");
      title.id = "raiderVehicleIntroTitle";
      title.textContent = t("vehicle.intro.title");
      title.style.cssText = "margin:0 0 14px;font-size:clamp(30px,5vw,56px);line-height:1.05;color:#ffe1ae;text-shadow:0 2px 16px #000";
      overlay.setAttribute("aria-labelledby", title.id);
      const description = document.createElement("p");
      description.textContent = t("vehicle.intro.desc");
      description.style.cssText = "margin:0 0 18px;max-width:48ch;font-size:clamp(14px,1.6vw,18px);line-height:1.5";
      const list = document.createElement("div");
      list.style.cssText = "display:grid;gap:7px;margin-bottom:22px";
      for (const kind of ["buggy", "pickup", "ram", "transport"]) {
        const item = document.createElement("div");
        item.textContent = t("vehicle.intro." + kind);
        item.style.cssText = "border-left:3px solid #d9873e;padding:6px 10px;background:rgba(9,10,10,.64);font-size:clamp(12px,1.3vw,15px);line-height:1.35";
        list.appendChild(item);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = t("vehicle.intro.continue");
      button.style.cssText = "display:block;width:100%;min-height:48px;border:1px solid #ffbb70;border-radius:6px;background:linear-gradient(#ffbf70,#c7632e);color:#1c110a;font-weight:900;font-size:15px;cursor:pointer";
      button.addEventListener("click", () => {
        if (button.disabled || adGate.busy || game.adActive) return;
        button.disabled = true;
        atLeastOneAdPause("vehicle-intro-" + game.wave, () => {
          overlay.remove();
          game.vehicleIntroActive = false;
          if (game.started && !game.inMenu && !game.over) {
            game.paused = !!game.externalPause;
            setPauseButtonText();
            yandexPlatform.gameplay(gameplayCanRun());
            updateAudioState();
            writeRunSave();
          }
        });
      });
      panel.append(kicker, title, description, list, button);
      overlay.appendChild(panel);
      document.body.appendChild(overlay);
      button.focus();
    }
    function factionOf(enemy) {
      return isRaiderVehicle(enemy.kind) || !!enemy.convoyPassenger ? "convoy" : "mutant";
    }
    function closestFactionEnemy(source, radius) {
      let chosen = null, best = radius * radius;
      const faction = factionOf(source);
      for (const candidate of game.enemies) {
        if (candidate === source || candidate.hp <= 0 || factionOf(candidate) === faction) continue;
        if (candidate.kind === "megaBoss" || source.kind === "megaBoss") continue;
        const dx = candidate.x - source.x, dy = candidate.y - source.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < best) { best = d2; chosen = candidate; }
      }
      return chosen;
    }
    function factionStrike(source, target, damage, ranged) {
      if (!target || !game.enemies.includes(source) || !game.enemies.includes(target)) return;
      if (ranged) spawnShot(source.x - 18, source.y - 23, target.x, target.y - 14, .14, "#ffbc73", 2, "bullet");
      hit(target, Math.max(1, damage), "#ffae72");
    }
    function spawnConvoyVehicle(kind) {
      const lanes = [-32, -8, 17, 43];
      const laneIndex = Math.max(0, game.vehicleSpawnLaneIndex || 0) % lanes.length;
      game.vehicleSpawnLaneIndex = laneIndex + 1;
      const vehicle = createEnemy(kind, enemyPowerMultiplier(game.wave, kind), {
        x: CONFIG.width + 100 + Math.random() * 150,
        y: CONFIG.roadY + lanes[laneIndex] + (Math.random() - .5) * 8,
        vehicleVelocity: 0, vehicleWheelAngle: 0, vehicleState: "approach",
        vehicleTimer: 0, vehicleFxTimer: 0
      });
      if (!save.raiderIntroSeen && !vehicleTestActive) game.vehicleIntroPending = true;
      return vehicle;
    }
    function spawnEnemy(dt) {
      if (game.spawned >= game.target) return;
      game.spawnTimer -= dt;
      if (game.spawnTimer > 0) return;
      const local = localWave(game.wave);
      if (convoyWaveMode(game.wave) === "convoy") {
        const day = onslaughtNumber(game.wave);
        const pool = day < 5 ? ["raiderBuggy", "raiderPickup"] : day < 7 ? ["raiderBuggy", "raiderPickup", "raiderRam"] : ["raiderBuggy", "raiderPickup", "raiderRam", "raiderTransport"];
        const kind = pool[(game.spawned + day + local) % pool.length];
        spawnConvoyVehicle(kind);
        game.spawned++;
        game.spawnTimer = 2.8 + Math.random() * 1.4;
        if (game.spawned === 1) { showBanner(t("vehicle.convoy_warning"), 3); playVehicleTone("alarm"); }
        return;
      }
      if (local === 10 && game.spawned === 0) {
        createEnemy("boss", enemyPowerMultiplier(game.wave, "boss"));
        game.spawned++;
        game.spawnTimer = 1.2;
        return;
      }
      if (local === 5 && game.spawned === game.target - 1) {
        createEnemy("miniboss", enemyPowerMultiplier(game.wave, "miniboss"));
        game.spawned++;
        game.spawnTimer = .8;
        return;
      }

      const vehicleKind = raiderVehicleForWave(game.wave);
      if (vehicleKind && game.spawned === Math.floor(game.target * .42) &&
          game.enemies.filter(enemy => isRaiderVehicle(enemy.kind)).length < 2) {
        const vehicle = spawnConvoyVehicle(vehicleKind);
        game.spawned++;
        game.spawnTimer = 1.1;
        showBanner(t(vehicleKind === "raiderBuggy" ? "vehicle.buggy_warning" : "vehicle.warning"), 3);
        playVehicleTone(vehicleKind === "raiderBuggy" ? "alarm" : "engine");
        return;
      }

      const pressure = legendaryPressure();
      const roll = Math.min(.999, Math.random() + pressure.eliteBias);
      let kind = enemyKindForWave(local, roll);
      createEnemy(kind, enemyPowerMultiplier(game.wave, kind));
      game.spawned++;
      game.spawnTimer = Math.max(.2, (1.08 - local * .065) / (dayProgression(game.wave).spawn * pressure.spawn)) * (.7 + Math.random() * .52);
    }
    function isRaiderVehicle(kind) {
      return kind === "raiderBuggy" || kind === "raiderPickup" || kind === "raiderRam" || kind === "raiderTransport";
    }
    function raiderVehicleForWave(wave) {
      if (vehicleTestActive) return "";
      const day = onslaughtNumber(wave);
      const local = localWave(wave);
      if (day < 3 || local < 3 || local >= 10 || convoyWaveMode(wave) === "convoy" || game.hordeActive || game.megaBossActive || game.megaOfferState === "pending" || game.megaOfferState === "spawning") return "";
      const count = day <= 4 ? 1 : day <= 6 ? 2 : day <= 9 ? 3 : 4;
      const slots = [3, 4, 6, 8];
      const index = slots.indexOf(local);
      if (index < 0 || index >= count) return "";
      const available = ["raiderBuggy"];
      if (day >= 4) available.push("raiderPickup");
      if (day >= 5) available.push("raiderRam");
      if (day >= 7) available.push("raiderTransport");
      return available[(index + Math.max(0, day - 3)) % available.length];
    }
    function enemyKindForWave(local, roll) {
      const daysPassed = Math.max(0, onslaughtNumber(game.wave) - 1);
      const eliteShift = Math.min(.15, Math.min(daysPassed, 9) * .01 + Math.max(0, daysPassed - 9) * .003);
      if (local <= 1) {
        const raiderChance = Math.min(.25, Math.max(0, onslaughtNumber(game.wave) - 1) * .01);
        return roll > 1 - raiderChance ? "raider" : "runner";
      }
      if (local === 2) return roll > .62 - eliteShift ? "raider" : "runner";
      if (local === 3) return roll > .86 - eliteShift * .5 ? "tank" : roll > .48 - eliteShift ? "raider" : "runner";
      if (local === 4) return roll > .78 - eliteShift * .5 ? "tank" : roll > .42 - eliteShift ? "raider" : "runner";
      if (local === 5) return roll > .82 - eliteShift * .5 ? "tank" : roll > .46 - eliteShift ? "raider" : "runner";
      if (local === 6) return roll > .80 - eliteShift * .5 ? "tank" : roll > .50 - eliteShift ? "raider" : "runner";
      if (local === 7) return roll > .76 - eliteShift * .5 ? "tank" : roll > .46 - eliteShift ? "raider" : "runner";
      if (local === 8) return roll > .76 - eliteShift * .5 ? "tank" : roll > .42 - eliteShift ? "raider" : "runner";
      if (local === 9) return roll > .73 - eliteShift * .5 ? "tank" : roll > .38 - eliteShift ? "raider" : "runner";
      return roll > .80 - eliteShift * .5 ? "tank" : roll > .56 - eliteShift ? "raider" : "runner";
    }
    function enemyPowerMultiplier(wave, kind) {
      const local = localWave(wave);
      const bossBonus = kind === "boss" ? .18 : kind === "miniboss" ? .1 : 0;
      const pressureHp = kind === "megaBoss" ? 1 : legendaryPressure().hp;
      return (1 + local * .055 + bossBonus) * pressureHp;
    }
    function startWaveEvent() {
      if (game.event || localWave(game.wave) === 1 || localWave(game.wave) === CONFIG.maxWave) return;
      if (game.wave < 4) return;
      const lastEventWave = Number.isFinite(game.lastEventWave) ? game.lastEventWave : -99;
      const wavesSinceEvent = game.wave - lastEventWave;
      if (wavesSinceEvent < 4) return;
      if (wavesSinceEvent === 4 && Math.random() > .55) return;
      const events = [
        { key: "emp", name: t("event.emp.name"), desc: t("event.emp.desc") },
        { key: "overload", name: t("event.overload.name"), desc: t("event.overload.desc") }
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      game.event = event;
      game.lastEventWave = game.wave;
      const eventDuration = event.key === "emp"
        ? CONFIG.balance.empDuration
        : CONFIG.balance.generatorOverloadDuration;
      game.eventTimer = eventDuration;
      game.eventRewardMult = 1;
      game.eventEnemySpeedMult = 1;
      if (event.key === "emp") {
        game.turretDisabledTimer = eventDuration;
      } else if (event.key === "overload") {
        game.generatorOverloadTimer = Math.max(game.generatorOverloadTimer || 0, eventDuration);
      }
      showEventBanner(event, 9);
      spawnText(CONFIG.width * .52, CONFIG.roadY - 155, event.name, event.key === "emp" ? "#77ddff" : "#ffad58", 1.2);
      markUiDirty();
    }
    function createEnemy(kind, mult, overrides) {
      const cfg = CONFIG.enemies[kind];
      const y = pickEnemyLane(kind);
      const armor = isRaiderVehicle(kind) ? vehicleDurabilityMultiplier(game.wave) : 1;
      const enemy = Object.assign({
        id: game.nextId++,
        kind,
        anim: kind === "runner"
          ? Math.floor(Math.random() * runnerAnimations.length)
          : kind === "raider"
            ? Math.floor(Math.random() * raiderAnimations.length)
            : kind === "tank"
              ? Math.floor(Math.random() * tankAnimations.length)
              : kind === "miniboss"
                ? Math.floor(Math.random() * minibossAnimations.length)
                : kind === "boss" || kind === "megaBoss"
                  ? Math.floor(Math.random() * bossAnimations.length)
                  : 0,
        animOffset: Math.random() * 16,
        x: CONFIG.spawnX + Math.random() * 120,
        y,
        hp: cfg.hp * mult * dayProgression(game.wave).hp * armor,
        maxHp: cfg.hp * mult * dayProgression(game.wave).hp * armor,
        speed: cfg.speed * game.eventEnemySpeedMult * dayProgression(game.wave).speed * (1 + localWave(game.wave) * .01) * (kind === "runner" ? .9 + Math.random() * .25 : .96 + Math.random() * .08),
        dmg: cfg.dmg * mult * dayProgression(game.wave).damage,
        reward: Math.max(1, Math.round(cfg.reward * game.eventRewardMult * dayProgression(game.wave).killReward * (1 + localWave(game.wave) * .045))),
        r: cfg.r,
        flash: 0,
        stun: 0,
        slowTimer: 0,
        slowMult: 1,
        acidFlash: 0,
        weakTimer: kind === "boss" || kind === "megaBoss" ? 4 + Math.random() * 3 : 0,
        weakActive: 0,
        attacking: false,
        attackTarget: "",
        attackTimer: .25 + Math.random() * .35
      }, overrides || {});
      if (overrides && typeof overrides.x === "number") enemy.x = overrides.x;
      if (overrides && typeof overrides.y === "number") enemy.y = overrides.y;
      if (isRaiderVehicle(kind)) enemy.speed = Math.min(enemy.speed, cfg.speed * 1.15);
      game.enemies.push(enemy);
      return enemy;
    }
    function pickEnemyLane(kind) {
      const lanes = [-46, -30, -14, 2, 18, 34, 50];
      let bestLane = lanes[0];
      let bestScore = Infinity;
      for (let i = 0; i < lanes.length; i++) {
        const y = CONFIG.roadY + lanes[i];
        let score = Math.random() * 0.1;
        for (let j = 0; j < game.enemies.length; j++) {
          const enemy = game.enemies[j];
          if (enemy.x < CONFIG.spawnX - 160) continue;
          const dy = Math.abs(enemy.y - y);
          if (dy < 18) score += 4;
          else if (dy < 34) score += 1.5;
        }
        if (score < bestScore) {
          bestScore = score;
          bestLane = lanes[i];
        }
      }
      const jitter = kind === "runner" ? 2 : 1;
      return CONFIG.roadY + bestLane + (Math.random() * jitter * 2 - jitter);
    }
    function updateRaiderVehicle(enemy, dt) {
      const kind = enemy.kind;
      const kamikaze = kind === "raiderBuggy" || kind === "raiderRam";
      if (kamikaze) enemy.speed = Math.max(enemy.speed, CONFIG.enemies[kind].speed);
      const stopX = kind === "raiderPickup" ? 625 : kind === "raiderTransport" ? 735 :
        kamikaze ? CONFIG.defenseHitX + raiderVehicleArt(kind).width * .5 + 5 : defenseAttackX(enemy);
      const retreat = enemy.vehicleState === "retreat";
      const stopping = enemy.vehicleState === "stop" || enemy.vehicleState === "deploy" || enemy.vehicleState === "rammed";
      const wantedSpeed = stopping ? 0 : (retreat ? -enemy.speed * .9 : enemy.speed) * (enemy.slowMult || 1);
      const acceleration = kind === "raiderBuggy" ? 240 : kind === "raiderRam" ? 120 : 120;
      const velocity = Number(enemy.vehicleVelocity) || 0;
      enemy.vehicleVelocity = velocity + clamp(wantedSpeed - velocity, -acceleration * dt, acceleration * dt);
      if (enemy.stun > 0) enemy.vehicleVelocity *= Math.max(0, 1 - dt * 5);
      enemy.x -= enemy.vehicleVelocity * dt;
      enemy.vehicleWheelAngle = (Number(enemy.vehicleWheelAngle) || 0) - enemy.vehicleVelocity * dt / 13;
      enemy.vehicleTimer = (Number(enemy.vehicleTimer) || 0) + dt;
      enemy.vehicleFxTimer = (Number(enemy.vehicleFxTimer) || 0) - dt;
      enemy.vehicleSoundTimer = (Number(enemy.vehicleSoundTimer) || 0) - dt;
      if (enemy.vehicleSoundTimer <= 0 && Math.abs(enemy.vehicleVelocity) > 18) {
        enemy.vehicleSoundTimer = 2.4;
        playVehicleTone("engine");
      }
      if (enemy.vehicleFxTimer <= 0) {
        enemy.vehicleFxTimer = Math.abs(enemy.vehicleVelocity) > 8 ? .22 : .48;
        const damaged = enemy.hp / enemy.maxHp < .55;
        if (Math.abs(enemy.vehicleVelocity) > 8 || damaged) {
          const color = damaged ? "#484441" : "#867b6c";
          burst(enemy.x + 25, enemy.y - 24, damaged ? 2 : 1, color);
        }
        if (Math.abs(enemy.vehicleVelocity) > 18) burst(enemy.x + enemy.r * .6, enemy.y + 20, 1, "#786958");
      }
      if (retreat) {
        if (enemy.x > CONFIG.width + enemy.r + 60) {
          const index = game.enemies.indexOf(enemy);
          if (index >= 0) { game.cleared++; removeEnemyAt(index); }
        }
        return;
      }
      if (kind === "raiderRam" && (enemy.factionImpactTimer || 0) <= 0) {
        const mutant = closestFactionEnemy(enemy, 60);
        if (mutant && Math.abs(mutant.y - enemy.y) < 38) {
          factionStrike(enemy, mutant, mutant.maxHp * .48, false);
          enemy.factionImpactTimer = .85;
          burst(mutant.x, mutant.y, 7, "#b96c42");
        }
      }
      enemy.factionImpactTimer = Math.max(0, (enemy.factionImpactTimer || 0) - dt);
      if (kamikaze && enemy.x <= stopX) {
        const wireActive = !game.barbedBroken && game.barbedHp > 0;
        const impactRatio = kind === "raiderRam" ? (wireActive ? .20 : .12) : (wireActive ? .12 : .08);
        enemy.dmg = Math.max(1, Math.round((wireActive ? game.barbedMaxHp : game.maxHp) * impactRatio));
        damageBase(enemy);
        destroyRaiderVehicle(enemy);
        return;
      }
      if (enemy.vehicleState === "approach" && enemy.x <= stopX && (kind === "raiderPickup" || kind === "raiderTransport")) {
        enemy.vehicleState = "stop";
        enemy.vehicleTimer = 0;
        playVehicleTone("brake");
      }
      if (kind === "raiderPickup" && enemy.vehicleState === "stop" && Math.abs(enemy.vehicleVelocity) < 8 && enemy.stun <= 0) {
        enemy.attackTimer -= dt;
        if (enemy.attackTimer <= 0) {
          const muzzle = raiderPickupMuzzle(enemy);
          const mutant = closestFactionEnemy(enemy, 315);
          if (mutant) factionStrike(enemy, mutant, Math.max(5, mutant.maxHp * .085), true);
          else {
            enemy.dmg = Math.max(1, Math.round(game.maxHp * .0018));
            damageBase(enemy);
            if (game.enemies.indexOf(enemy) < 0) return;
            spawnShot(muzzle.x, muzzle.y, CONFIG.defenseHitX, CONFIG.roadY - 10, .14, CONFIG.units.gunner.color, 2, "bullet");
          }
          enemy.vehicleGunFlash = 1;
          enemy.attackTimer = .75;
          playVehicleTone("gun");
        }
      }
      enemy.vehicleGunFlash = Math.max(0, (enemy.vehicleGunFlash || 0) - dt * 8);
      if (kind === "raiderTransport" && enemy.vehicleState === "stop" && Math.abs(enemy.vehicleVelocity) < 8 && enemy.vehicleTimer >= 1.1) {
        enemy.vehicleState = "deploy";
        enemy.vehicleTimer = 0;
        enemy.vehicleDropCount = 2 + Math.floor(Math.random() * 2);
        enemy.vehicleDropped = 0;
      }
      if (kind === "raiderTransport" && enemy.vehicleState === "deploy" && enemy.vehicleDropped < enemy.vehicleDropCount && enemy.vehicleTimer >= .45) {
        const soldier = createEnemy("raiderSoldier", enemyPowerMultiplier(game.wave, "raiderSoldier"), {
          x: enemy.x + 75 + enemy.vehicleDropped * 12,
          y: clamp(enemy.y + (enemy.vehicleDropped % 2 ? 20 : -18), CONFIG.roadY - 48, CONFIG.roadY + 48),
          convoyPassenger: true
        });
        enemy.vehicleDropped++;
        enemy.vehicleTimer = 0;
        burst(enemy.x + 75, enemy.y - 8, 3, "#90755b");
      }
      if (kind === "raiderTransport" && enemy.vehicleState === "deploy" && enemy.vehicleDropped >= enemy.vehicleDropCount && enemy.vehicleTimer >= .8) {
        enemy.vehicleState = "retreat";
      }
    }
    function updateRaiderSoldier(enemy, dt) {
      enemy.speed = Math.max(enemy.speed, CONFIG.enemies.raiderSoldier.speed);
      if (enemy.stun <= 0) enemy.x -= enemy.speed * (enemy.slowMult || 1) * dt;
      if (enemy.x > defenseAttackX(enemy)) return;
      const wireActive = !game.barbedBroken && game.barbedHp > 0;
      enemy.dmg = Math.max(10, Math.round((wireActive ? game.barbedMaxHp * .035 : game.maxHp * .025) * dayProgression(game.wave).damage));
      damageBase(enemy);
      const index = game.enemies.indexOf(enemy);
      if (index >= 0) { if (!enemy.hordeEnemy) game.cleared++; removeEnemyAt(index); }
      game.explosionSprites.push({ x: enemy.x, y: enemy.y - 10, r: 0, t: .4, max: .4, s: .48 });
      if (game.explosionSprites.length > 12) game.explosionSprites.shift();
      burst(enemy.x, enemy.y - 10, 18, "#ff9b49");
      playOneShot("explosionBig", .18, 0);
      markUiDirty();
    }
    function updateEnemies(dt) {
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];
        enemy.flash = Math.max(0, enemy.flash - dt);
        enemy.stun = Math.max(0, enemy.stun - dt);
        enemy.slowTimer = Math.max(0, (enemy.slowTimer || 0) - dt);
        enemy.acidFlash = Math.max(0, (enemy.acidFlash || 0) - dt);
        if (enemy.slowTimer <= 0) enemy.slowMult = 1;
        if (isRaiderVehicle(enemy.kind)) {
          updateRaiderVehicle(enemy, dt);
          continue;
        }
        if (enemy.kind === "raiderSoldier") {
          updateRaiderSoldier(enemy, dt);
          continue;
        }
      if (enemy.convoyPassenger) {
        const mutant = closestFactionEnemy(enemy, 215);
        if (mutant) {
          enemy.attackTimer -= dt;
          if (enemy.attackTimer <= 0) {
            factionStrike(enemy, mutant, Math.max(6, enemy.dmg * 1.25), true);
            enemy.attackTimer = 1.15;
          }
          continue;
        }
      } else if (enemy.kind !== "megaBoss" && enemy.kind !== "boss" && enemy.kind !== "miniboss") {
        const raider = closestFactionEnemy(enemy, 76);
        if (raider && Math.abs(raider.y - enemy.y) < 58) {
          enemy.attackTimer -= dt;
          if (enemy.attackTimer <= 0) {
            factionStrike(enemy, raider, enemy.dmg, false);
            enemy.attackTimer = enemy.kind === "runner" ? .85 : 1.1;
          }
          if (enemy.stun <= 0 && Math.abs(enemy.x - raider.x) > enemy.r + raider.r * .5)
            enemy.x += Math.sign(raider.x - enemy.x) * enemy.speed * .45 * dt;
          continue;
        }
      }
      updateBossWeakSpot(enemy, dt);
        if (enemy.kind === "megaBoss") {
          enemy.megaAttackTimer = Math.max(0, (enemy.megaAttackTimer || 0) - dt);
          enemy.megaAttackWindup = Math.max(0, (enemy.megaAttackWindup || 0) - dt);
          enemy.megaAttackPause = Math.max(0, (enemy.megaAttackPause || 0) - dt);
          if (enemy.megaAttackTimer <= 0 && enemy.megaAttackWindup <= 0 && enemy.megaAttackPause <= 0 && enemy.x > CONFIG.defenseHitX + 190) {
            startMegaBossSpit(enemy);
          }
          if (enemy.megaAttackWindup > 0 && enemy.megaAttackWindup <= .18 && !enemy.megaSpitLaunched) {
            enemy.megaSpitLaunched = true;
            launchMegaBossSpit(enemy);
          }
          if (enemy.megaAttackWindup <= 0 && enemy.megaSpitLaunched) enemy.megaSpitLaunched = false;
        }
      const decoy = nearestDecoy(enemy);
        if (decoy) {
          const dx = decoy.x - enemy.x;
          const dy = decoy.y - enemy.y;
          const dist = Math.max(1, Math.hypot(dx, dy));
          enemy.attacking = dist < Math.max(30, enemy.r + 20);
          enemy.attackTarget = "decoy";
          if (enemy.attacking) {
            enemy.attackTimer -= dt;
            if (enemy.attackTimer <= 0) {
              damageDecoy(enemy, decoy);
              enemy.attackTimer = enemy.kind === "runner" ? .82 : enemy.kind === "boss" || enemy.kind === "megaBoss" ? 1.25 : 1;
            }
          } else if (enemy.stun <= 0) {
            const speed = enemy.speed * (enemy.slowMult || 1) * dt;
            enemy.x += dx / dist * speed;
            enemy.y += dy / dist * speed * .72;
          }
          continue;
        }
        enemy.attacking = enemy.x <= defenseAttackX(enemy);
        enemy.attackTarget = enemy.attacking ? "base" : "";
        if (enemy.attacking) {
          enemy.x = clamp(enemy.x, CONFIG.defenseHitX - 6, CONFIG.defenseHitX + 18);
          enemy.attackTimer -= dt;
          if (enemy.attackTimer <= 0) {
            damageBase(enemy);
            if (game.hordeExitPending) return;
            enemy.attackTimer = enemy.kind === "runner" ? .92 : enemy.kind === "boss" || enemy.kind === "megaBoss" ? 1.35 : 1.08;
          }
        } else if (enemy.stun <= 0 && (enemy.megaAttackPause || 0) <= 0) {
          enemy.x -= enemy.speed * (enemy.slowMult || 1) * dt;
        }
      }
      if (!game.hordeExitPending) resolveEnemyOverlaps(dt);
    }
    function updateBossWeakSpot(enemy, dt) {
      if (enemy.kind !== "boss" && enemy.kind !== "megaBoss") return;
      enemy.weakActive = Math.max(0, enemy.weakActive - dt);
      if (enemy.weakActive > 0) return;
      enemy.weakTimer -= dt;
      if (enemy.weakTimer <= 0) {
        enemy.weakActive = 2.4;
        enemy.weakTimer = 5 + Math.random() * 4;
        spawnText(enemy.x, enemy.y - (enemy.kind === "megaBoss" ? 230 : 172), t("combat.weak_spot"), "#ffcf86", .75);
      }
    }
    function defenseAttackX(enemy) {
      return CONFIG.defenseHitX + 24 + Math.max(12, enemy.r || 0) * .8;
    }
    function enemiesNearBaseForRescue() {
      return game.enemies.some(enemy => enemy.kind !== "megaBoss" && enemy.x <= CONFIG.defenseHitX + 240);
    }
    function canOfferEmergencyBaseRescue() {
      return game.started && !game.inMenu && !game.over &&
        !game.hordeActive && !game.megaBossActive &&
        game.megaOfferState !== "offered" && game.megaOfferState !== "pending" && game.megaOfferState !== "active" &&
        !game.emergencyBaseRescueUsed && !game.emergencyBaseRescueOffered &&
        game.hp <= game.maxHp * .2 && enemiesNearBaseForRescue();
    }
    function maybeOfferEmergencyBaseRescue() {
      if (!canOfferEmergencyBaseRescue()) return false;
      game.emergencyBaseRescueOffered = true;
      game.hp = Math.max(1, game.hp);
      game.paused = true;
      game.grenadeAim = false;
      game.aimItem = "";
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "grid";
      if (ui.emergencyRescueAdBtn) ui.emergencyRescueAdBtn.disabled = false;
      setPauseButtonText();
      pauseAllAudio();
      yandexPlatform.gameplay(false);
      markUiDirty();
      writeRunSave();
      return true;
    }
    function declineEmergencyBaseRescue() {
      game.emergencyBaseRescueUsed = true;
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
      game.paused = false;
      setPauseButtonText();
      updateAudioState();
      yandexPlatform.gameplay(gameplayCanRun());
      markUiDirty();
      writeRunSave();
      if (game.hp <= 0) endRun(false);
    }
    function watchEmergencyBaseRescueAd() {
      if (!game.emergencyBaseRescueOffered || game.emergencyBaseRescueUsed) return;
      watchRewardedAd(() => {
        game.emergencyBaseRescueUsed = true;
        if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
        game.adActive = false;
        game.externalPause = false;
        game.adPausedBefore = false;
        detonateEmergencyBaseRescue();
      }, t("ads.unavailable"));
    }
    function detonateEmergencyBaseRescue() {
      const explosionPoint = emergencyExplosionPoint();
      const x = explosionPoint.x;
      const y = explosionPoint.y;
      const radius = 290;
      game.over = false;
      game.win = false;
      game.started = true;
      game.inMenu = false;
      game.paused = false;
      game.adActive = false;
      game.externalPause = false;
      if (ui.emergencyRescueModal) ui.emergencyRescueModal.style.display = "none";
      setPauseButtonText();
      game.hp = Math.min(game.maxHp, Math.max(1, game.hp) + Math.round(game.maxHp * .14));
      game.barbedHp = Math.min(game.barbedMaxHp, game.barbedHp + Math.round(game.barbedMaxHp * .18));
      game.barbedBroken = game.barbedHp <= 0;
      game.barbedHitFlash = 1;
      game.shieldTimer = Math.max(game.shieldTimer, 1.2);
      game.shake = Math.max(game.shake, 2.8);
      playOneShot("emergencyExplosion", .52, 0);
      game.explosionSprites.push({ x, y, r: explosionPoint.r || 0, t: .78, max: .78, s: (explosionPoint.s || 1.08) + Math.random() * .08, emergency: true });
      if (game.explosionSprites.length > 12) game.explosionSprites.shift();
      burst(x, y, 72, "#ffcf86");
      burst(x + 22, y + 16, 46, "#ff5b32");
      burst(x + 8, y + 8, 28, "#8b1f16");
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];
        if (enemy.kind === "megaBoss") continue;
        const dist = Math.hypot((enemy.x - x) * .78, enemy.y - y);
        if (dist > radius) continue;
        if (!enemy.hordeEnemy) game.cleared = Math.min(game.target, game.cleared + 1);
        burst(enemy.x, enemy.y, 18, "#ff594a");
        spawnEnemyCorpse(enemy);
        removeEnemyAt(i);
      }
      showBanner(t("emergency_rescue.banner") + "\n" + t("emergency_rescue.saved"), 2.4);
      normalizeWaveAfterRevive();
      updateAudioState();
      yandexPlatform.gameplay(gameplayCanRun());
      writeRunSave();
    }
    function damageBase(enemy) {
      if (game.over) return;
      if (game.shieldTimer > 0) {
        enemy.flash = .18;
        spawnText(CONFIG.defenseHitX - 14, enemy.y - 24, t("combat.shield"), "#9fd0ff", .45);
        return;
      }
      if (enemy.kind === "megaBoss") {
        failMegaBoss();
        return;
      }
      const wireActive = !game.barbedBroken && game.barbedHp > 0;
      const protection = wireActive ? game.barbedLvl * CONFIG.balance.barbedDamageReductionPerLevel : 0;
      const dmg = Math.max(1, Math.round(enemy.dmg * Math.max(.1, 1 - protection) * (bonusActive("armor_medium") ? .8 : 1)));
      if (wireActive) {
        const absorbed = Math.min(game.barbedHp, dmg);
        const overflow = Math.max(0, dmg - absorbed);
        const leakRate = Math.max(.08, .24 - game.barbedLvl * CONFIG.balance.barbedLeakReductionPerLevel);
        const leak = absorbed > 0 ? Math.max(1, Math.round(absorbed * leakRate)) : 0;
        game.barbedHp -= absorbed;
        game.hp -= leak + overflow;
        game.barbedHitFlash = 1;
        spawnText(CONFIG.defenseHitX - 14, enemy.y - 24, "-" + Math.round(absorbed), "#ffb35c", .55);
        if (game.barbedHp <= 0) {
          game.barbedHp = 0;
          game.barbedBroken = true;
          spawnText(CONFIG.defenseHitX - 40, CONFIG.roadY - 120, t("combat.wire_broken"), "#ff543e", 4);
          game.shake = Math.max(game.shake, 1);
        }
        if (game.barbedHp > 0 && enemy.hp > 0) {
          const thorns = moduleLevel("barbedDamage") * 4;
          if (thorns > 0) {
            const reflected = Math.max(1, Math.round(thorns * (enemy.kind === "boss" ? .5 : 1)));
            enemy.hp -= reflected;
            enemy.flash = Math.max(enemy.flash, .18);
            spawnText(enemy.x, enemy.y - enemy.r - 10, "-" + reflected, "#e6bd82", .55);
            if (enemy.hp <= 0) killEnemy(enemy);
          }
        }
      } else {
        game.hp -= dmg;
        spawnText(CONFIG.defenseHitX - 14, enemy.y - 24, "-" + dmg, "#ff735c", .55);
      }
      enemy.flash = .18;
      game.shake = Math.max(game.shake, enemy.kind === "boss" ? 1.2 : .45);
      markUiDirty();
      if (maybeOfferEmergencyBaseRescue()) return;
      if (game.hp <= 0) endRun(false);
    }
    function resolveEnemyOverlaps(dt) {
      const minY = 22;
      const minX = 46;
      const push = Math.min(1, dt * 8);
      for (let i = 0; i < game.enemies.length; i++) {
        const a = game.enemies[i];
        for (let j = i + 1; j < game.enemies.length; j++) {
          const b = game.enemies[j];
          const dx = Math.abs(a.x - b.x);
          const dy = Math.abs(a.y - b.y);
          if (dx > minX || dy > minY) continue;
          const dir = a.y <= b.y ? -1 : 1;
          const amount = (minY - dy) * 0.5 * push;
          a.y += dir * amount;
          b.y -= dir * amount;
          if (dx < 20 && !a.attacking && !b.attacking) {
            const xPush = (20 - dx) * 0.18 * push;
            if (a.x < b.x) { a.x -= xPush; b.x += xPush; }
            else { a.x += xPush; b.x -= xPush; }
          }
        }
        if (a.attacking && a.attackTarget === "base") a.x = clamp(a.x, CONFIG.defenseHitX - 6, CONFIG.defenseHitX + 18);
        a.y = clamp(a.y, CONFIG.roadY - 54, CONFIG.roadY + 54);
      }
    }
    function updateDefenders(dt) {
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        const cfg = CONFIG.units[unit.kind];
        if (game.defenseAbductor?.captured && game.defenseAbductor.targetId === unit.id) { unit.flash = 0; continue; }
        unit.cd -= dt;
        unit.flash = Math.max(0, unit.flash - dt * 8);
        coolUnitWeapon(unit, dt);
        if (hordeRewardActive("ammo")) { unit.reloadTimer = 0; unit.ammo = unit.magazine; }
        if (unit.overheated) continue;
        if (unit.reloadTimer > 0) {
          unit.reloadTimer -= dt * (game.supplyBoost > 0 ? 1.65 : 1);
          if (unit.reloadTimer <= 0) refillUnitFromReserve(unit);
          continue;
        }
        if (unit.ammo <= 0) {
          if (game.ammoReserve <= 0 && !ammoInfinite()) continue;
          unit.reloadTimer = unit.reloadTime;
          continue;
        }
        if (unit.cd <= 0) {
          const target = targetFrom(unit.x, unit.y, unitStat(unit, "range"), unit);
          if (target) {
            let rate = unitStat(unit, "fireRate");
            if (game.conserveTimer > 0) rate *= 1.25;
            if (game.lastStandTimer > 0) rate *= .82;
            if (game.supplyBoost > 0) rate *= .88;
            rate /= bonusFighterFireRateMultiplier();
            unit.cd = rate;
            unit.flash = 1;
            unit.ammo--;
            let damage = unitStat(unit, "damage");
            if (game.conserveTimer > 0) damage *= 1.3;
            if (game.lastStandTimer > 0) damage *= 1.3;
            if (game.boosterAcidRounds) damage *= 1.3;
            damage = Math.round(damage * bonusFighterDamageMultiplier() * 1000) / 1000;
            let accuracy = Math.min(.98, unitStat(unit, "accuracy"));
            if (game.conserveTimer > 0) accuracy = Math.min(.99, accuracy + .14);
            const muzzle = shotOrigin(unit);
            playSound(unit.kind);
            markShotSound();
            const shotColor = game.boosterAcidRounds ? "#9cff57" : cfg.color;
            const bulletDamage = Math.random() <= accuracy ? damage : damage * .25;
            fire(muzzle.x, muzzle.y, target, bulletDamage, shotColor, unit.kind === "gunner" ? 2 : 3);
            if (hordeRewardActive("burst")) {
              unit.hordeShotCount = (unit.hordeShotCount || 0) + 1;
              if (unit.hordeShotCount % 6 === 0) {
                const nearby = game.enemies.filter(enemy => enemy.hp > 0 && Math.hypot(enemy.x - target.x, enemy.y - target.y) <= 70).slice(0, 4);
                nearby.forEach(enemy => hit(enemy, bulletDamage * .25, "#ffbd68"));
                burst(target.x, target.y, 9, "#ffbd68");
              }
            }
            if (game.boosterFanFire) {
              const sideDamage = bulletDamage * .45;
              let sideTargets = [];
              for (let si = 0; si < game.enemies.length; si++) {
                const e = game.enemies[si];
                if (e === target) continue;
                if (Math.hypot(e.x - target.x, e.y - target.y) <= 250) {
                  sideTargets.push({ enemy: e, dist: Math.hypot(e.x - target.x, e.y - target.y) });
                }
              }
              sideTargets.sort((a, b) => a.dist - b.dist);
              if (sideTargets[0] || sideTargets[1]) {
                if (sideTargets[0] && unit.ammo > 0) { unit.ammo--; fire(muzzle.x, muzzle.y, sideTargets[0].enemy, sideDamage, shotColor, 2); }
                if (sideTargets[1] && unit.ammo > 0) { unit.ammo--; fire(muzzle.x, muzzle.y, sideTargets[1].enemy, sideDamage, shotColor, 2); }
              } else {
                const angle = Math.atan2(target.y - muzzle.y, target.x - muzzle.x);
                const dist = Math.hypot(target.x - muzzle.x, target.y - muzzle.y);
                const ax = muzzle.x + Math.cos(angle - .13) * dist;
                const ay = muzzle.y + Math.sin(angle - .13) * dist;
                const bx = muzzle.x + Math.cos(angle + .13) * dist;
                const by = muzzle.y + Math.sin(angle + .13) * dist;
                if (unit.ammo > 0) { unit.ammo--; spawnShot(muzzle.x, muzzle.y, ax, ay, .14, shotColor, 2, "bullet"); hit(target, sideDamage, shotColor); }
                if (unit.ammo > 0) { unit.ammo--; spawnShot(muzzle.x, muzzle.y, bx, by, .14, shotColor, 2, "bullet"); hit(target, sideDamage, shotColor); }
              }
            }
            heatUnitWeapon(unit, rate);
            if (unit.ammo <= 0 && !hordeRewardActive("ammo")) unit.reloadTimer = unit.reloadTime;
          }
        }
      }
      for (let i = 0; i < game.turrets.length; i++) {
        const turret = game.turrets[i];
        const cfg = CONFIG.turrets[turret.kind];
        turret.cd -= dt;
        turret.flash = Math.max(0, turret.flash - dt * 8);
        coolTurret(turret, dt);
        if (game.turretDisabledTimer > 0) continue;
        if (turret.overheated) continue;
        if (turret.cd <= 0) {
          const target = targetFrom(turret.x, turret.y, turretStat(turret, "range"));
          if (!target) continue;
          if (!spendTurretAmmo()) continue;
          const overload = game.generatorOverloadTimer > 0;
          const turretBonus = bonusActive("turret_damage_medium") ? 1.3 : bonusActive("turret_damage_standard") ? 1.15 : 1;
          const turretDamageMult = (overload ? 1.25 : 1) * turretBonus * (bonusActive("combat_damage_legendary") ? 1.6 : 1) * (hordeRewardActive("cooling") ? 1.3 : 1);
          turret.cd = turretStat(turret, "fireRate") * (overload ? .72 : 1) / (bonusActive("combat_rate_legendary") ? 1.35 : 1);
          turret.flash = 1;
          heatTurret(turret);
          if (turret.kind === "tesla") {
            for (let e = game.enemies.length - 1; e >= 0; e--) {
              const enemy = game.enemies[e];
              if (Math.hypot(enemy.x - target.x, enemy.y - target.y) <= turretStat(turret, "splash")) {
                enemy.stun = Math.max(enemy.stun, turretStat(turret, "stun"));
                const muzzle = shotOrigin(turret);
                markShotSound();
                spawnShot(muzzle.x, muzzle.y, enemy.x, enemy.y, .16, cfg.color, 5, "teslaArc");
                hit(enemy, turretStat(turret, "damage") * turretDamageMult, cfg.color);
              }
            }
            burst(target.x, target.y, 4, cfg.color);
          } else {
            const muzzle = shotOrigin(turret);
            markShotSound();
            fire(muzzle.x, muzzle.y, target, turretStat(turret, "damage") * turretDamageMult, cfg.color, 4);
          }
        }
      }
      updateLegendaryWeapons(dt);
    }
    function hasLegendary(id) {
      return ownerStash.arsenal || save.legendaryItems.indexOf(id) !== -1;
    }
    function updateLegendaryWeapons(dt) {
      if (!game.legendaryCooldowns) game.legendaryCooldowns = { north_minigun: 0, thunder_mortar: 0, rift_tesla_core: 0 };
      for (const key in game.legendaryCooldowns) game.legendaryCooldowns[key] = Math.max(0, game.legendaryCooldowns[key] - dt);
      const balance = CONFIG.legendaryWeapons;
      const fx = ensureLegendaryFx();
      if (game.turretDisabledTimer > 0) return;
      if (hasLegendary("north_minigun") && game.legendaryCooldowns.north_minigun <= 0 && !fx.minigunOverheated) {
        const p = legendaryPoint("north_minigun");
        const target = targetFrom(p.x, p.y, balance.minigun.range);
      if (target) {
          fireLegendaryMinigun(p, target);
        }
      }
      if (hasLegendary("thunder_mortar") && game.legendaryCooldowns.thunder_mortar <= 0) {
        const p = legendaryPoint("thunder_mortar");
        const target = targetFrom(p.x, p.y, balance.mortar.range);
        if (target) {
          fireLegendaryMortar(p, target);
        }
      }
      if (hasLegendary("rift_tesla_core") && game.legendaryCooldowns.rift_tesla_core <= 0) {
        const p = legendaryPoint("rift_tesla_core");
        const target = targetFrom(p.x, p.y, balance.teslaCore.range);
        if (target) {
          fireLegendaryTesla(p, target);
        }
      }
    }
    function ensureLegendaryFx() {
      if (!game.legendaryFx) game.legendaryFx = { minigunSpin: 0, minigunBarrel: 0, minigunRecoil: [0, 0], minigunFlash: [0, 0], mortarRecoil: 0, mortarFlash: 0, teslaCharge: 0, teslaFlash: 0 };
      if (!Array.isArray(game.legendaryFx.minigunRecoil)) game.legendaryFx.minigunRecoil = [0, 0];
      if (!Array.isArray(game.legendaryFx.minigunFlash)) game.legendaryFx.minigunFlash = [0, 0];
      if (!Array.isArray(game.legendaryFx.minigunFlashAngle)) game.legendaryFx.minigunFlashAngle = [0, 0];
      if (typeof game.legendaryFx.minigunAim !== "number") game.legendaryFx.minigunAim = 0;
      if (typeof game.legendaryFx.minigunAimTarget !== "number") game.legendaryFx.minigunAimTarget = 0;
      if (typeof game.legendaryFx.minigunBurst !== "number") game.legendaryFx.minigunBurst = 0;
      if (typeof game.legendaryFx.minigunHeat !== "number") game.legendaryFx.minigunHeat = 0;
      if (typeof game.legendaryFx.minigunSmoke !== "number") game.legendaryFx.minigunSmoke = 0;
      game.legendaryFx.minigunOverheated = !!game.legendaryFx.minigunOverheated;
      return game.legendaryFx;
    }
    function fireLegendaryMinigun(p, target) {
      if (!spendTurretAmmo()) return;
      const fx = ensureLegendaryFx();
      const cfg = CONFIG.legendaryWeapons.minigun;
      const overload = game.generatorOverloadTimer > 0;
      const barrel = fx.minigunBarrel % 2;
      const muzzle = muzzleWorldPoint("legendaryMinigun", barrel);
      const aimY = target.y - Math.max(8, (target.r || 18) * .35);
      const shotAngle = Math.atan2(aimY - muzzle.y, target.x - muzzle.x);
      fx.minigunBarrel = 1 - barrel;
      fx.minigunFlash[barrel] = 1;
      fx.minigunFlashAngle[barrel] = shotAngle;
      fx.minigunRecoil[barrel] = 1;
      fx.minigunBurst = 1;
      const dir = p.flip === -1 ? -1 : 1;
      fx.minigunAimTarget = clamp(Math.atan2(aimY - muzzle.y, (target.x - muzzle.x) * dir), -.18, .14);
      if (!game.boosterTurretOverload) {
        fx.minigunHeat = Math.min(cfg.overheatAt, fx.minigunHeat + cfg.heatPerShot * (overload ? CONFIG.balance.generatorOverloadHeatMult : 1));
        if (fx.minigunHeat >= cfg.overheatAt) {
          fx.minigunOverheated = true;
          fx.minigunSmoke = 1;
        }
      }
      game.legendaryCooldowns.north_minigun = cfg.rate * (overload ? .72 : 1) / (bonusActive("combat_rate_legendary") ? 1.35 : 1);
      const bossMult = target.kind === "boss" || target.kind === "megaBoss" || target.kind === "miniboss" ? cfg.bossDamageMult : 1;
      hit(target, cfg.damage * bossMult * (overload ? 1.25 : 1) * (bonusActive("combat_damage_legendary") ? 1.6 : 1) * (hordeRewardActive("cooling") ? 1.3 : 1), "#78d8ff");
      const spread = cfg.spread;
      spawnLegendaryMinigunShot(muzzle.x, muzzle.y, target.x + (Math.random() * spread - spread * .5), aimY + (Math.random() * spread - spread * .5), barrel);
      if (Math.random() < .45 && spendTurretAmmo()) spawnLegendaryMinigunShot(muzzle.x - 10 * dir, muzzle.y + (Math.random() * 5 - 2.5), target.x + (Math.random() * spread - spread * .5), aimY + (Math.random() * spread - spread * .5), barrel, true);
      burst(muzzle.x + 4, muzzle.y, 2, "#78d8ff");
      markShotSound();
    }
    function fireLegendaryMortar(p, target) {
      if (!spendTurretAmmo()) return;
      const fx = ensureLegendaryFx();
      const cfg = CONFIG.legendaryWeapons.mortar;
      const overload = game.generatorOverloadTimer > 0;
      fx.mortarRecoil = 1;
      fx.mortarFlash = 1;
      game.legendaryCooldowns.thunder_mortar = cfg.rate * (overload ? .72 : 1) / (bonusActive("combat_rate_legendary") ? 1.35 : 1);
      if (!game.legendaryShells) game.legendaryShells = [];
      const muzzle = muzzleWorldPoint("legendaryMortar", 0);
      const scatter = cfg.scatter;
      const tx = target.x + (Math.random() * scatter * 2 - scatter);
      const ty = target.y - 8 + (Math.random() * scatter - scatter * .5);
      game.legendaryShells.push({
        sx: muzzle.x,
        sy: muzzle.y,
        tx,
        ty,
        x: muzzle.x,
        y: muzzle.y,
        t: 0,
        duration: cfg.duration,
        arc: Math.max(125, Math.min(220, Math.abs(target.x - p.x) * .22)),
        radius: cfg.radius,
        damage: cfg.damage * (overload ? 1.25 : 1) * (bonusActive("combat_damage_legendary") ? 1.6 : 1) * (hordeRewardActive("cooling") ? 1.3 : 1),
        bossDamageMult: cfg.bossDamageMult,
        trail: 0
      });
      burst(muzzle.x, muzzle.y, 10, "#ffcf86");
      playPrepSound(false);
    }
    function fireLegendaryTesla(p, target) {
      if (!spendTurretAmmo()) return;
      const fx = ensureLegendaryFx();
      const cfg = CONFIG.legendaryWeapons.teslaCore;
      const overload = game.generatorOverloadTimer > 0;
      fx.teslaCharge = 1;
      fx.teslaFlash = 1;
      game.legendaryCooldowns.rift_tesla_core = cfg.rate * (overload ? .72 : 1) / (bonusActive("combat_rate_legendary") ? 1.35 : 1);
      const chain = buildLegendaryTeslaChain(target);
      let last = muzzleWorldPoint("legendaryTesla", 0);
      for (let i = 0; i < chain.length; i++) {
        const enemy = chain[i];
        const point = { x: enemy.x, y: enemy.y - Math.max(20, (enemy.r || 24) * .72) };
        spawnLegendaryBolt(last.x, last.y, point.x, point.y, i);
        const mult = cfg.chainMult[Math.min(i, cfg.chainMult.length - 1)] || .5;
        const bossMult = enemy.kind === "boss" || enemy.kind === "megaBoss" || enemy.kind === "miniboss" ? cfg.bossDamageMult : 1;
        hit(enemy, cfg.damage * mult * (overload ? 1.25 : 1) * bossMult * (bonusActive("combat_damage_legendary") ? 1.6 : 1) * (hordeRewardActive("cooling") ? 1.3 : 1), "#55dfff");
        enemy.slowMult = Math.min(enemy.slowMult || 1, cfg.slowMult);
        enemy.slowTimer = Math.max(enemy.slowTimer || 0, cfg.slowTime * Math.max(.45, mult));
        last = point;
      }
      burst(target.x, target.y - 18, 5, "#55dfff");
      playPrepSound(false);
    }
    function buildLegendaryTeslaChain(first) {
      const chain = [];
      if (!first || first.hp <= 0) return chain;
      chain.push(first);
      let current = first;
      const cfg = CONFIG.legendaryWeapons.teslaCore;
      while (chain.length < cfg.maxTargets) {
        let best = null;
        let bestDist = Infinity;
        for (let i = 0; i < game.enemies.length; i++) {
          const enemy = game.enemies[i];
          if (enemy.hp <= 0 || chain.indexOf(enemy) !== -1) continue;
          const d = Math.hypot(enemy.x - current.x, enemy.y - current.y);
          if (d <= cfg.jumpRange && d < bestDist) {
            best = enemy;
            bestDist = d;
          }
        }
        if (!best) break;
        chain.push(best);
        current = best;
      }
      return chain;
    }
    function legendaryPoint(id) {
      const key = id === "north_minigun" || id === "legendaryMinigun" ? "legendaryMinigun" : id === "thunder_mortar" || id === "legendaryMortar" ? "legendaryMortar" : "legendaryTesla";
      const fallback = key === "legendaryMinigun" ? { x: 270, y: 248, r: 0, s: 1, flip: 1 } : key === "legendaryMortar" ? { x: 190, y: 236, r: 0, s: 1, flip: 1 } : { x: 324, y: 268, r: 0, s: 1, flip: 1 };
      return placement.points[key] && placement.points[key][0] ? placement.points[key][0] : fallback;
    }
    function emergencyExplosionPoint() {
      const fallback = { x: 331, y: 533, r: 0, s: 1.16, flip: 1 };
      return placement.points.emergencyExplosion && placement.points.emergencyExplosion[0] ? placement.points.emergencyExplosion[0] : fallback;
    }
    function shotOrigin(obj) {
      const p = muzzleWorldPoint(obj.kind, obj.slot || 0);
      return { x: p.x, y: p.y };
    }
    function targetFrom(x, y, range, shooter) {
      let best = null;
      for (let i = 0; i < game.enemies.length; i++) {
        const enemy = game.enemies[i];
        if (enemy.x <= x) continue;
        const distance = Math.hypot(enemy.x - x, enemy.y - y);
        const targetRadius = enemy.kind === "boss" ? enemy.r || 0 : isRaiderVehicle(enemy.kind) ? enemy.r * .55 : 0;
        if (distance > range + targetRadius) continue;
        if (!best) { best = enemy; continue; }
        if (game.commandMode === "strong") {
          if (enemy.hp > best.hp) best = enemy;
        } else if (enemy.x < best.x) best = enemy;
      }
      const aerial = game.defenseAbductor;
      if (shooter && aerial && aerial.hp > 0 && ["entry", "circle", "dive", "grab"].includes(aerial.phase) && aerial.x > -80 && aerial.x < CONFIG.width + 80 && Math.hypot(aerial.x - x, aerial.y - y) <= range + aerial.r) {
        if (!best || game.commandMode === "strong" || (aerial.captured ? shooter.id % 3 !== 1 : shooter.id % 2 === 0)) return aerial;
      }
      return best;
    }
    function fire(x, y, target, dmg, color, width) {
      spawnShot(x, y, target.x, target.y, .14, color, width, "bullet");
      hit(target, dmg, color);
    }
    function hit(enemy, amount, color) {
      if (!enemy || enemy.hp <= 0) return;
      if (enemy.kind === "defenseAbductor") { hitDefenseAbductor(enemy, amount); return; }
      if ((enemy.kind === "boss" || enemy.kind === "megaBoss") && enemy.weakActive > 0) {
        amount *= 1.55;
        color = "#ffcf86";
      }
      enemy.hp -= amount;
      enemy.flash = .16;
      if (isRaiderVehicle(enemy.kind) && Math.random() < .24) {
        burst(enemy.x - Math.random() * 22, enemy.y - 12, 2, "#e6ad72");
        playVehicleTone("impact");
      }
      if (game.boosterAcidRounds && enemy.stun <= 0) {
        enemy.slowTimer = Math.max(enemy.slowTimer, 1.5);
        enemy.slowMult = Math.min(enemy.slowMult, .20);
        enemy.acidFlash = 1.0;
      }
      if (enemy.hp <= 0) {
        killEnemy(enemy);
      } else {
        const textChance = game.hordeActive ? .78 : .42;
        if (Math.random() > textChance || enemy.kind === "boss" || enemy.kind === "megaBoss") spawnText(enemy.x, enemy.y - enemy.r - 12, String(Math.round(amount)), color, .58);
      }
    }
    function killEnemy(enemy) {
      const index = game.enemies.indexOf(enemy);
      if (index === -1) return;
      const isMega = enemy.kind === "megaBoss";
      if (isRaiderVehicle(enemy.kind)) spawnRaiderVehicleWreck(enemy);
      if (!isMega) {
        const moneyMult = game.boosterDoubleMoney ? 2 : 1;
        const bonusMoney = bonusKillMoneyMultiplier();
        const enemyReward = Number.isFinite(Number(enemy.reward)) ? Number(enemy.reward) : CONFIG.enemies[enemy.kind].reward;
        const baseCashReward = Math.max(1, Math.round(enemyReward * CONFIG.killCashMultiplier));
        const cashReward = Math.max(1, Math.round(baseCashReward * bonusMoney * moneyMult));
        game.scrap += cashReward;
        game.runScrapEarned += cashReward;
        save.metal += Math.max(1, Math.round(enemyReward * .08 * moneyMult));
        spawnText(enemy.x, enemy.y - enemy.r - 18, "+" + cashReward + "$", "#ffcf86", .9);
        game.kills++;
        game.runKills++;
        save.totalKills = (save.totalKills || 0) + 1;
        game.combo = game.comboTimer > 0 ? game.combo + 1 : 1;
        game.comboTimer = 2.5;
        game.bestCombo = Math.max(game.bestCombo, game.combo);
        if (game.hordeActive || enemy.hordeEnemy) game.hordeKills++;
        else if (!enemy.convoyPassenger) game.cleared++;
        if (game.kills === 1) achievement("Первая кровь");
      }
      if (enemy.kind === "megaBoss") completeMegaBoss(enemy);
      if (!hasAnimatedCorpse(enemy.kind)) burst(enemy.x, enemy.y, enemy.kind === "megaBoss" ? 120 : enemy.kind === "boss" ? 80 : enemy.kind === "miniboss" ? 56 : enemy.kind === "tank" ? 34 : 18, "#ff594a");
      game.shake = Math.max(game.shake, enemy.kind === "megaBoss" ? 2.4 : enemy.kind === "boss" ? 1.5 : enemy.kind === "tank" ? 1 : .45);
      if (hasAnimatedCorpse(enemy.kind)) spawnEnemyCorpse(enemy);
      removeEnemyAt(index);
      if (enemy.kind === "raiderBuggy" && enemy.x > CONFIG.defenseHitX + 180) {
        const nearby = game.enemies.filter(other => other !== enemy && other.hp > 0 && Math.hypot(other.x - enemy.x, other.y - enemy.y) < 105).slice(0, 8);
        nearby.forEach(other => hit(other, enemy.maxHp * .18, "#ffae5b"));
      }
      markUiDirty();
    }
    function destroyRaiderVehicle(enemy) {
      const index = game.enemies.indexOf(enemy);
      if (index < 0) return;
      spawnRaiderVehicleWreck(enemy);
      if (!enemy.hordeEnemy) game.cleared++;
      removeEnemyAt(index);
      markUiDirty();
    }
    function spawnRaiderVehicleWreck(enemy) {
      const size = enemy.r || 45;
      const kamikaze = enemy.kind === "raiderBuggy";
      const heavy = enemy.kind === "raiderRam";
      const fragments = [];
      const count = heavy ? 13 : kamikaze ? 10 : 8;
      for (let i = 0; i < count; i++) {
        fragments.push({
          x: enemy.x + (Math.random() - .5) * size,
          y: enemy.y - Math.random() * 20,
          vx: (Math.random() - .5) * (kamikaze ? 260 : 170),
          vy: -70 - Math.random() * (heavy ? 180 : 135),
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - .5) * 9,
          wheel: i < 2,
          size: i < 2 ? 8 : 3 + Math.random() * 7
        });
      }
      game.corpses.push({ kind: enemy.kind, vehicle: true, x: enemy.x, y: enemy.y,
        t: 0, duration: 1.3, hold: 3.5, r: size, fragments });
      while (game.corpses.length > (game.hordeActive ? 14 : 22)) game.corpses.shift();
      game.explosionSprites.push({ x: enemy.x, y: enemy.y - 18, r: 0, t: .5, max: .5, s: kamikaze ? 1.28 : heavy ? 1.12 : .9 });
      if (game.explosionSprites.length > 12) game.explosionSprites.shift();
      burst(enemy.x, enemy.y - 15, kamikaze ? 44 : heavy ? 32 : 25, kamikaze ? "#ffb34d" : "#d97942");
      burst(enemy.x, enemy.y - 10, heavy ? 18 : 10, "#484444");
      game.shake = Math.max(game.shake, kamikaze ? 1.8 : heavy ? 1.2 : .8);
      playOneShot("explosionBig", kamikaze ? .42 : .31, 0);
    }
    function hasAnimatedCorpse(kind) {
      return kind === "runner" || kind === "raider" || kind === "tank" || kind === "miniboss" || kind === "boss" || kind === "megaBoss";
    }
    function spawnEnemyCorpse(enemy) {
      game.corpses.push({
        kind: enemy.kind,
        x: enemy.x,
        y: enemy.y,
        t: 0,
        duration: 1.65,
        hold: 2.4
      });
      const corpseLimit = game.hordeActive ? 14 : 22;
      while (game.corpses.length > corpseLimit) game.corpses.shift();
    }
    function removeEnemyAt(index) {
      game.enemies.splice(index, 1);
    }
    function checkWaveEnd() {
      if (game.defenseAbductor) return;
      if (game.spawned < game.target || game.cleared < game.target || game.enemies.length > 0) return;
      const reward = waveReward(game.wave);
      const moneyMult = game.boosterDoubleMoney ? 2 : 1;
      game.scrap += reward * moneyMult;
      game.runScrapEarned += reward * moneyMult;
      save.metal += Math.round(reward * .12 * moneyMult);
      if (game.wave >= 5) achievement("Волна 5");
      if (localWave(game.wave) >= CONFIG.maxWave) {
        completeOnslaught();
        return;
      }
      game.wave++;
      if (localWave(game.wave) === CONFIG.maxWave) {
        const bossPrepBonus = Math.round((150 + onslaughtPower(game.wave) * 20) * dayProgression(game.wave).waveReward);
        game.scrap += bossPrepBonus * moneyMult;
        game.runScrapEarned += bossPrepBonus * moneyMult;
        spawnText(CONFIG.baseVisual.x + 230, CONFIG.roadY - 260, t("combat.prep_plus", { value: bossPrepBonus * moneyMult }), "#ffcf86", 1.25);
      }
      game.kills = 0;
      game.cleared = 0;
      game.spawned = 0;
      game.target = waveTarget(game.wave);
      game.spawnTimer = 0;
      beginWavePrep(localWave(game.wave) === CONFIG.maxWave ? 5 : 4);
      rollSpecialEventAfterWave(game.wave);
      game.hp = Math.min(game.maxHp, game.hp + 70);
      showBanner("");
      markUiDirty();
      if (game.vehicleIntroPending && !save.raiderIntroSeen) showRaiderVehicleIntro();
      writeRunSave();
      saveGame();
    }
    function completeOnslaught() {
      finishDefenseAbduction(game.defenseAbductor);
      game.over = true;
      game.win = true;
      save.wins++;
      const bonus = Math.round((180 + onslaughtPower(game.wave) * 45) * dayProgression(game.wave).waveReward);
      save.metal += bonus;
      game.scrap += Math.round(bonus * .22);
      game.runScrapEarned += Math.round(bonus * .22);
      achievement("Победа");
      const meta = grantRunMetaRewards(true);
      game.runFinalized = true;
      updateBestProgressRecords(game.wave);
      const day = onslaughtNumber(game.wave);
      unlockStoryForOnslaught(day);
      unlockStoryScenesForDay(day);
      writeRunSave();
      saveGame();
      updateLocalProgressRecords("onslaught_complete");
      updateStartMenu();
      showOnslaughtCompleteModal();
    }
    function showOnslaughtCompleteModal() {
      adGate.skipNextDayInterstitial = false;
      ui.modal.dataset.mode = "onslaught";
      ui.endTitle.textContent = t("end.onslaught_reflected", { day: onslaughtNumber(game.wave) });
      ui.endText.textContent = t("end.onslaught_text", { money: save.metal });
      renderRunStats(game.lastMetaReward);
      document.getElementById("restart").textContent = t("menu.next_onslaught");
      if (ui.toMenu) ui.toMenu.textContent = t("menu.upgrade_modules");
      updateEndAdButtons();
      ui.modal.style.display = "grid";
    }
    function endRun(win) {
      if (game.hordeActive) {
        failHordeMode();
        return;
      }
      game.over = true;
      game.win = win;
      yandexPlatform.gameplay(false);
      pauseAllAudio();
      writeRunSave();
      if (!win && canReviveNow()) {
        showDefeatReviveScreen();
        return;
      }
      finalizeRun(win);
      showFinalRunScreen(win);
    }
    function finishCurrentRun() {
      if (!game.started || game.inMenu || game.over) return;
      // This is a pause-and-save action, NOT a defeat or a finalized run.
      // Keep the current wave, cash, units and upgrades available via CONTINUE.
      if (game.hordeActive) endHordeMode(false);
      updateBestProgressRecords(game.wave);
      writeRunSave();
      showStartMenu();
      setPauseButtonText();
      markUiDirty();
    }
    function finalizePendingRun(winFallback) {
      if (!game.over || game.runFinalized) return false;
      finalizeRun(game.win || !!winFallback);
      return true;
    }
    function finalizeRun(win) {
      if (game.runFinalized) return game.lastMetaReward;
      game.runFinalized = true;
      if (win) {
        save.wins++;
        save.metal += 180;
        achievement("Победа");
      } else {
        save.losses++;
        save.metal += Math.max(10, game.wave * 8);
      }
      const meta = grantRunMetaRewards(win);
      updateBestProgressRecords(game.wave);
      if (win) {
        writeRunSave();
      } else {
        save.runSave = null;
      }
      saveGame();
      updateLocalProgressRecords(win ? "run_complete" : "game_over");
      updateStartMenu();
      return meta;
    }
    function showDefeatReviveScreen() {
      ui.modal.dataset.mode = "revive";
      ui.endTitle.textContent = t("end.base_critical");
      ui.endText.textContent = t("end.revive_text");
      renderRunStats(null);
      document.getElementById("restart").textContent = t("menu.finish_run");
      if (ui.toMenu) ui.toMenu.textContent = t("menu.to_menu");
      updateEndAdButtons();
      ui.modal.style.display = "grid";
    }
    function showFinalRunScreen(win) {
      ui.modal.dataset.mode = "final";
      const meta = game.lastMetaReward || finalizeRun(win);
      ui.endTitle.textContent = win ? t("end.sector_held") : t("end.base_destroyed");
      ui.endText.textContent = win
        ? t("end.win_text", { wins: save.wins, money: save.metal })
        : t("end.lose_text", { wave: game.wave, losses: save.losses, money: save.metal });
      renderRunStats(meta);
      document.getElementById("restart").textContent = t("menu.new_run");
      if (ui.toMenu) ui.toMenu.textContent = win ? t("menu.upgrade_modules") : t("menu.to_menu");
      updateEndAdButtons();
      ui.modal.style.display = "grid";
    }
    // Permanent module income is awarded once at the end of each 10-wave day.
    // A defeat grants a smaller consolation prize, but never duplicates a completed day.
    function moduleDayReward(day) {
      const n = Math.max(1, Math.floor(Number(day) || 1));
      return n <= 5 ? 8 + n * 4 : Math.min(38, 30 + Math.min(4, n - 6) * 2);
    }
    function grantRunMetaRewards(win) {
      if (game.lastMetaReward) return game.lastMetaReward;
      const day = onslaughtNumber(game.wave);
      const progress = Math.max(1, localWave(game.wave));
      const completed = Math.max(0, Math.floor(Number(save.lastModuleRewardDay) || 0));
      let parts = 0;
      if (win) {
        // This also protects against replays from a saved completion screen.
        if (day > completed) {
          parts = addModuleParts(moduleDayReward(day));
          save.lastModuleRewardDay = day;
        }
      } else if (day > completed) {
        // Only one consolation payout per day, and less than successful completion.
        const attempted = Math.max(0, Math.floor(Number(save.lastModuleConsolationDay) || 0));
        if (day > attempted) {
          const rate = .20 + Math.min(1, (progress - 1) / 9) * .15;
          parts = addModuleParts(Math.max(2, Math.floor(moduleDayReward(day) * rate)));
          save.lastModuleConsolationDay = day;
        }
      }
      game.lastMetaReward = { parts };
      return game.lastMetaReward;
    }
    function renderRunStats(meta) {
      if (!ui.runStats) return;
      const rewards = meta || game.lastMetaReward;
      const displayedRewards = rewards && game.rewardDoubled
        ? { parts: rewards.parts * 2 }
        : rewards;
      const rewardText = displayedRewards
        ? (displayedRewards.parts ? displayedRewards.parts + " " + t("resources.parts").toLowerCase() : "0 " + t("resources.parts").toLowerCase()) + (game.rewardDoubled ? " x2" : "")
        : t("resources.after_finish");
      ui.runStats.innerHTML =
        "<div>" + t("stats.day") + "<span>" + onslaughtNumber(game.wave) + "</span></div>" +
        "<div>" + t("stats.wave") + "<span>" + localWave(game.wave) + "/10</span></div>" +
        "<div>" + t("stats.kills") + "<span>" + game.runKills + "</span></div>" +
        "<div>" + t("stats.resources") + "<span>" + Math.round(game.runScrapEarned) + "</span></div>" +
        "<div>" + t("stats.best_combo") + "<span>x" + Math.max(1, game.bestCombo) + "</span></div>" +
        "<div>" + t("stats.time") + "<span>" + formatRunTime(game.time) + "</span></div>" +
        "<div>" + t("resources.reward") + "<span>" + rewardText + "</span></div>" +
        "<div>" + t("stats.revive") + "<span>" + (game.reviveUsed ? t("stats.used") : t("stats.available")) + "</span></div>";
    }
    function formatRunTime(seconds) {
      const total = Math.max(0, Math.floor(seconds || 0));
      const minutes = Math.floor(total / 60);
      return minutes + ":" + String(total % 60).padStart(2, "0");
    }
    function updateEndAdButtons() {
      const showStorySignal = !!(ui.modal && ui.modal.dataset.mode === "onslaught");
      const hasNewStorySignal = showStorySignal && hasNewResultStory();
      const day = onslaughtNumber(game.wave);
      if (ui.reviveAdBtn) ui.reviveAdBtn.style.display = canReviveNow() ? "inline-block" : "none";
      if (ui.reviveStockBtn) {
        if (canUseReviveStock()) {
          const stock = save.reviveStock || 0;
          ui.reviveStockBtn.style.display = "inline-block";
          const small = ui.reviveStockBtn.querySelector("small");
          if (small) small.textContent = t("ads.revive_stock_desc", { stock: stock });
        } else {
          ui.reviveStockBtn.style.display = "none";
        }
      }
      if (ui.doubleRewardAdBtn) {
        const rewards = resultBundleRewards(day);
        const labels = [];
        if (rewards.modules) labels.push(t("ads.result_modules"));
        if (rewards.ammo) labels.push(t("ads.result_ammo", { value: rewards.ammo }));
        if (rewards.reserve) labels.push(t("ads.result_reserve", { value: rewards.reserve }));
        ui.doubleRewardAdBtn.style.display = labels.length ? "inline-block" : "none";
        ui.doubleRewardAdBtn.querySelector("span").textContent = t("ads.result_bundle");
        ui.doubleRewardAdBtn.querySelector("small").textContent = t("ads.result_bundle_desc", { rewards: labels.join(" · ") });
      }
      if (ui.storySignalBtn) {
        ui.storySignalBtn.style.display = showStorySignal ? "inline-block" : "none";
        ui.storySignalBtn.textContent = hasNewStorySignal ? t("menu.signal_intercept_new") : t("menu.signal_intercept");
      }
      if (ui.resultRewardActions) {
        ui.resultRewardActions.style.display = canClaimResultBundle() || showStorySignal ? "grid" : "none";
        ui.resultRewardActions.classList.toggle("has-story", showStorySignal);
      }
      setAdButtonsDisabled(adGate.busy || game.adActive);
    }
    function canReviveNow() {
      return game.over && !game.win && !game.reviveUsed && !game.runFinalized;
    }
    function executeRevive() {
      game.reviveUsed = true;
      game.over = false;
      game.paused = false;
      game.hp = Math.max(game.hp, Math.round(game.maxHp * .5));
      game.barbedHp = Math.max(game.barbedHp, Math.round(game.barbedMaxHp * .45));
      game.barbedBroken = game.barbedHp <= 0;
      game.shieldTimer = 3;
      game.prepTimer = Math.max(game.prepTimer, .8);
      clearEnemiesNearBase();
      normalizeWaveAfterRevive();
      ui.modal.style.display = "none";
      document.getElementById("restart").textContent = t("menu.new_run");
      showBanner(t("combat.second_chance"), 2.2);
      yandexPlatform.gameplay(true);
      updateAudioState();
      writeRunSave();
    }
    function watchReviveAd() {
      if (!canReviveNow()) return;
      watchRewardedAd(() => {
        executeRevive();
      }, t("ads.unavailable"));
    }
    function canUseReviveStock() {
      return game.over && !game.win && !game.runFinalized && (save.reviveStock || 0) > 0;
    }
    function useReviveStock() {
      if (!canUseReviveStock()) return;
      save.reviveStock = Math.max(0, (save.reviveStock || 1)) - 1;
      saveGame();
      executeRevive();
    }
    function clearEnemiesNearBase() {
      for (let i = game.enemies.length - 1; i >= 0; i--) {
        if (game.enemies[i].x <= CONFIG.defenseHitX + 260) {
          if (!game.enemies[i].hordeEnemy && game.enemies[i].kind !== "megaBoss") game.cleared = Math.min(game.target, game.cleared + 1);
          burst(game.enemies[i].x, game.enemies[i].y, 18, "#9fd0ff");
          removeEnemyAt(i);
        }
      }
    }
    function normalizeWaveAfterRevive() {
      game.over = false;
      game.win = false;
      game.paused = false;
      game.inMenu = false;
      game.started = true;
      game.adActive = false;
      game.spawnTimer = Number.isFinite(game.spawnTimer) ? Math.min(game.spawnTimer, .35) : .35;
      game.prepTimer = Math.max(0, game.prepTimer || 0);
      if (game.target < 1) game.target = waveTarget(game.wave);
      if (game.enemies.length <= 0 && game.spawned >= game.target && game.cleared < game.target) game.cleared = game.target;
      if (game.enemies.length > 0 && game.spawned >= game.target && game.cleared + game.enemies.length < game.target) game.cleared = Math.max(0, game.target - game.enemies.length);
      markUiDirty();
      updateHud();
    }
    function resultBundleRewards(day) {
      const eligible = game.over && game.runFinalized && !!game.lastMetaReward;
      return {
        modules: eligible && !game.rewardDoubled && Number(game.lastMetaReward.parts) > 0,
        ammo: eligible && game.win && !game.adBonusClaims["day" + day] ? adAmmoAmount(.07) : 0,
        reserve: eligible && !game.adBonusClaims["cash" + day] ? Math.min(110, 28 + day * 4) : 0
      };
    }
    function canClaimResultBundle() {
      const rewards = resultBundleRewards(onslaughtNumber(game.wave));
      return !!(rewards.modules || rewards.ammo || rewards.reserve);
    }
    function watchDoubleRewardAd() {
      if (!canClaimResultBundle()) return;
      watchRewardedAd(() => {
        const day = onslaughtNumber(game.wave);
        const rewards = resultBundleRewards(day);
        if (rewards.modules) {
          addModuleParts(game.lastMetaReward.parts);
          game.rewardDoubled = true;
        }
        if (rewards.ammo) {
          game.ammoReserve += rewards.ammo;
          game.adBonusClaims["day" + day] = true;
        }
        if (rewards.reserve) {
          save.metal += rewards.reserve;
          game.adBonusClaims["cash" + day] = true;
        }
        showBanner("");
        updateEndAdButtons();
        renderRunStats(game.lastMetaReward);
        if (game.win) {
          // Rewarded ad counts as the ad for this results-to-next-day transition.
          adGate.skipNextDayInterstitial = true;
          writeRunSave();
        }
      }, t("ads.double_unavailable"));
    }
    function unlockStoryForOnslaught(day) {
      save.storyUnlocked = Math.max(save.storyUnlocked || 0, day);
    }
    function updateEffects(dt) {
      updateLegendaryFx(dt);
      updateLegendaryShells(dt);
      updateLegendaryBolts(dt);
      for (let i = game.airstrikeRuns.length - 1; i >= 0; i--) {
        const run = game.airstrikeRuns[i];
        run.t += dt;
        run.shake += dt;
        if (run.shake >= .12) {
          run.shake = 0;
          game.shake = Math.max(game.shake, .18);
        }
        if (run.bombIndex < run.bombCount && run.t >= run.nextBomb) {
          dropAirstrikeBomb(run);
          run.nextBomb += .22;
        }
        if (run.t >= run.duration + .25) game.airstrikeRuns.splice(i, 1);
      }
      for (let i = game.airstrikeBombs.length - 1; i >= 0; i--) {
        const bomb = game.airstrikeBombs[i];
        bomb.t += dt;
        bomb.trail -= dt;
        const p = clamp(bomb.t / bomb.duration, 0, 1);
        const fall = p * p;
        bomb.x = bomb.sx + (bomb.tx - bomb.sx) * p;
        bomb.y = bomb.sy + (bomb.ty - bomb.sy) * fall;
        if (bomb.trail <= 0 && p < .94) {
          bomb.trail = .035;
          spawnTrailParticle(bomb.x, bomb.y, p);
        }
        if (p >= 1) {
          explodeAirstrikeBomb(bomb);
          game.airstrikeBombs.splice(i, 1);
        }
      }
      for (let i = game.airstrikeExplosions.length - 1; i >= 0; i--) {
        const e = game.airstrikeExplosions[i];
        e.t -= dt;
        if (e.t <= 0) game.airstrikeExplosions.splice(i, 1);
      }
      for (let i = game.megaProjectiles.length - 1; i >= 0; i--) {
        const p = game.megaProjectiles[i];
        p.t += dt;
        const ratio = clamp(p.t / p.duration, 0, 1);
        const point = megaSpitPoint(p, ratio);
        p.x = point.x;
        p.y = point.y;
        if (ratio >= 1) {
          impactMegaProjectile(p);
          game.megaProjectiles.splice(i, 1);
        }
      }
      for (let i = game.grenadeProjectiles.length - 1; i >= 0; i--) {
        const g = game.grenadeProjectiles[i];
        g.t += dt;
        g.trail -= dt;
        const p = clamp(g.t / g.duration, 0, 1);
        const ease = 1 - Math.pow(1 - p, 2);
        g.x = g.sx + (g.tx - g.sx) * ease;
        g.y = g.sy + (g.ty - g.sy) * ease - Math.sin(p * Math.PI) * g.arc;
        if (g.trail <= 0 && p < .95) {
          g.trail = .03;
          spawnTrailParticle(g.x, g.y, p);
        }
        if (p >= 1) {
          if (g.cassetteCluster) armLandedCassette(g.tx, g.ty);
          else armLandedGrenade(g.tx, g.ty, g.cassette, g.tutorialComplete);
          game.grenadeProjectiles.splice(i, 1);
        }
      }
      for (let i = game.explosionSprites.length - 1; i >= 0; i--) {
        const e = game.explosionSprites[i];
        e.t -= dt;
        if (e.t <= 0) game.explosionSprites.splice(i, 1);
      }
      for (let i = game.decoyProjectiles.length - 1; i >= 0; i--) {
        const d = game.decoyProjectiles[i];
        d.t += dt;
        d.trail -= dt;
        const p = clamp(d.t / d.duration, 0, 1);
        const ease = 1 - Math.pow(1 - p, 2);
        d.x = d.sx + (d.tx - d.sx) * ease;
        d.y = d.sy + (d.ty - d.sy) * ease - Math.sin(p * Math.PI) * d.arc;
        if (d.trail <= 0 && p < .96) {
          d.trail = .035;
          spawnTrailParticle(d.x, d.y, p);
        }
        if (p >= 1) {
          createActiveDecoy(d.tx, d.ty);
          game.decoyProjectiles.splice(i, 1);
        }
      }
      for (let i = game.grenades.length - 1; i >= 0; i--) {
        const grenade = game.grenades[i];
        grenade.t -= dt;
        grenade.landed = Math.max(0, (grenade.landed || 0) - dt);
        if (grenade.t <= 0) {
          explodeGrenade(grenade);
          game.grenades.splice(i, 1);
        }
      }
      for (let i = game.airstrikes.length - 1; i >= 0; i--) {
        const strike = game.airstrikes[i];
        strike.t -= dt;
        if (strike.t <= 0) {
          explodeAirstrike(strike);
          game.airstrikes.splice(i, 1);
        }
      }
      for (let i = game.decoys.length - 1; i >= 0; i--) {
        const decoy = game.decoys[i];
        decoy.t -= dt;
        decoy.landed = Math.max(0, (decoy.landed || 0) - dt);
        if (decoy.t <= 0 || decoy.hp <= 0) game.decoys.splice(i, 1);
      }
      for (let i = game.shots.length - 1; i >= 0; i--) {
        const shot = game.shots[i];
        shot.life -= dt;
        if (shot.life <= 0) {
          game.shotPool.push(shot);
          game.shots.splice(i, 1);
        }
      }
      for (let i = game.particles.length - 1; i >= 0; i--) {
        const p = game.particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 220 * dt;
        if (p.life <= 0) {
          game.particlePool.push(p);
          game.particles.splice(i, 1);
        }
      }
      for (let i = game.texts.length - 1; i >= 0; i--) {
        const text = game.texts[i];
        text.life -= dt;
        text.y -= 36 * dt;
        if (text.life <= 0) {
          game.textPool.push(text);
          game.texts.splice(i, 1);
        }
      }
      for (let i = game.corpses.length - 1; i >= 0; i--) {
        const corpse = game.corpses[i];
        corpse.t += dt;
        if (corpse.vehicle && corpse.fragments) {
          corpse.smokeTimer = (corpse.smokeTimer || 0) - dt;
          if (corpse.smokeTimer <= 0 && corpse.t < corpse.duration + 1.8) {
            corpse.smokeTimer = .18;
            burst(corpse.x + (Math.random() - .5) * corpse.r, corpse.y - 20, 2, "#3e3a37");
          }
          for (const fragment of corpse.fragments) {
            if (fragment.y >= corpse.y + 22) continue;
            fragment.x += fragment.vx * dt;
            fragment.y += fragment.vy * dt;
            fragment.vy += 360 * dt;
            fragment.vx *= Math.max(0, 1 - dt * 1.5);
            fragment.angle += fragment.spin * dt;
            if (fragment.y >= corpse.y + 22) { fragment.y = corpse.y + 22; fragment.vx = 0; }
          }
        }
        if (corpse.t >= corpse.duration + corpse.hold) game.corpses.splice(i, 1);
      }
    }
    function spawnShot(x, y, tx, ty, life, color, width, kind) {
      const shot = game.shotPool.pop() || {};
      shot.x = x; shot.y = y; shot.tx = tx; shot.ty = ty; shot.life = life; shot.max = life; shot.color = color; shot.width = width; shot.kind = kind || ""; shot.spark = Math.random();
      game.shots.push(shot);
    }
    function spawnLegendaryMinigunShot(x, y, tx, ty, barrel, secondary) {
      const shot = game.shotPool.pop() || {};
      shot.x = x;
      shot.y = y;
      shot.tx = tx;
      shot.ty = ty;
      const angle = Math.atan2(ty - y, tx - x);
      const startOffset = secondary ? 14 : 22;
      shot.x += Math.cos(angle) * startOffset;
      shot.y += Math.sin(angle) * startOffset;
      const distance = Math.hypot(tx - shot.x, ty - shot.y);
      shot.life = clamp(distance / (secondary ? 2300 : 2000), .12, .4);
      shot.max = shot.life;
      shot.color = secondary ? "rgba(94,205,255,.58)" : "#78d8ff";
      shot.width = secondary ? 1.4 : 2.8;
      shot.kind = "legendaryMinigun";
      shot.barrel = barrel || 0;
      shot.spark = Math.random();
      game.shots.push(shot);
    }
    function updateLegendaryFx(dt) {
      const fx = ensureLegendaryFx();
      const minigunCfg = CONFIG.legendaryWeapons.minigun;
      const minigunActive = hasLegendary("north_minigun") && !fx.minigunOverheated && game.turretDisabledTimer <= 0;
      fx.minigunSpin += dt * (minigunActive ? 4.8 : fx.minigunOverheated ? .45 : 1.2);
      fx.minigunAim += (fx.minigunAimTarget - fx.minigunAim) * Math.min(1, dt * 9);
      fx.minigunAimTarget *= Math.max(0, 1 - dt * 1.6);
      fx.minigunBurst = Math.max(0, fx.minigunBurst - dt * 5.5);
      const genMult = 1 + moduleLevel("generator") * .05;
      const coolRate = (fx.minigunOverheated ? minigunCfg.overheatCool : minigunCfg.heatCool) * genMult * (hordeRewardActive("cooling") ? 1.35 : 1);
      fx.minigunHeat = Math.max(0, fx.minigunHeat - dt * coolRate);
      if (fx.minigunOverheated && fx.minigunHeat <= minigunCfg.resumeAt) fx.minigunOverheated = false;
      fx.minigunSmoke = Math.max(0, fx.minigunSmoke - dt * (fx.minigunOverheated ? .55 : 1.8));
      fx.minigunRecoil[0] = Math.max(0, fx.minigunRecoil[0] - dt * 9);
      fx.minigunRecoil[1] = Math.max(0, fx.minigunRecoil[1] - dt * 9);
      fx.minigunFlash[0] = Math.max(0, fx.minigunFlash[0] - dt * 12);
      fx.minigunFlash[1] = Math.max(0, fx.minigunFlash[1] - dt * 12);
      fx.mortarRecoil = Math.max(0, fx.mortarRecoil - dt * 3.8);
      fx.mortarFlash = Math.max(0, fx.mortarFlash - dt * 5.2);
      fx.teslaCharge = Math.max(0, fx.teslaCharge - dt * 2.4);
      fx.teslaFlash = Math.max(0, fx.teslaFlash - dt * 4.8);
    }
    function updateLegendaryShells(dt) {
      if (!game.legendaryShells) game.legendaryShells = [];
      for (let i = game.legendaryShells.length - 1; i >= 0; i--) {
        const shell = game.legendaryShells[i];
        const prevX = shell.x;
        const prevY = shell.y;
        shell.t += dt;
        shell.trail -= dt;
        const p = clamp(shell.t / shell.duration, 0, 1);
        const ease = 1 - Math.pow(1 - p, 2);
        shell.x = shell.sx + (shell.tx - shell.sx) * ease;
        shell.y = shell.sy + (shell.ty - shell.sy) * ease - Math.sin(p * Math.PI) * shell.arc;
        if (typeof prevX === "number" && typeof prevY === "number") shell.angle = Math.atan2(shell.y - prevY, shell.x - prevX);
        if (shell.trail <= 0 && p < .94) {
          shell.trail = .035;
          spawnTrailParticle(shell.x, shell.y, p);
        }
        if (p >= 1) {
          for (let e = game.enemies.length - 1; e >= 0; e--) {
            const enemy = game.enemies[e];
            const dist = Math.hypot((enemy.x - shell.tx) * .82, enemy.y - shell.ty);
            if (dist <= shell.radius) {
              const falloff = clamp(1 - dist / shell.radius, 0, 1);
              const splash = .38 + falloff * .62;
              const bossMult = enemy.kind === "boss" || enemy.kind === "megaBoss" || enemy.kind === "miniboss" ? shell.bossDamageMult || .5 : 1;
              hit(enemy, shell.damage * splash * bossMult, "#ffb35c");
            }
          }
          burst(shell.tx, shell.ty, 44, "#ffb35c");
          playOneShot("explosionBig", .24, 0);
          game.legendaryShells.splice(i, 1);
        }
      }
    }
    function updateLegendaryBolts(dt) {
      if (!game.legendaryBolts) game.legendaryBolts = [];
      for (let i = game.legendaryBolts.length - 1; i >= 0; i--) {
        const bolt = game.legendaryBolts[i];
        bolt.life -= dt;
        if (bolt.life <= 0) game.legendaryBolts.splice(i, 1);
      }
    }
    function spawnLegendaryBolt(x1, y1, x2, y2, chainIndex) {
      if (!game.legendaryBolts) game.legendaryBolts = [];
      while (game.legendaryBolts.length > 9) game.legendaryBolts.shift();
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = dx / len;
      const ny = dy / len;
      const px = -ny;
      const py = nx;
      const steps = Math.max(7, Math.min(14, Math.round(len / 34)));
      const points = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const jag = (Math.random() - .5) * (chainIndex ? 18 : 28) * Math.sin(t * Math.PI);
        points.push({ x: x1 + dx * t + px * jag, y: y1 + dy * t + py * jag });
      }
      const branches = [];
      for (let i = 2; i < steps - 1; i += 2 + Math.floor(Math.random() * 2)) {
        if (Math.random() < .38) continue;
        const base = points[i];
        const side = Math.random() < .5 ? -1 : 1;
        const branchLen = 18 + Math.random() * 32;
        branches.push([
          base,
          { x: base.x + px * side * branchLen + nx * branchLen * .28, y: base.y + py * side * branchLen + ny * branchLen * .28 },
          { x: base.x + px * side * branchLen * 1.38 + nx * branchLen * .56, y: base.y + py * side * branchLen * 1.38 + ny * branchLen * .56 }
        ]);
      }
      game.legendaryBolts.push({ points, branches, life: .20, max: .20, chainIndex: chainIndex || 0 });
      game.shake = Math.max(game.shake, chainIndex ? .06 : .16);
    }
    function burst(x, y, count, color) {
      const limit = Math.max(0, CONFIG.maxParticles - game.particles.length);
      const amount = Math.min(count, limit);
      for (let i = 0; i < amount; i++) {
        const p = game.particlePool.pop() || {};
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 190;
        p.x = x; p.y = y; p.vx = Math.cos(angle) * speed; p.vy = Math.sin(angle) * speed - 30;
        p.life = .28 + Math.random() * .5; p.max = .72; p.r = 2 + Math.random() * 5; p.color = color;
        game.particles.push(p);
      }
    }
    function spawnTrailParticle(x, y, progress) {
      const limit = Math.max(0, CONFIG.maxParticles - game.particles.length);
      if (limit <= 0) return;
      const p = game.particlePool.pop() || {};
      p.x = x - 12 + Math.random() * 24;
      p.y = y + 6 + Math.random() * 12;
      p.vx = -26 - Math.random() * 45;
      p.vy = 16 + Math.random() * 34 + progress * 18;
      p.life = .34 + Math.random() * .18;
      p.max = p.life;
      p.r = 2 + Math.random() * 4;
      p.color = Math.random() > .28 ? "rgba(170,150,118,.9)" : "#ffcf86";
      game.particles.push(p);
    }
    function spawnText(x, y, value, color, life) {
      if (game.texts.length > 44) {
        const old = game.texts.shift();
        if (old) game.textPool.push(old);
      }
      const text = game.textPool.pop() || {};
      text.x = x; text.y = y; text.t = value; text.color = color; text.life = life; text.max = life;
      game.texts.push(text);
    }
    function updateSmoke(dt) {
      for (let i = 0; i < game.smoke.length; i++) {
        const s = game.smoke[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.a += s.da * dt;
        if (s.x > CONFIG.width + 80 || s.a <= .03) resetSmoke(s);
      }
    }
    function resetSmoke(s) {
      s.x = -80 + Math.random() * CONFIG.width;
      s.y = 90 + Math.random() * 250;
      s.r = 35 + Math.random() * 100;
      s.vx = 8 + Math.random() * 18;
      s.vy = -2 + Math.random() * 5;
      s.a = .04 + Math.random() * .08;
      s.da = -.002 + Math.random() * .004;
    }

    // RENDER
    function viewportWidth() {
      return Math.max(1, ui.viewport ? ui.viewport.clientWidth : document.documentElement.clientWidth || window.innerWidth || CONFIG.width);
    }
    function viewportHeight() {
      return Math.max(1, ui.viewport ? ui.viewport.clientHeight : document.documentElement.clientHeight || window.innerHeight || CONFIG.height);
    }
    function renderPixelRatio() {
      const ratio = Number(window.devicePixelRatio) || 1;
      return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
    }
    function viewportLayout() {
      const width = viewportWidth();
      const height = viewportHeight();
      const stageScale = Math.min(width / CONFIG.width, height / CONFIG.height);
      return {
        width,
        height,
        scale: stageScale,
        left: (width - CONFIG.width * stageScale) / 2,
        top: (height - CONFIG.height * stageScale) / 2
      };
    }
    function worldPixelScale(layout) {
      const stageScale = layout ? layout.scale : scale();
      return Math.max(1, renderPixelRatio() * stageScale);
    }
    function resize() {
      const layout = viewportLayout();
      const pixelScale = worldPixelScale(layout);
      const canvasWidth = Math.max(1, Math.round(CONFIG.width * pixelScale));
      const canvasHeight = Math.max(1, Math.round(CONFIG.height * pixelScale));
      if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
      }
      ctx.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      updateStageTransform(layout);
      buildBackground(pixelScale);
      positionBaseUi();
      return layout;
    }
    function scale() {
      return viewportLayout().scale;
    }
    function offsetX() {
      return viewportLayout().left;
    }
    function offsetY() {
      return viewportLayout().top;
    }
    function updateStageTransform(layout) {
      if (!ui.stage) return;
      const view = layout || viewportLayout();
      const left = view.left + "px";
      const top = view.top + "px";
      const transform = "scale(" + view.scale + ")";
      if (ui.stage.style.left !== left) ui.stage.style.left = left;
      if (ui.stage.style.top !== top) ui.stage.style.top = top;
      if (ui.stage.style.transform !== transform) ui.stage.style.transform = transform;
    }
    function stageView() {
      const rect = ui.stage ? ui.stage.getBoundingClientRect() : null;
      if (!rect || !rect.width || !rect.height) {
        const sc = scale();
        return {
          left: offsetX(),
          top: offsetY(),
          width: CONFIG.width * sc,
          height: CONFIG.height * sc,
          scaleX: sc,
          scaleY: sc
        };
      }
      return {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        scaleX: rect.width / CONFIG.width,
        scaleY: rect.height / CONFIG.height
      };
    }
    function viewState() {
      const view = stageView();
      return {
        scale: view.scaleX,
        scaleX: view.scaleX,
        scaleY: view.scaleY,
        offsetX: view.left,
        offsetY: view.top
      };
    }
    function buildBackground(requestedPixelScale) {
      const pixelScale = requestedPixelScale || worldPixelScale();
      const width = Math.max(1, Math.round(CONFIG.width * pixelScale));
      const height = Math.max(1, Math.round(CONFIG.height * pixelScale));
      if (!assetsDirty && bgCanvas.width === width && bgCanvas.height === height) return;
      if (bgCanvas.width !== width) bgCanvas.width = width;
      if (bgCanvas.height !== height) bgCanvas.height = height;
      const g = bgCtx;
      g.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.clearRect(0, 0, CONFIG.width, CONFIG.height);
      g.fillStyle = "#080909";
      g.fillRect(0, 0, CONFIG.width, CONFIG.height);

      if (images.background.complete && images.background.naturalWidth) {
        drawCover(g, images.background, 0, 0, CONFIG.width, CONFIG.height, .92);
      } else {
        drawFallbackCity(g);
      }

      g.fillStyle = "rgba(2,3,4,.34)";
      g.fillRect(0, 0, CONFIG.width, CONFIG.height);

      if (images.road.complete && images.road.naturalWidth) {
        drawRoadLayer(g);
      } else {
        drawFallbackRoad(g);
      }

      const base = CONFIG.baseVisual;
      if (images.base.complete && images.base.naturalWidth) {
        g.save();
        g.shadowColor = "rgba(0,0,0,.85)";
        g.shadowBlur = 22;
        g.drawImage(images.base, base.x, base.y, base.w, base.h);
        g.restore();
      } else {
        drawFallbackBase(g);
      }

      assetsDirty = false;
    }
    function drawCover(g, image, x, y, w, h, alpha) {
      const sourceWidth = image.naturalWidth || image.width;
      const sourceHeight = image.naturalHeight || image.height;
      const scale = Math.max(w / sourceWidth, h / sourceHeight);
      const sw = w / scale;
      const sh = h / scale;
      const sx = (sourceWidth - sw) * .5;
      const sy = (sourceHeight - sh) * .5;
      g.save();
      g.globalAlpha = alpha;
      g.drawImage(image, sx, sy, sw, sh, x, y, w, h);
      g.restore();
    }
    function drawRoadLayer(g) {
      const image = images.road;
      const sy = Math.floor(image.naturalHeight * .24);
      const sh = image.naturalHeight - sy;
      g.save();
      g.globalAlpha = .96;
      g.drawImage(image, 0, sy, image.naturalWidth, sh, 0, 300, CONFIG.width, 420);
      g.restore();
      const grd = g.createLinearGradient(0, 295, 0, 390);
      grd.addColorStop(0, "rgba(8,10,10,.88)");
      grd.addColorStop(1, "rgba(8,10,10,0)");
      g.fillStyle = grd;
      g.fillRect(0, 292, CONFIG.width, 120);
    }
    function drawFallbackCity(g) {
      g.fillStyle = "#101315"; g.fillRect(0, 0, CONFIG.width, CONFIG.height);
      for (let i = 0; i < 13; i++) {
        const x = i * 110 - 20;
        const h = 120 + (i * 47) % 190;
        g.fillStyle = i % 2 ? "#202326" : "#171a1d";
        g.globalAlpha = .62;
        g.fillRect(x, 250 - h * .42, 82, h);
      }
      g.globalAlpha = 1;
    }
    function drawFallbackRoad(g) {
      g.fillStyle = "#24201c"; g.fillRect(0, CONFIG.roadY - 54, CONFIG.width, 170);
      g.fillStyle = "#332e28"; g.fillRect(0, CONFIG.roadY - 18, CONFIG.width, 62);
      g.strokeStyle = "rgba(109,98,88,.35)";
      g.lineWidth = 2;
      for (let x = 250; x < CONFIG.width; x += 110) {
        g.beginPath(); g.moveTo(x, CONFIG.roadY + 12); g.lineTo(x + 54, CONFIG.roadY + 12); g.stroke();
      }
    }
    function drawFallbackBase(g) {
      g.fillStyle = "#111"; g.fillRect(0, 0, 560, CONFIG.height);
      g.fillStyle = "#33312c"; g.fillRect(34, 282, 260, 236);
      g.fillStyle = "#49d3ff"; g.globalAlpha = .55; g.fillRect(76, 218, 34, 72); g.globalAlpha = 1;
      g.fillStyle = "#5b5046"; g.fillRect(CONFIG.wallX - 24, 255, 52, 296);
    }
    function drawDefenseLine() {
      if (game.barbedBroken && !placement.active) return;
      if (placement.points.barbedWire.length) {
        for (let i = 0; i < placement.points.barbedWire.length; i++) drawBarbedWireProp(placement.points.barbedWire[i]);
        return;
      }
      const x = CONFIG.wallX;
      if (images.barbedWire.complete && images.barbedWire.naturalWidth) {
        drawBarbedWireProp({ x, y: CONFIG.roadY - 4, s: 1.05, r: 0, flip: 1 });
        return;
      }
      const top = CONFIG.roadY - 105;
      const bottom = CONFIG.roadY + 84;
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,.35)";
      ellipse(x - 4, CONFIG.roadY + 72, 46, 12);
      ctx.strokeStyle = "#4b4038";
      ctx.lineWidth = 8;
      line(x - 16, top + 14, x - 16, bottom);
      line(x + 17, top + 34, x + 17, bottom + 10);
      ctx.strokeStyle = "#191715";
      ctx.lineWidth = 3;
      for (let y = top + 18; y <= bottom; y += 23) {
        line(x - 44, y, x + 46, y - 8);
      }
      ctx.strokeStyle = "#b9aaa0";
      ctx.lineWidth = 2;
      for (let y = top + 12; y <= bottom + 8; y += 28) {
        ctx.beginPath();
        for (let i = 0; i <= 9; i++) {
          const px = x - 46 + i * 10;
          const py = y + Math.sin(i * 1.7) * 8;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.fillStyle = "#d3c1aa";
      for (let y = top + 14; y <= bottom; y += 18) {
        for (let i = 0; i < 7; i++) {
          const px = x - 36 + i * 13;
          ctx.beginPath();
          ctx.moveTo(px - 4, y - 4);
          ctx.lineTo(px + 4, y + 4);
          ctx.moveTo(px + 4, y - 4);
          ctx.lineTo(px - 4, y + 4);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    function drawBarbedWireProp(point) {
      if (game.barbedBroken && !placement.active) return;
      const s = point.s || 1;
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.rotate(point.r || 0);
      ctx.scale((point.flip || 1) * s, s);
      ctx.globalAlpha = game.barbedBroken ? .42 : 1;
      if (images.barbedWire.complete && images.barbedWire.naturalWidth) {
        ctx.drawImage(images.barbedWire, -64, -102, 128, 204);
        ctx.restore();
        return;
      }
      ctx.strokeStyle = "#b9aaa0";
      ctx.lineWidth = 2;
      for (let row = -2; row <= 2; row++) {
        ctx.beginPath();
        for (let i = 0; i <= 12; i++) {
          const x = -42 + i * 7;
          const y = row * 14 + Math.sin(i * 1.6 + row) * 7;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = "#4b4038";
      ctx.lineWidth = 6;
      line(-46, -40, -46, 42);
      line(46, -36, 46, 45);
      ctx.strokeStyle = "#d3c1aa";
      ctx.lineWidth = 2;
      for (let x = -36; x <= 36; x += 12) {
        for (let y = -34; y <= 34; y += 18) {
          line(x - 4, y - 4, x + 4, y + 4);
          line(x + 4, y - 4, x - 4, y + 4);
        }
      }
      ctx.restore();
    }
    function raidEnemyFrames(kind) {
      if (kind === "boss") return bossAnimations[0];
      if (kind === "raider") return raiderAnimations[0];
      if (kind === "tank") return tankAnimations[0];
      if (kind === "miniboss") return minibossAnimations[0];
      return runnerAnimations[0];
    }
    function raidEnemyAttackFrames(kind) {
      if (kind === "boss") return bossAttackFrames;
      if (kind === "raider") return raiderAttackFrames;
      if (kind === "tank") return tankAttackFrames;
      if (kind === "miniboss") return minibossAttackFrames;
      return runnerAttackFrames;
    }
    function raidEnemyDeathFrames(kind){
      if(kind==="boss")return bossDeathFrames;
      if(kind==="miniboss")return minibossDeathFrames;
      if(kind==="tank")return tankDeathFrames;
      if(kind==="raider")return raiderDeathFrames;
      return runnerDeathFrames;
    }
    function raidEnemyVisualMetrics(enemy){
      const frames=raidEnemyFrames(enemy.kind),image=frames[Math.floor((game.time*10+enemy.id)%frames.length)];
      const scale=enemy.kind==="boss"?1.45:enemy.kind==="miniboss"?1.15:enemy.kind==="tank"?.82:.62;
      const height=215*scale,width=image?.naturalWidth?height*image.naturalWidth/image.naturalHeight:108*scale;
      return {frames,image,scale,height,width};
    }
    function raidEnemyAimPoint(enemy){
      const metrics=raidEnemyVisualMetrics(enemy),aim=raidEnemyCalibrationFor(enemy.kind).aim;
      const localX=-metrics.width/2+aim.x*metrics.width,flip=enemy.side>0?1:-1;
      return {x:enemy.x+localX*flip,y:enemy.y-metrics.height+aim.y*metrics.height};
    }
    function drawRaidEnemy(enemy) {
      const metrics=raidEnemyVisualMetrics(enemy),{height,width}=metrics;
      if(enemy.dead||enemy.hp<=0){
        const frames=raidEnemyDeathFrames(enemy.kind),progress=clamp((enemy.deathTime||0)/1.65,0,1),frame=frames[Math.min(frames.length-1,Math.floor(progress*frames.length))];
        const size=height*(enemy.kind==="boss"?1.28:enemy.kind==="miniboss"?1.22:1.16),groundY=enemy.y+corpseGroundOffset(enemy.kind)*.35;
        ctx.save();ctx.translate(enemy.x,groundY);ctx.scale(enemy.side>0?1:-1,1);
        ctx.fillStyle="rgba(0,0,0,.4)";ctx.beginPath();ctx.ellipse(0,10,width*.38,8,0,0,Math.PI*2);ctx.fill();
        if(frame?.complete&&frame.naturalWidth)ctx.drawImage(frame,-size*.5,-size*.64,size,size);
        else{ctx.rotate((enemy.side>0?-1:1)*1.2);ctx.globalAlpha=.82;ctx.drawImage(metrics.image,-width/2,-height,width,height);}
        ctx.restore();return;
      }
      const attackFrames = enemy.attacking ? raidEnemyAttackFrames(enemy.kind) : null;
      const attackImage = attackFrames?.length ? attackFrames[Math.floor((game.time * 13 + enemy.id) % attackFrames.length)] : null;
      const image=attackImage?.complete && attackImage.naturalWidth ? attackImage : metrics.image;
      ctx.save(); ctx.translate(enemy.x, enemy.y); ctx.scale(enemy.side > 0 ? 1 : -1, 1);
      if (enemy.flash > 0) ctx.filter = "brightness(2)";
      if (image?.complete && image.naturalWidth) ctx.drawImage(image, -width/2, -height, width, height);
      else { ctx.fillStyle = "#69432f"; ctx.fillRect(-20,-65,40,65); }
      ctx.filter = "none"; ctx.restore();
      const ratio = Math.max(0, enemy.hp / enemy.maxHp);
      ctx.fillStyle = "#160e0b"; ctx.fillRect(enemy.x-25, enemy.y-height-10, 50, 5);
      ctx.fillStyle = "#b74b36"; ctx.fillRect(enemy.x-24, enemy.y-height-9, 48*ratio, 3);
    }
    function raidFighterVisual(unit,p,target) {
      const image = unit.kind === "gunner" ? images.raidFighterGunner : unit.kind === "rifleman" ? images.raidFighterRiflewoman : images.raidFighterHood;
      const calibration=raidFighterCalibrationFor(unit.kind);
      const height = raidFighterHeight(false) * (p.scale || 1);
      const width = image?.naturalWidth ? height * image.naturalWidth / image.naturalHeight : height*.7;
      const facesLeft = target ? target.x < p.x : game.raid?.phase === "return" ? false : true;
      const sourceX=calibration.muzzle.x,sourceY=calibration.muzzle.y;
      const localX=facesLeft?-width/2+sourceX*width:width/2-sourceX*width;
      const localY=-height+sourceY*height,angle=p.angle||0,c=Math.cos(angle),s=Math.sin(angle);
      return { image,height,width,facesLeft,muzzle:{ x:p.x+localX*c-localY*s,y:p.y+localX*s+localY*c } };
    }
    function raidFlashProfile(kind) {
      const profiles = {
        scavenger:{ flashScale:.72,flashColor:"rgba(255,164,62,.78)" },
        rifleman:{ flashScale:.86,flashColor:"rgba(144,214,255,.76)" },
        gunner:{ flashScale:1.15,flashColor:"rgba(255,116,28,.82)" }
      };
      const profile=profiles[kind] || profiles.scavenger;
      return Object.assign({},profile,{flashScale:profile.flashScale*raidFighterCalibrationFor(kind).flashScale});
    }
    function drawRaidFighter(unit, index, searching) {
      if (searching) return;
      const p = raidFighterPosition(index, game.units.length);
      const target = raidTargetFor(unit);
      const visual = raidFighterVisual(unit,p,target);
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle||0);ctx.scale(visual.facesLeft ? 1 : -1,1);
      ctx.shadowColor = "rgba(0,0,0,.65)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
      if (visual.image?.complete && visual.image.naturalWidth) ctx.drawImage(visual.image,-visual.width/2,-visual.height,visual.width,visual.height);
      else { ctx.fillStyle=CONFIG.units[unit.kind].color; ctx.fillRect(-12,-48,24,48); }
      ctx.restore();
      if ((unit.flash || 0) > 0) {
        ctx.save();
        if (visual.facesLeft) { ctx.translate(visual.muzzle.x,visual.muzzle.y); ctx.scale(-1,1); ctx.translate(-visual.muzzle.x,-visual.muzzle.y); }
        drawUnitMuzzleFlash(visual.muzzle,clamp(unit.flash,0,1),raidFlashProfile(unit.kind));
        ctx.restore();
      }
      drawUnitAmmoBadge(unit,p.x,p.y-visual.height-12,1);
    }
    function drawRaidTruck(layer = "all") {
      const raid = game.raid, layout = raidTruckLayout();
      ctx.save();
      if(layout.angle){ctx.translate(layout.centerX,layout.centerY);ctx.rotate(layout.angle);ctx.translate(-layout.centerX,-layout.centerY);}
      const wheelAngle = raid.roadOffset * .09;
      if (layer === "wheels" || layer === "all") {
        ctx.fillStyle = "rgba(0,0,0,.38)";
        ctx.beginPath(); ctx.ellipse(layout.x + layout.width * .5, layout.y + layout.height + 2, 244, 22, 0, 0, Math.PI * 2); ctx.fill();
        for (const [wheelIndex,wx] of layout.wheelXs.entries()) {
          ctx.save();ctx.translate(wx,layout.wheelY);
          if(wheelIndex===0&&layout.wheelFailure>.02){ctx.globalAlpha=Math.max(0,1-layout.wheelFailure*1.14);ctx.translate(-layout.wheelFailure*4,layout.wheelFailure*5);}
          ctx.rotate(wheelAngle);
          if (images.raidWheel.complete && images.raidWheel.naturalWidth) ctx.drawImage(images.raidWheel,-layout.wheelSize/2,-layout.wheelSize/2,layout.wheelSize,layout.wheelSize);
          else { ctx.fillStyle="#171513"; circle(0,0,layout.wheelSize/2); }
          ctx.restore();
        }
      }
      if (layer === "body" || layer === "all") {
        if (images.raidTruck.complete && images.raidTruck.naturalWidth) {
          ctx.drawImage(images.raidTruck,layout.x,layout.y,layout.width,layout.height);
        } else { ctx.fillStyle="#604936"; ctx.fillRect(layout.x,layout.y,layout.width,layout.height); }
        if ((raid.hitFlash || 0) > 0) {
          const impactX = raid.hitSide > 0 ? layout.x + layout.width - 23 : layout.x + 23;
          const impactY = layout.y + layout.height * .55;
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          ctx.globalAlpha = (raid.hitFlash / .22) * .7;
          ctx.strokeStyle = "#ff9b56";
          ctx.lineWidth = 2.2;
          ctx.lineCap = "round";
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(impactX - 10 + i * 8, impactY - 12 + i * 3);
            ctx.lineTo(impactX - 4 + i * 8, impactY + 2 + i * 3);
            ctx.stroke();
          }
          ctx.restore();
        }
        if(layout.wheelFailure>.05){
          const healthRatio=clamp(raid.health/Math.max(1,raid.maxHealth),0,1),pulse=.72+Math.sin(game.time*7)*.18;
          ctx.save();ctx.globalAlpha=(.35+(1-healthRatio)*.5)*pulse;ctx.fillStyle="#161311";
          for(let i=0;i<4;i++){const drift=(game.time*(18+i*5)+i*19)%58;ctx.beginPath();ctx.ellipse(layout.x+layout.width*.79-drift*.35,layout.y+layout.height*.23-drift,10+i*3,7+i*2,-.35,0,Math.PI*2);ctx.fill();}
          ctx.restore();
          if(raid.speed>20&&(raid.phase==="road"||raid.phase==="roadExit"||raid.phase==="return")){
            const sparkX=layout.x+layout.width*.085,sparkY=layout.y+layout.height*.94;
            ctx.save();ctx.globalCompositeOperation="lighter";ctx.strokeStyle="#ffb33f";ctx.lineWidth=2;
            for(let i=0;i<4;i++){const flicker=(Math.sin(game.time*31+i*4.7)+1)*.5;ctx.globalAlpha=.28+flicker*.68;ctx.beginPath();ctx.moveTo(sparkX+i*3,sparkY);ctx.lineTo(sparkX-25-flicker*34,sparkY+8+i*2);ctx.stroke();}
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }
    function drawRaidScrollingBackdrop(image, distance) {
      if (!image?.complete || !image.naturalWidth) return false;
      const tileWidth = CONFIG.width;
      const baseTile = Math.floor(distance / tileWidth);
      const localOffset = distance % tileWidth;
      for (let slot = -1; slot <= 2; slot++) {
        const tileX = slot * tileWidth - localOffset;
        const mirrored = Math.abs(baseTile + slot) % 2 === 1;
        ctx.save();
        if (mirrored) {
          ctx.translate(tileX + tileWidth, 0);
          ctx.scale(-1, 1);
          drawCover(ctx,image,0,0,tileWidth,CONFIG.height,1);
        } else {
          drawCover(ctx,image,tileX,0,tileWidth,CONFIG.height,1);
        }
        ctx.restore();
      }
      return true;
    }
    function drawRaidForegroundProps() {
      const raid = game.raid;
      if (!raid || (raid.phase !== "road" && raid.phase !== "roadExit")) return;
      const imageByKind = {
        barrier:images.raidForegroundBarrier,
        bush:images.raidForegroundBush,
        rubble:images.raidForegroundRubble,
        sign:images.raidForegroundSign
      };
      for (const prop of raid.foregroundProps) {
        const image = imageByKind[prop.kind];
        if (!image?.complete || !image.naturalWidth) continue;
        ctx.save();
        ctx.globalAlpha = prop.alpha;
        ctx.fillStyle="rgba(0,0,0,.30)";
        ctx.beginPath();ctx.ellipse(prop.x+prop.width*.5,prop.y-5,prop.width*.42,Math.max(5,prop.width*.055),0,0,Math.PI*2);ctx.fill();
        if (prop.flip) {
          ctx.translate(prop.x+prop.width,0);ctx.scale(-1,1);
          ctx.drawImage(image,0,prop.y-prop.height,prop.width,prop.height);
        } else ctx.drawImage(image,prop.x,prop.y-prop.height,prop.width,prop.height);
        ctx.restore();
      }
    }
    function drawRaidAbductor() {
      drawFlyingAbductor(game.raid?.abductor);
    }
    function drawDefenseAbductor() {
      drawFlyingAbductor(game.defenseAbductor);
    }
    function drawFlyingAbductor(aerial) {
      if (!aerial) return;
      const lift=aerial.phase==="grab"?clamp(aerial.time/1.15,0,1):(aerial.carrying?1:0);
      const visual=raidAbductorVisual(aerial),{frames,frameIndex,frame,image,scale,height,width}=visual;
      if(!image?.complete||!image.naturalWidth)return;
      const flap=Math.sin(frameIndex/frames.length*Math.PI*2),originY=aerial.y+flap*2.5*scale;
      const rotation=(aerial.rotation||0)+(aerial.phase==="falling"?-.75:flap*.018);
      ctx.save();ctx.translate(aerial.x,originY);ctx.rotate(rotation);
      if(lift>0){
        const captive=aerial.targetKind==="gunner"?images.raidCaptiveGunner:aerial.targetKind==="rifleman"?images.raidCaptiveRifleman:images.raidCaptiveScavenger;
        if(captive?.complete&&captive.naturalWidth){
          const captiveHeight=128*scale,captiveWidth=captiveHeight*captive.naturalWidth/captive.naturalHeight;
          const gripX=width*(frame.gripX-frame.anchorX),gripY=height*(frame.gripY-frame.anchorY);
          const eased=lift*lift*(3-2*lift),captiveY=gripY+(1-eased)*54;
          ctx.save();ctx.translate(gripX,captiveY);ctx.rotate(Math.sin(game.time*5.4+frameIndex*.55)*(.018+lift*.018));ctx.globalAlpha=Math.min(1,lift*5);ctx.drawImage(captive,-captiveWidth*.5,-captiveHeight*.015,captiveWidth,captiveHeight);ctx.restore();
        }
      }
      ctx.filter=aerial.flash>0?"brightness(1.12) saturate(1.45) contrast(1.08)":"none";
      ctx.drawImage(image,-width*frame.anchorX,-height*frame.anchorY,width,height);ctx.filter="none";ctx.restore();
      if (aerial.hp > 0 && aerial.phase !== "escape") { const ratio=Math.max(0,aerial.hp/aerial.maxHp);ctx.fillStyle="#160e0b";ctx.fillRect(aerial.x-115,Math.max(22,aerial.y-155),230,10);ctx.fillStyle="#b94c35";ctx.fillRect(aerial.x-113,Math.max(24,aerial.y-153),226*ratio,6); }
    }
    function drawAmmoRaidWorld() {
      const raid = game.raid; if (!raid) return;
      ctx.clearRect(0,0,CONFIG.width,CONFIG.height);
      const moving=raid.phase==="road"||raid.phase==="roadExit";
      const backdrop = !moving ? images.raidGasStation : images[`raidRegion${raid.background}`] || images.raidRegion1;
      const backdropDrawn = moving ? drawRaidScrollingBackdrop(backdrop,raid.roadOffset*.58) : (backdrop?.complete && backdrop.naturalWidth ? (drawCover(ctx,backdrop,0,0,CONFIG.width,CONFIG.height,1),true) : false);
      if (!backdropDrawn) { const sky=ctx.createLinearGradient(0,0,0,720);sky.addColorStop(0,"#60492f");sky.addColorStop(1,"#171311");ctx.fillStyle=sky;ctx.fillRect(0,0,1280,720); }
      if (moving) {
        ctx.fillStyle="#2a231d";ctx.fillRect(0,505,1280,215);
        ctx.fillStyle="rgba(222,177,105,.13)";ctx.fillRect(0,515,1280,3);
      }
      const sorted=[...raid.enemies].sort((a,b)=>a.y-b.y); for(const enemy of sorted) drawRaidEnemy(enemy);
      drawRaidTruck("wheels");
      game.units.map((unit,index)=>({unit,index,pos:raidFighterPosition(index,game.units.length)}))
        .filter(item=>!(raid.phase==="station"&&raid.searcherIds.includes(item.unit.id)))
        .filter(item=>!(raid.abductor?.phase==="grab"&&raid.abductor.targetId===item.unit.id&&raid.abductor.time>.12))
        .sort((a,b)=>a.pos.y-b.pos.y).forEach(item=>drawRaidFighter(item.unit,item.index,false));
      drawRaidTruck("body");
      drawRaidAbductor();
      ctx.save();
      for(const shot of raid.shots){
        if(shot.kind==="bullet") drawBulletProjectile(shot);
        else {ctx.globalCompositeOperation="lighter";ctx.lineWidth=shot.width||3;ctx.globalAlpha=Math.max(0,shot.life/shot.max);ctx.strokeStyle=shot.color;ctx.beginPath();ctx.moveTo(shot.x,shot.y);ctx.lineTo(shot.tx,shot.ty);ctx.stroke();}
      }
      ctx.restore();
      drawRaidForegroundProps();
      const shade=ctx.createLinearGradient(0,0,0,720);shade.addColorStop(0,"rgba(0,0,0,.28)");shade.addColorStop(.5,"rgba(0,0,0,0)");shade.addColorStop(1,"rgba(0,0,0,.42)");ctx.fillStyle=shade;ctx.fillRect(0,0,1280,720);
      if(raid.phase==="return")drawRaidReturnCinematic();
    }
    function drawRaidReturnCinematic(){
      const raid=game.raid;if(!raid||raid.phase!=="return")return;
      const count=Math.max(1,Math.ceil(raid.timeLeft)),progress=clamp(1-raid.timeLeft/5,0,1);
      ctx.save();ctx.fillStyle=`rgba(0,0,0,${.18+progress*.34})`;ctx.fillRect(0,0,1280,72);ctx.fillRect(0,650,1280,70);
      ctx.textAlign="center";ctx.shadowColor="#000";ctx.shadowBlur=16;ctx.fillStyle="#f2d4a2";ctx.font="900 22px Arial";ctx.fillText(t("raid.return_cinematic"),640,318);
      ctx.fillStyle="#ffb45e";ctx.font="900 72px Arial";ctx.fillText(String(count),640,392);ctx.restore();
    }
    function drawWorld() {
      if (game.raid?.active) { ctx.save(); drawAmmoRaidWorld(); ctx.restore(); return; }
      if (assetsDirty) buildBackground();
      ctx.save();
      ctx.clearRect(0, 0, CONFIG.width, CONFIG.height);
      ctx.translate((Math.random() - .5) * game.shake * 7, (Math.random() - .5) * game.shake * 7);
      ctx.drawImage(bgCanvas, 0, 0, bgCanvas.width, bgCanvas.height, 0, 0, CONFIG.width, CONFIG.height);
      drawBaseHpBar();
      drawSmoke();
      drawDefenseLine();
      drawPlacementProps();
      drawLegendaryInstallations();
      drawTurrets();
      drawUnits();
      drawEnemies();
      drawDefenseAbductor();
      drawMegaProjectiles();
      drawGrenades();
      drawLegendaryShells();
      drawStoreItems();
      drawShots();
      drawLegendaryBolts();
      drawParticles();
      drawCorpses();
      drawTexts();
      drawPlacementMarkers();
      drawUnitEditorMarkers();
      ctx.restore();
    }
    function fitText(text, x, y, maxWidth, maxSize, minSize) {
      let size = maxSize;
      do {
        ctx.font = "900 " + size + "px Arial";
        if (ctx.measureText(text).width <= maxWidth || size <= minSize) break;
        size--;
      } while (size >= minSize);
      ctx.fillText(text, x, y);
    }
    function drawBaseHpBar() {
      const b = CONFIG.baseHpBar;
      const hp = clamp(game.hp / game.maxHp, 0, 1);
      const wireHp = clamp(game.barbedHp / game.barbedMaxHp, 0, 1);
      const h = Math.max(72, b.h || 72);
      ctx.save();
      ctx.fillStyle = "rgba(5,7,7,.72)";
      roundRect(b.x, b.y, b.w, h, 4);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.18)";
      ctx.lineWidth = 2;
      roundRect(b.x, b.y, b.w, h, 4);
      ctx.stroke();
      ctx.fillStyle = "rgba(36,20,18,.92)";
      roundRect(b.x + 8, b.y + 18, b.w - 16, 8, 2);
      ctx.fill();
      ctx.fillStyle = hp > .45 ? "#ffb85c" : hp > .2 ? "#ff7a42" : "#ff3e32";
      roundRect(b.x + 8, b.y + 18, (b.w - 16) * hp, 8, 2);
      ctx.fill();
      ctx.fillStyle = "rgba(22,24,22,.92)";
      roundRect(b.x + 8, b.y + 42, b.w - 16, 8, 2);
      ctx.fill();
      ctx.fillStyle = game.barbedBroken ? "#7b2b24" : wireHp > .35 ? "#d6b36a" : "#ff6046";
      roundRect(b.x + 8, b.y + 42, (b.w - 16) * wireHp, 8, 2);
      ctx.fill();
      ctx.font = "900 10px Arial";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#f6ead6";
      ctx.shadowColor = "#000";
      ctx.shadowBlur = 4;
      ctx.fillText(t("tabs.base") + " " + Math.max(0, Math.round(game.hp)) + "/" + Math.round(game.maxHp), b.x + 10, b.y + 10);
      ctx.fillText(game.barbedBroken ? t("combat.wire_broken") : t("base.wire").toUpperCase() + " " + Math.round(game.barbedHp) + "/" + Math.round(game.barbedMaxHp), b.x + 10, b.y + 34);
      ctx.fillStyle = "#ffcf86";
      ctx.textAlign = "left";
      const statLine = t("resources.money").toUpperCase() + " " + Math.floor(game.scrap) +
        "   " + t("resources.spare_parts").toUpperCase() + " " + Math.floor(game.spareParts || 0) +
        "   " + t("stats.day").toUpperCase() + " " + onslaughtNumber(game.wave) +
        "   " + t("stats.wave").toUpperCase() + " " + localWave(game.wave) + "/10" +
        "   " + t("combat.enemies").toUpperCase() + " " + Math.min(game.cleared, game.target) + "/" + game.target;
      fitText(statLine, b.x + 10, b.y + 61, b.w - 20, 9, 5);
      ctx.restore();
    }
    function drawPlacementMarkers() {
      if (!placement.active) return;
      const colors = { starter1: "#ffcf86", starter2: "#ffcf86", scavenger: "#d8b070", rifleman: "#9fd0b8", gunner: "#f59a4c", machineTurret: "#d8e1e6", teslaTurret: "#4ed7ff", barbedWire: "#d3c1aa", legendaryMinigun: "#ffe07a", legendaryMortar: "#ffe07a", legendaryTesla: "#ffe07a", emergencyExplosion: "#ff5b32" };
      const labels = { starter1: "Н1", starter2: "Н2", scavenger: "М", rifleman: "С", gunner: "П", machineTurret: "MG", teslaTurret: "T", barbedWire: "К", legendaryMinigun: "ЛМГ", legendaryMortar: "ЛМ", legendaryTesla: "ЛТ", emergencyExplosion: "ВЗР" };
      ctx.save();
      ctx.font = "900 13px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      Object.keys(placement.points).forEach(kind => {
        if (!isUnitPlacement(kind) && !isPropPlacement(kind)) return;
        const list = placement.points[kind];
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const selected = placement.selected && placement.selected.kind === kind && placement.selected.index === i;
          ctx.fillStyle = colors[kind] || "#fff";
          ctx.globalAlpha = selected ? 1 : kind === placement.kind ? .86 : .52;
          circle(p.x, p.y, isPropPlacement(kind) ? selected ? 16 : 12 : selected ? 13 : kind === placement.kind ? 10 : 8);
          ctx.fillStyle = "#121212";
          ctx.globalAlpha = 1;
          ctx.fillText(labels[kind] + (i + 1), p.x, p.y);
        }
      });
      ["scavenger", "rifleman", "gunner", "machine", "tesla", "legendaryMinigun", "legendaryMortar", "legendaryTesla"].forEach(kind => {
        const list = muzzleList(kind);
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const selected = placement.selected && muzzleKind(placement.selected.kind) === kind && placement.selected.index === i;
          const active = muzzleKind(placement.kind) === kind && (fixedMuzzleIndex(placement.kind) < 0 || fixedMuzzleIndex(placement.kind) === i);
          ctx.globalAlpha = selected ? 1 : active ? .9 : .52;
          ctx.strokeStyle = kind === "tesla" || kind === "legendaryTesla" ? "#4ed7ff" : kind.indexOf("legendary") === 0 ? "#ffe07a" : "#ffd37a";
          ctx.lineWidth = selected || active ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(p.x - 12, p.y);
          ctx.lineTo(p.x + 12, p.y);
          ctx.moveTo(p.x, p.y - 12);
          ctx.lineTo(p.x, p.y + 12);
          ctx.stroke();
          ctx.fillStyle = kind === "tesla" || kind === "legendaryTesla" ? "#4ed7ff" : kind.indexOf("legendary") === 0 ? "#ffe07a" : "#ffd37a";
          circle(p.x, p.y, selected ? 7 : 5);
          ctx.fillStyle = "#111";
          ctx.globalAlpha = 1;
          ctx.fillText("ОГ" + (i + 1), p.x, p.y);
        }
      });
      ["machine", "tesla"].forEach(kind => {
        const list = heatBarList(kind);
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const placeKind = kind === "tesla" ? "heatTesla" : "heatMachine";
          const selected = placement.selected && placement.selected.kind === placeKind && placement.selected.index === i;
          const active = placement.kind === placeKind;
          ctx.globalAlpha = selected ? 1 : active ? .92 : .55;
          drawHeatBarAt(p.x, p.y, .82, kind === "tesla");
          ctx.fillStyle = "#111";
          ctx.globalAlpha = 1;
          ctx.fillText((kind === "tesla" ? "ПТ" : "ПМ") + (i + 1), p.x, p.y + 2);
        }
      });
      ctx.restore();
    }
    function drawUnitEditorMarkers() {
      if (!unitEditor.active) return;
      const labels = { starter1: "С1", starter2: "С2", scavenger: "О", rifleman: "Ш", gunner: "П" };
      ctx.save();
      ctx.font = "900 10px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineCap = "round";
      unitEditorKeys().forEach(kind => {
        const list = placement.points[kind] || [];
        for (let index = 0; index < list.length; index++) {
          const point = list[index];
          const muzzle = unitEditorMuzzlePoint(kind, index);
          const selected = unitEditor.kind === kind && unitEditor.index === index;
          ctx.globalAlpha = selected ? .95 : .38;
          ctx.strokeStyle = selected ? "#ffcf86" : "#b79c68";
          ctx.lineWidth = selected ? 2 : 1;
          line(point.x, point.y, muzzle.x, muzzle.y);

          ctx.globalAlpha = selected && unitEditor.mode === "unit" ? 1 : selected ? .78 : .45;
          ctx.fillStyle = "#ffcf86";
          circle(point.x, point.y, selected ? 11 : 7);
          ctx.fillStyle = "#17110a";
          ctx.fillText(labels[kind] + (index + 1), point.x, point.y + .5);

          ctx.globalAlpha = selected && unitEditor.mode === "muzzle" ? 1 : selected ? .78 : .4;
          ctx.strokeStyle = "#65ddff";
          ctx.lineWidth = selected ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(muzzle.x - 9, muzzle.y);
          ctx.lineTo(muzzle.x + 9, muzzle.y);
          ctx.moveTo(muzzle.x, muzzle.y - 9);
          ctx.lineTo(muzzle.x, muzzle.y + 9);
          ctx.stroke();
          ctx.fillStyle = "#65ddff";
          circle(muzzle.x, muzzle.y, selected ? 5 : 3);
          ctx.save();
          ctx.globalAlpha = selected ? .92 : .28;
          const flashKind = kind === "gunner" ? "gunner" : kind === "rifleman" ? "rifleman" : "scavenger";
          drawUnitMuzzleFlash(muzzle, selected ? .92 : .58, raidFlashProfile(flashKind));
          ctx.restore();
        }
      });
      ctx.restore();
    }
    function drawPlacementProps() {
      if (!placement.active) return;
      const machine = CONFIG.turrets.machine;
      const tesla = CONFIG.turrets.tesla;
      for (let i = 0; i < placement.points.machineTurret.length; i++) drawPlacedMachineTurret(placement.points.machineTurret[i], machine, .35);
      for (let i = 0; i < placement.points.teslaTurret.length; i++) drawPlacedTeslaTurret(placement.points.teslaTurret[i], tesla, .35);
      if (placement.kind === "emergencyExplosion" || (placement.selected && placement.selected.kind === "emergencyExplosion")) {
        drawEmergencyGateExplosionSprite(emergencyExplosionPoint(), 1);
      }
    }
    function drawLegendaryInstallations() {
      if (hasLegendary("thunder_mortar") || placement.active) drawLegendaryMortar(legendaryPoint("thunder_mortar"));
      if (hasLegendary("north_minigun") || placement.active) drawLegendaryMinigun(legendaryPoint("north_minigun"));
      if (hasLegendary("rift_tesla_core") || placement.active) drawLegendaryTesla(legendaryPoint("rift_tesla_core"));
    }
    function drawLegendaryMinigun(p) {
      const fx = ensureLegendaryFx();
      const spin = fx.minigunSpin || 0;
      const size = p.s || 1;
      const aim = fx.minigunAim || 0;
      const burst = fx.minigunBurst || 0;
      const shake = burst * Math.sin(game.time * 82) * .9;
      const fireBob = burst * Math.sin(game.time * 34) * 1.7;
      if (images.legendaryMinigunBody.complete && images.legendaryMinigunBody.naturalWidth) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.r || 0) - .015 + aim + Math.sin(game.time * 1.8) * .006 + burst * Math.sin(game.time * 42) * .006);
        ctx.scale((p.flip || 1) * size, size);
        ctx.translate(-burst * 2.2 + shake * .25, fireBob);
        ctx.shadowColor = "rgba(0,0,0,.82)";
        ctx.shadowBlur = 10;
        ctx.drawImage(images.legendaryMinigunBody, -104, -48, 240, 80);
        if (fx.minigunOverheated || fx.minigunHeat > 72) {
          const heat = clamp((fx.minigunHeat - 60) / 40, 0, 1);
          ctx.globalAlpha = .20 + heat * .34;
          ctx.fillStyle = "#ff5a2e";
          ellipse(74, -8, 38 + heat * 16, 8 + heat * 5);
          ctx.globalAlpha = .25 + (fx.minigunSmoke || 0) * .42;
          ctx.fillStyle = "rgba(170,180,176,.72)";
          ellipse(84 + Math.sin(game.time * 2.7) * 5, -32 - Math.sin(game.time * 3.3) * 8, 18 + heat * 16, 9 + heat * 8);
          ellipse(64 + Math.sin(game.time * 2.1) * 7, -42 - Math.sin(game.time * 2.8) * 7, 14 + heat * 12, 7 + heat * 7);
          ctx.globalAlpha = 1;
        }
        ctx.shadowBlur = 0;
        ctx.restore();
        const heat = clamp((fx.minigunHeat || 0) / 100, 0, 1);
        if (heat > .02 || fx.minigunOverheated) {
          ctx.save();
          const barX = p.x + 10;
          const barY = p.y - 56 * size;
          drawHeatBarAt(barX, barY, heat, false, fx.minigunOverheated);
          if (fx.minigunOverheated) {
            drawCoolingLabelAt(barX, barY);
          }
          ctx.restore();
        }
        for (let i = 0; i < 2; i++) {
          const flash = fx.minigunFlash && fx.minigunFlash[i] || 0;
          if (flash <= 0) continue;
          const muzzle = muzzleWorldPoint("legendaryMinigun", i);
          const flashAngle = fx.minigunFlashAngle && typeof fx.minigunFlashAngle[i] === "number" ? fx.minigunFlashAngle[i] : 0;
          ctx.save();
          ctx.globalAlpha = flash;
          ctx.translate(muzzle.x, muzzle.y);
          ctx.rotate(flashAngle);
          ctx.fillStyle = "rgba(226,250,255,.95)";
          ellipse(10, 0, 18 + flash * 11, 5 + flash * 4);
          ctx.fillStyle = "rgba(68,196,255,.68)";
          ellipse(25, 0, 31 + flash * 18, 4 + flash * 4);
          ctx.strokeStyle = "rgba(120,216,255,.62)";
          ctx.lineWidth = 1.4 + flash * 1.2;
          line(-8, 0, 58 + flash * 20, (i ? 1.5 : -1.5));
          ctx.restore();
        }
        return;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r || 0);
      ctx.scale((p.flip || 1) * size, size);
      ctx.rotate(-.05 + Math.sin(game.time * 1.7) * .012);
      ctx.strokeStyle = "rgba(0,0,0,.72)";
      ctx.lineWidth = 7;
      line(-20, 22, -34, 48);
      line(10, 22, 24, 49);
      ctx.strokeStyle = "#6f6552";
      ctx.lineWidth = 4;
      line(-20, 20, -34, 48);
      line(10, 20, 24, 49);
      ctx.fillStyle = "#111312";
      roundRect(-46, 10, 92, 18, 5); ctx.fill();
      ctx.strokeStyle = "rgba(255,214,106,.22)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-44, 12, 88, 14);

      ctx.fillStyle = "#151817";
      roundRect(-46, -12, 34, 34, 7); ctx.fill();
      ctx.fillStyle = "#2a302f";
      roundRect(-36, -24, 60, 42, 8); ctx.fill();
      ctx.fillStyle = "#111414";
      roundRect(-30, -18, 46, 30, 6); ctx.fill();
      ctx.fillStyle = "#5f594d";
      roundRect(-27, -15, 40, 7, 3); ctx.fill();
      ctx.fillStyle = "#3c3f3a";
      roundRect(-27, -3, 40, 8, 3); ctx.fill();
      ctx.fillStyle = "#887453";
      roundRect(-50, -4, 18, 25, 4); ctx.fill();
      ctx.strokeStyle = "rgba(255,214,106,.28)";
      ctx.lineWidth = 2;
      line(-50, 2, -62, 15);
      line(-62, 15, -58, 28);

      ctx.save();
      ctx.translate(20, -3);
      ctx.fillStyle = "#0d0f0f";
      circle(0, 0, 20);
      ctx.strokeStyle = "#b8a36f";
      ctx.lineWidth = 3;
      strokeCircle(0, 0, 17);
      for (let j = 0; j < 6; j++) {
        const a = spin * 12 + j * Math.PI / 3;
        const bx = Math.cos(a) * 9;
        const by = Math.sin(a) * 9;
        ctx.fillStyle = j % 2 ? "#8e836b" : "#c1ad7c";
        circle(bx, by, 3.2);
      }
      ctx.restore();

      ctx.fillStyle = "#232928";
      roundRect(8, -21, 28, 37, 7); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.12)";
      ctx.lineWidth = 1;
      ctx.strokeRect(11, -18, 22, 31);
      for (let i = 0; i < 2; i++) {
        const recoil = (fx.minigunRecoil && fx.minigunRecoil[i] || 0) * 12;
        const y = -12 + i * 11 + Math.sin(spin * 8 + i * Math.PI) * 1.2;
        const flash = fx.minigunFlash && fx.minigunFlash[i] || 0;
        const barrelX = 31 - recoil;
        ctx.fillStyle = i === 0 ? "#c4b17a" : "#8f846b";
        roundRect(barrelX, y - 3, 54, 6, 3); ctx.fill();
        ctx.fillStyle = "#3d403b";
        roundRect(barrelX - 2, y - 6, 19, 12, 3); ctx.fill();
        ctx.fillStyle = "#141616";
        roundRect(barrelX + 42, y - 5, 15, 10, 3); ctx.fill();
        ctx.strokeStyle = "rgba(255,240,180,.22)";
        ctx.lineWidth = 1;
        line(barrelX + 4, y - 1, barrelX + 49, y - 1);
        if (flash > 0) {
          ctx.save();
          ctx.globalAlpha = flash;
          ctx.fillStyle = "#ffd66a";
          circle(89 - recoil, y, 7 + flash * 7);
          ctx.fillStyle = "#fff4bd";
          circle(96 - recoil, y, 3 + flash * 5);
          ctx.strokeStyle = "rgba(255,214,106,.45)";
          ctx.lineWidth = 2;
          line(82 - recoil, y, 118 - recoil, y + (i ? 2 : -2));
          ctx.restore();
        }
      }
      ctx.fillStyle = "#101211";
      roundRect(-4, 14, 26, 13, 4); ctx.fill();
      ctx.fillStyle = "#6b6047";
      roundRect(0, 17, 18, 7, 3); ctx.fill();
      ctx.restore();
    }
    function drawLegendaryMortar(p) {
      const fx = ensureLegendaryFx();
      const recoil = (fx.mortarRecoil || 0) * 18;
      const flash = fx.mortarFlash || 0;
      if (images.legendaryMortar.complete && images.legendaryMortar.naturalWidth) {
        const size = p.s || 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.r || 0) - recoil * .004);
        ctx.scale((p.flip || 1) * size, size);
        ctx.shadowColor = "rgba(0,0,0,.82)";
        ctx.shadowBlur = 8;
        ctx.drawImage(images.legendaryMortar, -68 - recoil * .24, -88 + recoil * .18, 150, 112);
        ctx.shadowBlur = 0;
        ctx.restore();
        if (flash > 0) {
          const muzzle = muzzleWorldPoint("legendaryMortar", 0);
          ctx.save();
          ctx.globalAlpha = flash;
          ctx.fillStyle = "#ffcf86";
          circle(muzzle.x, muzzle.y, 13 + flash * 16);
          ctx.fillStyle = "#fff3bf";
          circle(muzzle.x + 6, muzzle.y - 3, 5 + flash * 6);
          ctx.restore();
        }
        return;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.r || 0) - .25 - recoil * .006);
      ctx.scale((p.flip || 1) * (p.s || 1), p.s || 1);
      ctx.fillStyle = "rgba(0,0,0,.45)";
      ellipse(5, 34, 46, 10);
      ctx.fillStyle = "#2b2e2d";
      roundRect(-20, 20, 54, 18, 4); ctx.fill();
      ctx.fillStyle = "#7f7767";
      roundRect(-6 - recoil * .15, -34 + recoil, 28, 62, 10); ctx.fill();
      ctx.strokeStyle = "#ffcf86";
      ctx.lineWidth = 2;
      ctx.strokeRect(-5 - recoil * .15, -32 + recoil, 26, 58);
      if (flash > 0) {
        ctx.save();
        ctx.globalAlpha = flash;
        ctx.fillStyle = "#ffcf86";
        circle(8 - recoil * .15, -42 + recoil, 14 + flash * 13);
        ctx.restore();
      }
      ctx.restore();
    }
    function drawLegendaryTesla(p) {
      const fx = ensureLegendaryFx();
      const charge = fx.teslaCharge || 0;
      const flash = fx.teslaFlash || 0;
      if (images.legendaryTesla.complete && images.legendaryTesla.naturalWidth) {
        const size = p.s || 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r || 0);
        ctx.scale((p.flip || 1) * size, size);
        ctx.shadowColor = "rgba(70,220,255,.34)";
        ctx.shadowBlur = 9 + flash * 16 + charge * 10;
        ctx.drawImage(images.legendaryTesla, -46, -126, 92, 122);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = .28 + Math.sin(game.time * 7) * .10 + charge * .22 + flash * .34;
        ctx.strokeStyle = "#9af4ff";
        ctx.lineWidth = 2 + flash * 2;
        strokeCircle(0, -103, 24 + Math.sin(game.time * 5) * 3 + charge * 11 + flash * 7);
        ctx.globalAlpha = .20 + charge * .20 + flash * .32;
        ctx.fillStyle = "#55dfff";
        circle(0, -103, 16 + flash * 8);
        ctx.globalAlpha = 1;
        ctx.restore();
        return;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r || 0);
      ctx.scale((p.flip || 1) * (p.s || 1), p.s || 1);
      ctx.fillStyle = "rgba(0,0,0,.45)";
      ellipse(0, 22, 40, 10);
      ctx.fillStyle = "#202827";
      roundRect(-22, 8, 44, 20, 5); ctx.fill();
      ctx.strokeStyle = "#55dfff";
      ctx.lineWidth = 4 + flash * 3;
      line(0, 8, 0, -38);
      ctx.strokeStyle = "rgba(170,245,255,.55)";
      ctx.lineWidth = 2;
      line(-18, 12, 0, -22);
      line(18, 12, 0, -22);
      ctx.fillStyle = "#55dfff";
      ctx.globalAlpha = .62 + Math.sin(game.time * 8) * .22 + charge * .32;
      circle(0, -44, 15 + flash * 10);
      ctx.strokeStyle = "#aaf5ff";
      ctx.globalAlpha = .42 + flash * .5;
      ctx.lineWidth = 2;
      strokeCircle(0, -44, 24 + Math.sin(game.time * 6) * 4 + charge * 18);
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    function drawPlacedMachineTurret(point, cfg, flash) {
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.rotate(point.r || 0);
      ctx.scale((point.flip || 1) * (point.s || 1), point.s || 1);
      drawMachineTurret(0, 0, cfg, flash);
      ctx.restore();
    }
    function drawPlacedTeslaTurret(point, cfg, flash) {
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.rotate(point.r || 0);
      ctx.scale((point.flip || 1) * (point.s || 1), point.s || 1);
      drawTeslaTurret(0, 0, cfg, flash);
      ctx.restore();
    }
    function drawSmoke() {
      for (let i = 0; i < game.smoke.length; i++) {
        const s = game.smoke[i];
        ctx.fillStyle = "#0a0b0c";
        ctx.globalAlpha = s.a;
        ellipse(s.x, s.y, s.r, s.r * .35);
      }
      ctx.globalAlpha = 1;
    }
    function drawTurrets() {
      drawTurretKind("machine");
      drawTurretKind("tesla");
    }
    function drawTurretKind(kind) {
      for (let i = 0; i < game.turrets.length; i++) {
        const turret = game.turrets[i];
        if (turret.kind !== kind) continue;
        const cfg = CONFIG.turrets[kind];
        if (kind === "tesla") drawPlacedTeslaTurret(turret, cfg, turret.flash);
        else drawPlacedMachineTurret(turret, cfg, turret.flash);
        drawTurretHeat(turret);
        if (selectedObject && selectedObject.type === "turret" && selectedObject.ref === turret) drawSelectionRing(turret.x, turret.y, 54, cfg.color);
      }
    }
    function drawTurretHeat(turret) {
      const heat = clamp((turret.heat || 0) / 100, 0, 1);
      if (heat <= .02 && !turret.overheated) return;
      const point = heatBarWorldPoint(turret.kind, turret.slot || 0);
      ctx.save();
      drawHeatBarAt(point.x, point.y, heat, turret.kind === "tesla", turret.overheated);
      if (turret.overheated) {
        drawCoolingLabelAt(point.x, point.y);
      }
      ctx.restore();
    }
    function drawHeatBarAt(cx, cy, heat, tesla, overheated) {
      const w = 58;
      const h = 7;
      const x = cx - w / 2;
      const y = cy - h / 2;
      ctx.fillStyle = "rgba(0,0,0,.68)";
      roundRect(x - 2, y - 2, w + 4, h + 4, 3);
      ctx.fill();
      ctx.fillStyle = overheated ? "#ff4c38" : heat > .72 ? "#ff9a45" : tesla ? "#64dcff" : "#ffd36a";
      ctx.fillRect(x, y, w * clamp(heat, 0, 1), h);
      ctx.strokeStyle = tesla ? "rgba(78,215,255,.9)" : "rgba(255,211,106,.9)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
    }
    function drawCoolingLabelAt(cx, cy) {
      ctx.font = "900 10px Arial";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffcf86";
      ctx.fillText(t("combat.cooling"), cx, cy - 9);
    }
    function drawMachineTurret(x, y, cfg, flash) {
      if (images.wallMachine.complete && images.wallMachine.naturalWidth) {
        const w = 220;
        const h = 147;
        ctx.drawImage(images.wallMachine, x - 50, y - 92, w, h);
        return;
      }
      ctx.fillStyle = "rgba(0,0,0,.52)";
      ellipse(x, y + 8, 38, 10);
      ctx.fillStyle = "#252627";
      roundRect(x - 28, y - 36, 56, 42, 4);
      ctx.fill();
      ctx.fillStyle = "#3c3d3d";
      roundRect(x - 20, y - 50, 42, 22, 5);
      ctx.fill();
      ctx.strokeStyle = cfg.color;
      ctx.lineWidth = 7;
      line(x + 12 - flash * 5, y - 42, x + 60 - flash * 8, y - 51);
      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 3;
      line(x + 10, y - 37, x + 50, y - 45);
    }
    function drawTeslaTurret(x, y, cfg, flash) {
      const pulse = .55 + Math.sin(game.time * 8) * .18 + flash * .35;
      if (images.wallTesla.complete && images.wallTesla.naturalWidth) {
        const w = 178;
        const h = 267;
        ctx.drawImage(images.wallTesla, x - 42, y - 145, w, h);
        return;
      }
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ellipse(x, y + 8, 34, 10);
      ctx.fillStyle = "#242829";
      roundRect(x - 24, y - 34, 48, 38, 5);
      ctx.fill();
      ctx.strokeStyle = "#7a5b35";
      ctx.lineWidth = 6;
      line(x - 10, y - 42, x + 18, y - 58);
      ctx.strokeStyle = cfg.color;
      ctx.lineWidth = 3;
      line(x - 3, y - 48, x + 24, y - 63);
      if (flash > 0) {
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = flash;
        line(x + 20, y - 63, x + 42, y - 77);
        line(x + 25, y - 60, x + 50, y - 53);
        ctx.globalAlpha = 1;
      }
    }
    function drawUnits() {
      const visible = { scavenger: 0, rifleman: 0, gunner: 0 };
      const renderUnits = [];
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        if (game.defenseAbductor?.captured && game.defenseAbductor.targetId === unit.id) continue;
        if (!unitEditor.active && visible[unit.kind] !== undefined) {
          if (visible[unit.kind] >= 3) continue;
          visible[unit.kind]++;
        }
        renderUnits.push(unit);
      }
      renderUnits.sort((a, b) => unitDisplayPoint(a).y - unitDisplayPoint(b).y || (a.slot || 0) - (b.slot || 0));
      for (let i = 0; i < renderUnits.length; i++) {
        const unit = renderUnits[i];
        const cfg = CONFIG.units[unit.kind];
        const point = unitDisplayPoint(unit);
        const ring = Math.max(30, unitSpriteSize(unit) * .34);
        if (unit.kind === "scavenger" && drawScavengerUnitSprite(unit)) { drawUnitStatus(unit); if (selectedObject && selectedObject.type === "unit" && selectedObject.ref === unit) drawSelectionRing(point.x, point.y, ring, cfg.color); continue; }
        if (unit.kind === "rifleman" && drawRiflemanUnitSprite(unit)) { drawUnitStatus(unit); if (selectedObject && selectedObject.type === "unit" && selectedObject.ref === unit) drawSelectionRing(point.x, point.y, ring, cfg.color); continue; }
        if (unit.kind === "gunner" && drawGunnerUnitSprite(unit)) { drawUnitStatus(unit); if (selectedObject && selectedObject.type === "unit" && selectedObject.ref === unit) drawSelectionRing(point.x, point.y, ring, cfg.color); continue; }
        ctx.fillStyle = "#121516"; ellipse(point.x, point.y + 10, 22, 7);
        ctx.fillStyle = "#303337"; roundRect(point.x - 10, point.y - 26, 22, 34, 5); ctx.fill();
        ctx.fillStyle = cfg.color; circle(point.x, point.y - 32, 10);
        ctx.strokeStyle = cfg.color; ctx.lineWidth = unit.kind === "gunner" ? 5 : 3; line(point.x + 10, point.y - 18, point.x + 40, point.y - 22);
        drawUnitStatus(unit);
        if (selectedObject && selectedObject.type === "unit" && selectedObject.ref === unit) drawSelectionRing(point.x, point.y, ring, cfg.color);
      }
    }
    function drawSelectionRing(x, y, r, color) {
      ctx.save();
      ctx.strokeStyle = color || "#ffcf86";
      ctx.lineWidth = 3;
      ctx.globalAlpha = .9;
      strokeCircle(x, y - 18, r);
      ctx.globalAlpha = .22 + Math.sin(game.time * 8) * .08;
      ctx.fillStyle = color || "#ffcf86";
      ellipse(x, y + 12, r * .75, r * .18);
      ctx.restore();
    }
    function drawUnitStatus(unit) {
      const w = 34;
      const point = unitDisplayPoint(unit);
      const top = Math.max(58, unitSpriteSize(unit) * .62);
      ctx.save();
      drawUnitAmmoBadge(unit, point.x, point.y - top - 13, .82);
      if (unit.reloadTimer > 0) {
        const ratio = clamp(1 - unit.reloadTimer / unit.reloadTime, 0, 1);
        ctx.fillStyle = "rgba(0,0,0,.62)";
        ctx.fillRect(point.x - w / 2, point.y - top, w, 4);
        ctx.fillStyle = unit.overheated ? "#ff4c38" : "#ffcf86";
        ctx.fillRect(point.x - w / 2, point.y - top, w * ratio, 4);
      }
      if (unit.kind === "gunner" && ((unit.heat || 0) > 5 || unit.overheated)) {
        const heat = clamp((unit.heat || 0) / 100, 0, 1);
        ctx.fillStyle = "rgba(0,0,0,.62)";
        ctx.fillRect(point.x - w / 2, point.y - top + 7, w, 4);
        ctx.fillStyle = unit.overheated ? "#ff4c38" : heat > .72 ? "#ff9a45" : "#ffd36a";
        ctx.fillRect(point.x - w / 2, point.y - top + 7, w * heat, 4);
      }
      if (unit.prepReloadTimer > 0 && unit.prepReloadMax > 0) {
        const p = clamp(1 - unit.prepReloadTimer / unit.prepReloadMax, 0, 1);
        ctx.globalAlpha = .62;
        ctx.fillStyle = "rgba(0,0,0,.62)";
        roundRect(point.x - 20, point.y - top - 10, 40, 5, 3);
        ctx.fill();
        ctx.fillStyle = "#ffbd66";
        ctx.fillRect(point.x - 18, point.y - top - 8, 36 * p, 2);
      }
      ctx.restore();
    }
    function drawUnitAmmoBadge(unit, cx, cy, scale = 1) {
      const infinite = ammoInfinite();
      const ammo = Math.max(0, Math.floor(Number(unit.ammo) || 0));
      const magazine = Math.max(1, Math.floor(Number(unit.magazine) || 1));
      const empty = !infinite && ammo <= 0;
      const text = infinite ? "∞" : `${ammo}/${magazine}`;
      const height = 18 * scale;
      ctx.save();
      ctx.font = `900 ${11 * scale}px Arial`;
      const width = empty ? 25 * scale : Math.max(38 * scale, ctx.measureText(text).width + 13 * scale);
      const x = cx - width / 2, y = cy - height / 2;
      ctx.fillStyle = "rgba(8,9,8,.91)";
      roundRect(x,y,width,height,3*scale); ctx.fill();
      ctx.strokeStyle = empty ? "rgba(178,70,48,.95)" : "rgba(221,167,77,.92)";
      ctx.lineWidth = Math.max(1,scale);
      roundRect(x+.5,y+.5,width-1,height-1,3*scale); ctx.stroke();
      ctx.fillStyle = "rgba(255,207,112,.16)";
      ctx.fillRect(x+3*scale,y+3*scale,2*scale,height-6*scale);
      if (empty) {
        ctx.translate(cx,cy);
        ctx.rotate(-.12);
        ctx.fillStyle = "#b39a72";
        roundRect(-7*scale,-2.5*scale,10*scale,5*scale,2*scale); ctx.fill();
        ctx.beginPath(); ctx.moveTo(3*scale,-2.5*scale); ctx.lineTo(8*scale,0); ctx.lineTo(3*scale,2.5*scale); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#e2553d"; ctx.lineWidth = 2*scale; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-8*scale,6*scale); ctx.lineTo(8*scale,-6*scale); ctx.stroke();
      } else {
        ctx.fillStyle = infinite ? "#f4d96f" : ammo / magazine <= .25 ? "#f09a55" : "#f4e2b7";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(text,cx,cy+.5*scale);
      }
      if (unit.reloadTimer > 0 && !infinite) {
        const reload = clamp(1 - unit.reloadTimer / Math.max(.01,unit.reloadTime || 1),0,1);
        ctx.fillStyle = "#e78c42"; ctx.fillRect(x+2*scale,y+height-2*scale,(width-4*scale)*reload,1*scale);
      }
      ctx.restore();
    }
    function drawScavengerUnitSprite(unit) {
      return drawAnchoredUnitSprite(unit, unitScavengerFrames, unitSpriteSize(unit), {
        recoil: .008,
        shadowW: 25,
        flashScale: .72,
        flashColor: "rgba(255,164,62,.78)"
      });
    }
    function drawRiflemanUnitSprite(unit) {
      return drawAnchoredUnitSprite(unit, unitRiflemanFrames, unitSpriteSize(unit), {
        recoil: .006,
        shadowW: 25,
        flashScale: .86,
        flashColor: "rgba(144,214,255,.76)"
      });
    }
    function drawGunnerUnitSprite(unit) {
      return drawAnchoredUnitSprite(unit, unitGunnerFrames, unitSpriteSize(unit), {
        recoil: .012,
        shadowW: 25,
        flashScale: 1.15,
        flashColor: "rgba(255,116,28,.82)"
      });
    }
    function drawAnchoredUnitSprite(unit, frames, size, profile) {
      const frame = frames && frames[0];
      if (!frame || !frame.complete || !frame.naturalWidth) return false;
      const sourceSize = 256;
      const sourceMuzzle = { x: 84, y: 103 };
      const muzzle = shotOrigin(unit);
      const spriteAnchor = unitSpriteAnchor(unit);
      const point = unitDisplayPoint(unit);
      const flash = clamp(unit.flash || 0, 0, 1);
      const shadowScale = size / unitSpriteDefault(unitPlacementKind(unit));

      ctx.fillStyle = "rgba(0,0,0,.48)";
      ellipse(point.x + 2, point.y + 12, profile.shadowW * shadowScale, 8 * shadowScale);

      ctx.save();
      ctx.translate(spriteAnchor.x, spriteAnchor.y);
      ctx.rotate(flash * profile.recoil);
      ctx.scale(-1, 1);
      ctx.drawImage(
        frame,
        -sourceMuzzle.x * size / sourceSize,
        -sourceMuzzle.y * size / sourceSize,
        size,
        size
      );
      ctx.restore();

      if (flash > 0) drawUnitMuzzleFlash(muzzle, flash, raidFlashProfile(unit.kind));
      return true;
    }
    function drawUnitMuzzleFlash(muzzle, flash, profile) {
      const scale = profile.flashScale;
      ctx.save();
      ctx.translate(muzzle.x, muzzle.y);
      ctx.scale(scale, scale);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = flash;
      ctx.fillStyle = "#fff7cc";
      ctx.beginPath();
      ctx.moveTo(-2, -2);
      ctx.lineTo(22, -7);
      ctx.lineTo(14, 0);
      ctx.lineTo(24, 6);
      ctx.lineTo(-2, 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = profile.flashColor;
      ctx.beginPath();
      ctx.moveTo(2, -4);
      ctx.lineTo(34, 0);
      ctx.lineTo(2, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    function drawStunSparks(enemy, x, y, radius) {
      if (enemy.stun <= 0) return;
      const span = Math.min(72, Math.max(18, radius * .85));
      const fade = clamp(enemy.stun / .32, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "#55dfff";
      ctx.shadowBlur = 7;
      for (let i = 0; i < 3; i++) {
        const phase = game.time * 25 + enemy.id * 1.73 + i * 2.2;
        const sx = x + Math.sin(phase) * span * .6;
        const sy = y - span * .55 + i * span * .4;
        const dx = (i % 2 ? -1 : 1) * span * .28;
        ctx.globalAlpha = fade * (.35 + .24 * Math.pow(Math.sin(phase * 1.3), 2));
        ctx.strokeStyle = "#79dfff";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + dx * .35, sy - 7);
        ctx.lineTo(sx + dx * .62, sy + 2);
        ctx.lineTo(sx + dx, sy - 9);
        ctx.stroke();
        ctx.globalAlpha *= .8;
        ctx.strokeStyle = "#e8fbff";
        ctx.lineWidth = .9;
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawWeakSpotRupture(enemy, x, y, scale) {
      if (enemy.weakActive <= 0) return;
      const pulse = .75 + Math.sin(game.time * 9 + enemy.id) * .12;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = "#260d0b";
      ctx.beginPath();
      ctx.moveTo(-13, -3); ctx.lineTo(-4, -8); ctx.lineTo(2, -5);
      ctx.lineTo(10, -10); ctx.lineTo(7, 1); ctx.lineTo(13, 7);
      ctx.lineTo(1, 5); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill();
      ctx.shadowColor = "#ff7c35";
      ctx.shadowBlur = 9;
      ctx.strokeStyle = "#d9552d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, 2); ctx.lineTo(-4, -2); ctx.lineTo(0, 1);
      ctx.lineTo(6, -4); ctx.lineTo(4, 3); ctx.lineTo(10, 6);
      ctx.stroke();
      ctx.strokeStyle = "#ffc078";
      ctx.lineWidth = .85;
      ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(0, 1); ctx.lineTo(6, -4); ctx.stroke();
      ctx.restore();
    }
    function drawAcidGlow(enemy, cx, cy, radius) {
      if (!game.boosterAcidRounds) return;
      const slowed = (enemy.slowTimer || 0) > 0 && (enemy.slowMult || 1) <= .25;
      const glow = Math.max(enemy.acidFlash || 0, slowed ? .6 : 0);
      if (glow <= 0) return;
      ctx.save();
      ctx.strokeStyle = "#9cff57";
      ctx.lineWidth = 3;
      ctx.globalAlpha = Math.min(.85, .3 + glow * .55) * (.82 + Math.sin(game.time * 9) * .18);
      strokeCircle(cx, cy, radius + 5);
      ctx.restore();
    }
    function drawEnemies() {
      for (let i = 0; i < game.enemies.length; i++) {
        const enemy = game.enemies[i];
        if (isRaiderVehicle(enemy.kind)) { drawRaiderVehicle(enemy); continue; }
        if (enemy.kind === "raiderSoldier") { drawConvoySoldier(enemy); continue; }
        if (enemy.kind === "runner" && drawRunnerSprite(enemy)) continue;
        if (enemy.kind === "raider" && drawRaiderSprite(enemy)) continue;
        if (enemy.kind === "tank" && drawTankSprite(enemy)) continue;
        if (enemy.kind === "miniboss" && drawMinibossSprite(enemy)) continue;
        if (enemy.kind === "megaBoss" && drawMegaBossSprite(enemy)) continue;
        if (enemy.kind === "boss" && drawBossSprite(enemy)) continue;
        const cfg = CONFIG.enemies[enemy.kind];
        const hp = Math.max(0, enemy.hp / enemy.maxHp);
        ctx.fillStyle = "rgba(0,0,0,.45)"; ellipse(enemy.x, enemy.y + enemy.r * .8, enemy.r * 1.2, enemy.r * .35);
        ctx.fillStyle = enemy.flash > 0 ? "#fff" : cfg.color; circle(enemy.x, enemy.y, enemy.r);
        ctx.fillStyle = "#171010"; circle(enemy.x + enemy.r * .34, enemy.y - enemy.r * .16, Math.max(4, enemy.r * .18));
        ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(enemy.x - 28, enemy.y - enemy.r - 18, 56, 6);
        ctx.fillStyle = hp > .4 ? "#95df5a" : "#ff543e"; ctx.fillRect(enemy.x - 28, enemy.y - enemy.r - 18, 56 * hp, 6);
        drawStunSparks(enemy, enemy.x, enemy.y, enemy.r + 7);
        drawAcidGlow(enemy, enemy.x, enemy.y, enemy.r + 7);
      }
    }
    function raiderVehicleArt(kind) {
      const specs = {
        raiderBuggy: { image: images.raiderBuggy, width: 148, archY: .76, wheels: [[.255, 16], [.817, 16]] },
        raiderPickup: { image: images.raiderPickup, width: 170, archY: .86, wheels: [[.225, 17], [.798, 17]] },
        raiderRam: { image: images.raiderRam, width: 188, archY: .79, wheels: [[.30, 19], [.78, 19]] },
        raiderTransport: { image: images.raiderTransport, width: 200, archY: .83, wheels: [[.18, 17], [.51, 17], [.77, 17]] }
      };
      return specs[kind];
    }
    function raiderPickupMuzzle(enemy) {
      const art = raiderVehicleArt("raiderPickup");
      const height = art.image.naturalWidth ? art.width * art.image.naturalHeight / art.image.naturalWidth : art.width * .4;
      return { x: enemy.x - art.width * .5 + art.width * .27,
        y: enemy.y + 14 - height * art.archY + height * .09 };
    }
    function drawRaiderWheel(x, y, radius, angle) {
      const wheel = images.raidWheel;
      if (!wheel.complete || !wheel.naturalWidth) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.drawImage(wheel, -radius, -radius, radius * 2, radius * 2);
      ctx.restore();
    }
    function drawRaiderVehicle(enemy) {
      const art = raiderVehicleArt(enemy.kind);
      if (!art) return;
      const { image, width, archY, wheels } = art;
      const height = image.naturalWidth ? width * image.naturalHeight / image.naturalWidth : width / 2.5;
      const left = enemy.x - width / 2;
      const angle = Number(enemy.vehicleWheelAngle) || 0;
      const speed = Math.abs(enemy.vehicleVelocity || 0);
      const rock = speed > 5 ? Math.sin(game.time * 11 + enemy.id) * Math.min(1.5, speed / 80) : 0;
      const hpRatio = clamp(enemy.hp / enemy.maxHp, 0, 1);
      ctx.fillStyle = "rgba(0,0,0,.46)"; ellipse(enemy.x, enemy.y + 25, width * .52, 11);
      ctx.save();
      ctx.translate(enemy.flash > 0 ? Math.sin(game.time * 90) * 2 : 0, rock);
      for (const [position, radius] of wheels) drawRaiderWheel(left + width * position, enemy.y + 14, radius, angle);
      if (image.complete && image.naturalWidth) {
        ctx.globalAlpha = enemy.flash > 0 ? .78 : 1;
        ctx.drawImage(image, left, enemy.y + 14 - height * archY, width, height);
      }
      ctx.restore();
      if (enemy.kind === "raiderPickup" && enemy.vehicleGunFlash > 0) {
        const muzzle = raiderPickupMuzzle(enemy);
        ctx.save();
        ctx.translate(muzzle.x, muzzle.y);
        ctx.scale(-1, 1);
        drawUnitMuzzleFlash({ x: 0, y: 0 }, enemy.vehicleGunFlash,
          { flashScale: 1.15, flashColor: "rgba(255,116,28,.82)" });
        ctx.restore();
      }
      const hpY = enemy.y + 14 - height * archY - 13;
      ctx.fillStyle = "rgba(0,0,0,.64)"; ctx.fillRect(left, hpY, width, 6);
      ctx.fillStyle = hpRatio > .4 ? "#95df5a" : "#ff543e"; ctx.fillRect(left, hpY, width * hpRatio, 6);
      drawStunSparks(enemy, enemy.x, enemy.y - 15, width * .48);
      drawAcidGlow(enemy, enemy.x, enemy.y - 13, width * .48);
    }
    function drawConvoySoldier(enemy) {
      ctx.fillStyle = "rgba(0,0,0,.4)"; ellipse(enemy.x, enemy.y + 22, 19, 6);
      const sprite = images.raiderKamikazeRun;
      if (sprite.complete && sprite.naturalWidth) {
        const frame = Math.floor(game.time * 9 + enemy.animOffset) % 36;
        const frameWidth = sprite.naturalWidth / 6;
        const frameHeight = sprite.naturalHeight / 6;
        ctx.save();
        ctx.translate(enemy.x, enemy.y);
        ctx.scale(-1, 1);
        ctx.globalAlpha = enemy.flash > 0 ? .76 : 1;
        ctx.drawImage(sprite, frame % 6 * frameWidth, Math.floor(frame / 6) * frameHeight, frameWidth, frameHeight, -50, -28, 100, 68);
        ctx.restore();
      }
      const ratio = clamp(enemy.hp / enemy.maxHp, 0, 1);
      ctx.fillStyle = "#111"; ctx.fillRect(enemy.x - 26, enemy.y - 42, 52, 5);
      ctx.fillStyle = ratio > .4 ? "#95df5a" : "#ff543e"; ctx.fillRect(enemy.x - 26, enemy.y - 42, 52 * ratio, 5);
      drawStunSparks(enemy, enemy.x, enemy.y - 12, 28);
    }
    function drawRunnerSprite(enemy) {
      const attacking = enemy.attacking && runnerAttackFrames[0] && runnerAttackFrames[0].complete;
      const frames = attacking ? runnerAttackFrames : (runnerAnimations[enemy.anim] || runnerAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 13 : 12;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 96;
      const h = 96;
      const gy = enemy.y + 16;
      ctx.fillStyle = "rgba(0,0,0,.45)";
      ellipse(enemy.x, enemy.y + 27, 34, 9);
      ctx.save();
      ctx.globalAlpha = enemy.flash > 0 ? .72 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .64, w, h);
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.55)";
      ctx.fillRect(enemy.x - 27, enemy.y - 68, 54, 5);
      ctx.fillStyle = hp > .4 ? "#95df5a" : "#ff543e";
      ctx.fillRect(enemy.x - 27, enemy.y - 68, 54 * hp, 5);
      drawStunSparks(enemy, enemy.x, enemy.y - 20, 28);
      drawAcidGlow(enemy, enemy.x, enemy.y - 20, 28);
      return true;
    }
    function drawRaiderSprite(enemy) {
      const attacking = enemy.attacking && raiderAttackFrames[0] && raiderAttackFrames[0].complete;
      const frames = attacking ? raiderAttackFrames : (raiderAnimations[enemy.anim] || raiderAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 11 : 11;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 108;
      const h = 108;
      const gy = enemy.y + 16;
      ctx.fillStyle = "rgba(0,0,0,.48)";
      ellipse(enemy.x, enemy.y + 27, 35, 9);
      ctx.save();
      ctx.globalAlpha = enemy.flash > 0 ? .72 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .65, w, h);
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.55)";
      ctx.fillRect(enemy.x - 29, enemy.y - 74, 58, 5);
      ctx.fillStyle = hp > .4 ? "#95df5a" : "#ff543e";
      ctx.fillRect(enemy.x - 29, enemy.y - 74, 58 * hp, 5);
      drawStunSparks(enemy, enemy.x, enemy.y - 21, 30);
      drawAcidGlow(enemy, enemy.x, enemy.y - 21, 30);
      return true;
    }
    function drawTankSprite(enemy) {
      const attacking = enemy.attacking && tankAttackFrames[0] && tankAttackFrames[0].complete;
      const frames = attacking ? tankAttackFrames : (tankAnimations[enemy.anim] || tankAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 8 : 8;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 154;
      const h = 154;
      const gy = enemy.y + 18;
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ellipse(enemy.x, enemy.y + 32, 48, 12);
      ctx.save();
      ctx.globalAlpha = enemy.flash > 0 ? .76 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .68, w, h);
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.58)";
      ctx.fillRect(enemy.x - 38, enemy.y - 99, 76, 6);
      ctx.fillStyle = hp > .4 ? "#95df5a" : "#ff543e";
      ctx.fillRect(enemy.x - 38, enemy.y - 99, 76 * hp, 6);
      drawStunSparks(enemy, enemy.x, enemy.y - 30, 42);
      drawAcidGlow(enemy, enemy.x, enemy.y - 30, 42);
      return true;
    }
    function drawMinibossSprite(enemy) {
      const attacking = enemy.attacking && minibossAttackFrames[0] && minibossAttackFrames[0].complete;
      const frames = attacking ? minibossAttackFrames : (minibossAnimations[enemy.anim] || minibossAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 8 : 7;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 188;
      const h = 188;
      const gy = enemy.y + 20;
      ctx.fillStyle = "rgba(0,0,0,.54)";
      ellipse(enemy.x, enemy.y + 36, 60, 15);
      ctx.save();
      ctx.globalAlpha = enemy.flash > 0 ? .78 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .7, w, h);
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.6)";
      ctx.fillRect(enemy.x - 52, enemy.y - 126, 104, 8);
      ctx.fillStyle = hp > .4 ? "#95df5a" : "#ff543e";
      ctx.fillRect(enemy.x - 52, enemy.y - 126, 104 * hp, 8);
      drawStunSparks(enemy, enemy.x, enemy.y - 38, 54);
      drawAcidGlow(enemy, enemy.x, enemy.y - 38, 54);
      return true;
    }
    function drawBossSprite(enemy) {
      const attacking = enemy.attacking;
      const frames = attacking && bossAttackFrames[0] && bossAttackFrames[0].complete ? bossAttackFrames : (bossAnimations[enemy.anim] || bossAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 10 : 6;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 314;
      const h = 314;
      const gy = enemy.y + 24;
      ctx.fillStyle = "rgba(0,0,0,.62)";
      ellipse(enemy.x, enemy.y + 48, 86, 20);
      ctx.save();
      ctx.filter = "hue-rotate(-28deg) saturate(1.55) brightness(.7) contrast(1.28)";
      ctx.globalAlpha = enemy.flash > 0 ? .8 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .72, w, h);
      ctx.restore();
      drawWeakSpotRupture(enemy, enemy.x - 18, enemy.y - 108, 1);
      ctx.fillStyle = "rgba(0,0,0,.72)";
      ctx.fillRect(enemy.x - 82, enemy.y - 204, 164, 12);
      ctx.fillStyle = "#7a1010";
      ctx.fillRect(enemy.x - 82, enemy.y - 204, 164 * hp, 12);
      ctx.strokeStyle = "#f6b36a";
      ctx.lineWidth = 2;
      ctx.strokeRect(enemy.x - 82, enemy.y - 204, 164, 12);
      drawStunSparks(enemy, enemy.x, enemy.y - 55, 82);
      drawAcidGlow(enemy, enemy.x, enemy.y - 55, 82);
      return true;
    }
    function drawMegaBossSprite(enemy) {
      const attacking = enemy.attacking;
      const frames = attacking && bossAttackFrames[0] && bossAttackFrames[0].complete ? bossAttackFrames : (bossAnimations[enemy.anim] || bossAnimations[0]);
      const ready = frames && frames.length && frames[0].complete && frames[0].naturalWidth;
      if (!ready) return false;
      const frameSpeed = attacking ? 8 : 4;
      const frame = frames[(Math.floor(game.time * frameSpeed + enemy.animOffset) % frames.length + frames.length) % frames.length];
      if (!frame.complete || !frame.naturalWidth) return false;
      const hp = Math.max(0, enemy.hp / enemy.maxHp);
      const w = 430;
      const h = 430;
      const gy = enemy.y + 34;
      ctx.save();
      ctx.globalAlpha = .22 + Math.sin(game.time * 5) * .06;
      ctx.fillStyle = "#ff2d24";
      ellipse(enemy.x, enemy.y + 58, 130, 28);
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.72)";
      ellipse(enemy.x, enemy.y + 62, 116, 25);
      ctx.save();
      ctx.filter = "hue-rotate(-42deg) saturate(1.9) brightness(.62) contrast(1.45)";
      ctx.globalAlpha = enemy.flash > 0 ? .82 : 1;
      ctx.drawImage(frame, enemy.x - w * .5, gy - h * .72, w, h);
      ctx.restore();
      drawWeakSpotRupture(enemy, enemy.x - 24, enemy.y - 154, 1.45);
      ctx.fillStyle = "rgba(0,0,0,.78)";
      ctx.fillRect(enemy.x - 124, enemy.y - 286, 248, 16);
      ctx.fillStyle = "#9b0e0e";
      ctx.fillRect(enemy.x - 124, enemy.y - 286, 248 * hp, 16);
      ctx.strokeStyle = "#ffcf86";
      ctx.lineWidth = 3;
      ctx.strokeRect(enemy.x - 124, enemy.y - 286, 248, 16);
      ctx.font = "900 14px Arial";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffcf86";
      ctx.fillText(t("events.mega_boss"), enemy.x, enemy.y - 296);
      drawStunSparks(enemy, enemy.x, enemy.y - 72, 118);
      drawAcidGlow(enemy, enemy.x, enemy.y - 72, 118);
      return true;
    }
    function drawCorpses() {
      for (let i = 0; i < game.corpses.length; i++) {
        const corpse = game.corpses[i];
        if (corpse.vehicle) { drawRaiderVehicleWreck(corpse); continue; }
        const deathFrames = corpse.kind === "boss" || corpse.kind === "megaBoss"
          ? bossDeathFrames
          : corpse.kind === "miniboss"
          ? minibossDeathFrames
          : corpse.kind === "tank"
            ? tankDeathFrames
            : corpse.kind === "raider"
              ? raiderDeathFrames
              : runnerDeathFrames;
        const progress = Math.min(1, corpse.t / corpse.duration);
        const frameIndex = Math.min(deathFrames.length - 1, Math.floor(progress * deathFrames.length));
        const frame = deathFrames[frameIndex];
        const fadeStart = corpse.duration + Math.max(0, corpse.hold - .35);
        const alpha = corpse.t <= fadeStart ? 1 : Math.max(0, 1 - (corpse.t - fadeStart) / .35);
        const gy = corpse.y + corpseGroundOffset(corpse.kind);
        ctx.fillStyle = "rgba(0,0,0,.42)";
        ctx.globalAlpha = alpha;
        ellipse(corpse.x, gy + 31, 46, 11);
        if (frame && frame.complete && frame.naturalWidth) {
          const size = corpse.kind === "megaBoss" ? 520 : corpse.kind === "boss" ? 410 : corpse.kind === "miniboss" ? 270 : corpse.kind === "tank" ? 226 : corpse.kind === "raider" ? 176 : 170;
          ctx.drawImage(frame, corpse.x - size * .5, gy - size * .64, size, size);
        } else {
          ctx.fillStyle = "#6d3a37";
          roundRect(corpse.x - 30, gy - 10, 62, 20, 8);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    function drawRaiderVehicleWreck(corpse) {
      const alpha = clamp((corpse.duration + corpse.hold - corpse.t) / .7, 0, 1);
      const art = raiderVehicleArt(corpse.kind);
      ctx.save(); ctx.globalAlpha = alpha;
      const lift = Math.max(0, 1 - corpse.t / .75) * Math.sin(Math.min(1, corpse.t / .75) * Math.PI) * 25;
      ctx.fillStyle = "rgba(0,0,0,.42)"; ellipse(corpse.x, corpse.y + 23, corpse.r + 8, 10);
      ctx.translate(corpse.x, corpse.y - lift);
      ctx.rotate(Math.min(.19, corpse.t * .25) * (corpse.kind === "raiderRam" ? -1 : 1));
      if (art && art.image.complete && art.image.naturalWidth) {
        const height = art.width * art.image.naturalHeight / art.image.naturalWidth;
        ctx.filter = "brightness(.48) sepia(.35)";
        ctx.drawImage(art.image, -art.width / 2, 14 - height * art.archY, art.width, height);
        ctx.filter = "none";
      }
      ctx.restore();
      ctx.save(); ctx.globalAlpha = alpha;
      for (const fragment of corpse.fragments || []) {
        ctx.save(); ctx.translate(fragment.x, fragment.y); ctx.rotate(fragment.angle);
        if (fragment.wheel) drawRaiderWheel(0, 0, fragment.size, 0);
        else { ctx.fillStyle = "#716357"; ctx.fillRect(-fragment.size, -2, fragment.size * 2, 4); }
        ctx.restore();
      }
      ctx.restore();
      if (corpse.t < 1.4) {
        ctx.save(); ctx.globalAlpha = (1 - corpse.t / 1.4) * .48;
        ctx.fillStyle = "#ef6f2b"; ellipse(corpse.x, corpse.y + 17, corpse.r * 1.2, 9);
        ctx.restore();
      }
    }
    function corpseGroundOffset(kind) {
      if (kind === "boss") return 24;
      if (kind === "miniboss") return 20;
      if (kind === "tank") return 18;
      return 16;
    }
    function drawShots() {
      for (let i = 0; i < game.shots.length; i++) {
        const shot = game.shots[i];
        if (shot.kind === "legendaryMinigun") {
          drawLegendaryMinigunTracer(shot);
          continue;
        }
        if (shot.kind === "bullet") {
          drawBulletProjectile(shot);
          continue;
        }
        if (shot.kind === "teslaArc") {
          drawTeslaArc(shot);
          continue;
        }
        ctx.strokeStyle = shot.color;
        ctx.lineWidth = shot.width;
        ctx.globalAlpha = Math.max(0, shot.life / shot.max);
        line(shot.x, shot.y, shot.tx, shot.ty);
      }
      ctx.globalAlpha = 1;
    }
    function drawTeslaArc(shot) {
      const fade = clamp(shot.life / shot.max, 0, 1);
      const dx = shot.tx - shot.x;
      const dy = shot.ty - shot.y;
      const length = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / length;
      const ny = dx / length;
      const points = [{ x: shot.x, y: shot.y }];
      for (let i = 1; i < 9; i++) {
        const t = i / 9;
        const jag = (Math.sin(i * 12.7 + shot.spark * 31) + Math.sin(i * 7.3 + shot.spark * 17)) * 5;
        points.push({ x: shot.x + dx * t + nx * jag, y: shot.y + dy * t + ny * jag });
      }
      points.push({ x: shot.tx, y: shot.ty });
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      drawBoltPath(points, "rgba(70,210,255," + (.14 * fade) + ")", 12);
      drawBoltPath(points, "rgba(88,224,255," + (.52 * fade) + ")", 4);
      drawBoltPath(points, "rgba(244,255,255," + (.85 * fade) + ")", 1.3);
      ctx.restore();
    }
    function drawBulletProjectile(shot) {
      const progress = clamp(1 - shot.life / shot.max, 0, 1);
      const dx = shot.tx - shot.x;
      const dy = shot.ty - shot.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const nx = dx / distance;
      const ny = dy / distance;
      const travel = distance * (.04 + progress * .96);
      const x = shot.x + nx * travel;
      const y = shot.y + ny * travel;
      const tail = Math.min(34 + shot.width * 3, travel);
      const alpha = Math.sin(Math.PI * clamp(progress * 1.12, 0, 1));

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.globalAlpha = .28 * alpha;
      ctx.strokeStyle = shot.color;
      ctx.lineWidth = 7 + shot.width * 1.6;
      line(x - nx * tail, y - ny * tail, x, y);
      ctx.globalAlpha = .7 * alpha;
      ctx.strokeStyle = shot.color;
      ctx.lineWidth = 2.2 + shot.width * .7;
      line(x - nx * tail * .72, y - ny * tail * .72, x, y);
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(dy, dx));
      ctx.globalAlpha = .98 * alpha;
      ctx.fillStyle = "#fff4bd";
      roundRect(-5, -1.7, 12 + shot.width * 1.2, 3.4, 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.95)";
      circle(5 + shot.width * .5, 0, 1.5 + shot.width * .28);
      ctx.restore();
    }
    function drawLegendaryMinigunTracer(shot) {
      const progress = clamp(1 - shot.life / shot.max, 0, 1);
      const dx = shot.tx - shot.x;
      const dy = shot.ty - shot.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const nx = dx / distance;
      const ny = dy / distance;
      const travel = distance * progress;
      const jitter = (shot.spark - .5) * 3;
      const x = shot.x + nx * travel - ny * jitter;
      const y = shot.y + ny * travel + nx * jitter;
      const tail = Math.min(shot.width > 2 ? 68 : 44, travel);
      const alpha = Math.min(1, .4 + progress * 8) * Math.min(1, (1 - progress) * 8);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.globalAlpha = alpha * .32;
      ctx.strokeStyle = "#3eaeff";
      ctx.lineWidth = shot.width * 5;
      line(x - nx * tail, y - ny * tail, x, y);
      ctx.globalAlpha = alpha * .85;
      ctx.strokeStyle = "#78d8ff";
      ctx.lineWidth = shot.width * 1.7;
      line(x - nx * tail * .8, y - ny * tail * .8, x, y);
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(dy, dx));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#e9faff";
      roundRect(-5, -1.8, 13 + shot.width * 1.5, 3.6, 2);
      ctx.fill();
      ctx.fillStyle = "#b2e9ff";
      circle(7 + shot.width * .5, 0, 1.5 + shot.width * .3);
      ctx.restore();
    }
    function drawLegendaryShells() {
      if (!game.legendaryShells) return;
      for (let i = 0; i < game.legendaryShells.length; i++) {
        const shell = game.legendaryShells[i];
        ctx.save();
        ctx.translate(shell.x, shell.y);
        ctx.rotate(typeof shell.angle === "number" ? shell.angle : 0);
        ctx.globalAlpha = .24;
        ctx.fillStyle = "#ffb35c";
        ellipse(-18, 0, 28, 7);
        ctx.globalAlpha = 1;
        if (images.legendaryMortarShell.complete && images.legendaryMortarShell.naturalWidth) {
          ctx.shadowColor = "rgba(255,179,92,.42)";
          ctx.shadowBlur = 8;
          ctx.drawImage(images.legendaryMortarShell, -28, -14, 56, 28);
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = "#566140";
          roundRect(-22, -8, 38, 16, 6); ctx.fill();
          ctx.fillStyle = "#171a17";
          roundRect(10, -7, 18, 14, 7); ctx.fill();
          ctx.fillStyle = "#ffcf86";
          roundRect(-27, -5, 8, 10, 3); ctx.fill();
        }
        ctx.restore();
      }
    }
    function drawLegendaryBolts() {
      if (!game.legendaryBolts) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 0; i < game.legendaryBolts.length; i++) {
        const bolt = game.legendaryBolts[i];
        const a = clamp(bolt.life / bolt.max, 0, 1);
        drawBoltPath(bolt.points, "rgba(70,220,255," + (.20 * a) + ")", 15 - bolt.chainIndex * 2);
        drawBoltPath(bolt.points, "rgba(116,238,255," + (.55 * a) + ")", 6 - bolt.chainIndex * .7);
        drawBoltPath(bolt.points, "rgba(245,255,255," + (.92 * a) + ")", 2.2);
        for (let b = 0; b < bolt.branches.length; b++) {
          drawBoltPath(bolt.branches[b], "rgba(120,240,255," + (.28 * a) + ")", 3);
          drawBoltPath(bolt.branches[b], "rgba(248,255,255," + (.62 * a) + ")", 1.1);
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    function drawBoltPath(points, color, width) {
      if (!points || points.length < 2) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(.8, width);
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.stroke();
    }
    function drawGrenades() {
      if (game.aimItem) {
        ctx.save();
        ctx.strokeStyle = game.aimItem === "decoy" ? "#9fd0b8" : "#ffcf86";
        ctx.lineWidth = 3;
        ctx.globalAlpha = .45 + Math.sin(game.time * 9) * .12;
        line(CONFIG.defenseHitX + 30, CONFIG.roadY - 75, CONFIG.spawnX - 70, CONFIG.roadY - 75);
        line(CONFIG.defenseHitX + 30, CONFIG.roadY + 75, CONFIG.spawnX - 70, CONFIG.roadY + 75);
        ctx.font = "900 18px Arial";
        ctx.fillStyle = game.aimItem === "decoy" ? "#9fd0b8" : "#ffcf86";
        ctx.textAlign = "center";
        ctx.fillText(game.aimItem === "airstrike" ? t("combat.road_click_airstrike") : game.aimItem === "decoy" ? t("combat.road_click_decoy") : game.aimItem === "cassette" ? t("combat.road_click_cassette") : t("combat.road_click_grenade"), CONFIG.width * .58, CONFIG.roadY - 105);
        ctx.restore();
      }
      for (let i = 0; i < game.grenadeProjectiles.length; i++) {
        const g = game.grenadeProjectiles[i];
        const p = clamp(g.t / g.duration, 0, 1);
        const scale = g.cassetteCluster ? .85 + p * .45 : g.cassette ? .55 + p * .45 : .42 + p * .58;
        ctx.save();
        ctx.globalAlpha = .18 + p * .34;
        ctx.fillStyle = "#000";
        ellipse(g.tx, g.ty + 15, 9 + 13 * p, 3 + 4 * p);
        ctx.globalAlpha = g.cassette ? .22 : .16;
        ctx.strokeStyle = g.cassette ? "#ffe09a" : "#ffcf86";
        ctx.lineWidth = g.cassette ? 1.5 : 2;
        ctx.beginPath();
        const steps = 14;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps * p;
          const ease = 1 - Math.pow(1 - t, 2);
          const x = g.sx + (g.tx - g.sx) * ease;
          const y = g.sy + (g.ty - g.sy) * ease - Math.sin(t * Math.PI) * g.arc;
          if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.translate(g.x, g.y);
        ctx.rotate(g.spin * (p * Math.PI * 3.6));
        const grenadeImage = (g.cassette || g.cassetteCluster) ? images.cassetteGrenade : images.grenade;
        if (grenadeImage.complete && grenadeImage.naturalWidth) {
          const w = (g.cassetteCluster ? 41 : g.cassette ? 23 : 28) * scale;
          const h = (g.cassetteCluster ? 24 : g.cassette ? 13.5 : 28) * scale;
          ctx.drawImage(grenadeImage, -w * .5, -h * .55, w, h);
        } else {
          ctx.fillStyle = "#2c332b";
          circle(0, 0, 8 * scale);
        }
        ctx.restore();
      }
      for (let i = 0; i < game.grenades.length; i++) {
        const g = game.grenades[i];
        const ratio = clamp(g.t / g.max, 0, 1);
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,.42)";
        ellipse(g.x, g.y + 16, 17, 5);
        const landedImage = g.cassette ? images.cassetteGrenade : images.grenade;
        if (landedImage.complete && landedImage.naturalWidth) {
          const pop = g.landed > 0 ? Math.sin((1 - g.landed / .16) * Math.PI) * .12 : 0;
          const size = (g.cassette ? 26 : 26) * (1 + pop);
          const w = g.cassette ? size * .85 : size;
          const h = g.cassette ? size * .5 : size;
          ctx.drawImage(landedImage, g.x - w * .5, g.y - h * .75, w, h);
        } else {
          ctx.fillStyle = "#2c332b";
          circle(g.x, g.y, g.cassette ? 5 : 8);
        }
        ctx.strokeStyle = "#ffcf86";
        ctx.lineWidth = 2;
        ctx.globalAlpha = .35;
        strokeCircle(g.x, g.y, (g.cassette ? CONFIG.cassetteGrenade.radius : CONFIG.grenade.radius));
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffcf86";
        ctx.fillRect(g.x - (g.cassette ? 12 : 18), g.y - (g.cassette ? 18 : 24), (g.cassette ? 24 : 36) * ratio, 4);
        ctx.restore();
      }
    }
    function megaSpitPoint(p, ratio) {
      const t = clamp(ratio, 0, 1);
      const ease = 1 - Math.pow(1 - t, 2);
      return { x: p.sx + (p.tx - p.sx) * ease,
        y: p.sy + (p.ty - p.sy) * ease - Math.sin(t * Math.PI) * p.arc };
    }
    function drawMegaProjectiles() {
      for (let i = 0; i < game.megaProjectiles.length; i++) {
        const p = game.megaProjectiles[i];
        const ratio = clamp(p.t / p.duration, 0, 1);
        const previous = megaSpitPoint(p, Math.max(0, ratio - .025));
        const angle = Math.atan2(p.y - previous.y, p.x - previous.x);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let d = 18; d >= 1; d--) {
          const trailRatio = ratio - d * .012;
          if (trailRatio <= 0) continue;
          const drop = megaSpitPoint(p, trailRatio);
          const wobble = Math.sin(d * 8.7 + p.spin * 3) * (2 + d * .3);
          const size = (d % 4 === 0 ? 3.2 : 1.4) * (1 - d / 24);
          ctx.globalAlpha = .18 + (1 - d / 18) * .48;
          ctx.fillStyle = d % 3 === 0 ? "#b5ec78" : "#73ae43";
          ctx.beginPath();
          ctx.ellipse(drop.x, drop.y + wobble, size * 1.8, size, angle, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        ctx.scale(.9 + ratio * .16, .9 + ratio * .16);
        const slime = ctx.createLinearGradient(-76, -8, 25, 7);
        slime.addColorStop(0, "rgba(67,112,34,.12)");
        slime.addColorStop(.35, "#547e30");
        slime.addColorStop(.72, "#7cab3e");
        slime.addColorStop(1, "#bbdc70");
        ctx.shadowColor = "rgba(135,222,64,.38)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = slime;
        ctx.beginPath();
        ctx.moveTo(29, 0);
        ctx.bezierCurveTo(20, -12, 7, -15, -5, -11);
        ctx.lineTo(-18, -14);
        ctx.quadraticCurveTo(-33, -7, -49, -9);
        ctx.quadraticCurveTo(-61, -12, -76, -3);
        ctx.quadraticCurveTo(-60, 1, -50, 3);
        ctx.lineTo(-33, 7);
        ctx.quadraticCurveTo(-22, 15, -9, 10);
        ctx.bezierCurveTo(6, 15, 20, 9, 29, 0);
        ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(25,58,25,.55)";
        ctx.beginPath();
        ctx.moveTo(19, 0);
        ctx.bezierCurveTo(7, -6, -9, -7, -28, -3);
        ctx.quadraticCurveTo(-20, 6, -5, 7);
        ctx.quadraticCurveTo(10, 8, 19, 0);
        ctx.fill();
        ctx.strokeStyle = "rgba(221,255,159,.72)";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(18, -5); ctx.quadraticCurveTo(6, -12, -13, -8);
        ctx.moveTo(-29, 7); ctx.quadraticCurveTo(-41, 12, -53, 6);
        ctx.stroke();
        ctx.strokeStyle = "rgba(150,205,88,.65)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-15, 10); ctx.quadraticCurveTo(-24, 19, -32, 23);
        ctx.moveTo(3, 10); ctx.quadraticCurveTo(-3, 18, -10, 20);
        ctx.stroke();
        ctx.restore();
      }
    }
    function drawStoreItems() {
      for (let i = 0; i < game.airstrikeRuns.length; i++) {
        const run = game.airstrikeRuns[i];
        const p = clamp(run.t / run.duration, 0, 1);
        const x = run.x0 + (run.x1 - run.x0) * p;
        const y = run.y + Math.sin(p * Math.PI * 2) * 10;
        ctx.save();
        ctx.globalAlpha = .18;
        ctx.fillStyle = "#000";
        ellipse(x - 20, CONFIG.roadY - 90, 96, 18);
        ctx.globalAlpha = 1;
        if (images.fighter.complete && images.fighter.naturalWidth) {
          ctx.drawImage(images.fighter, x - 118, y - 56, 236, 139);
        } else {
          ctx.fillStyle = "#343a3a";
          roundRect(x - 78, y - 18, 156, 36, 8);
          ctx.fill();
          ctx.fillStyle = "#9fd0b8";
          line(x - 40, y, x - 112, y + 36);
          line(x - 38, y, x - 112, y - 36);
        }
        ctx.globalAlpha = .35 + Math.sin(game.time * 32) * .1;
        ctx.fillStyle = "#ff8a3d";
        ellipse(x - 126, y + 13, 34, 8);
        ellipse(x - 138, y + 26, 24, 6);
        ctx.restore();
      }
      for (let i = 0; i < game.airstrikeBombs.length; i++) {
        const b = game.airstrikeBombs[i];
        const p = clamp(b.t / b.duration, 0, 1);
        const scale = .55 + p * .75;
        ctx.save();
        ctx.globalAlpha = .18 + p * .34;
        ctx.fillStyle = "#000";
        ellipse(b.tx, b.ty + 14, 10 + 22 * p, 3 + 5 * p);
        ctx.globalAlpha = .22;
        ctx.strokeStyle = "#ffcf86";
        ctx.lineWidth = 2;
        line(b.sx, b.sy, b.x, b.y);
        ctx.globalAlpha = 1;
        ctx.translate(b.x, b.y);
        ctx.rotate(-.55 + b.spin * p * .35);
        if (images.bomb.complete && images.bomb.naturalWidth) {
          const w = 34 * scale;
          const h = 34 * scale;
          ctx.drawImage(images.bomb, -w * .5, -h * .5, w, h);
        } else {
          ctx.fillStyle = "#3a442f";
          ellipse(0, 0, 9 * scale, 15 * scale);
        }
        ctx.restore();
      }
      for (let i = 0; i < game.airstrikeExplosions.length; i++) {
        const e = game.airstrikeExplosions[i];
        const p = 1 - clamp(e.t / e.max, 0, 1);
        const alpha = Math.sin((1 - p) * Math.PI * .5);
        const size = 205 * e.s * (.7 + p * .55);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.globalCompositeOperation = "lighter";
        if (images.airstrikeExplosion.complete && images.airstrikeExplosion.naturalWidth) {
          ctx.drawImage(images.airstrikeExplosion, e.x - size * .5, e.y - size * .72, size, size);
        } else {
          ctx.fillStyle = "#ff8a3d";
          circle(e.x, e.y, size * .28);
        }
        ctx.restore();
      }
      for (let i = 0; i < game.explosionSprites.length; i++) {
        const e = game.explosionSprites[i];
        const p = 1 - clamp(e.t / e.max, 0, 1);
        const alpha = Math.sin((1 - p) * Math.PI * .5);
        const size = (e.cassette ? 168 : 164) * e.s * (.72 + p * .5);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.globalCompositeOperation = "lighter";
        const explosionImage = e.emergency ? images.emergencyGateExplosion : (e.cassette ? images.cassetteExplosion : images.grenadeExplosion);
        if (explosionImage.complete && explosionImage.naturalWidth) {
          if (e.emergency) {
            drawEmergencyGateExplosionSprite({ x: e.x, y: e.y, r: e.r || 0, s: e.s * (.92 + p * .22) });
          } else {
            ctx.drawImage(explosionImage, e.x - size * .5, e.y - size * .62, size, size);
          }
        } else {
          ctx.fillStyle = "#ff8a3d";
          circle(e.x, e.y, size * .28);
        }
        ctx.restore();
      }
      for (let i = 0; i < game.decoyProjectiles.length; i++) {
        const d = game.decoyProjectiles[i];
        const p = clamp(d.t / d.duration, 0, 1);
        const shadow = .35 + p * .65;
        const scale = .42 + p * .58;
        const squash = p > .9 ? 1 + (p - .9) * 2.2 : 1;
        ctx.save();
        ctx.globalAlpha = .18 + shadow * .34;
        ctx.fillStyle = "#000";
        ellipse(d.tx, d.ty + 25, 20 + 24 * p, 5 + 6 * p);
        ctx.globalAlpha = .18;
        ctx.strokeStyle = "#9fd0b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        const steps = 16;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps * p;
          const ease = 1 - Math.pow(1 - t, 2);
          const x = d.sx + (d.tx - d.sx) * ease;
          const y = d.sy + (d.ty - d.sy) * ease - Math.sin(t * Math.PI) * d.arc;
          if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.translate(d.x, d.y);
        ctx.rotate(d.spin * (p * Math.PI * 1.35));
        if (images.decoy.complete && images.decoy.naturalWidth) {
          const w = 70 * scale * squash;
          const h = 70 * scale / Math.sqrt(squash);
          ctx.drawImage(images.decoy, -w * .5, -h * .72, w, h);
        } else {
          ctx.fillStyle = "#6b4a2e";
          roundRect(-13 * scale, -28 * scale, 26 * scale, 38 * scale, 5);
          ctx.fill();
          ctx.strokeStyle = "#ffcf86";
          ctx.lineWidth = 3;
          line(-17 * scale, -10 * scale, 17 * scale, 6 * scale);
          line(16 * scale, -10 * scale, -16 * scale, 8 * scale);
        }
        ctx.restore();
      }
      for (let i = 0; i < game.airstrikes.length; i++) {
        const s = game.airstrikes[i];
        const ratio = clamp(s.t / s.max, 0, 1);
        ctx.save();
        ctx.strokeStyle = "#ffcf86";
        ctx.lineWidth = 4;
        ctx.globalAlpha = .25 + Math.sin(game.time * 14) * .08;
        strokeCircle(s.x, s.y, CONFIG.airstrike.radius);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffcf86";
        ctx.fillRect(s.x - 42, s.y - 94, 84 * ratio, 6);
        ctx.font = "900 16px Arial";
        ctx.textAlign = "center";
        ctx.fillText(t("store.airstrike").toUpperCase(), s.x, s.y - 104);
        ctx.restore();
      }
      for (let i = 0; i < game.decoys.length; i++) {
        const d = game.decoys[i];
        const hp = clamp(d.hp / d.maxHp, 0, 1);
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,.46)";
        ellipse(d.x, d.y + 25, 34, 9);
        if (images.decoy.complete && images.decoy.naturalWidth) {
          const landPop = d.landed > 0 ? Math.sin((1 - d.landed / .28) * Math.PI) * .08 : 0;
          const pulse = .94 + landPop + Math.sin(game.time * 8 + i) * .04;
          ctx.drawImage(images.decoy, d.x - 35 * pulse, d.y - 56 * pulse, 70 * pulse, 70 * pulse);
        } else {
          ctx.fillStyle = "#6b4a2e";
          roundRect(d.x - 15, d.y - 28, 30, 44, 5);
          ctx.fill();
          ctx.strokeStyle = "#ffcf86";
          ctx.lineWidth = 3;
          line(d.x - 20, d.y - 8, d.x + 20, d.y + 8);
          line(d.x + 18, d.y - 10, d.x - 18, d.y + 10);
        }
        ctx.fillStyle = "rgba(0,0,0,.58)";
        ctx.fillRect(d.x - 28, d.y - 44, 56, 5);
        ctx.fillStyle = hp > .35 ? "#9fd0b8" : "#ff735c";
        ctx.fillRect(d.x - 28, d.y - 44, 56 * hp, 5);
        ctx.restore();
      }
    }
    function drawParticles() {
      for (let i = 0; i < game.particles.length; i++) {
        const p = game.particles[i];
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        circle(p.x, p.y, p.r);
      }
      ctx.globalAlpha = 1;
    }
    function drawTexts() {
      ctx.font = "900 22px Arial";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      for (let i = 0; i < game.texts.length; i++) {
        const t = game.texts[i];
        ctx.globalAlpha = Math.max(0, t.life / t.max);
        ctx.strokeStyle = "#080808";
        ctx.fillStyle = t.color;
        ctx.strokeText(t.t, t.x, t.y);
        ctx.fillText(t.t, t.x, t.y);
      }
      ctx.globalAlpha = 1;
    }
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    }
    function circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    function strokeCircle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }
    function ellipse(x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
    function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function drawEmergencyGateExplosionSprite(point, alpha) {
      if (!point) return;
      const explosionImage = images.emergencyGateExplosion;
      const s = point.s || 1;
      const w = 390 * s;
      const h = w * .5625;
      ctx.save();
      ctx.globalAlpha *= alpha === undefined ? 1 : alpha;
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(point.x, point.y);
      ctx.rotate(point.r || 0);
      if (explosionImage.complete && explosionImage.naturalWidth) {
        ctx.drawImage(explosionImage, -w * .16, -h * .74, w, h);
      } else {
        ctx.fillStyle = "#ff8a3d";
        circle(0, -h * .22, w * .18);
      }
      ctx.restore();
    }
    function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
