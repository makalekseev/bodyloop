'use strict';
/* Bodyloop — 100 days of bodyweight circuits. Data lives only on this device. UI: Ukrainian + English. */

// ---------- i18n ----------
let LANG = 'uk';
const T = (uk, en) => LANG === 'en' ? en : uk;
const L = o => (o && typeof o === 'object') ? (LANG === 'en' ? o.en : o.uk) : o;
// plural: uk = [1, 2–4, 5+], en = [1, other]
function P(n, uk, en) {
  if (LANG === 'en') return n === 1 ? en[0] : en[1];
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return uk[2];
  if (b === 1) return uk[0];
  if (b >= 2 && b <= 4) return uk[1];
  return uk[2];
}
const LOC = () => LANG === 'en' ? 'en-US' : 'uk-UA';
const roundsWord = n => P(n, ['коло', 'кола', 'кіл'], ['round', 'rounds']);
const setsWord = n => P(n, ['підхід', 'підходи', 'підходів'], ['set', 'sets']);
const daysShort = n => T(n + ' дн.', n + (n === 1 ? ' day' : ' days'));

// ---------- Program ----------
const VERSION = '1.6.5';
const CHANGELOG = [
  { v: '1.6.5', d: '2026-12-17', items: [
    { uk: 'Зміну типу дня перенесено всередину «Змінити запис» — єдина форма редагування для типу дня, вправ і повторень', en: 'Moved day-type switching inside “Edit entry” — one unified edit form for day type, exercises, and reps' }
  ] },
  { v: '1.6.4', d: '2026-12-17', items: [
    { uk: 'У щоденнику пройдені дні тепер одразу відкриваються в режимі історії (зі списком вправ, повторень і фото), а не редагування', en: 'Logged days in the Log now open directly in a read-only history view (with exercises, reps, and photos) instead of edit mode' },
    { uk: 'Захист від випадкового стирання: заміна або видалення записаного тренування тепер просить підтвердження', en: 'Accidental wipe protection: replacing or deleting a logged workout now asks for confirmation' }
  ] },
  { v: '1.6.3', d: '2026-12-17', items: [
    { uk: 'Прибрано стелю «Ціль» в автопідвищенні — після трьох «легко» поспіль Bodyloop завжди запропонує +1 крок', en: 'Removed the target ceiling from auto level-up — three “easy” workouts in a row always offer the next step' }
  ] },
  { v: '1.6.2', d: '2026-12-17', items: [
    { uk: 'Очищено Налаштування від дублюючих параметрів тренування (база, ціль, відпочинок, розминка й заминка)', en: 'Decluttered Settings by removing redundant workout controls (base, target, rest, warm-up, and cool-down)' }
  ] },
  { v: '1.6.1', d: '2026-12-17', items: [
    { uk: 'Зміна варіанта вправи прямо під час тренування (натисни на назву поточної вправи)', en: 'Swap exercise variations right during an active workout (tap the current exercise title)' },
    { uk: 'Редагування вправ у вже записаному тренуванні в щоденнику', en: 'Edit logged exercises for any completed workout in the log' }
  ] },
  { v: '1.6.0', d: '2026-12-17', items: [
    { uk: 'Оновлена заминка з фокусом на мобільність тазу: Перекати 90/90, Випад на згиначі стегна, Поза жаби й Козацькі присідання', en: 'Refreshed cool-down focused on hip mobility: 90/90 switches, Hip flexor lunge, Frog stretch, and Cossack squats' },
    { uk: 'Ілюстрації та підказки техніки для всіх вправ заминки — натисни на мініатюру в налаштуваннях або прямо під час тренування', en: 'Illustrations and technique guides for every cool-down exercise — tap any thumbnail in settings or during a workout' }
  ] },
  { v: '1.5.1', d: '2026-12-13', items: [
    { uk: 'Кнопка камери у верхньому куті екрана тренування — можна робити фото прямо в паузах між колами', en: 'Quick camera button in the workout header so you can take progress photos right during rest between rounds' }
  ] },
  { v: '1.5.0', d: '2026-12-11', items: [
    { uk: 'Фото прогресу після тренування й у щоденнику (до 3 фото на день, одразу з камери, зберігаються лише на пристрої)', en: 'Progress photos after workouts and in the log (up to 3 per day, straight from the camera, stored on-device only)' },
    { uk: 'Галерея й порівняння «До і після» у вкладці «Прогрес»', en: 'Photo gallery and Before & after comparison in the Progress tab' }
  ] },
  { v: '1.4.4', d: '2026-12-11', items: [
    { uk: 'Закриття всіх шторок свайпом униз (за полоску зверху або з верхньої позиції прокрутки)', en: 'Swipe down to dismiss all bottom sheets (from the top grabber or when scrolled to the top)' }
  ] },
  { v: '1.4.3', d: '2026-12-11', items: [
    { uk: 'Виправлено висоту кнопки «Готово» у високих шторках (зокрема в заминці)', en: 'Fixed the “Done” button height in scrollable bottom sheets (including cool-down)' }
  ] },
  { v: '1.4.2', d: '2026-11-29', items: [
    { uk: 'Налаштування часу, підходів і повторень для кожної вправи в заминці', en: 'Per-exercise duration, sets, and reps settings for every cool-down exercise' }
  ] },
  { v: '1.4.1', d: '2026-11-29', items: [
    { uk: 'Додано «Підйом колін на брусах» у налаштовувану заминку', en: 'Added Parallel bar knee raises to the customizable cool-down' }
  ] },
  { v: '1.4.0', d: '2026-11-29', items: [
    { uk: 'Налаштовувана заминка: додано «Човник (супермен)» і «Глибокий присід» (1–20 хв)', en: 'Customizable cool-down: added Superman hold and Deep squat hold (1–20 min)' },
    { uk: 'Інтерактивний чеклист і вбудований таймер зворотного відліку прямо в заминці', en: 'Interactive checklist and built-in countdown timer right inside the cool-down screen' }
  ] },
  { v: '1.3.0', d: '2026-11-29', items: [
    { uk: 'Вибір варіанта розминки (зокрема гребний тренажер, біг/вело, скакалка) і тривалості 3–15 хв', en: 'Warm-up variation picker (including rowing machine, run/bike, jump rope) and 3–15 min duration' }
  ] },
  { v: '1.2.7', d: '2026-11-29', items: [
    { uk: 'Підказка «Додай на початковий екран» для тих, хто відкрив у браузері (iOS Safari + Android)', en: 'Dismissible “Add to Home Screen” install hint when opened in a browser (iOS Safari + Android)' },
    { uk: 'Темна системна тема (color-scheme: dark) для нативного пікера дати й скролбарів', en: 'Dark system color-scheme for native date pickers and scrollbars' }
  ] },
  { v: '1.2.6', d: '2026-11-29', items: [
    { uk: 'Брендове прев’ю (Open Graph + картка 1200×630) для посилань у Telegram, iMessage та месенджерах', en: 'Branded Open Graph link preview card (1200×630) for Telegram, iMessage, and messengers' }
  ] },
  { v: '1.2.5', d: '2026-11-29', items: [
    { uk: 'Історія змін («Що нового») прямо біля версії в Налаштуваннях', en: 'In-app “What’s new” changelog next to the version in Settings' }
  ] },
  { v: '1.2.4', d: '2026-11-29', items: [
    { uk: 'Анонімна статистика відвідувань без cookies (дані тренувань лишаються лише на пристрої)', en: 'Anonymous cookie-free usage analytics (workout data stays on-device only)' }
  ] },
  { v: '1.2.3', d: '2026-11-29', items: [
    { uk: 'Оптимізація: тости не скидають фокус і клавіатуру, таймер працює лише під час тренування', en: 'Optimizations: toasts keep input focus, workout timer runs only during workouts' },
    { uk: 'Швидший офлайн-фолбек на слабкому інтернеті (таймаут 2 с) і збереження скролу в розтяжці', en: 'Faster offline fallback on flaky networks (2 s timeout) and preserved scroll in Stretch' }
  ] },
  { v: '1.2.2', d: '2026-11-29', items: [
    { uk: 'Прибрано блимання шторки при зміні вправ і повторень', en: 'Fixed bottom sheet flicker when switching exercises or reps' }
  ] },
  { v: '1.2.1', d: '2026-11-28', items: [
    { uk: 'Вимкнено випадковий зум на iPhone при швидких натисканнях «+» / «−»', en: 'Disabled accidental iOS zoom on rapid “+” / “−” taps' },
    { uk: 'Миттєві оновлення PWA без 10-хвилинної затримки кешу', en: 'Faster PWA updates without 10-minute HTTP cache delay' }
  ] },
  { v: '1.2.0', d: '2026-11-28', items: [
    { uk: 'Вступна картка на Головній та екран «Як це працює» (кнопка «?»)', en: 'Home intro card and full “How it works” screen (“?” button)' },
    { uk: 'Дзеркало в IndexedDB, 1-тап бекап в iCloud / Telegram, нагадування й аварійне відновлення', en: 'IndexedDB mirror, 1-tap share backup (iCloud / Telegram), reminders, and safety restore' }
  ] },
  { v: '1.1.0', d: '2026-11-28', items: [
    { uk: 'Перший реліз Bodyloop PWA: 100-денна програма, таймер, щоденник і контрольні заміри', en: 'Initial Bodyloop PWA release: 100-day program, timer, log, and check-ins' }
  ] }
];
const KEY = 'bodyloop.v1';
const BACKUP_KEY = 'bodyloop.v1.backup';
const IDB_NAME = 'bodyloop';
const IDB_STORE = 'kv';
const IDB_PHOTOS = 'photos';
const MAX_DAY_PHOTOS = 3;
const MAX_WK_DUR = 3 * 3600;
function track(name, data) {
  try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data); } catch (e) {}
}
const RATIO = [1, 2, 2, 2];
const PROG = { uk: 'За програмою', en: 'Program default' };
const EASY = { uk: 'Полегшений · повторень ×2', en: 'Easier · reps ×2' };
const HARD = { uk: 'Важче', en: 'Harder' };
const SQ_HINT = { uk: 'П’яти на підлозі, спина рівна', en: 'Heels down, back straight' };
const JS_HINT = { uk: 'М’яко приземляйся на носки', en: 'Land softly on your toes' };
const SLOTS = [
  { name: { uk: 'Тяга', en: 'Pull' }, variants: [
    { id: 'pull', n: { uk: 'Підтягування', en: 'Pull-ups' }, note: PROG, f: 1, hint: { uk: 'Повна амплітуда, без ривків', en: 'Full range, no kipping' } },
    { id: 'austr', n: { uk: 'Австралійські підтягування', en: 'Australian pull-ups' }, note: EASY, f: 2, hint: { uk: 'Тіло пряме, груди до перекладини', en: 'Body straight, chest to the bar' } },
    { id: 'neg', n: { uk: 'Негативи', en: 'Negatives' }, note: { uk: 'Якщо поки не підтягуєшся', en: 'If you can’t do pull-ups yet' }, f: 1, hint: { uk: 'Застрибни нагору, опускайся 3–5 секунд', en: 'Jump up, lower yourself over 3–5 seconds' } } ] },
  { name: { uk: 'Ноги', en: 'Legs' }, variants: [
    { id: 'squat', n: { uk: 'Присідання', en: 'Squats' }, note: PROG, f: 1, hint: SQ_HINT },
    { id: 'jsquat', n: { uk: 'Присідання з вистрибуванням', en: 'Jump squats' }, note: HARD, f: 0.5, hint: JS_HINT } ] },
  { name: { uk: 'Жим', en: 'Push' }, variants: [
    { id: 'push', n: { uk: 'Віджимання', en: 'Push-ups' }, note: PROG, f: 1, hint: { uk: 'Корпус прямий, лікті під 45°', en: 'Body straight, elbows at 45°' } },
    { id: 'knees', n: { uk: 'Віджимання з колін', en: 'Knee push-ups' }, note: EASY, f: 2, hint: { uk: 'Пряма лінія від колін до голови', en: 'Straight line from knees to head' } },
    { id: 'dips', n: { uk: 'Віджимання на брусах', en: 'Dips' }, note: { uk: 'Важче · потрібні бруси', en: 'Harder · needs parallel bars' }, f: 0.6, hint: { uk: 'Опускайся до 90° в ліктях', en: 'Lower until your elbows reach 90°' } },
    { id: 'narrow', n: { uk: 'Вузькі віджимання', en: 'Close-grip push-ups' }, note: { uk: 'Акцент на трицепс', en: 'Triceps focus' }, f: 0.8, hint: { uk: 'Долоні близько, лікті вздовж корпусу', en: 'Hands close, elbows along your body' } } ] },
  { name: { uk: 'Ноги 2', en: 'Legs 2' }, variants: [
    { id: 'squat', n: { uk: 'Присідання', en: 'Squats' }, note: { uk: 'До 29-го дня', en: 'Until day 29' }, f: 1, hint: SQ_HINT },
    { id: 'lunge', n: { uk: 'Випади', en: 'Lunges' }, note: { uk: 'З 29-го дня · на кожну ногу', en: 'From day 29 · each leg' }, f: 1, unit: { uk: 'на ногу', en: 'per leg' }, hint: { uk: 'Коліно над стопою, корпус рівно', en: 'Knee over foot, torso upright' } },
    { id: 'jsquat', n: { uk: 'Присідання з вистрибуванням', en: 'Jump squats' }, note: HARD, f: 0.5, hint: JS_HINT } ] }
];
const EVENTS = [
  { id: 'lunges', day: 29, postpone: true,
    title: { uk: 'Від сьогодні — випади', en: 'Starting today: lunges' },
    text: { uk: 'Друге присідання в колі змінюється на випади: стільки ж повторень на кожну ногу.', en: 'The second squat in each round becomes lunges: the same reps on each leg.' },
    accept: { uk: 'Прийняти', en: 'Accept' }, decline: { uk: 'Залишити присідання', en: 'Keep squats' },
    doneA: { uk: 'Випади замість другого присідання', en: 'Lunges instead of the second squat' }, doneD: { uk: 'Залишили присідання', en: 'Keeping squats' }, doneP: { uk: 'Випади перенесено', en: 'Lunges postponed' } },
  { id: 'sets', day: 50, postpone: true,
    title: { uk: 'Спробувати підходи?', en: 'Try sets?' },
    text: { uk: 'Замість кіл — усі підходи однієї вправи поспіль, з відпочинком між підходами. Повернутися до кіл можна будь-коли.', en: 'Instead of rounds, do all sets of one exercise in a row, resting between sets. You can switch back to rounds any time.' },
    accept: { uk: 'Прийняти', en: 'Accept' }, decline: { uk: 'Залишитися на колах', en: 'Stay on rounds' },
    doneA: { uk: 'Увімкнено режим підходів', en: 'Sets mode is on' }, doneD: { uk: 'Залишаємося на колах', en: 'Staying on rounds' }, doneP: { uk: 'Підходи перенесено', en: 'Sets postponed' } },
  { id: 't1', day: 57, tech: { uk: 'Пауза 2 с внизу', en: '2 s pause at the bottom' }, title: { uk: 'Техніка тижня: паузи', en: 'Technique of the week: pauses' }, text: { uk: 'Затримка 1–2 секунди в найважчій точці кожного повторення. Кола й повторення ті самі.', en: 'Hold for 1–2 seconds at the hardest point of every rep. Rounds and reps stay the same.' } },
  { id: 't2', day: 64, tech: { uk: 'Крок убік', en: 'Step to the side' }, title: { uk: 'Техніка тижня: переміщення', en: 'Technique of the week: moving' }, text: { uk: 'Після кожного повторення — крок убік, наступне повторення вже на новому місці.', en: 'After each rep, step to the side and do the next rep in the new spot.' } },
  { id: 't3', day: 71, tech: { uk: 'Нестабільна опора', en: 'Unstable base' }, title: { uk: 'Техніка тижня: нестабільні повторення', en: 'Technique of the week: unstable reps' }, text: { uk: 'Виконуй вправи на нестійкій опорі: м’яка поверхня, вузька постановка ніг або рук.', en: 'Do the exercises on an unstable base: a soft surface or a narrow hand or foot position.' } },
  { id: 't4', day: 78, tech: { uk: 'Півторні повторення', en: '1½ reps' }, title: { uk: 'Техніка тижня: півторні повторення', en: 'Technique of the week: 1½ reps' }, text: { uk: 'Вниз, пів шляху вгору, знову вниз — і лише потім до кінця. Усе це одне повторення.', en: 'Down, halfway up, down again, then all the way up. That is one rep.' } },
  { id: 't5', day: 85, tech: { uk: 'Вибуховий рух', en: 'Explosive move' }, title: { uk: 'Техніка тижня: пліометрика', en: 'Technique of the week: plyometrics' }, text: { uk: 'Підйом — вибухово, з відривом: оплеск у віджиманнях, вистрибування в присіданнях.', en: 'Push up explosively: clap push-ups, jump squats.' } }
];
const STRETCH = [
  [{ uk: 'Нахили до ніг', en: 'Forward fold' }, { uk: '60 с', en: '60 s' }],
  [{ uk: 'Випади з розтяжкою', en: 'Lunge stretch' }, { uk: '2 × 30 с', en: '2 × 30 s' }],
  [{ uk: 'Розтяжка грудей біля стіни', en: 'Wall chest stretch' }, { uk: '45 с', en: '45 s' }],
  [{ uk: 'Кішка-корова', en: 'Cat-cow' }, { uk: '10 разів', en: '10 reps' }],
  [{ uk: 'Метелик', en: 'Butterfly' }, { uk: '60 с', en: '60 s' }],
  [{ uk: 'Скрутка лежачи', en: 'Lying twist' }, { uk: '2 × 30 с', en: '2 × 30 s' }]
];
const WARMUPS = [
  { id: 'base', n: { uk: 'За програмою', en: 'Program default' }, note: { uk: 'Суглоби, легке кардіо й «вершник»', en: 'Joints, light cardio & horse stance' },
    hint: { uk: 'Суглоби, легке кардіо<br>і «вершник» 30–60 секунд', en: 'Joints, light cardio<br>and a 30–60 s horse stance' } },
  { id: 'row', n: { uk: 'Гребний тренажер', en: 'Rowing machine' }, note: { uk: 'Ноги, спина, плечі й хват', en: 'Legs, back, shoulders & grip' },
    hint: { uk: 'Рівний темп 20–24 гребки/хв:<br>ноги → корпус → руки', en: 'Steady 20–24 strokes/min:<br>legs → core → arms' } },
  { id: 'cardio', n: { uk: 'Біг або вело', en: 'Run or bike' }, note: { uk: 'Легке кардіо в розмовному темпі', en: 'Light cardio at an easy pace' },
    hint: { uk: 'Спокійний темп, дихання рівне,<br>без задишки', en: 'Easy pace, steady breathing,<br>no sprinting' } },
  { id: 'rope', n: { uk: 'Скакалка', en: 'Jump rope' }, note: { uk: 'Легкі стрибки з паузами', en: 'Light jumps with short breaks' },
    hint: { uk: 'М’які стрибки на носках,<br>можна робити короткі паузи', en: 'Soft jumps on your toes,<br>take short breaks as needed' } }
];
const warmupOf = id => WARMUPS.find(w => w.id === id) || WARMUPS[0];
const COOLDOWNS = [
  { id: 'fold', img: 'img/cd-fold.jpg', n: { uk: 'Нахили до ніг', en: 'Forward fold' }, kind: 'sec', defVal: 60, step: 15, min: 15, max: 300,
    note: { uk: 'Задня поверхня стегна й поперек', en: 'Hamstrings & lower back' },
    tip: { uk: 'Стопи на ширині таза, плавно нахились уперед від кульшових суглобів. Коліна можуть бути трохи м’якими, шия розслаблена.', en: 'Feet hip-width apart, hinge smoothly forward from the hips. Keep knees slightly soft and let your neck relax.' } },
  { id: 'knees', img: 'img/cd-knees.jpg', n: { uk: 'Підйом колін на брусах', en: 'Parallel bar knee raises' }, kind: 'reps', defSets: 3, defVal: 10, step: 1, min: 1, max: 50,
    note: { uk: 'Прес · плавно, без розгойдування', en: 'Core · smooth, no swinging' },
    tip: { uk: 'Упор на прямих руках на брусах, плечі опущені вниз. Плавно підтягуй коліна до грудей і повільно опускай без ривків.', en: 'Support on straight arms with shoulders down. Raise knees smoothly toward your chest and lower with control.' } },
  { id: 'squat', img: 'img/cd-squat.jpg', n: { uk: 'Глибокий присід', en: 'Deep squat hold' }, kind: 'min', defVal: 5, step: 1, min: 1, max: 20,
    note: { uk: 'П’яти на підлозі, спина розслаблена', en: 'Heels down, relax your back' },
    tip: { uk: 'Сядь максимально глибоко, обидві п’яти на підлозі. М’яко розводь коліна ліктями, дихай рівно й спокійно.', en: 'Sink all the way down with both heels flat. Gently press knees outward with your elbows and breathe calmly.' } },
  { id: 'hip90', img: 'img/cd-hip90.jpg', n: { uk: 'Перекати 90/90', en: '90/90 hip switches' }, kind: 'reps', defVal: 10, step: 2, min: 4, max: 30,
    note: { uk: 'Внутрішня й зовнішня ротація тазу', en: 'Internal & external hip rotation' },
    tip: { uk: 'Сидячи на підлозі, обидві ноги зігнуті під 90°. Тримай спину рівною й плавно перекладай коліна з боку в бік (за потреби спирайся руками ззаду).', en: 'Sit with both legs bent at 90°. Keep your spine tall and smoothly rotate both knees from side to side (lean on hands behind you if needed).' } },
  { id: 'lunge', img: 'img/cd-lunge.jpg', n: { uk: 'Випад на згиначі стегна', en: 'Hip flexor lunge' }, kind: 'sec', sets: 2, defVal: 45, step: 15, min: 15, max: 180,
    note: { uk: 'Передня поверхня стегна й таз', en: 'Front of hip & pelvis' },
    tip: { uk: 'Одне коліно на килимку. Спочатку підкрути таз на себе й стисни сідницю задньої ноги, потім м’яко подай таз уперед без прогину в попереку.', en: 'Back knee on the mat. Tuck your pelvis under and squeeze the back glute first, then gently shift forward without arching your lower back.' } },
  { id: 'frog', img: 'img/cd-frog.jpg', n: { uk: 'Поза жаби', en: 'Frog stretch' }, kind: 'sec', defVal: 60, step: 15, min: 15, max: 300,
    note: { uk: 'Розкриття паху й привідних м’язів', en: 'Groin & inner thigh opening' },
    tip: { uk: 'Упор на передпліччя, коліна широко в сторони, стопи розвернуті назовні. Без прогину в попереку плавно гойдай таз назад і вперед.', en: 'Rest on your forearms with knees wide and feet turned out. Keep a neutral spine and gently rock your hips back and forth.' } },
  { id: 'cossack', img: 'img/cd-cossack.jpg', n: { uk: 'Козацькі присідання', en: 'Cossack squats' }, kind: 'reps', defVal: 8, step: 2, min: 4, max: 24,
    note: { uk: 'Активна мобільність тазу й паху', en: 'Active hip & groin mobility' },
    tip: { uk: 'Широка стійка: плавно перенеси вагу на одну ногу в глибокий присід (п’ята на підлозі), друга нога пряма на п’яті носком угору. Перекочуйся з боку в бік.', en: 'Wide stance: sink into a deep squat on one leg (heel flat) with the other leg straight on its heel, toes up. Shift smoothly side to side.' } }
];
const DEF_COOLDOWN = ['fold', 'lunge', 'hip90', 'frog'];
const exWord = n => P(n, ['вправа', 'вправи', 'вправ'], ['exercise', 'exercises']);
const TYPES = {
  train: { l: { uk: 'Тренування', en: 'Workout' }, c: '#C6F432' }, stretch: { l: { uk: 'Розтяжка', en: 'Stretch' }, c: '#B9A6FF' },
  rest: { l: { uk: 'Відпочинок', en: 'Rest' }, c: '#5EEAD4' }, sick: { l: { uk: 'Хворію', en: 'Sick' }, c: '#FF7A6B' }, test: { l: { uk: 'Тест', en: 'Test' }, c: '#F3F4F6' } };
const TESTS = [
  { k: 'weight', n: { uk: 'Вага', en: 'Weight' }, u: { uk: 'кг', en: 'kg' }, step: 0.1, lower: true },
  { k: 'pull', n: { uk: 'Підтягування', en: 'Pull-ups' }, u: { uk: 'разів', en: 'reps' }, step: 1 },
  { k: 'push', n: { uk: 'Віджимання', en: 'Push-ups' }, u: { uk: 'разів', en: 'reps' }, step: 1 },
  { k: 'squat', n: { uk: 'Присідання', en: 'Squats' }, u: { uk: 'разів', en: 'reps' }, step: 1 }];
const CPS = [{ k: 'start', n: { uk: 'Початок', en: 'Start' }, d: 1 }, { k: 'mid', n: { uk: 'Середина', en: 'Midpoint' }, d: 49 }, { k: 'end', n: { uk: 'Кінець', en: 'Finish' }, d: 100 }];
const RATE = () => [['easy', T('Легко', 'Easy')], ['ok', T('Нормально', 'OK')], ['hard', T('Важко', 'Hard')]];
const rateWord = r => ({ easy: T('легко', 'easy'), ok: T('нормально', 'OK'), hard: T('важко', 'hard') }[r]);
const dayWord = n => T('день ' + n, 'day ' + n);

// ---------- Dates ----------
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayStr = () => dstr(new Date());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDaysStr = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return dstr(d); };
const diffDays = (a, b) => Math.round((parseD(b) - parseD(a)) / 864e5);
const curDay = () => diffDays(S.startDate, todayStr()) + 1;
const dateOf = n => { const d = parseD(S.startDate); d.setDate(d.getDate() + n - 1); return d; };
const fmtDate = d => d.toLocaleDateString(LOC(), { day: 'numeric', month: 'long' });
const fmtT = s => { s = Math.max(0, Math.round(s)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); };
const num = v => LANG === 'en' ? String(v) : String(v).replace('.', ',');

// ---------- State ----------
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const isValidDateStr = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && dstr(parseD(s)) === s;
const isNumVal = v => v !== null && v !== '' && typeof v !== 'boolean' && Number.isFinite(Number(v));
const clampInt = (v, lo, hi, fb) => isNumVal(v) ? Math.min(hi, Math.max(lo, Math.round(Number(v)))) : fb;
function defaults() {
  return { v: 1, lang: 'uk', startDate: todayStr(), base: 4, target: 5, rest: 60, warmup: true, warmupType: 'base', warmupMin: 5, cooldownIds: DEF_COOLDOWN.slice(), cooldownCfg: {}, squatMin: 5, sound: true, mode: 'circuits',
    slotVariant: [null, null, null, null], repsOverride: {}, roundsOverride: null, events: {}, dayType: {}, log: {}, tests: {},
    lastLevelUpDay: 0, levelSnooze: 0, lastBackupAt: null, backupSnoozeUntil: null, introSeen: false, installDismissed: false, session: null };
}
function sanitizeSlotEntry(s) {
  if (!isObj(s)) return null;
  const nObj = isObj(s.nObj)
    ? { uk: typeof s.nObj.uk === 'string' ? s.nObj.uk : '', en: typeof s.nObj.en === 'string' ? s.nObj.en : '' }
    : (typeof s.nObj === 'string' ? s.nObj : (typeof s.n === 'string' ? s.n : null));
  if (!nObj) return null;
  const out = { nObj, reps: clampInt(s.reps, 0, 500, 0) };
  if (typeof s.id === 'string') out.id = s.id;
  return out;
}
function sanitizeSession(raw) {
  if (!isObj(raw) || !Array.isArray(raw.steps) || !raw.steps.length || !Array.isArray(raw.slots) || raw.slots.length !== 4) return null;
  if (!raw.slots[0] || !raw.slots[0].nObj) return null;
  return raw;
}
function sanitizeState(raw, opts = {}) {
  const { strict = false, dropSession = false } = opts;
  if (!isObj(raw)) { if (strict) throw new Error('invalid'); return defaults(); }
  if (strict && !isValidDateStr(raw.startDate)) throw new Error('invalid date');
  const d = defaults();
  const base = clampInt(raw.base, 1, 50, d.base);
  const target = clampInt(raw.target, base, 50, Math.max(base, d.target));
  const slotVariant = Array.isArray(raw.slotVariant) ? [0, 1, 2, 3].map(i => {
    const id = raw.slotVariant[i];
    return typeof id === 'string' && SLOTS[i].variants.some(v => v.id === id) ? id : null;
  }) : d.slotVariant;
  const roundsOverride = isObj(raw.roundsOverride) && isNumVal(raw.roundsOverride.day)
    ? { day: Math.round(Number(raw.roundsOverride.day)), value: clampInt(raw.roundsOverride.value, 1, 12, 4) } : null;
  const repsOverride = {};
  if (isObj(raw.repsOverride)) {
    for (const [k, v] of Object.entries(raw.repsOverride)) {
      if (isNumVal(v)) repsOverride[k] = clampInt(v, 1, 500, 1);
    }
  }
  const log = {};
  if (isObj(raw.log)) {
    for (const [k, v] of Object.entries(raw.log)) {
      if (!isObj(v) || !TYPES[v.type]) continue;
      const entry = { type: v.type, done: !!v.done, date: isValidDateStr(v.date) ? v.date : null };
      if (v.type === 'train') {
        entry.manual = !!v.manual;
        entry.mode = v.mode === 'sets' ? 'sets' : 'circuits';
        entry.rounds = clampInt(v.rounds, 0, 100, 0);
        entry.total = clampInt(v.total, 0, 100000, 0);
        entry.dur = clampInt(v.dur, 0, MAX_WK_DUR, 0);
        entry.rating = ['easy', 'ok', 'hard'].includes(v.rating) ? v.rating : null;
        if (Array.isArray(v.slots)) {
          const slots = v.slots.map(sanitizeSlotEntry).filter(Boolean);
          if (slots.length) entry.slots = slots;
        }
      }
      log[k] = entry;
    }
  }
  const dayType = {};
  if (isObj(raw.dayType)) {
    for (const [k, v] of Object.entries(raw.dayType)) {
      if (typeof v === 'string' && TYPES[v]) dayType[k] = v;
    }
  }
  const events = {};
  if (isObj(raw.events)) {
    for (const [k, v] of Object.entries(raw.events)) {
      if (!EVENTS.some(e => e.id === k) || !isObj(v) || !['accepted', 'declined', 'postponed'].includes(v.status)) continue;
      const ev = { status: v.status, day: clampInt(v.day, 1, 10000, 1) };
      if (v.status === 'postponed') ev.until = clampInt(v.until, 1, 10000, ev.day + 3);
      if (v.off) ev.off = true;
      events[k] = ev;
    }
  }
  const tests = {};
  if (isObj(raw.tests)) {
    for (const cp of ['start', 'mid', 'end']) {
      const v = raw.tests[cp];
      if (!isObj(v)) continue;
      const rec = {};
      let any = false;
      for (const t of TESTS) {
        if (isNumVal(v[t.k]) && Number(v[t.k]) >= 0) {
          const n = Number(v[t.k]);
          rec[t.k] = t.step < 1 ? Math.round(n * 10) / 10 : Math.round(n);
          any = true;
        }
      }
      if (isValidDateStr(v.date)) rec.date = v.date;
      if (any) tests[cp] = rec;
    }
  }
  const cooldownCfg = {};
  if (isObj(raw.cooldownCfg)) {
    for (const c of COOLDOWNS) {
      const cfg = raw.cooldownCfg[c.id];
      if (!isObj(cfg)) continue;
      const clean = {};
      if (isNumVal(cfg.v)) clean.v = clampInt(cfg.v, c.min, c.max, c.defVal);
      if (c.defSets && isNumVal(cfg.sets)) clean.sets = clampInt(cfg.sets, 1, 8, c.defSets);
      if (clean.v != null || clean.sets != null) cooldownCfg[c.id] = clean;
    }
  }
  const squatMin = cooldownCfg.squat && cooldownCfg.squat.v != null ? cooldownCfg.squat.v : clampInt(raw.squatMin, 1, 20, d.squatMin);
  if (!cooldownCfg.squat && squatMin !== 5) cooldownCfg.squat = { v: squatMin };
  return {
    v: 1,
    lang: raw.lang === 'en' ? 'en' : 'uk',
    startDate: isValidDateStr(raw.startDate) ? raw.startDate : d.startDate,
    base, target,
    rest: clampInt(raw.rest, 10, 300, d.rest),
    warmup: typeof raw.warmup === 'boolean' ? raw.warmup : d.warmup,
    warmupType: typeof raw.warmupType === 'string' && WARMUPS.some(w => w.id === raw.warmupType) ? raw.warmupType : d.warmupType,
    warmupMin: clampInt(raw.warmupMin, 3, 15, d.warmupMin),
    cooldownIds: Array.isArray(raw.cooldownIds) ? [...new Set(raw.cooldownIds.filter(id => COOLDOWNS.some(c => c.id === id)))] : d.cooldownIds,
    cooldownCfg,
    squatMin,
    sound: typeof raw.sound === 'boolean' ? raw.sound : d.sound,
    mode: raw.mode === 'sets' ? 'sets' : 'circuits',
    slotVariant,
    repsOverride,
    roundsOverride,
    events,
    dayType,
    log,
    tests,
    lastLevelUpDay: clampInt(raw.lastLevelUpDay, 0, 10000, 0),
    levelSnooze: clampInt(raw.levelSnooze, 0, 10000, 0),
    lastBackupAt: isValidDateStr(raw.lastBackupAt) ? raw.lastBackupAt : null,
    backupSnoozeUntil: isValidDateStr(raw.backupSnoozeUntil) ? raw.backupSnoozeUntil : null,
    introSeen: typeof raw.introSeen === 'boolean' ? raw.introSeen : Object.keys(log).length > 0,
    installDismissed: typeof raw.installDismissed === 'boolean' ? raw.installDismissed : false,
    session: dropSession ? null : sanitizeSession(raw.session)
  };
}
let idbPromise = null;
function idbOpen() {
  if (idbPromise) return idbPromise;
  if (typeof indexedDB === 'undefined' || !indexedDB) return Promise.resolve(null);
  idbPromise = new Promise(res => {
    try {
      const req = indexedDB.open(IDB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        if (!db.objectStoreNames.contains(IDB_PHOTOS)) db.createObjectStore(IDB_PHOTOS, { keyPath: 'id' });
      };
      req.onsuccess = () => res(req.result);
      req.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  return idbPromise;
}
function idbGet(k) {
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(k);
      req.onsuccess = () => res(req.result === undefined ? null : req.result);
      req.onerror = () => res(null);
    } catch (e) { res(null); }
  }) : null);
}
function idbPut(k, v) {
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(v, k);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
      tx.onabort = () => res(false);
    } catch (e) { res(false); }
  }) : false);
}
let photos = [];
const dayPhotos = d => photos.filter(p => p.day === d);
const sortPhotos = () => photos.sort((a, b) => a.day - b.day || a.createdAt - b.createdAt);
function loadPhotos() {
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_PHOTOS, 'readonly');
      const req = tx.objectStore(IDB_PHOTOS).getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        photos.forEach(p => { try { URL.revokeObjectURL(p.url); } catch (e) {} });
        photos = list.filter(p => p && p.id && p.blob instanceof Blob).map(p => Object.assign({}, p, { url: URL.createObjectURL(p.blob) }));
        sortPhotos();
        res(photos);
      };
      req.onerror = () => res([]);
    } catch (e) { res([]); }
  }) : []);
}
function photoPut(rec) {
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_PHOTOS, 'readwrite');
      tx.objectStore(IDB_PHOTOS).put(rec);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
      tx.onabort = () => res(false);
    } catch (e) { res(false); }
  }) : false);
}
function photoDelete(id) {
  const idx = photos.findIndex(p => p.id === id);
  if (idx >= 0) { try { URL.revokeObjectURL(photos[idx].url); } catch (e) {} photos.splice(idx, 1); }
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_PHOTOS, 'readwrite');
      tx.objectStore(IDB_PHOTOS).delete(id);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    } catch (e) { res(false); }
  }) : false);
}
function clearAllPhotos() {
  photos.forEach(p => { try { URL.revokeObjectURL(p.url); } catch (e) {} });
  photos = [];
  return idbOpen().then(db => db ? new Promise(res => {
    try {
      const tx = db.transaction(IDB_PHOTOS, 'readwrite');
      tx.objectStore(IDB_PHOTOS).clear();
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    } catch (e) { res(false); }
  }) : false);
}
function compressPhoto(file) {
  return new Promise((res, rej) => {
    const tmp = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const max = 1280;
        let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        if (!w || !h) { URL.revokeObjectURL(tmp); rej(new Error('empty')); return; }
        if (w > max || h > max) { const r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(tmp);
        c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', 0.82);
      } catch (e) { URL.revokeObjectURL(tmp); rej(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(tmp); rej(new Error('img')); };
    img.src = tmp;
  });
}
function addDayPhoto(day, file) {
  if (!file) return;
  if (dayPhotos(day).length >= MAX_DAY_PHOTOS) { toast(T('Максимум 3 фото на день', 'Up to 3 photos per day')); return; }
  compressPhoto(file).catch(() => file.size <= 5 * 1024 * 1024 ? file : null).then(blob => {
    if (!blob) { toast(T('Не вдалося зберегти фото', 'Could not save photo')); return; }
    const rec = { id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), day, date: dstr(dateOf(day)), createdAt: Date.now(), blob };
    photoPut(rec).then(ok => {
      if (!ok) { toast(T('Не вдалося зберегти фото', 'Could not save photo')); return; }
      photos.push(Object.assign({}, rec, { url: URL.createObjectURL(blob) }));
      sortPhotos();
      toast(T('Фото збережено', 'Photo saved'));
      render();
    });
  });
}
function sharePhoto(p) {
  if (!p || !p.blob) return;
  const fname = `bodyloop-day-${p.day}.jpg`;
  const dl = () => {
    try {
      const a = document.createElement('a'); a.href = p.url; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      toast(T('Фото збережено', 'Photo saved'));
    } catch (e) { toast(T('Не вдалося зберегти фото', 'Could not save photo')); }
  };
  if (!canWebShare()) { dl(); return; }
  try {
    const f = typeof File === 'function' ? new File([p.blob], fname, { type: 'image/jpeg' }) : null;
    if (!f || (navigator.canShare && !navigator.canShare({ files: [f] }))) { dl(); return; }
    Promise.resolve(navigator.share({ title: `Bodyloop · ${T('День', 'Day')} ${p.day}`, files: [f] })).catch(err => {
      if (err && err.name === 'AbortError') return;
      dl();
    });
  } catch (e) { if (!e || e.name !== 'AbortError') dl(); }
}
function sanitizeBackup(raw) {
  if (!isObj(raw) || !isObj(raw.state) || !isValidDateStr(raw.savedAt)) return null;
  try { return { savedAt: raw.savedAt, state: sanitizeState(raw.state, { strict: true, dropSession: true }) }; } catch (e) { return null; }
}
function loadBackupLocal() {
  try { const raw = localStorage.getItem(BACKUP_KEY); if (raw) return sanitizeBackup(JSON.parse(raw)); } catch (e) {}
  return null;
}
let backupSnap = loadBackupLocal();
function saveEmergencyBackup() {
  const snap = { savedAt: todayStr(), state: JSON.parse(exportJson()) };
  backupSnap = snap;
  try { localStorage.setItem(BACKUP_KEY, JSON.stringify(snap)); } catch (e) {}
  idbPut('backup', snap);
}
let hadLocalState = false;
let userTouched = false;
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = sanitizeState(JSON.parse(raw));
      hadLocalState = true;
      return parsed;
    }
  } catch (e) {}
  return defaults();
}
let storageOk = true;
let lastSavedJson = null;
function save(force) {
  const json = JSON.stringify(S);
  if (!force && json === lastSavedJson) return;
  lastSavedJson = json;
  try { localStorage.setItem(KEY, json); storageOk = true; } catch (e) { storageOk = false; }
  idbPut('state', S);
}
const ui = { tab: 'home', overlay: null, sheet: null, postpone: null, rating: null, stretchDone: {}, testCp: null, testVals: null, impText: '', photoView: null, cmpL: 0, cmpR: 0, cdGuide: null };

// ---------- Plan logic ----------
const roundsFor = day => day < 22 ? 4 : day < 43 ? 5 : 6;
const scheme = b => RATIO.map(r => b * r).join('-');
const blockName = d => d <= 49 ? T('Базовий блок', 'Base block') : d <= 91 ? T('Просунутий блок', 'Advanced block') : d <= 100 ? T('Фініш', 'Finish') : T('Після програми', 'After the program');
const isTestDay = d => d === 49 || d === 100;
const cpForDay = d => d === 49 ? 'mid' : d === 100 ? 'end' : 'start';
function variantId(slot) {
  if (S.slotVariant[slot]) return S.slotVariant[slot];
  if (slot === 3) return (S.events.lunges && S.events.lunges.status === 'accepted') ? 'lunge' : 'squat';
  return SLOTS[slot].variants[0].id;
}
const variantOf = (slot, id) => SLOTS[slot].variants.find(v => v.id === (id || variantId(slot))) || SLOTS[slot].variants[0];
function repsFor(slot, id) {
  id = id || variantId(slot);
  const k = slot + ':' + id;
  if (S.repsOverride[k] != null) return S.repsOverride[k];
  return Math.max(1, Math.round(S.base * RATIO[slot] * variantOf(slot, id).f));
}
function activeTech(day) {
  for (const e of EVENTS) {
    if (!e.tech) continue;
    const st = S.events[e.id];
    if (st && st.status === 'accepted' && !st.off && day >= e.day && day < e.day + 7) return e;
  }
  return null;
}
function plan(day) {
  const rounds = (S.roundsOverride && S.roundsOverride.day === day) ? S.roundsOverride.value : roundsFor(day);
  const slots = [0, 1, 2, 3].map(s => { const v = variantOf(s); return { slot: s, id: v.id, nObj: v.n, n: L(v.n), hint: L(v.hint), unit: v.unit ? L(v.unit) : '', reps: repsFor(s) }; });
  return { day, rounds, slots, mode: S.mode, tech: activeTech(day), rest: S.rest, warmup: S.warmup, warmupObj: warmupOf(S.warmupType), warmupMin: S.warmupMin };
}
const cooldownItems = () => COOLDOWNS.filter(c => S.cooldownIds.includes(c.id));
const cdSets = c => c.defSets ? ((S.cooldownCfg[c.id] && S.cooldownCfg[c.id].sets) || c.defSets) : (c.sets || 1);
const cdVal = c => (S.cooldownCfg[c.id] && S.cooldownCfg[c.id].v != null) ? S.cooldownCfg[c.id].v : (c.id === 'squat' ? S.squatMin : c.defVal);
function cooldownLabel(c) {
  const s = cdSets(c), v = cdVal(c);
  if (c.kind === 'min') return v + ' ' + T('хв', 'min');
  if (c.kind === 'sec') return (s > 1 ? s + ' × ' : '') + v + ' ' + T('с', 's');
  return s > 1 ? `${s} × ${v}` : v + ' ' + P(v, ['раз', 'рази', 'разів'], ['rep', 'reps']);
}
const cooldownTimerSec = c => c.kind === 'min' ? cdVal(c) * 60 : c.kind === 'sec' ? cdVal(c) : 0;
const cooldownEstSec = c => { const s = cdSets(c), v = cdVal(c); return c.kind === 'min' ? v * 60 : c.kind === 'sec' ? s * v : s * v * 3; };
const cooldownTotalSec = () => cooldownItems().reduce((a, c) => a + cooldownEstSec(c), 0);
const cooldownTotalMin = () => { const s = cooldownTotalSec(); return s ? Math.max(1, Math.round(s / 60)) : 0; };
function estMinutes(p) {
  const steps = p.rounds * 4;
  const rests = p.mode === 'sets' ? (steps - 1) * p.rest : (p.rounds - 1) * p.rest;
  return Math.round((steps * 35 + rests + (p.warmup ? p.warmupMin * 60 : 0) + cooldownTotalSec()) / 60);
}
const defType = d => isTestDay(d) ? 'test' : (d % 7 === 0 ? 'stretch' : 'train');
function levelUpReady(day) {
  if (S.base >= 50 || S.levelSnooze === day || [21, 22, 23, 42, 43, 44].includes(day)) return false;
  const ds = Object.keys(S.log).map(Number).filter(d => d > S.lastLevelUpDay && d <= day && S.log[d].type === 'train' && S.log[d].done).sort((a, b) => b - a).slice(0, 3);
  return ds.length === 3 && ds.every(d => S.log[d].rating === 'easy');
}
function eventVisible(e, day) {
  const st = S.events[e.id];
  if (day < e.day) return false;
  if (e.tech && day >= e.day + 7) return false;
  if (!st) return true;
  return st.status === 'postponed' && day >= st.until;
}
function stats() {
  const days = Object.keys(S.log).map(Number);
  const trains = days.filter(d => S.log[d].type === 'train' && S.log[d].done);
  const total = trains.reduce((a, d) => a + (S.log[d].total || 0), 0);
  const mins = Math.round(trains.reduce((a, d) => a + (S.log[d].dur || 0), 0) / 60);
  let streak = 0, d = curDay();
  if (!S.log[d]) d--;
  while (d >= 1 && S.log[d]) { streak++; d--; }
  return { trains: trains.length, total, mins, streak };
}
// names stored in the log are kept as {uk,en} objects; older plain strings still show
const slotName = s => L(s.nObj || s.n);

// ---------- Icons ----------
const I = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  back: '<path d="M15 6l-6 6 6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', chev: '<path d="M9 6l6 6-6 6"/>', down: '<path d="M6 9l6 6 6-6"/>',
  check: '<path d="M5 12l5 5 9-10"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>', pause: '<path d="M9 6v12M15 6v12"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  share: '<path d="M12 3v12M8 7l4-4 4 4M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'
};
const ic = (n, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const logo = (s, c1 = '#C6F432', c2 = '#3E4A16', w = 32) => `<svg width="${s}" height="${s}" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="70" fill="none" stroke="${c1}" stroke-width="${w}" stroke-dasharray="96 13.96 96 13.96 96 123.96" transform="rotate(-84.3 100 100)"/><circle cx="100" cy="100" r="70" fill="none" stroke="${c2}" stroke-width="${w}" stroke-dasharray="0 329.88 96 13.92" transform="rotate(-84.3 100 100)"/></svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stepper = (val, a, extra = '') => `<div class="step"><button data-a="${a}" data-d="-1" ${extra} aria-label="${T('Менше', 'Less')}">−</button><span>${val}</span><button data-a="${a}" data-d="1" ${extra} aria-label="${T('Більше', 'More')}">+</button></div>`;
const toggle = (on, a, label) => `<button class="toggle ${on ? 'on' : ''}" data-a="${a}" role="switch" aria-checked="${on}" aria-label="${label}"><i></i></button>`;

// ---------- Home ----------
function vIntroCard() {
  const ghostBtn = 'height:44px;border-radius:14px;font-size:15px;background:none;border:1px solid var(--acline);color:var(--tx);font-weight:500';
  const items = [
    T('Коло — 4 вправи поспіль, без відпочинку всередині', 'A round is 4 exercises back to back, no rest inside'),
    T('Відпочинок 30–60 секунд — лише між колами', 'Rest 30–60 seconds, only between rounds'),
    T('Повторення не змінюються, ростуть кола: <span style="white-space:nowrap">4 → 5 → 6</span>', 'Reps stay the same, rounds grow: <span style="white-space:nowrap">4 → 5 → 6</span>')
  ];
  return `<div class="evcard">
  <div class="row" style="gap:10px">${logo(26)}<span style="font-size:17px;font-weight:600;color:var(--tx)">${T('Як влаштований Bodyloop', 'How Bodyloop works')}</span></div>
  <div class="col g10">${items.map((txt, i) => `<div class="row" style="align-items:flex-start;gap:12px"><span style="width:22px;height:22px;border-radius:7px;background:var(--ac);color:var(--ink);font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${i + 1}</span><span style="font-size:14px;line-height:1.45;color:#D5DCC2">${txt}</span></div>`).join('')}</div>
  <div class="grid2" style="gap:8px"><button class="btn pri" style="height:44px;border-radius:14px;font-size:15px" data-a="introDismiss">${T('Зрозуміло', 'Got it')}</button><button class="btn" style="${ghostBtn}" data-a="openHelp">${T('Детальніше', 'Learn more')}</button></div>
  </div>`;
}
function vHelp() {
  const p = plan(Math.max(1, curDay()));
  const shortNames = [
    T('підтяг.', 'pull-ups'),
    T('присід.', 'squats'),
    T('віджим.', 'push-ups'),
    p.slots[3].id === 'lunge' ? T('випади', 'lunges') : T('присід.', 'squats')
  ];
  const numBox = (n, hi) => `<span class="disp" style="width:28px;height:28px;border-radius:9px;font-size:13px;display:flex;align-items:center;justify-content:center;flex-shrink:0;${hi ? 'background:var(--ac);color:var(--ink)' : 'background:var(--s2);color:var(--ac)'}">${n}</span>`;
  const chip = (txt, hi) => `<span style="padding:7px 12px;border-radius:10px;font-size:13px;font-weight:${hi ? '600' : '500'};${hi ? 'background:var(--acbg);color:var(--ac)' : 'background:var(--s2);color:var(--tx)'}">${txt}</span>`;
  const rules = [
    [T('Ідеальна техніка.', 'Perfect form.'), T('Втомився й не можеш зробити чисто — не роби.', 'Too tired to do it cleanly? Don’t do it.')],
    [T('Однаково в кожному колі.', 'Same in every round.'), T('Скільки в першому — стільки й в останньому.', 'As many in the last round as in the first.')],
    [T('Відпочинок 30–60 секунд.', 'Rest 30–60 seconds.'), T('Дихання вирівнялося — починай наступне коло.', 'Once your breathing settles, start the next round.')]
  ];
  const schBase = `<span style="white-space:nowrap">${scheme(S.base)}</span>`;
  const schNext = `<span style="white-space:nowrap">${scheme(S.base + 1)}</span>`;
  const loadText = T('Повторення не ростуть самі по собі — ростуть кола. Зараз ' + schBase + '. Після тренування познач, як пройшло: три «легко» поспіль — і Bodyloop запропонує ' + schNext + '.', 'Reps stay steady while rounds grow. Right now you’re at ' + schBase + '. Rate each workout: three “easy” in a row and Bodyloop will suggest ' + schNext + '.');
  const weekColors = [TYPES.train.c, TYPES.train.c, TYPES.train.c, TYPES.rest.c, TYPES.train.c, TYPES.train.c, TYPES.stretch.c];
  const legend = [
    [TYPES.train.c, T('5 тренувань', '5 workouts')],
    [TYPES.rest.c, T('відпочинок — коли зручно', 'rest — whenever suits you')],
    [TYPES.stretch.c, T('розтяжка', 'stretch')]
  ];
  return `<div class="ov" data-scroll="help"><div class="screen" style="gap:16px">
  <div class="row between"><button class="ibtn" data-a="closeOv" aria-label="${T('Назад', 'Back')}">${ic('back')}</button><span class="mu" style="font-size:14px;font-weight:500">Bodyloop</span><span style="width:44px"></span></div>
  <div class="col g10"><h1 class="h1" style="font-size:28px">${T('Як це працює', 'How it works')}</h1><p class="mu" style="margin:0;font-size:16px;line-height:1.5">${T('100 днів кругових тренувань із власною вагою. Щодня те саме — але з кожним етапом кіл стає більше.', '100 days of bodyweight circuit training. The same workout every day, with more rounds at each stage.')}</p></div>
  <div class="card col g14"><div class="row" style="gap:10px">${numBox(1)}<span style="font-size:16px;font-weight:600">${T('Коло — основа всього', 'The round is everything')}</span></div>
  <span style="font-size:14px;line-height:1.45;color:#D4D8DF">${T('Чотири вправи поспіль без відпочинку — це одне коло:', 'Four exercises back to back with no rest make one round:')}</span>
  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">${p.slots.map((s, i) => `<div style="background:var(--s2);border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center"><span class="disp" style="font-size:18px">${s.reps}</span><span class="mu" style="font-size:11px;line-height:1.2">${shortNames[i]}</span></div>`).join('')}</div>
  <span class="mu" style="font-size:13px;line-height:1.45">${T('З 29-го дня остання вправа — випади. Повторення в усіх колах однакові.', 'From day 29 the last exercise is lunges. Reps are the same in every round.')}</span></div>
  <div class="card col g14"><div class="row" style="gap:10px">${numBox(2)}<span style="font-size:16px;font-weight:600">${T('Як проходить тренування', 'How a workout goes')}</span></div>
  <div class="row" style="flex-wrap:wrap;gap:8px">${chip(T('Розминка 5 хв', 'Warm-up 5 min'))}<span style="color:var(--dim)">→</span>${chip(T('Кола', 'Rounds'), true)}<span style="color:var(--dim)">→</span>${chip(T('Заминка', 'Cool-down'))}</div>
  <span style="font-size:14px;line-height:1.5;color:#D4D8DF">${T('Усередині кола — без пауз. Відпочиваєш лише між колами. Усе тренування — близько 30 хвилин.', 'No breaks inside a round. Rest only between rounds. The whole workout takes about 30 minutes.')}</span></div>
  <div class="evcard"><div class="row" style="gap:10px">${numBox(3, true)}<span style="font-size:16px;font-weight:600">${T('Три головні правила', 'Three main rules')}</span></div>
  <div class="col g10">${rules.map((r, i) => `<div class="row" style="align-items:flex-start;gap:10px;font-size:14px;line-height:1.45"><span style="color:var(--ac);font-weight:700;flex-shrink:0">${i + 1}.</span><span style="color:#C9D0B8"><b style="color:var(--tx)">${r[0]}</b> ${r[1]}</span></div>`).join('')}</div></div>
  <div class="card col g14"><div class="row" style="gap:10px">${numBox(4)}<span style="font-size:16px;font-weight:600">${T('Як росте навантаження', 'How the load grows')}</span></div>
  <div style="display:grid;grid-template-columns:21fr 21fr 58fr;gap:6px"><div class="col g4" style="background:var(--s2);border-radius:12px;padding:10px 6px;min-width:0"><span class="disp" style="font-size:15px">4</span><span class="mu" style="font-size:11px;line-height:1.2">${T('дні 1–21', 'days 1–21')}</span></div><div class="col g4" style="background:var(--s3);border-radius:12px;padding:10px 6px;min-width:0"><span class="disp" style="font-size:15px">5</span><span class="mu" style="font-size:11px;line-height:1.2">22–42</span></div><div class="col g4" style="background:var(--ac);color:var(--ink);border-radius:12px;padding:10px 10px;min-width:0"><span class="disp" style="font-size:15px">${T('6 кіл', '6 rounds')}</span><span style="font-size:11px;line-height:1.2;color:#222A08;font-weight:500">${T('дні 43–100', 'days 43–100')}</span></div></div>
  <span style="font-size:14px;line-height:1.5;color:#D4D8DF">${loadText}</span></div>
  <div class="card col g14"><div class="row" style="gap:10px">${numBox(5)}<span style="font-size:16px;font-weight:600">${T('Тиждень', 'The week')}</span></div>
  <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px">${weekColors.map(c => `<div style="height:34px;border-radius:9px;background:${c}"></div>`).join('')}</div>
  <div class="row" style="flex-wrap:wrap;gap:8px 14px;font-size:12px;color:var(--mu)">${legend.map(l => `<span class="row" style="gap:6px"><span style="width:10px;height:10px;border-radius:3px;background:${l[0]};flex-shrink:0"></span>${l[1]}</span>`).join('')}</div>
  <span style="font-size:14px;line-height:1.5;color:#D4D8DF">${T('Програма йде за календарем: пропущений день не зсуває її, а лишається порожньою клітинкою в щоденнику.', 'The program follows the calendar: a missed day doesn’t shift it, it just stays empty in your log.')}</span></div>
  <div class="card col g14"><div class="row" style="gap:10px">${numBox(6)}<span style="font-size:16px;font-weight:600">${T('Бережи себе', 'Look after yourself')}</span></div>
  <span style="font-size:14px;line-height:1.5;color:#D4D8DF">${T('Гострий біль — одразу стоп. Захворів — познач «Хворію» і відновлюйся. Важко — візьми полегшений варіант вправи: його робиш удвічі більше разів.', 'Sharp pain means stop right away. If you’re ill, mark “Sick” and recover. If it’s too hard, pick an easier variation and do twice the reps.')}</span></div>
  <button class="btn pri big" data-a="helpDone">${T('Зрозуміло', 'Got it')}</button>
  </div></div>`;
}
function vHome() {
  const day = curDay();
  const head = `<div class="row between"><div class="row g8">${logo(22)}<span class="disp" style="font-size:16px;letter-spacing:-.02em">body<span style="color:var(--ac)">loop</span></span></div><button data-a="openHelp" aria-label="${T('Як це працює', 'How it works')}" style="width:44px;height:44px;margin:-4px;padding:4px;background:none;border:none;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="width:36px;height:36px;border-radius:50%;background:var(--s1);color:var(--mu);font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center">?</span></button></div>`;
  if (day < 1) {
    return `<div class="screen">${head}<h1 class="h1">${T('Старт через ', 'Starts in ') + daysShort(1 - day)}</h1><p class="mu">${T('Програма почнеться ', 'The program starts on ') + fmtDate(parseD(S.startDate))}. ${T('Дату старту можна змінити в налаштуваннях.', 'You can change the start date in Settings.')}</p></div>`;
  }
  const p = plan(day), log = S.log[day];
  const type = (log && log.type) || S.dayType[day] || defType(day);
  let h = `<div class="screen">${head}
  <div class="col g10"><div class="row between" style="align-items:baseline"><h1 class="h1">${T('День', 'Day')} ${day}</h1><span class="mu" style="font-size:14px">${blockName(day)} · ${Math.min(day, 100)} / 100</span></div>
  <div class="bar"><i style="width:${Math.min(100, day)}%"></i></div></div>`;
  if (S.introSeen !== true) h += vIntroCard();
  h += vCards(day);
  const types = isTestDay(day) ? ['test', 'stretch', 'rest', 'sick'] : ['train', 'stretch', 'rest', 'sick'];
  h += `<div class="col g10"><span class="label">${T('Що сьогодні', 'Today')}</span><div class="seg" style="background:none;padding:0;gap:6px">${types.map(t => `<button class="${t === type ? 'on' : ''}" data-a="setType" data-t="${t}" style="height:60px;flex-direction:column;display:flex;align-items:center;justify-content:center;gap:6px;${t === type ? '' : 'background:var(--s1);border:1px solid var(--s2)'}"><span class="dot" style="background:${TYPES[t].c}"></span>${L(TYPES[t].l)}</button>`).join('')}</div></div>`;
  const done = log && (log.done || log.type === 'rest' || log.type === 'sick');
  if (done) {
    h += vDoneCard(day, log);
  } else if (type === 'train') {
    h += vPlanCard(p) + `<div style="flex:1"></div><button class="btn pri big" data-a="startWorkout">${ic('play', 18)}${T('Почати тренування', 'Start workout')}</button><button class="btn ghost" data-a="openLog" data-day="${day}" style="margin-top:-8px">${T('Вже потренувався?', 'Already trained?')} <span style="color:var(--ac);margin-left:4px">${T('Записати результат', 'Log result')}</span></button>`;
  } else if (type === 'test') {
    h += `<div class="card col g10"><span class="disp" style="font-size:20px">${T('День тесту', 'Test day')}</span><span class="mu" style="line-height:1.5">${T('Сьогодні без кіл: кожна вправа один раз на максимум з ідеальною технікою. Результати потраплять у «Прогрес» як точка «' + (day === 49 ? 'Середина' : 'Кінець') + '».', 'No rounds today: do each exercise once for max reps with perfect form. Results go to Progress as “' + (day === 49 ? 'Midpoint' : 'Finish') + '”.')}</span></div><div style="flex:1"></div><button class="btn pri big" data-a="openTest" data-cp="${cpForDay(day)}">${T('Почати тест', 'Start test')}</button>`;
  } else if (type === 'stretch') {
    h += `<div class="card col g10"><span class="disp" style="font-size:20px">${T('Розтяжка', 'Stretch')}</span><span class="mu sm">${STRETCH.length} ${T('вправ', 'exercises')} · ~15 ${T('хв', 'min')}</span>${STRETCH.map(s => `<div class="row between planbox" style="font-size:15px"><span>${L(s[0])}</span><span class="mu">${L(s[1])}</span></div>`).join('')}</div><div style="flex:1"></div><button class="btn pri big" data-a="openStretch">${ic('play', 18)}${T('Почати розтяжку', 'Start stretching')}</button>`;
  } else {
    const sick = type === 'sick';
    h += `<div class="card col g10" style="align-items:center;text-align:center;padding:32px 24px"><span class="disp" style="font-size:22px">${sick ? T('Одужуй', 'Get well') : T('День відпочинку', 'Rest day')}</span><span class="mu" style="line-height:1.5">${sick ? T('Позначимо день у щоденнику. Програма йде за календарем — просто відновлюйся.', 'We’ll mark the day in your log. The program follows the calendar — just recover.') : T('Відновлення — частина програми. Серія не перерветься.', 'Recovery is part of the program. Your streak stays.')}</span></div><div style="flex:1"></div><button class="btn pri big" data-a="markDay" data-t="${type}">${T('Позначити в щоденнику', 'Mark in log')}</button>`;
  }
  return h + '</div>';
}
let deferredInstall = null;
const isStandalone = () => !!(navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches));
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
function vInstallCard() {
  if (S.introSeen !== true || S.installDismissed || isStandalone()) return '';
  if (deferredInstall) {
    return `<div class="card col g10" style="border:1px solid var(--line)"><div class="row" style="align-items:flex-start"><span style="width:40px;height:40px;flex-shrink:0;border-radius:12px;background:var(--s2);color:var(--ac);display:flex;align-items:center;justify-content:center">${ic('share', 19)}</span><div class="col g4"><span style="font-weight:600">${T('Встанови як застосунок', 'Install as an app')}</span><span class="mu" style="font-size:14px;line-height:1.45">${T('Відкриватиметься на весь екран і працюватиме офлайн.', 'Opens full-screen and works offline.')}</span></div></div><div class="grid2" style="gap:8px"><button class="btn pri" style="height:44px;border-radius:14px;font-size:15px" data-a="installApp">${T('Встановити', 'Install')}</button><button class="btn sec" style="height:44px;border-radius:14px;font-size:15px" data-a="installDismiss">${T('Не зараз', 'Not now')}</button></div></div>`;
  }
  if (!isIOS()) return '';
  return `<div class="card col g10" style="border:1px solid var(--line)"><div class="row" style="align-items:flex-start"><span style="width:40px;height:40px;flex-shrink:0;border-radius:12px;background:var(--s2);color:var(--ac);display:flex;align-items:center;justify-content:center">${ic('share', 19)}</span><div class="col g4 grow"><span style="font-weight:600">${T('Додай на початковий екран', 'Add to Home Screen')}</span><span class="mu" style="font-size:14px;line-height:1.45">${T('У Safari натисни «Поділитися» → «На початковий екран» — буде повний екран і надійніше збереження даних.', 'In Safari, tap Share → Add to Home Screen for full-screen mode and safer data storage.')}</span></div><button class="ibtn" data-a="installDismiss" aria-label="${T('Закрити', 'Close')}" style="background:var(--s2);color:var(--mu)">${ic('x', 18)}</button></div></div>`;
}
function backupReminderDue() {
  const logs = Object.keys(S.log).length;
  const hasTests = Object.keys(S.tests).length > 0;
  if (logs < 3 && !hasTests) return false;
  const today = todayStr();
  if (S.backupSnoozeUntil && today < S.backupSnoozeUntil) return false;
  const newCheckin = ['mid', 'end'].some(k => S.tests[k] && (!S.lastBackupAt || (S.tests[k].date && S.tests[k].date > S.lastBackupAt)));
  if (newCheckin) return true;
  if (!S.lastBackupAt) return logs >= 7;
  return diffDays(S.lastBackupAt, today) >= 14;
}
function vCards(day) {
  let h = '';
  const curTech = activeTech(day);
  const ghostBtn = 'height:44px;border-radius:14px;font-size:15px;background:none;border:1px solid var(--acline);color:var(--tx);font-weight:500';
  for (const e of EVENTS) {
    const st = S.events[e.id];
    if (eventVisible(e, day)) {
      if (ui.postpone === e.id) {
        h += `<div class="card col g10"><span style="font-weight:600">${T('Перенести на…', 'Postpone by…')}</span><div class="seg" style="background:none;padding:0;gap:8px">${[3, 7, 14].map(n => `<button data-a="evPost" data-id="${e.id}" data-n="${n}" style="background:var(--s2);color:var(--tx);font-weight:600">+${daysShort(n)}</button>`).join('')}</div><button class="btn ghost" data-a="evPostCancel">${T('Скасувати', 'Cancel')}</button></div>`;
        continue;
      }
      h += `<div class="evcard"><div class="row" style="align-items:flex-start"><span class="evicon">${ic(e.tech ? 'pause' : 'swap')}</span><div class="col g4"><span style="font-weight:600">${L(e.title)}</span><span style="font-size:14px;line-height:1.45;color:#C9D0B8">${L(e.text)}</span></div></div>
      <div class="grid2" style="gap:8px"><button class="btn pri" style="height:44px;border-radius:14px;font-size:15px" data-a="evAccept" data-id="${e.id}">${e.accept ? L(e.accept) : T('Спробувати', 'Try it')}</button>${e.postpone ? `<button class="btn" style="${ghostBtn}" data-a="evPostpone" data-id="${e.id}">${T('Перенести', 'Postpone')}</button>` : `<button class="btn" style="${ghostBtn}" data-a="evDecline" data-id="${e.id}">${T('Пропустити', 'Skip')}</button>`}</div>
      ${e.postpone ? `<button class="btn ghost" style="height:36px;margin-top:-6px;color:#C9D0B8" data-a="evDecline" data-id="${e.id}">${L(e.decline)}</button>` : ''}</div>`;
    } else if (st && (st.day === day || (curTech && curTech.id === e.id))) {
      let text, act = 'evUndo', actL = T('Змінити', 'Change'), col = 'var(--mu)';
      if (st.status === 'accepted') {
        text = e.tech ? T('Техніка тижня: ', 'Technique of the week: ') + L(e.tech).toLowerCase() : L(e.doneA);
        if (e.id === 'sets' && S.mode === 'sets') { act = 'backToCircuits'; actL = T('Повернутися до кіл', 'Back to rounds'); col = 'var(--ac)'; }
        if (e.tech) { act = 'techOff'; actL = T('Вимкнути', 'Turn off'); }
      } else if (st.status === 'declined') text = e.tech ? T('Без техніки цього тижня', 'No technique this week') : L(e.doneD);
      else text = L(e.doneP) + T(' — з ' + st.until + '-го дня', ' — from day ' + st.until);
      h += `<div class="row" style="min-height:48px;padding:0 6px 0 16px;border-radius:16px;background:var(--s1)"><span style="color:var(--ac)">${ic('check', 18, 2.5)}</span><span class="grow" style="font-size:14px;line-height:1.35">${text}</span><button class="btn ghost" style="width:auto;padding:0 10px;color:${col}" data-a="${act}" data-id="${e.id}">${actL}</button></div>`;
    }
  }
  if (day === 22 || day === 43) h += `<div class="row" style="min-height:52px;padding:0 16px;border-radius:16px;background:var(--s1)"><span style="color:var(--ac)">${ic('up', 18)}</span><span class="grow" style="font-size:14px">${T('Сьогодні +1 коло: тепер їх ' + roundsFor(day) + '. Повторення ті самі.', 'One more round today: ' + roundsFor(day) + ' in total. Reps stay the same.')}</span></div>`;
  if (levelUpReady(day)) h += `<div class="evcard"><div class="row" style="align-items:flex-start"><span class="evicon">${ic('up')}</span><div class="col g4"><span style="font-weight:600">${T('Готовий до ', 'Ready for ') + scheme(S.base + 1)}?</span><span style="font-size:14px;line-height:1.45;color:#C9D0B8">${T('Три тренування поспіль минули легко. Можна додати по кроку в кожній вправі.', 'Your last three workouts felt easy. You can add one step to each exercise.')}</span></div></div><div class="grid2" style="gap:8px"><button class="btn pri" style="height:44px;border-radius:14px;font-size:15px" data-a="levelUp">${T('Так', 'Yes')}</button><button class="btn" style="${ghostBtn}" data-a="levelSnooze">${T('Пізніше', 'Later')}</button></div></div>`;
  if (day <= 7 && !S.tests.start && !isTestDay(day)) h += `<button class="row" data-a="openTest" data-cp="start" style="min-height:52px;padding:0 12px 0 16px;border-radius:16px;background:var(--s1);border:none;text-align:left;width:100%"><span class="grow" style="font-size:14px">${T('Зафіксуй стартові показники — щоб бачити прогрес', 'Record your starting numbers to track progress')}</span><span class="mu">${ic('chev', 16)}</span></button>`;
  h += vInstallCard();
  if (backupReminderDue()) h += `<div class="card col g10" style="border:1px solid var(--line)"><div class="row" style="align-items:flex-start"><span style="width:40px;height:40px;flex-shrink:0;border-radius:12px;background:var(--s2);color:var(--ac);display:flex;align-items:center;justify-content:center">${ic('share', 19)}</span><div class="col g4"><span style="font-weight:600">${T('Збережи копію щоденника', 'Save a backup of your log')}</span><span class="mu" style="font-size:14px;line-height:1.45">${T('Усі дані лише на цьому телефоні. Збережи файл в iCloud або Telegram за 1 тап.', 'All data stays on this phone only. Save a file to iCloud or Telegram in one tap.')}</span></div></div><div class="grid2" style="gap:8px"><button class="btn pri" style="height:44px;border-radius:14px;font-size:15px" data-a="backupNow">${T('Зберегти копію', 'Save backup')}</button><button class="btn sec" style="height:44px;border-radius:14px;font-size:15px" data-a="backupSnooze">${T('Пізніше', 'Later')}</button></div></div>`;
  return h;
}
function vPlanCard(p) {
  const techPill = p.tech ? `<span class="pill" style="height:22px;font-size:11px;padding:0 8px">${esc(L(p.tech.tech).toLowerCase())}</span>` : '';
  const badge = p.mode === 'sets' ? `${p.rounds} ${setsWord(p.rounds)}` : `×${p.rounds} ${roundsWord(p.rounds)}`;
  const note = p.tech ? T('Техніка тижня — ', 'Technique of the week: ') + L(p.tech.tech).toLowerCase() + '.'
    : p.mode === 'sets' ? T('Усі підходи однієї вправи, потім наступна. Повторення однакові в кожному підході.', 'All sets of one exercise, then the next. Same reps in every set.')
    : T('Повторення однакові в усіх колах.', 'Same reps in every round.') + (p.day < 22 ? T(' 5-те коло додасться на 22-й день.', ' Round 5 is added on day 22.') : p.day < 43 ? T(' 6-те коло додасться на 43-й день.', ' Round 6 is added on day 43.') : '');
  return `<div class="card col g14"><div class="row between"><div class="col g4"><span class="disp" style="font-size:20px">${T('План на сьогодні', 'Today’s plan')}</span><span class="mu sm">${p.mode === 'sets' ? T('Підходи', 'Sets') : T('Кругове', 'Circuit')} · ~${estMinutes(p)} ${T('хв', 'min')}</span></div><button class="chipbtn" data-a="openEditor">${ic('edit', 16)}${T('Змінити', 'Edit')}</button></div>
  ${p.warmup ? `<button class="row planbox" data-a="openWarmup" style="border:none;width:100%;text-align:left;min-height:48px"><span class="mu sm" style="width:18px;font-weight:600">1</span><span class="grow col" style="gap:2px"><span style="font-weight:500">${T('Розминка', 'Warm-up')}</span>${p.warmupObj.id !== 'base' ? `<span class="mu xs">${L(p.warmupObj.n)}</span>` : ''}</span><span class="mu" style="font-size:14px">${p.warmupMin} ${T('хв', 'min')}</span><span style="color:var(--dim)">${ic('chev', 16)}</span></button>` : ''}
  <div class="planbox col" style="gap:0"><div class="row" style="padding-bottom:8px"><span class="mu sm" style="width:18px;font-weight:600">${p.warmup ? 2 : 1}</span><span class="grow" style="font-weight:500">${T('Основна частина', 'Main part')}</span><span class="badge">${badge}</span></div>
  ${p.slots.map(s => `<button class="exrow" data-a="openVariant" data-s="${s.slot}"><span class="grow row g8" style="gap:8px;flex-wrap:wrap">${s.n}${techPill}</span><span class="disp" style="font-size:16px;min-width:32px;text-align:right">${s.reps}</span><span style="color:var(--dim)">${ic('chev', 16)}</span></button>`).join('')}
  <div class="row xs" style="margin-top:6px;padding:10px 12px;border-radius:12px;background:#1B1D21;color:var(--mu);font-size:13px;line-height:1.4;gap:8px"><span style="color:var(--ac);flex-shrink:0">${ic('up', 16)}</span><span>${note}</span></div></div>
  ${(() => { const cds = cooldownItems(); if (!cds.length) return ''; const hasSq = S.cooldownIds.includes('squat'); const sub = `${cds.length} ${exWord(cds.length)}${hasSq ? ` · ${T('присід ', 'squat ')}${S.squatMin} ${T('хв', 'min')}` : ''}`; return `<button class="row planbox" data-a="openCooldown" style="border:none;width:100%;text-align:left;min-height:48px"><span class="mu sm" style="width:18px;font-weight:600">${p.warmup ? 3 : 2}</span><span class="grow col" style="gap:2px"><span style="font-weight:500">${T('Заминка й розтяжка', 'Cool-down and stretch')}</span><span class="mu xs">${sub}</span></span><span class="mu" style="font-size:14px">${cooldownTotalMin()} ${T('хв', 'min')}</span><span style="color:var(--dim)">${ic('chev', 16)}</span></button>`; })()}</div>`;
}
function vDoneCard(day, log) {
  const t = TYPES[log.type];
  let body;
  if (log.type === 'train') body = `<span class="mu">${log.rounds} ${log.mode === 'sets' ? setsWord(log.rounds) : roundsWord(log.rounds)} · ${log.total} ${T('повторень', 'reps')}${log.dur ? ' · ' + Math.round(log.dur / 60) + ' ' + T('хв', 'min') : ''}${log.rating ? ' · ' + rateWord(log.rating) : ''}</span>`;
  else if (log.type === 'test') body = `<span class="mu">${T('Результати в «Прогресі»', 'Results are in Progress')}</span>`;
  else body = `<span class="mu">${T('День позначено в щоденнику', 'Day marked in your log')}</span>`;
  const title = log.type === 'train' ? T('Тренування виконано', 'Workout done') : log.type === 'stretch' ? T('Розтяжку виконано', 'Stretch done') : log.type === 'test' ? T('Тест пройдено', 'Test done') : L(t.l);
  return `<div class="card col g10" style="align-items:center;text-align:center;padding:30px 22px"><span style="width:64px;height:64px;border-radius:50%;background:${t.c};color:var(--ink);display:flex;align-items:center;justify-content:center">${ic('check', 30, 2.5)}</span><span class="disp" style="font-size:22px">${title}</span>${body}</div>
  <div style="flex:1"></div>${log.type === 'train' ? `<button class="btn sec" data-a="openLog" data-day="${day}">${T('Змінити запис', 'Edit entry')}</button>` : `<button class="btn sec" data-a="clearDay" data-day="${day}">${T('Скасувати позначку', 'Undo mark')}</button>`}`;
}

// ---------- Workout ----------
function startWorkout() {
  const day = curDay(), p = plan(day), steps = [];
  if (p.mode === 'sets') { for (const sl of p.slots) for (let k = 0; k < p.rounds; k++) steps.push({ r: k, s: sl.slot, t: sl.reps }); }
  else { for (let r = 0; r < p.rounds; r++) for (const sl of p.slots) steps.push({ r, s: sl.slot, t: sl.reps }); }
  const vObj = s => { const v = variantOf(s.slot, s.id); return { slot: s.slot, id: s.id, nObj: v.n, hintObj: v.hint, unitObj: v.unit || null, reps: s.reps }; };
  const wSec = p.warmupMin * 60;
  S.session = { day, mode: p.mode, rounds: p.rounds, slots: p.slots.map(vObj), tech: p.tech ? p.tech.id : null, warmupType: p.warmupObj.id, steps, idx: 0, reps: steps[0].t, done: {},
    phase: p.warmup ? 'warmup' : 'work', phaseEnd: p.warmup ? Date.now() + wSec * 1000 : 0, phaseTotal: wSec, startedAt: Date.now(), rest: p.rest };
  ui.rating = null; ui.overlay = 'workout'; save(); unlockAudio(); wakeLock(); track('workout_start', { day, mode: p.mode, rounds: p.rounds, warmup: p.warmup ? p.warmupObj.id : 'off' }); render(); syncTimer();
}
function restAfter(i) {
  const ss = S.session;
  if (i >= ss.steps.length - 1) return 0;
  if (ss.mode === 'sets') return ss.steps[i + 1].s !== ss.steps[i].s ? ss.rest + 30 : ss.rest;
  return (i + 1) % 4 === 0 ? ss.rest : 0;
}
function stepDone() {
  const ss = S.session;
  ss.done[ss.idx] = ss.reps;
  if (ss.idx >= ss.steps.length - 1) { ss.phase = cooldownItems().length ? 'cooldown' : 'finish'; ss.cdDone = {}; ss.cdTimer = null; }
  else {
    const r = restAfter(ss.idx);
    ss.idx++; ss.reps = ss.steps[ss.idx].t;
    if (r) { ss.phase = 'rest'; ss.phaseEnd = Date.now() + r * 1000; ss.phaseTotal = r; }
  }
  save(); render();
}
function wkElapsed(ss) { return Math.min(MAX_WK_DUR, Math.max(0, (Date.now() - ss.startedAt) / 1000)); }
function vPhotoStrip(day) {
  const list = dayPhotos(day);
  const inp = `<input type="file" accept="image/*" capture="environment" data-f="photoAdd" data-day="${day}" hidden>`;
  const hdr = `<div class="row between"><span class="label">${T('Фото прогресу', 'Progress photos')}</span><span class="mu xs">${list.length}/${MAX_DAY_PHOTOS}</span></div>`;
  if (!list.length) {
    return `<div class="col g8">${hdr}<label class="pcam" role="button" tabindex="0">${inp}${ic('camera', 18)}<span>${T('Зробити фото', 'Take a photo')}</span></label></div>`;
  }
  const thumbs = list.map((p, idx) => `<button class="pthumb" data-a="openPhoto" data-id="${p.id}" aria-label="${T('Фото', 'Photo')} ${idx + 1}"><img src="${p.url}" alt="${T('День', 'Day')} ${day}"></button>`).join('');
  const add = list.length < MAX_DAY_PHOTOS ? `<label class="padd" role="button" tabindex="0" aria-label="${T('Додати фото', 'Add photo')}">${inp}${ic('camera', 22)}<span>${T('Ще', 'Add')}</span></label>` : '';
  return `<div class="col g8">${hdr}<div class="pgrid">${thumbs}${add}</div></div>`;
}
function vPhotoView() {
  if (!ui.photoView) return '';
  const idx = photos.findIndex(p => p.id === ui.photoView);
  if (idx < 0) return '';
  const p = photos[idx];
  const dStr = p.date ? fmtDate(parseD(p.date)) : fmtDate(dateOf(p.day));
  const nav = photos.length > 1 ? `<div class="row between"><button class="ibtn" data-a="photoNav" data-d="-1" aria-label="${T('Попереднє фото', 'Previous photo')}">${ic('back')}</button><span class="mu sm tnum">${idx + 1} / ${photos.length}</span><button class="ibtn" data-a="photoNav" data-d="1" aria-label="${T('Наступне фото', 'Next photo')}">${ic('chev')}</button></div>` : '';
  return `<div class="pview" role="dialog" aria-modal="true"><div class="row between"><button class="ibtn" data-a="closePhoto" aria-label="${T('Закрити', 'Close')}">${ic('x')}</button><div class="col" style="align-items:center;gap:2px"><span style="font-weight:600;font-size:15px">${T('День', 'Day')} ${p.day}</span><span class="mu xs">${dStr}</span></div><div class="row" style="gap:8px"><button class="ibtn" data-a="photoShare" data-id="${p.id}" aria-label="${T('Поділитися', 'Share')}">${ic('share', 18)}</button><button class="ibtn" data-a="photoDel" data-id="${p.id}" aria-label="${T('Видалити фото', 'Delete photo')}" style="color:var(--cor)">${ic('trash', 18)}</button></div></div>
  <div class="pstage"><img src="${p.url}" alt="${T('День', 'Day')} ${p.day}"></div>${nav}</div>`;
}
function vCompare() {
  if (photos.length < 2) return '';
  const li = Math.min(photos.length - 1, Math.max(0, ui.cmpL));
  const ri = Math.min(photos.length - 1, Math.max(0, ui.cmpR));
  const col = (p, side) => {
    const dStr = p.date ? fmtDate(parseD(p.date)) : fmtDate(dateOf(p.day));
    return `<div class="col g8"><button class="pthumb" data-a="openPhoto" data-id="${p.id}" aria-label="${T('День', 'Day')} ${p.day}"><img src="${p.url}" alt="${T('День', 'Day')} ${p.day}"></button>
    <div class="col" style="align-items:center;gap:2px"><span style="font-weight:600;font-size:15px">${T('День', 'Day')} ${p.day}</span><span class="mu xs">${dStr}</span></div>
    <div class="row between" style="background:var(--s1);padding:4px;border-radius:14px"><button class="ibtn" style="background:var(--s2)" data-a="cmpStep" data-side="${side}" data-d="-1" aria-label="${T('Попереднє фото', 'Previous photo')}">${ic('back', 18)}</button><button class="ibtn" style="background:var(--s2)" data-a="cmpStep" data-side="${side}" data-d="1" aria-label="${T('Наступне фото', 'Next photo')}">${ic('chev', 18)}</button></div></div>`;
  };
  return `<div class="ov" data-scroll="cmp"><div class="screen"><div class="row between"><button class="ibtn" data-a="closeOv" aria-label="${T('Назад', 'Back')}">${ic('back')}</button><span class="mu" style="font-size:14px;font-weight:500">${T('До і після', 'Before & after')}</span><span style="width:44px"></span></div>
  <h1 class="h1" style="font-size:26px">${T('Порівняння фото', 'Compare photos')}</h1>
  <div class="grid2" style="gap:10px">${col(photos[li], 'L')}${col(photos[ri], 'R')}</div>
  <span class="mu sm">${T('Гортай стрілками під фото, щоб обрати будь-які два дні.', 'Use the arrows below each photo to pick any two days.')}</span></div></div>`;
}
function syncSessionSlot(slot) {
  const ss = S.session; if (!ss || !ss.slots || !ss.slots[slot]) return;
  const id = variantId(slot), v = variantOf(slot, id), r = repsFor(slot, id);
  ss.slots[slot] = { slot, id, nObj: v.n, hintObj: v.hint, unitObj: v.unit || null, reps: r };
  for (let i = ss.idx; i < ss.steps.length; i++) {
    if (ss.steps[i].s === slot) ss.steps[i].t = r;
  }
  if (ss.steps[ss.idx] && ss.steps[ss.idx].s === slot) ss.reps = r;
}
function matchVariantId(slot, entry) {
  if (entry && typeof entry.id === 'string' && SLOTS[slot].variants.some(v => v.id === entry.id)) return entry.id;
  if (entry) {
    const n = entry.nObj || entry.n;
    const uk = isObj(n) ? n.uk : n, en = isObj(n) ? n.en : n;
    const found = SLOTS[slot].variants.find(v => v.n.uk === uk || v.n.en === en);
    if (found) return found.id;
  }
  return variantId(slot);
}
function vWorkout() {
  const ss = S.session; if (!ss) return '';
  const elapsed = wkElapsed(ss);
  const st = ss.steps[ss.idx], cur = ss.slots[st.s];
  const cn = s => L(s.nObj), ch = s => L(s.hintObj) + (s.unitObj ? ' · ' + L(s.unitObj) : '');
  const tech = ss.tech ? EVENTS.find(e => e.id === ss.tech) : null;
  const label = ss.phase === 'warmup' ? T('Розминка', 'Warm-up') : ss.phase === 'cooldown' ? T('Заминка', 'Cool-down') : ss.phase === 'finish' ? T('Готово', 'Done')
    : ss.mode === 'sets' ? T('Підхід ', 'Set ') + (st.r + 1) + T(' з ', ' of ') + ss.rounds : T('Коло ', 'Round ') + (st.r + 1) + T(' з ', ' of ') + ss.rounds;
  const dp = ss.phase === 'finish' ? [] : dayPhotos(ss.day);
  const camBadge = dp.length ? `<span style="position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--ac);color:var(--ink);font:700 11px var(--body);display:flex;align-items:center;justify-content:center">${dp.length}</span>` : '';
  const wkCam = ss.phase === 'finish' ? '<span style="width:44px"></span>'
    : dp.length < MAX_DAY_PHOTOS
      ? `<label class="ibtn" style="position:relative;cursor:pointer" aria-label="${T('Зробити фото', 'Take a photo')}"><input type="file" accept="image/*" capture="environment" data-f="photoAdd" data-day="${ss.day}" hidden>${ic('camera', 19)}${camBadge}</label>`
      : `<button class="ibtn" style="position:relative" data-a="openPhoto" data-id="${dp[dp.length - 1].id}" aria-label="${T('Фото прогресу', 'Progress photos')}">${ic('camera', 19)}${camBadge}</button>`;
  let h = `<div class="ov" data-scroll="wk"><div class="screen" style="gap:18px;min-height:100dvh">
  <div class="row between"><button class="ibtn" data-a="wkClose" aria-label="${T('Перервати тренування', 'Stop workout')}">${ic('x')}</button><div class="col" style="align-items:center;gap:2px"><span class="mu sm">${label}</span><span class="disp tnum" style="font-weight:500;font-size:18px" data-elapsed>${fmtT(elapsed)}</span></div>${wkCam}</div>`;
  const groups = ss.mode === 'sets' ? 4 : ss.rounds, per = ss.mode === 'sets' ? ss.rounds : 4;
  h += `<div style="display:grid;grid-template-columns:repeat(${groups},minmax(0,1fr));gap:8px">`;
  for (let g = 0; g < groups; g++) {
    h += `<div style="display:grid;grid-template-columns:repeat(${per},minmax(0,1fr));gap:3px">`;
    for (let k = 0; k < per; k++) { const i = g * per + k; const c = ss.phase === 'finish' || ss.phase === 'cooldown' || i < ss.idx ? '#C6F432' : (i === ss.idx && ss.phase === 'work') ? '#E8F9B0' : '#22252A'; h += `<div style="height:6px;border-radius:3px;background:${c}"></div>`; }
    h += '</div>';
  }
  h += '</div>';
  const techPill = tech ? `<span class="pill">${ic('pause', 12, 3)}${esc(L(tech.tech))}</span>` : '';
  if (ss.phase === 'warmup' || ss.phase === 'rest') {
    const isW = ss.phase === 'warmup';
    const wObj = isW ? warmupOf(ss.warmupType) : null;
    const exChange = !isW && ss.mode === 'sets' && ss.steps[ss.idx - 1].s !== st.s;
    const next = isW ? `${cn(cur)} · ${st.t}` : ss.mode === 'sets' ? (exChange ? `${cn(cur)} · ${ss.rounds}×${st.t}` : T('Підхід ', 'Set ') + (st.r + 1) + T(' з ', ' of ') + ss.rounds) : T('Коло ', 'Round ') + (st.r + 1) + ` · ${cn(cur)} ${st.t}`;
    const ttl = isW ? (wObj.id === 'base' ? T('Розминка', 'Warm-up') : T('Розминка · ', 'Warm-up · ') + L(wObj.n)) : exChange ? T('Зміна вправи', 'Next exercise') : ss.mode === 'sets' ? T('Відпочинок', 'Rest') : T('Відпочинок після кола', 'Rest after the round');
    h += `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px">
    <span class="label" style="color:${isW ? 'var(--ac)' : 'var(--teal)'};letter-spacing:.08em">${ttl}</span>
    ${isW ? `<span class="mu" style="text-align:center;line-height:1.5;margin-top:-10px">${L(wObj.hint)}</span>` : ''}
    <div style="position:relative;width:250px;height:250px"><svg width="250" height="250" viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="116" fill="none" stroke="#17191C" stroke-width="14"/><circle data-ring cx="130" cy="130" r="116" fill="none" stroke="${isW ? '#C6F432' : '#5EEAD4'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="728.8" stroke-dashoffset="${ringOff()}" transform="rotate(-90 130 130)"/></svg>
    <span data-timer class="disp tnum" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:58px">${fmtT((ss.phaseEnd - Date.now()) / 1000)}</span></div>
    <div class="col" style="align-items:center;gap:4px"><span class="mu" style="font-size:14px">${T('Далі', 'Next')}</span><span style="font-size:18px;font-weight:600;text-align:center">${next}</span></div></div>
    <div class="grid2"><button class="btn sec big" data-a="restAdd">+15 ${T('с', 's')}</button><button class="btn lite big" data-a="restSkip">${isW ? T('Почати', 'Start') : T('Пропустити', 'Skip')}</button></div>`;
  } else if (ss.phase === 'work') {
    const counter = `<div class="row between"><button class="round" data-a="wkReps" data-d="-1" aria-label="${T('Мінус повторення', 'One rep less')}">${ic('minus', 22, 2.5)}</button><div class="row" style="align-items:baseline;gap:6px"><span class="counter">${ss.reps}</span><span class="disp mu" style="font-weight:500;font-size:20px">/ ${st.t}</span></div><button class="round" data-a="wkReps" data-d="1" aria-label="${T('Плюс повторення', 'One rep more')}">${ic('plus', 22, 2.5)}</button></div>`;
    const doneLabel = ss.idx >= ss.steps.length - 1 ? T('Готово · фініш', 'Done · finish') : restAfter(ss.idx) ? T('Готово · відпочинок', 'Done · rest') : T('Готово · далі', 'Done · next');
    if (ss.mode === 'sets') {
      h += `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${ss.slots.map((s, i) => { const state = i < st.s ? 'done' : i === st.s ? 'cur' : 'next'; const w = cn(s).split(' ')[0]; return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;border-radius:14px;min-width:0;${state === 'cur' ? 'background:var(--ac);color:var(--ink)' : state === 'done' ? 'background:var(--acbg);color:var(--ac)' : 'background:var(--s1);color:var(--mu)'}"><span style="font-size:12px;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${w.length > 9 ? w.slice(0, 6) + '.' : w}</span><span style="font-size:12px;opacity:.8">${state === 'done' ? T('готово', 'done') : ss.rounds + '×' + s.reps}</span></div>`; }).join('')}</div>`;
      let dots = '';
      for (let k = 0; k < ss.rounds; k++) { const i = st.s * ss.rounds + k; const v = ss.done[i]; const done = k < st.r; const short = done && v < ss.steps[i].t; dots += `<div style="height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font:600 13px var(--body);${done ? 'background:var(--ac);color:var(--ink)' : k === st.r ? 'background:var(--bg);box-shadow:inset 0 0 0 2px var(--ac)' : 'background:var(--s2);color:var(--dim)'}">${done && !short ? ic('check', 16, 3) : short ? v + '/' + ss.steps[i].t : k + 1}</div>`; }
      h += `<div class="card col" style="flex:1;justify-content:center;gap:24px;border-radius:28px"><div class="col g4"><span class="label" style="color:var(--ac)">${T('Підхід ', 'Set ') + (st.r + 1) + T(' з ', ' of ') + ss.rounds}</span><button data-a="wkVariant" data-s="${st.s}" class="row" style="background:none;border:none;padding:0;text-align:left;min-height:44px;gap:8px;align-self:flex-start"><span class="disp" style="font-size:28px">${cn(cur)}</span><span style="color:var(--mu);flex-shrink:0">${ic('down', 18)}</span></button><span class="mu" style="font-size:14px">${ch(cur)}</span>${techPill}</div><div style="display:grid;grid-template-columns:repeat(${Math.min(ss.rounds, 8)},minmax(0,1fr));gap:6px">${dots}</div>${counter}</div>`;
    } else {
      const base = st.r * 4;
      let rows = '';
      ss.slots.forEach((s, k) => {
        const i = base + k;
        if (i < ss.idx) rows += `<div class="row" style="height:48px;padding:0 16px;border-radius:16px;background:var(--s1)"><span style="width:22px;height:22px;border-radius:50%;background:var(--ac);color:var(--ink);display:flex;align-items:center;justify-content:center">${ic('check', 13, 3)}</span><span class="grow mu" style="font-size:15px">${cn(s)}</span><span class="disp mu" style="font-size:15px">${ss.done[i]}</span></div>`;
        else if (i === ss.idx) rows += `<div class="card col g14" style="box-shadow:inset 0 0 0 2px var(--ac)"><div class="col g4"><button data-a="wkVariant" data-s="${k}" class="row" style="background:none;border:none;padding:0;text-align:left;min-height:44px;gap:8px;align-self:flex-start"><span class="disp" style="font-size:24px">${cn(s)}</span><span style="color:var(--mu);flex-shrink:0">${ic('down', 16)}</span></button><span class="mu" style="font-size:14px">${ch(s)}</span>${techPill}</div>${counter}</div>`;
        else rows += `<div class="row" style="height:48px;padding:0 16px;border-radius:16px;border:1px solid var(--s2)"><span style="width:22px;height:22px;border-radius:50%;border:2px solid var(--line)"></span><span class="grow" style="font-size:15px">${cn(s)}</span><span class="disp mu" style="font-size:15px">${ss.steps[i].t}</span></div>`;
      });
      h += `<div class="col g8">${rows}</div><div style="flex:1"></div>`;
    }
    h += `<button class="btn pri big" data-a="stepDone">${doneLabel}</button>`;
  } else if (ss.phase === 'cooldown') {
    const cds = cooldownItems();
    const cdDone = ss.cdDone || {};
    const ct = ss.cdTimer;
    let timerCard = '';
    if (ct) {
      const cObj = COOLDOWNS.find(x => x.id === ct.id);
      const left = ct.end ? Math.max(0, (ct.end - Date.now()) / 1000) : Math.max(0, ct.pausedLeft || 0);
      const pct = ct.total ? Math.min(100, Math.max(0, (1 - left / ct.total) * 100)) : 0;
      timerCard = `<div class="evcard" style="gap:12px"><div class="row between"><div class="col g4"><span class="label" style="color:var(--ac)">${T('Таймер заминки', 'Cool-down timer')}</span><span style="font-size:16px;font-weight:600">${cObj ? L(cObj.n) : ''}</span></div><span data-cd-timer class="disp tnum" style="font-size:32px;color:var(--ac)">${fmtT(left)}</span></div>
      <div class="bar"><i data-cd-bar style="width:${pct.toFixed(1)}%"></i></div>
      <div class="row" style="gap:8px"><button class="btn pri grow" style="height:44px;border-radius:14px;font-size:15px" data-a="cdTimerToggle">${ct.end ? T('Пауза', 'Pause') : T('Продовжити', 'Resume')}</button><button class="btn" style="height:44px;border-radius:14px;font-size:15px;width:auto;padding:0 16px;background:none;border:1px solid var(--acline);color:var(--tx)" data-a="cdTimerAdd">+30 ${T('с', 's')}</button><button class="ibtn" data-a="cdTimerStop" aria-label="${T('Зупинити таймер', 'Stop timer')}" style="background:none;border:1px solid var(--acline);color:var(--tx)">${ic('x', 18)}</button></div></div>`;
    }
    const rows = cds.map(c => {
      const done = !!cdDone[c.id];
      const running = ct && ct.id === c.id;
      const tBtn = cooldownTimerSec(c) ? `<button data-a="cdTimerStart" data-id="${c.id}" aria-label="${T('Таймер', 'Timer')}: ${L(c.n)}" class="ibtn" style="${running ? 'background:var(--ac);color:var(--ink)' : 'background:var(--s2);color:var(--tx)'}">${running && ct.end ? ic('pause', 16) : ic('play', 16)}</button>` : '';
      const gBtn = c.img ? `<button class="cdthumb" data-a="cdGuide" data-id="${c.id}" aria-label="${T('Техніка', 'Technique')}: ${L(c.n)}"><img src="${c.img}" alt="${L(c.n)}"><i>+</i></button>` : '';
      return `<div class="row" style="min-height:62px;padding:6px 8px 6px 12px;border-radius:18px;gap:8px;${done ? 'background:var(--acbg)' : running ? 'background:var(--s2);box-shadow:inset 0 0 0 1.5px var(--ac)' : 'background:var(--s1)'}"><button data-a="cdTick" data-id="${c.id}" class="row grow" style="background:none;border:none;text-align:left;padding:4px 0;min-height:44px;gap:10px"><span style="width:24px;height:24px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;${done ? 'background:var(--ac);color:var(--ink)' : 'border:2px solid var(--line)'}">${done ? ic('check', 14, 3) : ''}</span><span class="grow col" style="gap:2px"><span style="font-size:15px;font-weight:500">${L(c.n)}</span><span class="mu xs">${cooldownLabel(c)}${c.note ? ' · ' + L(c.note) : ''}</span></span></button>${gBtn}${tBtn}</div>`;
    }).join('');
    h += `<div class="col g10" style="flex:1"><span class="disp" style="font-size:26px">${T('Заминка', 'Cool-down')}</span><span class="mu">${T('Позначай вправи по ходу або запускай таймер прямо тут.', 'Tick exercises off as you go, or run the timer right here.')}</span>${timerCard}<div class="col g8">${rows}</div></div><button class="btn pri big" data-a="toFinish">${T('Завершити тренування', 'Finish workout')}</button>`;
  } else {
    const total = Object.values(ss.done).reduce((a, b) => a + b, 0);
    h += `<div class="col" style="flex:1;justify-content:center;gap:22px"><span style="width:72px;height:72px;border-radius:50%;background:var(--ac);color:var(--ink);display:flex;align-items:center;justify-content:center">${ic('check', 34, 2.5)}</span><h1 class="h1" style="font-size:28px">${T('День ' + ss.day + ' виконано', 'Day ' + ss.day + ' done')}</h1>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${[[ss.rounds, ss.mode === 'sets' ? setsWord(ss.rounds) : roundsWord(ss.rounds)], [total, T('повторень', 'reps')], [fmtT(elapsed), T('час', 'time')]].map(x => `<div class="tile" style="padding:14px;gap:4px"><b style="font-size:20px">${x[0]}</b><span class="mu xs">${x[1]}</span></div>`).join('')}</div>
    <div class="col g10"><span class="label">${T('Як пройшло?', 'How did it feel?')}</span><div class="seg">${RATE().map(r => `<button class="${ui.rating === r[0] ? 'on' : ''}" data-a="rate" data-r="${r[0]}">${r[1]}</button>`).join('')}</div><span class="mu sm">${T('Три «легко» поспіль — і Bodyloop запропонує додати повторення.', 'Three “easy” in a row and Bodyloop will suggest more reps.')}</span></div>
    ${vPhotoStrip(ss.day)}</div>
    <button class="btn pri big" data-a="finishWorkout" ${ui.rating ? '' : 'disabled style="opacity:.5"'}>${T('Зберегти в щоденник', 'Save to log')}</button>`;
  }
  return h + '</div></div>';
}
function ringOff() { const ss = S.session; const left = Math.max(0, (ss.phaseEnd - Date.now()) / 1000); return (728.8 * (1 - left / ss.phaseTotal)).toFixed(1); }
function finishWorkout() {
  const ss = S.session;
  const total = Object.values(ss.done).reduce((a, b) => a + b, 0);
  S.log[ss.day] = { type: 'train', done: true, mode: ss.mode, rounds: ss.rounds, total, dur: Math.round(wkElapsed(ss)), rating: ui.rating,
    slots: ss.slots.map(s => ({ id: s.id, nObj: s.nObj, reps: s.reps })), date: dstr(dateOf(ss.day)) };
  S.session = null; ui.overlay = null; syncTimer(); releaseWake(); suspendAudio(); save(); track('workout_done', { day: ss.day, mode: ss.mode, rounds: ss.rounds, rating: ui.rating }); toast(T('Збережено в щоденник', 'Saved to log')); render();
}

// ---------- Editor, variants, manual log ----------
function vEditor() {
  const day = curDay(), p = plan(day);
  return `<div class="ov" data-scroll="ed"><div class="screen">
  <div class="row between"><button class="ibtn" data-a="closeOv" aria-label="${T('Назад', 'Back')}">${ic('back')}</button><span class="mu" style="font-size:14px;font-weight:500">${T('День', 'Day')} ${day}</span><button class="btn ghost" style="width:auto;padding:0 4px" data-a="edReset">${T('Скинути', 'Reset')}</button></div>
  <h1 class="h1" style="font-size:26px">${T('Тренування', 'Workout')}</h1>
  <div class="col g8"><div class="seg">${[['circuits', T('Кола', 'Rounds')], ['sets', T('Підходи', 'Sets')]].map(m => `<button class="${p.mode === m[0] ? 'on' : ''}" data-a="edMode" data-m="${m[0]}">${m[1]}</button>`).join('')}</div>
  <span class="mu sm" style="padding:0 4px;line-height:1.4">${p.mode === 'circuits' ? T('Усі вправи поспіль без відпочинку — це одне коло. Відпочинок лише між колами.', 'All exercises back to back with no rest make one round. Rest only between rounds.') : T('Необов’язковий режим: усі підходи однієї вправи, потім наступна. Повернутися до кіл можна будь-коли.', 'Optional mode: all sets of one exercise, then the next. You can switch back to rounds any time.')}</span></div>
  <div class="list">${p.slots.map(s => `<div class="li"><button class="grow col" data-a="openVariant" data-s="${s.slot}" style="background:none;border:none;text-align:left;padding:0;gap:2px"><span class="row" style="gap:4px;font-size:16px;font-weight:500">${s.n}<span style="color:var(--dim)">${ic('down', 14)}</span></span><span class="mu xs">${L(SLOTS[s.slot].name)}${s.unit ? ' · ' + s.unit : ''}</span></button>${stepper(s.reps, 'edReps', `data-s="${s.slot}"`)}</div>`).join('')}</div>
  <div class="list"><div class="li"><span class="grow" style="font-weight:500">${p.mode === 'circuits' ? T('Кіл', 'Rounds') : T('Підходів на вправу', 'Sets per exercise')}<br><span class="mu xs" style="font-weight:400">${S.roundsOverride && S.roundsOverride.day === day ? T('Змінено на сьогодні', 'Changed for today') : T('За програмою', 'Program default')}</span></span>${stepper(p.rounds, 'edRounds')}</div>
  <div class="li"><span class="grow" style="font-weight:500">${T('Відпочинок', 'Rest')}</span>${stepper(p.rest + ' ' + T('с', 's'), 'edRest')}</div>
  <div class="li"><button class="grow col" data-a="openWarmup" style="background:none;border:none;text-align:left;padding:0;gap:2px"><span class="row" style="gap:4px;font-size:16px;font-weight:500">${T('Розминка', 'Warm-up')}<span style="color:var(--dim)">${ic('down', 14)}</span></span><span class="mu xs">${L(p.warmupObj.n)} · ${p.warmupMin} ${T('хв', 'min')}</span></button>${toggle(p.warmup, 'edWarm', T('Розминка', 'Warm-up'))}</div>
  <button class="li" data-a="openCooldown"><span class="grow col" style="gap:2px"><span style="font-weight:500">${T('Заминка', 'Cool-down')}</span><span class="mu xs">${(() => { const n = cooldownItems().length; return n ? `${n} ${exWord(n)} · ~${cooldownTotalMin()} ${T('хв', 'min')}` : T('Вимкнено', 'Off'); })()}</span></span><span class="mu">${ic('chev', 16)}</span></button></div>
  <div class="grid2"><div class="tile"><b style="font-size:20px">~${estMinutes(p)} ${T('хв', 'min')}</b><span class="mu xs">${T('приблизно', 'estimated')}</span></div><div class="tile"><b style="font-size:20px">${p.slots.reduce((a, s) => a + s.reps, 0) * p.rounds}</b><span class="mu xs">${T('повторень усього', 'total reps')}</span></div></div>
  <span class="mu sm" style="padding:0 4px">${T('База ', 'Base ') + S.base + T(' · схема ', ' · scheme ') + scheme(S.base)}.</span>
  <div style="flex:1"></div>
  <button class="btn pri big" data-a="startWorkout">${ic('play', 18)}${T('Почати', 'Start')}</button>
  <button class="btn sec" data-a="openLog" data-day="${day}">${T('Вже потренувався — записати результат', 'Already trained — log result')}</button></div></div>`;
}
function vVariantSheet() {
  const sh = ui.sheet, slot = sh.slot, isLog = sh.ctx === 'log';
  const sel = isLog ? sh.prevLog.ids[slot] : variantId(slot);
  const getReps = id => isLog ? (id === sel ? sh.prevLog.reps[slot] : repsFor(slot, id)) : repsFor(slot, id);
  const note = isLog
    ? T('Змінить вправу лише в записі за цей день.', 'Changes the exercise for this day’s log entry only.')
    : T('Повторення запам’ятовуються для кожного варіанта. Зміна діє від сьогодні й далі.', 'Reps are remembered for each variation. The change applies from today on.');
  return `<div class="grab"></div><div class="col g4"><span class="label">${T('Слот ', 'Slot ') + (slot + 1)} · ${L(SLOTS[slot].name)}</span><span class="disp" style="font-size:22px">${T('Обери варіант', 'Choose a variation')}</span></div>
  <div class="col g8">${SLOTS[slot].variants.map(v => { const on = v.id === sel; return `<div style="padding:14px 16px;border-radius:18px;${on ? 'background:var(--s2);box-shadow:inset 0 0 0 2px var(--ac)' : 'background:#1C1E22'}">
    <button data-a="vSel" data-id="${v.id}" style="display:flex;align-items:center;gap:12px;width:100%;padding:0;background:none;border:none;text-align:left;min-height:44px"><span style="width:22px;height:22px;flex-shrink:0;border-radius:50%;border:2px solid ${on ? 'var(--ac)' : '#3A3F46'};display:flex;align-items:center;justify-content:center"><span style="width:10px;height:10px;border-radius:50%;background:${on ? 'var(--ac)' : 'transparent'}"></span></span>
    <span class="grow col" style="gap:2px"><span style="font-size:16px;font-weight:600">${L(v.n)}</span><span class="mu sm">${L(v.note)}</span></span><span class="disp" style="font-size:18px">${getReps(v.id)}</span></button>
    ${on ? `<div class="row between" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><span class="mu" style="font-size:14px">${T('Повторень у колі', 'Reps per round')}</span>${stepper(getReps(v.id), 'vReps')}</div>` : ''}</div>`; }).join('')}</div>
  <span class="mu sm" style="padding:0 4px;line-height:1.4">${note}</span>
  <button class="btn pri" data-a="closeSheet">${T('Готово', 'Done')}</button>`;
}
function vWarmupSheet() {
  const sel = S.warmupType;
  return `<div class="grab"></div><div class="col g4"><span class="label">${T('Перед колами', 'Before rounds')}</span><span class="disp" style="font-size:22px">${T('Розминка', 'Warm-up')}</span></div>
  <div class="col g8">${WARMUPS.map(w => { const on = S.warmup && w.id === sel; return `<div style="padding:14px 16px;border-radius:18px;${on ? 'background:var(--s2);box-shadow:inset 0 0 0 2px var(--ac)' : 'background:#1C1E22'}">
    <button data-a="wSel" data-id="${w.id}" style="display:flex;align-items:center;gap:12px;width:100%;padding:0;background:none;border:none;text-align:left;min-height:44px"><span style="width:22px;height:22px;flex-shrink:0;border-radius:50%;border:2px solid ${on ? 'var(--ac)' : '#3A3F46'};display:flex;align-items:center;justify-content:center"><span style="width:10px;height:10px;border-radius:50%;background:${on ? 'var(--ac)' : 'transparent'}"></span></span>
    <span class="grow col" style="gap:2px"><span style="font-size:16px;font-weight:600">${L(w.n)}</span><span class="mu sm">${L(w.note)}</span></span></button>
    ${on ? `<div class="row between" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><span class="mu" style="font-size:14px">${T('Тривалість', 'Duration')}</span>${stepper(S.warmupMin + ' ' + T('хв', 'min'), 'wMin')}</div>` : ''}</div>`; }).join('')}</div>
  <button class="btn pri" data-a="closeSheet">${T('Готово', 'Done')}</button>
  ${S.warmup ? `<button class="btn ghost" data-a="wOff">${T('Без розминки', 'Skip warm-up')}</button>` : ''}`;
}
function vCooldownSheet() {
  const isDef = S.cooldownIds.length === DEF_COOLDOWN.length && DEF_COOLDOWN.every(id => S.cooldownIds.includes(id)) && Object.keys(S.cooldownCfg).length === 0 && S.squatMin === 5;
  const valRow = c => {
    const v = cdVal(c);
    const valTxt = c.kind === 'min' ? v + ' ' + T('хв', 'min') : c.kind === 'sec' ? v + ' ' + T('с', 's') : String(v);
    const lbl = c.kind === 'reps' ? (c.defSets ? T('Повторень у підході', 'Reps per set') : T('Повторень', 'Reps'))
      : c.kind === 'sec' ? (c.defSets ? T('Підхід', 'Per set') : c.sets ? T('На сторону', 'Per side') : T('Тривалість', 'Duration'))
      : T('Тривалість', 'Duration');
    const setsRow = c.defSets ? `<div class="row between"><span class="mu" style="font-size:14px">${T('Підходів', 'Sets')}</span>${stepper(cdSets(c), 'cdSets', `data-id="${c.id}"`)}</div>` : '';
    return `<div class="col g8" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">${setsRow}<div class="row between"><span class="mu" style="font-size:14px">${lbl}</span>${stepper(valTxt, 'cdVal', `data-id="${c.id}"`)}</div></div>`;
  };
  return `<div class="grab"></div><div class="col g4"><span class="label">${T('Після кіл', 'After rounds')}</span><span class="disp" style="font-size:22px">${T('Заминка', 'Cool-down')}</span></div>
  <div class="col g8">${COOLDOWNS.map(c => { const on = S.cooldownIds.includes(c.id); return `<div style="padding:10px 12px;border-radius:18px;${on ? 'background:var(--s2);box-shadow:inset 0 0 0 2px var(--ac)' : 'background:#1C1E22'}">
    <div class="row" style="gap:10px"><button data-a="cdToggle" data-id="${c.id}" class="row grow" style="padding:0;background:none;border:none;text-align:left;min-height:46px;gap:10px"><span style="width:24px;height:24px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;${on ? 'background:var(--ac);color:var(--ink)' : 'border:2px solid #3A3F46'}">${on ? ic('check', 14, 3) : ''}</span>
    <span class="grow col" style="gap:2px"><span style="font-size:15px;font-weight:600">${L(c.n)}</span><span class="mu xs">${cooldownLabel(c)}${c.note ? ' · ' + L(c.note) : ''}</span></span></button>${c.img ? `<button class="cdthumb" data-a="cdGuide" data-id="${c.id}" aria-label="${T('Техніка', 'Technique')}: ${L(c.n)}"><img src="${c.img}" alt="${L(c.n)}"><i>+</i></button>` : ''}</div>
    ${on ? valRow(c) : ''}</div>`; }).join('')}</div>
  <button class="btn pri" data-a="closeSheet">${T('Готово', 'Done')}</button>
  ${isDef ? '' : `<button class="btn ghost" data-a="cdReset">${T('За програмою', 'Reset to default')}</button>`}`;
}
function vCdGuide() {
  if (!ui.cdGuide) return '';
  const c = COOLDOWNS.find(x => x.id === ui.cdGuide);
  if (!c) return '';
  return `<div class="gmodal" data-a="cdGuideBg" role="dialog" aria-modal="true"><div class="gcard"><div class="row between"><div class="col" style="gap:2px"><span class="disp" style="font-size:18px">${L(c.n)}</span><span class="mu xs">${cooldownLabel(c)}</span></div><button class="ibtn" data-a="closeCdGuide" aria-label="${T('Закрити', 'Close')}">${ic('x')}</button></div>
  ${c.img ? `<img src="${c.img}" alt="${L(c.n)}">` : ''}${c.tip ? `<span style="font-size:14px;line-height:1.5;color:var(--tx)">${L(c.tip)}</span>` : ''}<button class="btn pri" data-a="closeCdGuide">${T('Зрозуміло', 'Got it')}</button></div></div>`;
}
function openLog(day, forceType) {
  const p = plan(day), ex = S.log[day];
  const type = forceType || (ex && ex.type && ex.type !== 'test' ? ex.type : 'train');
  const rounds = (ex && ex.rounds) || p.rounds;
  const reps = (ex && ex.slots) ? ex.slots.map(s => s.reps) : p.slots.map(s => s.reps);
  const names = (ex && ex.slots) ? ex.slots.map(s => s.nObj || s.n) : p.slots.map(s => s.nObj);
  const ids = names.map((_, i) => (ex && ex.slots && ex.slots[i]) ? matchVariantId(i, ex.slots[i]) : p.slots[i].id);
  ui.sheet = { kind: 'log', day, type, rounds, reps, origRounds: rounds, origReps: reps.slice(), origTotal: (ex && ex.type === 'train' && ex.total != null) ? ex.total : null, names, ids, rating: (ex && ex.rating) || 'ok' };
  render();
}
function logSheetTotal(Lg) {
  const unchanged = Lg.origTotal != null && Lg.rounds === Lg.origRounds && Lg.reps.every((v, i) => v === Lg.origReps[i]);
  return unchanged ? Lg.origTotal : Lg.reps.reduce((a, b) => a + b, 0) * Lg.rounds;
}
function vLogSheet() {
  const Lg = ui.sheet, isTrain = Lg.type === 'train';
  const typeGrid = `<div class="col g8"><span class="label">${T('Тип дня', 'Day type')}</span><div class="grid2" style="gap:8px">${['train', 'stretch', 'rest', 'sick'].map(t => `<button data-a="lgType" data-t="${t}" class="row" style="height:48px;padding:0 12px;border-radius:14px;border:none;font-size:14px;${Lg.type === t ? 'background:var(--tx);color:var(--ink);font-weight:600' : 'background:var(--s2)'}"><span class="dot" style="background:${TYPES[t].c}"></span>${L(TYPES[t].l)}</button>`).join('')}</div></div>`;
  const trainFields = isTrain ? `<div class="list"><div class="li"><span class="grow" style="font-weight:500">${S.mode === 'sets' ? T('Підходів', 'Sets') : T('Кіл', 'Rounds')}</span>${stepper(Lg.rounds, 'lgRounds')}</div>
  ${Lg.names.map((n, i) => `<div class="li"><button class="grow col" data-a="lgVariant" data-s="${i}" style="background:none;border:none;text-align:left;padding:0;min-height:44px;justify-content:center;gap:2px"><span class="row" style="gap:4px;font-size:15px;font-weight:500">${esc(L(n))}<span style="color:var(--dim)">${ic('down', 14)}</span></span><span class="mu xs">${SLOTS[i] ? L(SLOTS[i].name) : ''}</span></button>${stepper(Lg.reps[i], 'lgReps', `data-s="${i}"`)}</div>`).join('')}</div>
  <div class="col g8"><span class="label">${T('Як пройшло?', 'How did it feel?')}</span><div class="seg" style="background:var(--s2)">${RATE().map(r => `<button class="${Lg.rating === r[0] ? 'on' : ''}" data-a="lgRate" data-r="${r[0]}">${r[1]}</button>`).join('')}</div></div>
  <span class="mu sm">${T('Усього: ', 'Total: ') + logSheetTotal(Lg) + ' ' + T('повторень', 'reps')}</span>` : '';
  return `<div class="grab"></div><div class="col g4"><span class="label">${T('День', 'Day')} ${Lg.day} · ${fmtDate(dateOf(Lg.day))}</span><span class="disp" style="font-size:22px">${S.log[Lg.day] ? T('Змінити запис', 'Edit entry') : T('Записати результат', 'Log result')}</span></div>
  ${typeGrid}${trainFields}
  <button class="btn pri" data-a="lgSave">${T('Зберегти', 'Save')}</button>${S.log[Lg.day] ? `<button class="btn ghost" data-a="${S.log[Lg.day].type === 'train' ? 'clearDayConfirm' : 'clearDay'}" data-day="${Lg.day}">${T('Видалити запис', 'Delete entry')}</button>` : ''}`;
}

// ---------- Stretch & test ----------
function vStretch() {
  return `<div class="ov" data-scroll="stretch"><div class="screen"><div class="row between"><button class="ibtn" data-a="closeOv" aria-label="${T('Назад', 'Back')}">${ic('back')}</button><span class="mu" style="font-size:14px">${T('День', 'Day')} ${curDay()}</span><span style="width:44px"></span></div>
  <h1 class="h1" style="font-size:26px">${T('Розтяжка', 'Stretch')}</h1><span class="mu">${T('Позначай вправи по ходу. Без ривків, дихання рівне.', 'Tick off each exercise as you go. No bouncing, breathe evenly.')}</span>
  <div class="col g8">${STRETCH.map((s, i) => { const d = ui.stretchDone[i]; return `<button data-a="stTick" data-i="${i}" class="row" style="min-height:58px;padding:0 16px;border-radius:18px;border:none;text-align:left;width:100%;${d ? 'background:var(--acbg)' : 'background:var(--s1)'}"><span style="width:24px;height:24px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;${d ? 'background:var(--ac);color:var(--ink)' : 'border:2px solid var(--line)'}">${d ? ic('check', 14, 3) : ''}</span><span class="grow" style="font-size:15px">${L(s[0])}</span><span class="mu">${L(s[1])}</span></button>`; }).join('')}</div>
  <div style="flex:1"></div><button class="btn pri big" data-a="stretchDone">${T('Готово', 'Done')}</button></div></div>`;
}
function openTest(cp) {
  const prev = S.tests[cp] || S.tests.mid || S.tests.start || { weight: 75, pull: 5, push: 20, squat: 40 };
  ui.testCp = cp; ui.testVals = { weight: prev.weight, pull: prev.pull, push: prev.push, squat: prev.squat }; ui.overlay = 'test'; render();
}
function testSubHtml(t, v, base) {
  if (!base || base[t.k] == null) return T('Введи результат', 'Enter your result');
  const d = Math.round((v - base[t.k]) * 10) / 10;
  const good = t.lower ? d < 0 : d > 0;
  return `${T('День 1: ', 'Day 1: ') + num(base[t.k])} · <span style="color:${d === 0 ? 'var(--mu)' : good ? 'var(--ac)' : '#FF9F5A'};font-weight:600">${d > 0 ? '+' : d < 0 ? '−' : '±'}${num(Math.abs(d))}</span>`;
}
function vTest() {
  const cp = CPS.find(c => c.k === ui.testCp), base = ui.testCp !== 'start' ? S.tests.start : null;
  return `<div class="ov" data-scroll="test"><div class="screen"><div class="row between"><button class="ibtn" data-a="closeOv" aria-label="${T('Назад', 'Back')}">${ic('back')}</button><span class="mu" style="font-size:14px;font-weight:500">${L(cp.n)} · ${dayWord(cp.d)}</span><span style="width:44px"></span></div>
  <div class="col g8"><h1 class="h1" style="font-size:28px">${ui.testCp === 'start' ? T('Стартові показники', 'Starting numbers') : T('День тесту', 'Test day')}</h1><span class="mu" style="line-height:1.5">${ui.testCp === 'start' ? T('Зроби кожну вправу один раз на максимум. Це точка відліку для прогресу.', 'Do each exercise once for max reps. This is your baseline.') : T('Сьогодні без кіл. Кожна вправа один раз на максимум з ідеальною технікою, добре відпочивай між ними.', 'No rounds today. Each exercise once for max reps with perfect form; rest well in between.')}</span></div>
  <div class="list">${TESTS.map(t => { const v = ui.testVals[t.k];
    return `<div class="li" style="min-height:76px"><div class="grow col g4"><span style="font-weight:600">${L(t.n)}, ${L(t.u)}</span><span class="mu sm" data-delta="${t.k}">${testSubHtml(t, v, base)}</span></div>
    <div class="step"><button data-a="tsStep" data-k="${t.k}" data-d="-1" aria-label="${T('Менше', 'Less')}">−</button><input data-f="test" data-k="${t.k}" inputmode="${t.step < 1 ? 'decimal' : 'numeric'}" value="${num(v)}" aria-label="${L(t.n)}" style="width:64px;text-align:center;background:none;border:none;color:var(--tx);font:700 16px var(--disp)"><button data-a="tsStep" data-k="${t.k}" data-d="1" aria-label="${T('Більше', 'More')}">+</button></div></div>`; }).join('')}</div>
  <div style="flex:1"></div><button class="btn pri big" data-a="tsSave">${T('Зберегти результати', 'Save results')}</button></div></div>`;
}

// ---------- Log (diary) ----------
function vDiary() {
  const day = curDay();
  const blocks = [[T('Базовий блок', 'Base block'), 1, 49], [T('Просунутий блок', 'Advanced block'), 50, 91], [T('Фініш', 'Finish'), 92, 100]];
  if (day > 100) blocks.push([T('Після програми', 'After the program'), 101, Math.max(day, 107)]);
  const cell = n => {
    const Lg = S.log[n]; let st = 'background:var(--s1);color:var(--dim)';
    if (Lg) st = `background:${TYPES[Lg.type].c};color:var(--ink)`;
    else if (n < day) st = 'background:#141518;color:#6B717B;box-shadow:inset 0 0 0 1px #22252A';
    if (n === day) st += ';box-shadow:inset 0 0 0 2px var(--ac)' + (Lg ? '' : ';background:var(--bg);color:var(--tx)');
    return `<button class="dcell" style="${st}" ${n <= day && n >= 1 ? `data-a="openDay" data-day="${n}"` : 'disabled'} aria-label="${T('День', 'Day')} ${n}">${n}</button>`;
  };
  return `<div class="screen"><h1 class="h1">${T('Щоденник', 'Log')}</h1>
  <div class="row" style="flex-wrap:wrap;gap:8px">${['train', 'stretch', 'rest', 'sick', 'test'].map(t => `<span class="row" style="gap:8px;height:32px;padding:0 12px;border-radius:999px;background:var(--s1);font-size:13px"><span style="width:10px;height:10px;border-radius:3px;background:${TYPES[t].c}"></span>${L(TYPES[t].l)}</span>`).join('')}</div>
  ${blocks.map(b => { let done = 0; for (let n = b[1]; n <= b[2]; n++) if (S.log[n]) done++; let cells = ''; for (let n = b[1]; n <= b[2]; n++) cells += cell(n); return `<div class="col g10" style="padding-top:6px"><div class="row between" style="align-items:baseline"><h2 class="h2">${b[0]}</h2><span class="mu sm">${done} / ${b[2] - b[1] + 1}</span></div><div class="daygrid">${cells}</div></div>`; }).join('')}
  <span class="mu sm">${T('Натисни на минулий день, щоб позначити його заднім числом.', 'Tap a past day to fill it in later.')}</span></div>`;
}
function vDaySheet() {
  const n = ui.sheet.day, Lg = S.log[n];
  if (!Lg) {
    return `<div class="grab"></div><div class="col g4"><span class="label">${fmtDate(dateOf(n))}</span><span class="disp" style="font-size:22px">${T('День', 'Day')} ${n}</span></div>
    <div class="grid2" style="gap:8px">${['train', 'stretch', 'rest', 'sick'].map(t => `<button data-a="dsType" data-t="${t}" class="row" style="height:56px;padding:0 14px;border-radius:16px;border:none;background:var(--s2)"><span class="dot" style="background:${TYPES[t].c}"></span>${L(TYPES[t].l)}</button>`).join('')}</div>
    ${vPhotoStrip(n)}<button class="btn sec" data-a="closeSheet">${T('Закрити', 'Close')}</button>`;
  }
  const tObj = TYPES[Lg.type];
  const pill = `<span class="row" style="gap:6px;height:30px;padding:0 12px;border-radius:999px;background:var(--s2);font-size:13px;font-weight:600;flex-shrink:0"><span class="dot" style="background:${tObj.c}"></span>${L(tObj.l)}</span>`;
  let body = '';
  if (Lg.type === 'train') {
    const meta = [
      `${Lg.rounds} ${Lg.mode === 'sets' ? setsWord(Lg.rounds) : roundsWord(Lg.rounds)}`,
      `${Lg.total} ${T('повторень', 'reps')}`,
      Lg.dur ? `${Math.max(1, Math.round(Lg.dur / 60))} ${T('хв', 'min')}` : null,
      Lg.rating ? rateWord(Lg.rating) : null
    ].filter(Boolean).join(' · ');
    const exList = Lg.slots && Lg.slots.length
      ? `<div class="list">${Lg.slots.map(s => `<div class="li" style="min-height:48px"><span class="grow" style="font-size:15px">${esc(slotName(s))}</span><span class="disp" style="font-size:16px">${s.reps}</span></div>`).join('')}</div>`
      : '';
    body = `<div class="planbox" style="font-size:14px;color:var(--tx)">${meta}</div>${exList}`;
  } else if (Lg.type === 'test') {
    const cp = S.tests[cpForDay(n)];
    if (cp) {
      body = `<div class="list">${TESTS.filter(t => cp[t.k] != null).map(t => `<div class="li" style="min-height:46px"><span class="grow" style="font-size:15px">${L(t.n)}</span><span class="disp" style="font-size:16px">${num(cp[t.k])} <span class="mu xs" style="font-family:var(--body);font-weight:500">${L(t.u)}</span></span></div>`).join('')}</div>`;
    }
  }
  return `<div class="grab"></div><div class="row between"><div class="col g4"><span class="label">${fmtDate(dateOf(n))}</span><span class="disp" style="font-size:22px">${T('День', 'Day')} ${n}</span></div>${pill}</div>
  ${body}${vPhotoStrip(n)}
  <button class="btn pri" data-a="openLog" data-day="${n}">${T('Змінити запис', 'Edit entry')}</button>
  <button class="btn sec" data-a="closeSheet">${T('Закрити', 'Close')}</button>`;
}

// ---------- Progress ----------
function vProgress() {
  const s = stats(), today = curDay();
  let mx = 1; const vals = [];
  for (let i = 6; i >= 0; i--) { const n = today - i; const Lg = S.log[n]; const v = Lg && Lg.type === 'train' ? Lg.total || 0 : 0; vals.push([n, v]); mx = Math.max(mx, v); }
  const bars = vals.map(([n, v]) => { const d = n >= 1 ? dateOf(n) : null; return `<div class="col" style="align-items:center;justify-content:flex-end;gap:6px;height:100%"><span class="xs mu tnum">${v || ''}</span><div style="width:100%;height:${Math.max(4, Math.round(v / mx * 80))}px;border-radius:8px;background:${v ? 'var(--ac)' : 'var(--line)'}"></div><span class="xs mu">${d ? d.toLocaleDateString(LOC(), { weekday: 'short' }) : ''}</span></div>`; }).join('');
  const tiles = [[s.trains, P(s.trains, ['тренування', 'тренування', 'тренувань'], ['workout', 'workouts'])], [s.streak, P(s.streak, ['день поспіль', 'дні поспіль', 'днів поспіль'], ['day streak', 'day streak'])], [s.total.toLocaleString(LOC()), T('повторень усього', 'total reps')], [s.mins, T('хвилин тренувань', 'minutes trained')]];
  const grid = 'display:grid;grid-template-columns:104px repeat(3,minmax(0,1fr));gap:6px';
  const photoCard = photos.length ? `<div class="card col g14"><div class="row between"><div class="col g4"><h2 class="h2">${T('Фото прогресу', 'Progress photos')}</h2><span class="mu xs">${photos.length} ${P(photos.length, ['фото', 'фото', 'фото'], ['photo', 'photos'])} · ${T('лише на пристрої', 'on this device only')}</span></div>${photos.length >= 2 ? `<button class="chipbtn" style="min-height:44px;color:var(--ac)" data-a="openCompare">${T('Порівняти', 'Compare')}</button>` : ''}</div>
  <div class="pgrid">${photos.slice().reverse().slice(0, 9).map(p => `<button class="pthumb" data-a="openPhoto" data-id="${p.id}" aria-label="${T('День', 'Day')} ${p.day}"><img src="${p.url}" alt="${T('День', 'Day')} ${p.day}"><span class="pbadge">${T('Д', 'D')}${p.day}</span></button>`).join('')}</div></div>` : '';
  return `<div class="screen"><h1 class="h1">${T('Прогрес', 'Progress')}</h1>
  <div class="grid2">${tiles.map(x => `<div class="tile"><b>${x[0]}</b><span class="mu sm">${x[1]}</span></div>`).join('')}</div>
  <div class="card col g14"><span style="font-weight:600">${T('Повторення за тиждень', 'Reps this week')}</span><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;align-items:end;height:130px">${bars}</div></div>
  ${photoCard}
  <div class="col g4"><h2 class="h2">${T('Контрольні заміри', 'Check-ins')}</h2><span class="mu" style="font-size:14px">${today < 49 ? T('Наступний — на 49-й день', 'Next one on day 49') : today < 100 ? T('Наступний — на 100-й день', 'Next one on day 100') : T('Усі заміри програми позаду', 'All check-ins done')}</span></div>
  <div class="list"><div style="${grid};padding:14px 14px 10px;border-bottom:1px solid var(--s2)"><span></span>${CPS.map(c => `<div class="col" style="align-items:center;gap:2px"><span style="font-size:14px;font-weight:600">${L(c.n)}</span><span class="mu xs">${dayWord(c.d)}</span></div>`).join('')}</div>
  ${TESTS.map(t => `<div style="${grid};align-items:center;padding:10px 14px;border-bottom:1px solid #1F2226"><div class="col" style="gap:2px"><span style="font-size:14px;font-weight:500">${L(t.n)}</span><span class="mu xs">${L(t.u)}</span></div>${CPS.map(c => { const v = S.tests[c.k] && S.tests[c.k][t.k] != null ? num(S.tests[c.k][t.k]) : null; return v != null ? `<button data-a="openTest" data-cp="${c.k}" style="background:none;border:none;font:700 17px var(--disp);text-align:center">${v}</button>` : `<button data-a="openTest" data-cp="${c.k}" style="height:40px;border-radius:12px;border:1.5px dashed var(--ac);background:transparent;color:var(--ac);font:600 13px var(--body)">${T('Ввести', 'Add')}</button>`; }).join('')}</div>`).join('')}</div></div>`;
}

// ---------- Settings ----------
function vSettings() {
  return `<div class="screen" style="gap:14px"><h1 class="h1" style="margin-bottom:6px">${T('Налаштування', 'Settings')}</h1>
  <span class="label" style="padding:0 4px">${T('Мова', 'Language')}</span>
  <div class="seg">${[['uk', 'Українська'], ['en', 'English']].map(l => `<button class="${LANG === l[0] ? 'on' : ''}" data-a="setLang" data-l="${l[0]}" lang="${l[0]}">${l[1]}</button>`).join('')}</div>
  <span class="label" style="padding:8px 4px 0">${T('Програма', 'Program')}</span>
  <div class="list"><button class="li" data-a="openHelp"><span class="grow">${T('Як це працює', 'How it works')}</span><span class="mu">${ic('chev', 16)}</span></button>
  <div class="li"><span class="grow">${T('Дата старту', 'Start date')}</span><input type="date" data-f="startDate" value="${esc(S.startDate)}" class="inp" style="width:auto;padding:6px 10px" lang="${LANG}"></div>
  <div class="li"><span class="grow">${T('Сьогодні', 'Today')}</span><span class="mu">${dayWord(curDay())}</span></div>
  <div class="li"><span class="grow">${T('Звук наприкінці відпочинку', 'Sound when rest ends')}</span>${toggle(S.sound, 'setSound', T('Звук', 'Sound'))}</div></div>
  <span class="label" style="padding:8px 4px 0">${T('Дані', 'Data')}</span>
  <div class="list"><button class="li" data-a="exportOpen"><span class="grow">${T('Експорт щоденника', 'Export log')}${S.lastBackupAt ? `<br><span class="mu xs">${T('Остання копія: ', 'Last backup: ') + fmtDate(parseD(S.lastBackupAt))}</span>` : ''}</span><span class="mu">${ic('chev', 16)}</span></button>
  <button class="li" data-a="importOpen"><span class="grow">${T('Імпорт з файлу або тексту', 'Import from file or text')}</span><span class="mu">${ic('chev', 16)}</span></button>
  ${backupSnap ? `<button class="li" data-a="restoreBackupOpen"><span class="grow">${T('Відновити попередню копію', 'Restore previous backup')}<br><span class="mu xs">${T('Від ', 'From ') + fmtDate(parseD(backupSnap.savedAt))}</span></span><span class="mu">${ic('chev', 16)}</span></button>` : ''}
  <button class="li" data-a="resetOpen" style="color:var(--cor);font-weight:500">${T('Почати програму заново', 'Restart the program')}</button></div>
  <span class="mu sm" style="padding:0 4px;line-height:1.5">${T('Щоденник і заміри зберігаються лише на цьому пристрої', 'Your log and check-ins stay on this device only')}${storageOk ? '' : T(' — <b style="color:var(--cor)">але зараз браузер не дає їх зберігати</b>', ' — <b style="color:var(--cor)">but the browser is not letting it save right now</b>')}. ${T('Збирається лише анонімна статистика відвідувань без cookies. Час від часу роби експорт, щоб не втратити щоденник.', 'Only anonymous, cookie-free usage stats are collected. Export from time to time so you don’t lose your log.')}</span>
  <button data-a="changelogOpen" class="row" style="min-height:44px;padding:0 4px;background:none;border:none;color:var(--mu);font-size:13px;gap:6px;align-self:flex-start"><span>Bodyloop · v${VERSION}</span><span>·</span><span style="color:var(--ac);font-weight:500">${T('Що нового', 'What’s new')}</span></button></div>`;
}
function vChangelogSheet() {
  return `<div class="grab"></div><div class="row between"><span class="disp" style="font-size:22px">${T('Що нового', 'What’s new')}</span><span class="badge">v${VERSION}</span></div>
  <div class="col g10">${CHANGELOG.map((r, idx) => `<div class="planbox col g8" style="${idx === 0 ? 'background:var(--acbg);box-shadow:inset 0 0 0 1px var(--acline)' : ''}"><div class="row between"><span class="disp" style="font-size:15px;${idx === 0 ? 'color:var(--ac)' : ''}">v${r.v}</span><span class="mu xs">${fmtDate(parseD(r.d))}</span></div><div class="col g4">${r.items.map(it => `<span style="font-size:14px;line-height:1.45;color:${idx === 0 ? '#D5DCC2' : 'var(--tx)'}">· ${L(it)}</span>`).join('')}</div></div>`).join('')}</div>
  <button class="btn sec" data-a="closeSheet">${T('Закрити', 'Close')}</button>`;
}
function exportJson() { return JSON.stringify(Object.assign({}, S, { session: null })); }
function canWebShare() { return typeof navigator !== 'undefined' && typeof navigator.share === 'function'; }
function vExportSheet() {
  const shareBtn = canWebShare() ? `<button class="btn pri" data-a="expShare">${ic('share', 18)}${T('Поділитися (iCloud / Telegram)', 'Share (iCloud / Telegram)')}</button>` : '';
  return `<div class="grab"></div><span class="disp" style="font-size:22px">${T('Експорт щоденника', 'Export log')}</span><span class="mu sm">${T('Збережи файл або скопіюй текст — його можна вставити в «Імпорт» на будь-якому пристрої.', 'Save the file or copy the text — you can paste it into Import on any device.')}</span>
  <textarea class="inp" readonly id="exp">${esc(exportJson())}</textarea>
  ${shareBtn}
  <div class="grid2"><button class="btn sec" data-a="expCopy">${T('Скопіювати', 'Copy')}</button><button class="btn ${shareBtn ? 'sec' : 'pri'}" data-a="expFile">${T('Файл', 'File')}</button></div><button class="btn ghost" data-a="closeSheet">${T('Закрити', 'Close')}</button>`;
}
function vImportSheet() {
  return `<div class="grab"></div><span class="disp" style="font-size:22px">${T('Імпорт', 'Import')}</span><span class="mu sm">${T('Обери файл експорту або встав його текст. Поточні дані буде замінено.', 'Pick an export file or paste its text. Your current data will be replaced.')}</span>
  <input type="file" accept=".json,application/json,text/plain" data-f="impFile" class="inp"><textarea class="inp" id="imp" data-f="impText" placeholder="${T('Встав сюди текст експорту', 'Paste the export text here')}">${esc(ui.impText || '')}</textarea>
  <button class="btn pri" data-a="impDo">${T('Імпортувати', 'Import')}</button><button class="btn ghost" data-a="closeSheet">${T('Скасувати', 'Cancel')}</button>`;
}
function vConfirmSheet() {
  const c = ui.sheet;
  return `<div class="grab"></div><span class="disp" style="font-size:22px">${c.title()}</span><span class="mu" style="line-height:1.5">${c.text()}</span><button class="btn ${c.danger ? 'danger' : 'pri'}" data-a="${c.yes}">${c.yesL()}</button><button class="btn sec" data-a="closeSheet">${c.noL ? c.noL() : T('Скасувати', 'Cancel')}</button>`;
}

// ---------- Render ----------
function vTabbar() {
  const t = [['home', T('Головна', 'Home'), 'home'], ['diary', T('Щоденник', 'Log'), 'cal'], ['progress', T('Прогрес', 'Progress'), 'chart'], ['settings', T('Налаштування', 'Settings'), 'gear']];
  return `<nav class="tabbar"><div class="in">${t.map(x => `<button class="tab ${ui.tab === x[0] ? 'on' : ''}" data-a="tab" data-t="${x[0]}" ${ui.tab === x[0] ? 'aria-current="page"' : ''}>${ic(x[2], 24)}${x[1]}</button>`).join('')}</div></nav>`;
}
let lastSheetKey = null;
function render() {
  LANG = S.lang === 'en' ? 'en' : 'uk';
  document.documentElement.lang = LANG;
  const keep = {};
  document.querySelectorAll('[data-scroll]').forEach(el => keep[el.dataset.scroll] = el.scrollTop);
  const sheetEl = document.querySelector('.sheet'); const sheetTop = sheetEl ? sheetEl.scrollTop : 0;
  if (S.session && !ui.overlay) ui.overlay = 'workout';
  let h = ui.tab === 'home' ? vHome() : ui.tab === 'diary' ? vDiary() : ui.tab === 'progress' ? vProgress() : vSettings();
  h += vTabbar();
  if (ui.overlay === 'workout') h += vWorkout();
  else if (ui.overlay === 'editor') h += vEditor();
  else if (ui.overlay === 'stretch') h += vStretch();
  else if (ui.overlay === 'test') h += vTest();
  else if (ui.overlay === 'help') h += vHelp();
  else if (ui.overlay === 'compare') h += vCompare();
  const curSheetKey = ui.sheet ? ui.sheet.kind + ':' + (ui.sheet.slot != null ? ui.sheet.slot : ui.sheet.day != null ? ui.sheet.day : '') : null;
  const sameSheet = !!curSheetKey && curSheetKey === lastSheetKey;
  const sheetNoAnim = sameSheet ? ' noanim' : '';
  lastSheetKey = curSheetKey;
  if (ui.sheet) {
    const k = ui.sheet.kind;
    const inner = k === 'variant' ? vVariantSheet() : k === 'warmup' ? vWarmupSheet() : k === 'cooldown' ? vCooldownSheet() : k === 'log' ? vLogSheet() : k === 'day' ? vDaySheet() : k === 'export' ? vExportSheet() : k === 'import' ? vImportSheet() : k === 'changelog' ? vChangelogSheet() : vConfirmSheet();
    h += `<div class="shw${sheetNoAnim}" data-a="sheetBg"><div class="sheet${sheetNoAnim}" role="dialog" aria-modal="true">${inner}</div></div>`;
  }
  if (ui.photoView) h += vPhotoView();
  if (ui.cdGuide) h += vCdGuide();
  document.getElementById('app').innerHTML = h;
  document.querySelectorAll('[data-scroll]').forEach(el => { if (keep[el.dataset.scroll]) el.scrollTop = keep[el.dataset.scroll]; });
  const ns = document.querySelector('.sheet'); if (ns && sameSheet && sheetTop) ns.scrollTop = sheetTop;
  document.body.style.overflow = ui.overlay || ui.sheet || ui.photoView || ui.cdGuide ? 'hidden' : '';
}
let toastT;
function toast(t) {
  const el = document.getElementById('toast');
  clearTimeout(toastT);
  if (!el) return;
  if (!t) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="toast">${esc(t)}</div>`;
  toastT = setTimeout(() => { el.innerHTML = ''; }, 1800);
}
function confirmSheet(o) { ui.sheet = Object.assign({ kind: 'confirm' }, o); render(); }

// ---------- Actions ----------
const A = {
  tab: d => { if (ui.tab === d.t && !ui.postpone) return false; ui.tab = d.t; ui.postpone = null; window.scrollTo(0, 0); },
  setType: d => {
    const day = curDay(), log = S.log[day];
    if (log && log.type !== d.t) {
      if (log.type === 'rest' || log.type === 'sick') delete S.log[day];
      else { toast(T('Спочатку скасуй позначку дня', 'Undo the day mark first')); return; }
    }
    S.dayType[day] = d.t;
  },
  startWorkout: () => { ui.sheet = null; startWorkout(); return false; },
  openEditor: () => { ui.overlay = 'editor'; },
  openHelp: () => { ui.overlay = 'help'; track('help_open'); },
  introDismiss: () => { if (!S.introSeen) track('intro_dismiss', { via: 'card' }); S.introSeen = true; },
  helpDone: () => { if (!S.introSeen) track('intro_dismiss', { via: 'help' }); S.introSeen = true; ui.overlay = null; },
  installDismiss: () => { S.installDismissed = true; },
  installApp: () => {
    if (!deferredInstall) return false;
    const p = deferredInstall; deferredInstall = null;
    try {
      p.prompt();
      Promise.resolve(p.userChoice).then(r => { if (r && r.outcome === 'accepted') S.installDismissed = true; save(); render(); }, () => render());
    } catch (e) {}
    return false;
  },
  closeOv: () => { ui.overlay = null; },
  openVariant: d => { ui.sheet = { kind: 'variant', slot: +d.s }; },
  wkVariant: d => { ui.sheet = { kind: 'variant', slot: +d.s, ctx: 'workout' }; render(); return false; },
  lgVariant: d => { const s = +d.s; if (!SLOTS[s]) return false; ui.sheet = { kind: 'variant', slot: s, ctx: 'log', prevLog: ui.sheet }; render(); return false; },
  vSel: d => {
    const sh = ui.sheet, slot = sh.slot;
    if (sh.ctx === 'log') {
      const v = variantOf(slot, d.id);
      sh.prevLog.ids[slot] = d.id;
      sh.prevLog.names[slot] = v.n;
      sh.prevLog.reps[slot] = repsFor(slot, d.id);
      render(); return false;
    }
    S.slotVariant[slot] = d.id;
    if (sh.ctx === 'workout') syncSessionSlot(slot);
  },
  vReps: d => {
    const sh = ui.sheet, s = sh.slot;
    if (sh.ctx === 'log') {
      sh.prevLog.reps[s] = Math.max(0, sh.prevLog.reps[s] + +d.d);
      render(); return false;
    }
    const id = variantId(s);
    S.repsOverride[s + ':' + id] = Math.max(1, repsFor(s, id) + +d.d);
    if (sh.ctx === 'workout') syncSessionSlot(s);
  },
  openWarmup: () => { ui.sheet = { kind: 'warmup' }; },
  wSel: d => { if (WARMUPS.some(w => w.id === d.id)) { S.warmup = true; S.warmupType = d.id; } },
  wMin: d => { S.warmupMin = Math.min(15, Math.max(3, S.warmupMin + +d.d)); },
  wOff: () => { S.warmup = false; ui.sheet = null; },
  openCooldown: () => { ui.sheet = { kind: 'cooldown' }; },
  cdToggle: d => {
    if (!COOLDOWNS.some(c => c.id === d.id)) return;
    const i = S.cooldownIds.indexOf(d.id);
    if (i >= 0) S.cooldownIds.splice(i, 1);
    else S.cooldownIds.push(d.id);
  },
  cdSets: d => {
    const c = COOLDOWNS.find(x => x.id === d.id); if (!c || !c.defSets) return;
    const cur = S.cooldownCfg[c.id] = Object.assign({}, S.cooldownCfg[c.id]);
    cur.sets = Math.min(8, Math.max(1, cdSets(c) + +d.d));
  },
  cdVal: d => {
    const c = COOLDOWNS.find(x => x.id === d.id); if (!c) return;
    const cur = S.cooldownCfg[c.id] = Object.assign({}, S.cooldownCfg[c.id]);
    cur.v = Math.min(c.max, Math.max(c.min, cdVal(c) + c.step * +d.d));
    if (c.id === 'squat') S.squatMin = cur.v;
  },
  cdReset: () => { S.cooldownIds = DEF_COOLDOWN.slice(); S.cooldownCfg = {}; S.squatMin = 5; },
  cdGuide: d => { if (COOLDOWNS.some(c => c.id === d.id)) { ui.cdGuide = d.id; render(); } return false; },
  closeCdGuide: () => { ui.cdGuide = null; render(); return false; },
  cdGuideBg: (_, e) => { if (e.target.classList.contains('gmodal')) { ui.cdGuide = null; render(); } return false; },
  cdTick: d => {
    const ss = S.session; if (!ss) return;
    ss.cdDone = ss.cdDone || {};
    ss.cdDone[d.id] = !ss.cdDone[d.id];
    if (ss.cdDone[d.id] && ss.cdTimer && ss.cdTimer.id === d.id) ss.cdTimer = null;
  },
  cdTimerStart: d => {
    const ss = S.session; if (!ss) return;
    const c = COOLDOWNS.find(x => x.id === d.id); if (!c) return;
    const sec = cooldownTimerSec(c); if (!sec) return;
    unlockAudio();
    if (ss.cdTimer && ss.cdTimer.id === c.id) {
      if (ss.cdTimer.end) { ss.cdTimer.pausedLeft = Math.max(0, (ss.cdTimer.end - Date.now()) / 1000); ss.cdTimer.end = 0; }
      else { ss.cdTimer.end = Date.now() + (ss.cdTimer.pausedLeft || sec) * 1000; ss.cdTimer.pausedLeft = 0; }
      return;
    }
    ss.cdTimer = { id: c.id, total: sec, end: Date.now() + sec * 1000, pausedLeft: 0 };
  },
  cdTimerToggle: () => {
    const ss = S.session; if (!ss || !ss.cdTimer) return;
    unlockAudio();
    if (ss.cdTimer.end) { ss.cdTimer.pausedLeft = Math.max(0, (ss.cdTimer.end - Date.now()) / 1000); ss.cdTimer.end = 0; }
    else { ss.cdTimer.end = Date.now() + (ss.cdTimer.pausedLeft || 0) * 1000; ss.cdTimer.pausedLeft = 0; }
  },
  cdTimerAdd: () => {
    const ss = S.session; if (!ss || !ss.cdTimer) return;
    if (ss.cdTimer.end) { ss.cdTimer.end += 30000; ss.cdTimer.total = Math.max(ss.cdTimer.total, (ss.cdTimer.end - Date.now()) / 1000); }
    else { ss.cdTimer.pausedLeft = (ss.cdTimer.pausedLeft || 0) + 30; ss.cdTimer.total = Math.max(ss.cdTimer.total, ss.cdTimer.pausedLeft); }
  },
  cdTimerStop: () => { if (S.session) S.session.cdTimer = null; },
  closeSheet: () => { ui.sheet = (ui.sheet && ui.sheet.prevLog) ? ui.sheet.prevLog : null; render(); return false; },
  sheetBg: (d, e) => { if (e.target.classList.contains('shw')) { ui.sheet = (ui.sheet && ui.sheet.prevLog) ? ui.sheet.prevLog : null; render(); } return false; },
  edMode: d => { S.mode = d.m; },
  edReps: d => { const s = +d.s, id = variantId(s); S.repsOverride[s + ':' + id] = Math.max(1, repsFor(s, id) + +d.d); },
  edRounds: d => { const day = curDay(); const v = Math.min(12, Math.max(1, plan(day).rounds + +d.d)); S.roundsOverride = v === roundsFor(day) ? null : { day, value: v }; },
  edRest: d => { S.rest = Math.min(300, Math.max(10, S.rest + 10 * d.d)); },
  edWarm: () => { S.warmup = !S.warmup; },
  edReset: () => { S.repsOverride = {}; S.roundsOverride = null; S.slotVariant = [null, null, null, null]; toast(T('План скинуто до програми', 'Plan reset to the program')); },
  openLog: d => { openLog(+d.day); return false; },
  lgType: d => { ui.sheet.type = d.t; render(); return false; },
  lgRounds: d => { ui.sheet.rounds = Math.max(1, ui.sheet.rounds + +d.d); },
  lgReps: d => { ui.sheet.reps[+d.s] = Math.max(0, ui.sheet.reps[+d.s] + +d.d); },
  lgRate: d => { ui.sheet.rating = d.r; },
  lgSave: () => {
    const Lg = ui.sheet, ex = S.log[Lg.day] || {};
    if (Lg.type !== 'train') {
      if (ex.type === 'train') {
        confirmSheet({ day: Lg.day, newType: Lg.type, title: () => T('Замінити тренування?', 'Replace workout?'), text: () => T('Записане тренування за день ' + Lg.day + ' (' + ex.total + ' повторень) буде замінено на «' + L(TYPES[Lg.type].l) + '».', 'The logged workout for day ' + Lg.day + ' (' + ex.total + ' reps) will be replaced with “' + L(TYPES[Lg.type].l) + '”.'), yes: 'dsReplace', yesL: () => T('Замінити', 'Replace'), danger: true });
        return false;
      }
      S.log[Lg.day] = { type: Lg.type, done: Lg.type === 'stretch', date: dstr(dateOf(Lg.day)) };
      ui.sheet = null; ui.overlay = null; toast(T('Збережено', 'Saved'));
      return;
    }
    const isNew = !ex.done;
    S.log[Lg.day] = { type: 'train', done: true, manual: !ex.dur, mode: ex.mode || S.mode, rounds: Lg.rounds, total: logSheetTotal(Lg), dur: ex.dur || 0, rating: Lg.rating, slots: Lg.names.map((n, i) => ({ id: Lg.ids && Lg.ids[i], nObj: n, reps: Lg.reps[i] })), date: dstr(dateOf(Lg.day)) };
    if (isNew) track('workout_log_manual', { day: Lg.day, rating: Lg.rating });
    ui.sheet = null; ui.overlay = null; toast(T('Записано', 'Logged'));
  },
  markDay: d => { S.log[curDay()] = { type: d.t, done: false, date: todayStr() }; toast(T('Позначено в щоденнику', 'Marked in log')); },
  clearDay: d => { delete S.log[+d.day]; ui.sheet = null; },
  clearDayConfirm: d => {
    const day = +d.day;
    confirmSheet({ day, title: () => T('Видалити тренування?', 'Delete workout?'), text: () => T('Запис тренування за день ' + day + ' буде видалено з щоденника.', 'The workout entry for day ' + day + ' will be removed from your log.'), yes: 'clearDayDo', yesL: () => T('Видалити', 'Delete'), danger: true });
    return false;
  },
  clearDayDo: () => { delete S.log[ui.sheet.day]; ui.sheet = null; toast(T('Запис видалено', 'Entry deleted')); },
  openStretch: () => { ui.stretchDone = {}; ui.overlay = 'stretch'; },
  stTick: d => { ui.stretchDone[d.i] = !ui.stretchDone[d.i]; },
  stretchDone: () => { const day = curDay(); S.log[day] = { type: 'stretch', done: true, date: todayStr() }; track('stretch_done', { day }); ui.overlay = null; toast(T('Розтяжку записано', 'Stretch logged')); },
  openTest: d => { openTest(d.cp); return false; },
  tsStep: d => { const t = TESTS.find(x => x.k === d.k); ui.testVals[d.k] = Math.max(0, Math.round((Number(ui.testVals[d.k] || 0) + t.step * d.d) * 10) / 10); },
  tsSave: () => {
    const clean = { date: todayStr() };
    for (const t of TESTS) {
      const v = Number(ui.testVals[t.k]);
      clean[t.k] = Number.isFinite(v) && v >= 0 ? (t.step < 1 ? Math.round(v * 10) / 10 : Math.round(v)) : 0;
    }
    S.tests[ui.testCp] = clean;
    const day = curDay();
    if (isTestDay(day) && cpForDay(day) === ui.testCp) S.log[day] = { type: 'test', done: true, date: todayStr() };
    track('test_saved', { checkpoint: ui.testCp });
    ui.overlay = null; toast(T('Результати збережено', 'Results saved'));
  },
  openDay: d => { ui.sheet = { kind: 'day', day: +d.day }; render(); return false; },
  dsType: d => {
    const n = ui.sheet.day;
    if (d.t === 'train') { openLog(n, 'train'); return false; }
    S.log[n] = { type: d.t, done: d.t === 'stretch', date: dstr(dateOf(n)) };
    ui.sheet = null;
  },
  dsReplace: () => { const n = ui.sheet.day, t = ui.sheet.newType; S.log[n] = { type: t, done: t === 'stretch', date: dstr(dateOf(n)) }; ui.sheet = null; toast(T('День оновлено', 'Day updated')); },
  evAccept: d => { S.events[d.id] = { status: 'accepted', day: curDay() }; if (d.id === 'sets') S.mode = 'sets'; if (d.id === 'lunges') S.slotVariant[3] = null; ui.postpone = null; },
  evDecline: d => { S.events[d.id] = { status: 'declined', day: curDay() }; ui.postpone = null; },
  evPostpone: d => { ui.postpone = d.id; },
  evPostCancel: () => { ui.postpone = null; },
  evPost: d => { const day = curDay(); S.events[d.id] = { status: 'postponed', day, until: day + +d.n }; ui.postpone = null; },
  evUndo: d => { const e = S.events[d.id]; if (d.id === 'sets' && e && e.status === 'accepted') S.mode = 'circuits'; delete S.events[d.id]; },
  backToCircuits: d => { S.mode = 'circuits'; S.events[d.id] = { status: 'declined', day: curDay() }; },
  techOff: d => { S.events[d.id] = { status: 'declined', day: curDay() }; },
  levelUp: () => { S.base = Math.min(S.base + 1, 50); S.repsOverride = {}; S.lastLevelUpDay = curDay(); track('level_up', { base: S.base }); toast(T('Нова схема: ', 'New scheme: ') + scheme(S.base)); },
  levelSnooze: () => { S.levelSnooze = curDay(); },
  wkReps: d => { unlockAudio(); S.session.reps = Math.max(0, S.session.reps + +d.d); },
  stepDone: () => { unlockAudio(); stepDone(); return false; },
  restAdd: () => { unlockAudio(); const ss = S.session; ss.phaseEnd += 15000; ss.phaseTotal = Math.max(ss.phaseTotal, (ss.phaseEnd - Date.now()) / 1000); },
  restSkip: () => { unlockAudio(); S.session.phase = 'work'; },
  toFinish: () => { S.session.cdTimer = null; S.session.phase = 'finish'; },
  rate: d => { ui.rating = d.r; },
  finishWorkout: () => { if (!ui.rating) return false; finishWorkout(); return false; },
  wkClose: () => { confirmSheet({ title: () => T('Перервати тренування?', 'Stop the workout?'), text: () => T('Зроблені підходи не збережуться. Можна повернутися й продовжити.', 'Completed sets won’t be saved. You can go back and continue.'), yes: 'wkAbort', yesL: () => T('Перервати', 'Stop'), noL: () => T('Продовжити', 'Continue'), danger: true }); return false; },
  wkAbort: () => { S.session = null; ui.overlay = null; ui.sheet = null; syncTimer(); releaseWake(); suspendAudio(); },
  setLang: d => { if (S.lang !== d.l) track('lang_switch', { lang: d.l }); S.lang = d.l; },
  setSound: () => { S.sound = !S.sound; if (S.sound) { unlockAudio(); beep(); } },
  exportOpen: () => { ui.sheet = { kind: 'export' }; },
  changelogOpen: () => { ui.sheet = { kind: 'changelog' }; },
  expShare: () => { shareBackup(); return false; },
  backupNow: () => { if (canWebShare()) { shareBackup(); return false; } ui.sheet = { kind: 'export' }; },
  backupSnooze: () => { S.backupSnoozeUntil = addDaysStr(todayStr(), 7); },
  expCopy: () => { const el = document.getElementById('exp'); const t = el ? el.value : exportJson(); try { navigator.clipboard.writeText(t).then(() => { markBackedUp('copy'); toast(T('Скопійовано', 'Copied')); render(); }, () => { selectExp(); }); } catch (e) { selectExp(); } return false; },
  expFile: () => { const el = document.getElementById('exp'); downloadBackup(el ? el.value : exportJson(), backupFilename()); return false; },
  importOpen: () => { ui.impText = ''; ui.sheet = { kind: 'import' }; },
  impDo: () => {
    const el = document.getElementById('imp');
    const t = ((el ? el.value : ui.impText) || '').trim();
    try {
      const next = sanitizeState(JSON.parse(t), { strict: true, dropSession: true });
      saveEmergencyBackup();
      S = next;
      ui.impText = ''; ui.sheet = null; toast(T('Дані завантажено', 'Data imported'));
    } catch (e) {
      toast(T('Це не схоже на експорт Bodyloop', 'This doesn’t look like a Bodyloop export'));
    }
  },
  restoreBackupOpen: () => {
    if (!backupSnap) return false;
    confirmSheet({
      title: () => T('Відновити копію?', 'Restore backup?'),
      text: () => T('Повернемо стан щоденника від ' + fmtDate(parseD(backupSnap.savedAt)) + '. Поточні дані збережуться в резервну копію.', 'We’ll restore your log from ' + fmtDate(parseD(backupSnap.savedAt)) + '. Your current data will be saved as the new backup.'),
      yes: 'restoreBackupDo', yesL: () => T('Відновити', 'Restore')
    });
    return false;
  },
  restoreBackupDo: () => {
    if (!backupSnap) return;
    const restored = sanitizeState(backupSnap.state, { dropSession: true });
    saveEmergencyBackup();
    S = restored;
    ui.sheet = null; toast(T('Попередню копію відновлено', 'Previous backup restored'));
  },
  openPhoto: d => { if (photos.some(p => p.id === d.id)) { ui.photoView = d.id; render(); } return false; },
  closePhoto: () => { ui.photoView = null; render(); return false; },
  photoNav: d => {
    if (photos.length < 2) return false;
    const i = photos.findIndex(p => p.id === ui.photoView);
    if (i < 0) return false;
    ui.photoView = photos[(i + +d.d + photos.length) % photos.length].id;
    render(); return false;
  },
  photoShare: d => { const p = photos.find(x => x.id === d.id); sharePhoto(p); return false; },
  photoDel: d => {
    const i = photos.findIndex(x => x.id === d.id);
    if (i < 0) return false;
    photoDelete(d.id).then(() => {
      if (photos.length === 0) { ui.photoView = null; if (ui.overlay === 'compare') ui.overlay = null; }
      else {
        ui.photoView = photos[Math.min(i, photos.length - 1)].id;
        if (photos.length < 2 && ui.overlay === 'compare') ui.overlay = null;
      }
      toast(T('Фото видалено', 'Photo deleted'));
      render();
    });
    return false;
  },
  openCompare: () => { if (photos.length >= 2) { ui.cmpL = 0; ui.cmpR = photos.length - 1; ui.overlay = 'compare'; render(); } return false; },
  cmpStep: d => {
    if (photos.length < 2) return false;
    const k = d.side === 'L' ? 'cmpL' : 'cmpR';
    ui[k] = (ui[k] + +d.d + photos.length) % photos.length;
    render(); return false;
  },
  resetOpen: () => { confirmSheet({ title: () => T('Почати заново?', 'Start over?'), text: () => T('Щоденник, заміри й налаштування буде видалено. Автоматично збережемо аварійну копію в Налаштуваннях.', 'Your log, check-ins and settings will be deleted. An emergency backup will be kept in Settings.'), yes: 'resetDo', yesL: () => T('Видалити й почати', 'Delete and restart'), danger: true }); return false; },
  resetDo: () => { saveEmergencyBackup(); clearAllPhotos(); const lang = S.lang, introSeen = S.introSeen, installDismissed = S.installDismissed; S = defaults(); S.lang = lang; S.introSeen = introSeen; S.installDismissed = installDismissed; ui.sheet = null; ui.photoView = null; ui.tab = 'home'; window.scrollTo(0, 0); toast(T('Програму почато заново', 'Program restarted')); }
};
const backupFilename = () => 'bodyloop-' + todayStr() + '.json';
function markBackedUp(method) { S.lastBackupAt = todayStr(); S.backupSnoozeUntil = null; save(); if (method) track('backup_saved', { method }); }
function downloadBackup(json, fname) {
  try {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    markBackedUp('file'); toast(T('Файл збережено', 'File saved')); render();
  } catch (e) {
    toast(T('Не вийшло — скопіюй текст', 'Didn’t work — copy the text'));
  }
}
function shareBackup() {
  const json = exportJson(), fname = backupFilename();
  if (!canWebShare()) { downloadBackup(json, fname); return; }
  let payload = { title: 'Bodyloop', text: json };
  try {
    if (typeof File === 'function') {
      const f = new File([json], fname, { type: 'application/json' });
      if (!navigator.canShare || navigator.canShare({ files: [f] })) payload = { title: 'Bodyloop', files: [f] };
    }
  } catch (e) {}
  try {
    Promise.resolve(navigator.share(payload)).then(() => {
      markBackedUp('share'); toast(T('Копію збережено', 'Backup saved')); render();
    }, err => {
      if (err && err.name === 'AbortError') return;
      downloadBackup(json, fname);
    });
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    downloadBackup(json, fname);
  }
}
function selectExp() { const el = document.getElementById('exp'); if (el) { el.focus(); el.select(); } toast(T('Виділи текст і скопіюй', 'Select the text and copy it')); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const fn = A[el.dataset.a]; if (!fn) return;
  userTouched = true;
  const r = fn(el.dataset, e);
  if (r === false) return;
  save(); render();
});
document.addEventListener('change', e => {
  const f = e.target.dataset && e.target.dataset.f;
  if (f === 'startDate' && isValidDateStr(e.target.value)) { userTouched = true; S.startDate = e.target.value; save(); render(); }
  if (f === 'impFile' && e.target.files[0]) { const r = new FileReader(); r.onload = () => { ui.impText = String(r.result || ''); const t = document.getElementById('imp'); if (t) t.value = ui.impText; }; r.readAsText(e.target.files[0]); }
  if (f === 'photoAdd' && e.target.files[0]) { const file = e.target.files[0], day = +e.target.dataset.day; e.target.value = ''; addDayPhoto(day, file); }
});
document.addEventListener('input', e => {
  const f = e.target.dataset && e.target.dataset.f;
  if (f === 'impText') { ui.impText = e.target.value; return; }
  if (f === 'test') {
    const k = e.target.dataset.k, raw = String(e.target.value).trim();
    const v = raw === '' ? 0 : parseFloat(raw.replace(',', '.'));
    if (!Number.isFinite(v) || v < 0) return;
    ui.testVals[k] = v;
    const t = TESTS.find(x => x.k === k), base = ui.testCp !== 'start' ? S.tests.start : null;
    const sub = document.querySelector(`[data-delta="${k}"]`);
    if (t && sub) sub.innerHTML = testSubHtml(t, v, base);
  }
});
document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (ui.cdGuide) { ui.cdGuide = null; render(); }
  else if (ui.photoView) { ui.photoView = null; render(); }
  else if (ui.sheet) { ui.sheet = ui.sheet.prevLog || null; render(); }
  else if (ui.overlay === 'workout') { A.wkClose(); }
  else if (ui.overlay) { ui.overlay = null; render(); }
});
let sheetDrag = null;
document.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) { sheetDrag = null; return; }
  const sheet = e.target.closest('.sheet');
  if (!sheet || e.target.closest('textarea, input, select')) return;
  const t = e.touches[0], top = sheet.getBoundingClientRect().top;
  sheetDrag = { sheet, bg: sheet.closest('.shw'), sx: t.clientX, sy: t.clientY, st: Date.now(), onGrab: !!e.target.closest('.grab') || (t.clientY - top <= 36), dragging: false, locked: false, dy: 0 };
}, { passive: true });
document.addEventListener('touchmove', e => {
  const d = sheetDrag; if (!d || d.locked) return;
  if (e.touches.length !== 1) { if (d.dragging) endSheetDrag({ type: 'touchcancel' }); else d.locked = true; return; }
  const t = e.touches[0], dx = t.clientX - d.sx, rawDy = t.clientY - d.sy;
  if (!d.dragging) {
    if (Math.abs(rawDy) < 6 && Math.abs(dx) < 6) return;
    if (Math.abs(dx) > Math.abs(rawDy) || rawDy < 0 || (!d.onGrab && d.sheet.scrollTop > 0)) { d.locked = true; return; }
    d.dragging = true;
    d.sheet.style.animation = 'none';
    d.sheet.style.transition = 'none';
    if (d.bg) d.bg.style.transition = 'none';
  }
  e.preventDefault();
  d.dy = Math.max(0, rawDy);
  d.sheet.style.transform = `translateY(${d.dy}px)`;
  if (d.bg) d.bg.style.background = `rgba(0,0,0,${(0.6 * Math.max(0, 1 - d.dy / 360)).toFixed(3)})`;
}, { passive: false });
function endSheetDrag(e) {
  const d = sheetDrag; if (!d) return;
  sheetDrag = null;
  if (!d.dragging) return;
  const vel = d.dy / Math.max(1, Date.now() - d.st);
  if (e.type !== 'touchcancel' && (d.dy > 90 || (d.dy > 32 && vel > 0.45))) {
    const ref = ui.sheet;
    d.sheet.style.transition = 'transform .18s ease-out';
    d.sheet.style.transform = 'translateY(100%)';
    if (d.bg) { d.bg.style.transition = 'background .18s ease-out'; d.bg.style.background = 'rgba(0,0,0,0)'; }
    setTimeout(() => { if (ui.sheet === ref) { ui.sheet = ref.prevLog || null; render(); } }, 180);
  } else {
    d.sheet.style.transition = 'transform .2s ease-out';
    d.sheet.style.transform = '';
    if (d.bg) { d.bg.style.transition = 'background .2s ease-out'; d.bg.style.background = ''; }
    setTimeout(() => { d.sheet.style.transition = ''; if (d.bg) d.bg.style.transition = ''; }, 200);
  }
}
document.addEventListener('touchend', endSheetDrag, { passive: true });
document.addEventListener('touchcancel', endSheetDrag, { passive: true });

// ---------- Timer, sound, screen ----------
let actx = null;
function unlockAudio() { if (!S.sound) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state !== 'running') actx.resume(); } catch (e) {} }
function suspendAudio() { try { if (actx && actx.state === 'running') actx.suspend(); } catch (e) {} }
function beep() {
  if (S.sound) {
    try {
      unlockAudio();
      if (actx) {
        const play = () => {
          [0, 0.25, 0.5].forEach((t, i) => {
            const o = actx.createOscillator(), g = actx.createGain();
            o.frequency.value = i === 2 ? 1320 : 880;
            const at = actx.currentTime + t;
            g.gain.setValueAtTime(0.0001, at);
            g.gain.exponentialRampToValueAtTime(0.3, at + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, at + 0.18);
            o.connect(g); g.connect(actx.destination); o.start(at); o.stop(at + 0.2);
          });
        };
        if (actx.state !== 'running') actx.resume().then(play).catch(() => {});
        else play();
      }
    } catch (e) {}
  }
  try { if (navigator.vibrate) navigator.vibrate(200); } catch (e) {}
}
let wl = null;
async function wakeLock() {
  if (wl && !wl.released) return;
  try {
    if ('wakeLock' in navigator) {
      wl = await navigator.wakeLock.request('screen');
      if (wl && wl.addEventListener) wl.addEventListener('release', () => { wl = null; });
    }
  } catch (e) {}
}
function releaseWake() { try { wl && wl.release(); } catch (e) {} wl = null; }
let wkTimer = null;
function tickWorkout() {
  const ss = S.session; if (!ss || ui.overlay !== 'workout') { syncTimer(); return; }
  const el = document.querySelector('[data-elapsed]'); if (el) el.textContent = fmtT(wkElapsed(ss));
  if (ss.phase === 'rest' || ss.phase === 'warmup') {
    const left = (ss.phaseEnd - Date.now()) / 1000;
    if (left <= 0) { ss.phase = 'work'; save(); beep(); render(); return; }
    const t = document.querySelector('[data-timer]'); if (t) t.textContent = fmtT(left);
    const r = document.querySelector('[data-ring]'); if (r) r.setAttribute('stroke-dashoffset', ringOff());
  } else if (ss.phase === 'cooldown' && ss.cdTimer && ss.cdTimer.end) {
    const left = (ss.cdTimer.end - Date.now()) / 1000;
    if (left <= 0) {
      ss.cdDone = ss.cdDone || {};
      ss.cdDone[ss.cdTimer.id] = true;
      ss.cdTimer = null;
      save(); beep(); toast(T('Час вийшов!', 'Time’s up!')); render(); return;
    }
    const t = document.querySelector('[data-cd-timer]'); if (t) t.textContent = fmtT(left);
    const b = document.querySelector('[data-cd-bar]'); if (b && ss.cdTimer.total) b.style.width = Math.min(100, Math.max(0, (1 - left / ss.cdTimer.total) * 100)).toFixed(1) + '%';
  }
}
function syncTimer() {
  const active = !!S.session && ui.overlay === 'workout' && document.visibilityState === 'visible';
  if (active && !wkTimer) wkTimer = setInterval(tickWorkout, 250);
  else if (!active && wkTimer) { clearInterval(wkTimer); wkTimer = null; }
}
let lastDay = todayStr();
let swReg = null, lastSwCheck = Date.now();
document.addEventListener('visibilitychange', () => {
  syncTimer();
  if (document.visibilityState !== 'visible') return;
  if (swReg && Date.now() - lastSwCheck > 300000) { lastSwCheck = Date.now(); swReg.update().catch(() => {}); }
  if (S.session) { wakeLock(); unlockAudio(); tickWorkout(); return; }
  if (todayStr() !== lastDay) { lastDay = todayStr(); render(); }
});
setInterval(() => { if (todayStr() !== lastDay) { lastDay = todayStr(); render(); } }, 60000);

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const hadCtrl = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadCtrl && !reloaded && !S.session) { reloaded = true; location.reload(); }
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { swReg = r; lastSwCheck = Date.now(); r.update().catch(() => {}); }).catch(() => {});
  });
}
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
if (hadLocalState) {
  lastSavedJson = JSON.stringify(S);
  idbGet('state').then(st => { if (!st) idbPut('state', S); });
} else {
  idbGet('state').then(st => {
    if (st && !userTouched) {
      S = sanitizeState(st);
      save(true);
      toast(T('Дані відновлено з локальної копії', 'Data restored from local mirror'));
      render();
      syncTimer();
    } else if (!userTouched) {
      save(true); // fix the start date on first launch
    }
  });
}
if (backupSnap) {
  idbGet('backup').then(b => { if (!b) idbPut('backup', backupSnap); });
} else {
  idbGet('backup').then(b => {
    const clean = sanitizeBackup(b);
    if (clean && !backupSnap) {
      backupSnap = clean;
      try { localStorage.setItem(BACKUP_KEY, JSON.stringify(clean)); } catch (e) {}
      if (ui.tab === 'settings' && !ui.sheet && !ui.overlay) render();
    }
  });
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; render(); });
window.addEventListener('appinstalled', () => { deferredInstall = null; S.installDismissed = true; save(); track('pwa_installed'); render(); });
window.addEventListener('load', () => {
  track('pwa_open', { standalone: isStandalone(), lang: S.lang, day: Math.max(0, curDay()) });
});
loadPhotos().then(list => { if (list.length) render(); });
render();
if (S.session) { wakeLock(); syncTimer(); }
