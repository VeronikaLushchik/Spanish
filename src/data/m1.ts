import { type Module, words } from "./types.ts";

export const m1: Module = {
  id: "m1",
  n: 1,
  title: "База і виживання",
  about: "Вітання, ввічливість, числа, час",
  icon: "👋",
  local:
    "У Ферролі ви почуєте і галісійську: «Bos días» (добрий день), «Graciñas» (дякую). Відповідати іспанською цілком нормально.",
  words: words("m1", [
    ["Hola", "о́ла", "Привіт", "👋"],
    ["Buenos días", "буе́нос ді́ас", "Доброго ранку (до обіду)", "🌅", 1],
    ["Buenas tardes", "буе́нас та́рдес", "Добрий день (після обіду)", "☀️", 1],
    ["Buenas noches", "буе́нас но́чес", "Добрий вечір, на добраніч", "🌙"],
    ["Hasta luego", "а́ста луе́ґо", "До побачення", "🚶‍♀️", 1],
    ["Por favor", "пор фабо́р", "Будь ласка (коли просимо)", "🙏", 1],
    ["Gracias", "ґра́сіас", "Дякую", "💐", 1],
    ["De nada", "де на́да", "Нема за що", "😊"],
    ["Perdón", "пердо́н", "Перепрошую", "🙇‍♀️", 1],
    ["No entiendo", "но ентіе́ндо", "Я не розумію", "🤷‍♀️", 1],
    ["Más despacio, por favor", "мас деспа́сіо, пор фабо́р", "Повільніше, будь ласка", "🐢", 1],
    ["¿Puede repetir?", "пуе́де репеті́р", "Можете повторити?", "🔁", 1],
    ["Hablo poco español", "а́бло по́ко еспаньо́ль", "Я трохи говорю іспанською", "🗣️", 1],
    ["Me llamo…", "ме я́мо", "Мене звати…", "📛"],
    ["Soy de Ucrania", "сой де укра́ніа", "Я з України", "🇺🇦"],
    ["Necesito ayuda", "несесі́то аю́да", "Мені потрібна допомога", "🆘", 1],
    ["¿Dónde está el baño?", "до́нде еста́ ель ба́ньо", "Де туалет?", "🚻", 1],
    ["¿Qué hora es?", "ке о́ра ес", "Котра година?", "🕒"],
    ["Son las tres", "сон лас трес", "Третя година", "⏰"],
    ["hoy", "ой", "сьогодні", "📅"],
    ["mañana", "манья́на", "завтра; ранок", "➡️"],
    ["uno, dos, tres", "у́но, дос, трес", "один, два, три", "🔢"],
    ["cinco, diez, veinte", "сі́нко, діе́с, бе́інте", "п’ять, десять, двадцять", "🖐️"],
    ["cien euros", "сіе́н е́урос", "сто євро", "💶"],
  ]),
  ruleTitle: "Він чи вона? І два слова «бути»",
  rule: [
    {
      title: "Кожен предмет має рід",
      text: "В іспанській є тільки чоловічий і жіночий рід. Слова на -o зазвичай чоловічі, на -a зазвичай жіночі. Маленьке слово перед предметом (артикль) показує рід.",
      examples: [
        { es: "el baño, un baño", uk: "туалет (цей), якийсь туалет" },
        { es: "la farmacia, una farmacia", uk: "аптека (ця), якась аптека" },
        { es: "el día, la mano", uk: "день, рука: це винятки, їх просто запам’ятовуємо" },
      ],
      tip: "el / la: відомий предмет, «той самий». un / una: один із багатьох, «якийсь».",
    },
    {
      title: "Я, ти, ви",
      text: "Іспанці часто пропускають «я» і «ти», бо все видно з дієслова. Замість «yo soy» кажуть просто «soy».",
      examples: [
        { es: "yo, tú, usted", uk: "я, ти, Ви (ввічливо)" },
        { es: "él, ella", uk: "він, вона" },
        { es: "nosotras, ellos", uk: "ми (жінки), вони" },
      ],
    },
    {
      title: "Ser: хто я, звідки",
      text: "Беремо ser для того, що не змінюється щодня: ім’я, країна, професія. Також для часу.",
      examples: [
        { es: "Soy Olena.", uk: "Я Олена." },
        { es: "Usted es muy amable.", uk: "Ви дуже люб’язні." },
        { es: "Es la una.", uk: "Перша година." },
      ],
    },
    {
      title: "Estar: де я і як почуваюся",
      text: "Беремо estar для місця і стану зараз.",
      examples: [
        { es: "Estoy en Ferrol.", uk: "Я у Ферролі." },
        { es: "Estoy cansada.", uk: "Я втомлена." },
        { es: "¿Dónde está la farmacia?", uk: "Де аптека?" },
      ],
      tip: "Підказка: де? як почуваєшся? Тоді estar. Хто? звідки? Тоді ser.",
    },
  ],
  ruleQuestions: [
    {
      prompt: "___ farmacia está cerca.",
      sub: "Аптека поруч.",
      options: ["La", "El", "Un"],
      answer: 0,
      explain: "Farmacia закінчується на -a, це жіночий рід. Тому la farmacia.",
    },
    {
      prompt: "Yo ___ de Ucrania.",
      sub: "Я з України.",
      options: ["estoy", "soy", "es"],
      answer: 1,
      explain: "Звідки ви родом, не змінюється, тому ser: soy de Ucrania.",
    },
    {
      prompt: "¿Dónde ___ el baño?",
      sub: "Де туалет?",
      options: ["es", "soy", "está"],
      answer: 2,
      explain: "Питаємо, де щось розташоване, тому estar: ¿dónde está…?",
    },
  ],
  sentences: [
    { uk: "Я з України.", es: "Soy de Ucrania.", extra: ["estoy"], hint: "«Звідки я»: дієслово ser." },
    { uk: "Де туалет?", es: "¿Dónde está el baño?", extra: ["la"], hint: "Починаємо з «де», потім estar." },
    {
      uk: "Повільніше, будь ласка.",
      es: "Más despacio, por favor.",
      alt: ["Por favor, más despacio."],
      hint: "Дослівно: «більш повільно, будь ласка».",
    },
    { uk: "Я у Ферролі.", es: "Estoy en Ferrol.", extra: ["soy"], hint: "«Де я»: дієслово estar." },
    {
      uk: "Перепрошую, я не розумію.",
      es: "Perdón, no entiendo.",
      alt: ["No entiendo, perdón."],
      extra: ["gracias"],
      hint: "«Не» завжди стоїть перед дієсловом.",
    },
  ],
  reading: {
    title: "Зустріч на сходах",
    intro: "Ви щойно переїхали. На сходах вас зустрічає сусідка Кармен.",
    lines: [
      { who: "Carmen", es: "¡Buenos días! Soy Carmen, la vecina del segundo.", uk: "Доброго ранку! Я Кармен, сусідка з другого поверху." },
      { who: "Olena", es: "Hola, me llamo Olena. Soy de Ucrania.", uk: "Привіт, мене звати Олена. Я з України." },
      { who: "Carmen", es: "¡Bienvenida a Ferrol! ¿Necesitas ayuda?", uk: "Ласкаво просимо до Феррола! Тобі потрібна допомога?" },
      { who: "Olena", es: "Más despacio, por favor. Hablo poco español.", uk: "Повільніше, будь ласка. Я трохи говорю іспанською." },
      { who: "Carmen", es: "Claro. La farmacia está cerca y abre a las nueve.", uk: "Звісно. Аптека поруч і відчиняється о дев’ятій." },
      { who: "Olena", es: "Muchas gracias. ¡Hasta luego!", uk: "Дуже дякую. До побачення!" },
    ],
    questions: [
      {
        prompt: "Хто така Кармен?",
        options: ["Аптекарка", "Сусідка з другого поверху", "Кур’єрка"],
        answer: 1,
        explain: "Вона каже: «la vecina del segundo», сусідка з другого.",
      },
      {
        prompt: "Про що просить Олена?",
        options: ["Говорити повільніше", "Показати туалет", "Подзвонити завтра"],
        answer: 0,
        explain: "«Más despacio, por favor»: повільніше, будь ласка.",
      },
      {
        prompt: "О котрій відчиняється аптека?",
        options: ["О восьмій", "О дев’ятій", "О десятій"],
        answer: 1,
        explain: "«Abre a las nueve»: відчиняється о дев’ятій.",
      },
    ],
  },
  scenario: {
    title: "Знайомство із сусідкою",
    partner: "Carmen, сусідка",
    icon: "👩‍🦳",
    setting: "Ви зустріли сусідку Кармен біля ліфта. Привітайтеся і познайомтеся.",
    goals: ["Привітатися і назвати ім’я", "Сказати, звідки ви", "Попросити говорити повільніше"],
    script: [
      {
        es: "¡Hola, buenos días! Soy Carmen, tu vecina. ¿Cómo te llamas?",
        uk: "Привіт, доброго ранку! Я Кармен, твоя сусідка. Як тебе звати?",
        suggest: [
          { es: "Buenos días. Me llamo Olena.", uk: "Доброго ранку. Мене звати Олена." },
          { es: "Hola, soy Olena. ¡Mucho gusto!", uk: "Привіт, я Олена. Дуже приємно!" },
        ],
      },
      {
        es: "¡Mucho gusto! ¿De dónde eres?",
        uk: "Дуже приємно! Звідки ти?",
        suggest: [
          { es: "Soy de Ucrania.", uk: "Я з України." },
          { es: "Soy de Ucrania. Hablo poco español.", uk: "Я з України. Я трохи говорю іспанською." },
        ],
      },
      {
        es: "¡Qué bien! Aquí la gente es muy amable, ya verás. ¿Me entiendes bien?",
        uk: "Як добре! Тут люди дуже привітні, побачиш. Ти мене добре розумієш?",
        suggest: [
          { es: "Más despacio, por favor.", uk: "Повільніше, будь ласка." },
          { es: "Sí, un poco. ¿Puede repetir?", uk: "Так, трохи. Можете повторити?" },
        ],
      },
      {
        es: "Claro, hablo más despacio. ¿Necesitas ayuda con algo?",
        uk: "Звісно, говоритиму повільніше. Тобі потрібна допомога з чимось?",
        suggest: [
          { es: "Sí. ¿Dónde está la farmacia?", uk: "Так. Де аптека?" },
          { es: "No, gracias. Estoy bien.", uk: "Ні, дякую. У мене все добре." },
        ],
      },
      {
        es: "Mira, la farmacia y el supermercado están muy cerca, en la misma calle. Y yo estoy en el segundo A.",
        uk: "Дивись, аптека і супермаркет дуже близько, на цій самій вулиці. А я живу на другому поверсі, квартира A.",
        suggest: [
          { es: "Muchas gracias, Carmen.", uk: "Дуже дякую, Кармен." },
          { es: "Usted es muy amable. ¡Gracias!", uk: "Ви дуже люб’язні. Дякую!" },
        ],
      },
      {
        es: "De nada, mujer. ¡Bienvenida a Ferrol y hasta luego!",
        uk: "Нема за що! Ласкаво просимо до Феррола і до зустрічі!",
        suggest: [{ es: "¡Hasta luego!", uk: "До зустрічі!" }],
      },
    ],
  },
};
