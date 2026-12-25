import { type Module, words } from "./types.ts";

export const m3: Module = {
  id: "m3",
  n: 3,
  title: "Ремонт, майстри і кур’єри",
  about: "Домофон, доставка, електрик, кошторис",
  icon: "🔧",
  local:
    "Поверхи рахують інакше: bajo це наш перший, primero наш другий, а tercero вже четвертий. Адреса «3º B» читається «tercero be».",
  words: words("m3", [
    ["¿Quién es?", "кіе́н ес", "Хто там?", "🔔", 1],
    ["Le abro", "ле а́бро", "Я Вам відчиняю", "🚪", 1],
    ["el portal", "ель порта́ль", "під’їзд", "🏢"],
    ["Tercero B", "терсе́ро бе", "Третій поверх (наш четвертий), квартира B", "🏠", 1],
    ["el ascensor", "ель ассенсо́р", "ліфт", "🛗"],
    ["el paquete", "ель паке́те", "посилка", "📦"],
    ["Déjelo en la puerta, por favor", "де́хело ен ла пуе́рта, пор фабо́р", "Залиште біля дверей, будь ласка", "🚪📦", 1],
    ["No estoy en casa", "но есто́й ен ка́са", "Мене немає вдома", "🙅‍♀️", 1],
    ["el electricista", "ель електрисі́ста", "електрик", "💡"],
    ["el fontanero", "ель фонтане́ро", "сантехнік", "🚰"],
    ["No funciona", "но фунсіо́на", "Не працює", "❌", 1],
    ["Hay una fuga de agua", "ай у́на фу́ґа де а́ґуа", "Тече вода", "💧", 1],
    ["No hay luz", "но ай лус", "Немає світла", "🔦", 1],
    ["el enchufe", "ель енчу́фе", "розетка", "🔌"],
    ["el grifo", "ель ґрі́фо", "кран", "🚿"],
    ["el presupuesto", "ель пресупуе́сто", "кошторис", "📝"],
    ["¿Cuánto va a costar?", "куа́нто ба а коста́р", "Скільки це коштуватиме?", "💶", 1],
    ["¿Cuándo va a venir?", "куа́ндо ба а бені́р", "Коли Ви прийдете?", "📆", 1],
    ["¿Cuánto tarda?", "куа́нто та́рда", "Скільки часу це займе?", "⏳", 1],
    ["la pared", "ла паре́д", "стіна", "🧱"],
    ["pintar", "пінта́р", "фарбувати", "🎨"],
    ["las obras", "лас о́брас", "ремонтні роботи", "🚧"],
  ]),
  ruleTitle: "Що буде далі і що треба зробити",
  rule: [
    {
      title: "Плани: ir + a + дієслово",
      text: "Найпростіший майбутній час. Беремо «йти» в потрібній формі, потім a, потім дієслово в початковій формі.",
      examples: [
        { es: "Voy a llamar.", uk: "Я подзвоню." },
        { es: "El electricista va a venir mañana.", uk: "Електрик прийде завтра." },
        { es: "Vamos a pintar la pared.", uk: "Ми пофарбуємо стіну." },
      ],
      tip: "Форми: voy, vas, va, vamos, vais, van. Для «Ви» беремо va.",
    },
    {
      title: "Мушу: tener que",
      text: "Коли щось обов’язкове: форма tener, потім que і дієслово в початковій формі.",
      examples: [
        { es: "Tengo que salir.", uk: "Я мушу вийти." },
        { es: "Tiene que cambiar el grifo.", uk: "Вам треба замінити кран." },
      ],
    },
    {
      title: "Мені потрібно: necesitar",
      text: "Після necesito може йти предмет або дієслово. Слово que тут не потрібне.",
      examples: [
        { es: "Necesito un fontanero.", uk: "Мені потрібен сантехнік." },
        { es: "Necesito cambiar el enchufe.", uk: "Мені треба замінити розетку." },
      ],
    },
  ],
  ruleQuestions: [
    {
      prompt: "El fontanero ___ a venir mañana.",
      sub: "Сантехнік прийде завтра.",
      options: ["voy", "va", "ir"],
      answer: 1,
      explain: "«Він»: va. Далі a і початкова форма: va a venir.",
    },
    {
      prompt: "Tengo ___ llamar al electricista.",
      sub: "Я мушу подзвонити електрику.",
      options: ["que", "a", "de"],
      answer: 0,
      explain: "«Мушу» складається з tener + que + дієслово.",
    },
    {
      prompt: "___ un presupuesto, por favor.",
      sub: "Мені потрібен кошторис.",
      options: ["Tengo que", "Voy a", "Necesito"],
      answer: 2,
      explain: "Перед предметом ставимо necesito. Tengo que і voy a вимагають дієслова.",
    },
  ],
  sentences: [
    { uk: "Електрик прийде завтра.", es: "El electricista va a venir mañana.", alt: ["Mañana va a venir el electricista.", "Mañana el electricista va a venir.", "Va a venir el electricista mañana.", "Va a venir mañana el electricista."], extra: ["voy"], hint: "va + a + venir." },
    { uk: "Скільки це коштуватиме?", es: "¿Cuánto va a costar?", extra: ["cuándo"], hint: "Cuánto: скільки. Cuándo: коли." },
    { uk: "Мені потрібен кошторис.", es: "Necesito un presupuesto.", extra: ["que"], hint: "Після necesito одразу предмет." },
    { uk: "Залиште біля дверей, будь ласка.", es: "Déjelo en la puerta, por favor.", alt: ["Por favor, déjelo en la puerta."], extra: ["el"], hint: "Puerta жіночого роду." },
    { uk: "Я мушу вийти о п’ятій.", es: "Tengo que salir a las cinco.", alt: ["A las cinco tengo que salir."], extra: ["necesito"], hint: "Tengo + que + дієслово." },
  ],
  reading: {
    title: "Повідомлення від електрика",
    intro: "Електрик Маноло пише вам у WhatsApp.",
    lines: [
      { es: "Buenos días, soy Manolo, el electricista.", uk: "Доброго ранку, я Маноло, електрик." },
      { es: "Voy a ir a su casa mañana a las once.", uk: "Я прийду до Вас завтра об одинадцятій." },
      { es: "Tengo que cambiar dos enchufes en la cocina.", uk: "Мушу замінити дві розетки на кухні." },
      { es: "No va a haber luz durante una hora.", uk: "Світла не буде протягом години." },
      { es: "El presupuesto es de ochenta euros, con materiales.", uk: "Кошторис: вісімдесят євро, разом із матеріалами." },
      { es: "¿Me puede decir el piso, por favor?", uk: "Можете сказати поверх, будь ласка?" },
    ],
    questions: [
      {
        prompt: "Коли прийде електрик?",
        options: ["Сьогодні об одинадцятій", "Завтра об одинадцятій", "Завтра о першій"],
        answer: 1,
        explain: "«Mañana a las once»: завтра об одинадцятій.",
      },
      {
        prompt: "Що входить у вісімдесят євро?",
        options: ["Робота разом із матеріалами", "Тільки матеріали", "Тільки одна розетка"],
        answer: 0,
        explain: "«Con materiales»: з матеріалами.",
      },
      {
        prompt: "Що він просить написати?",
        options: ["Номер картки", "Поверх", "Прізвище"],
        answer: 1,
        explain: "El piso у цьому реченні означає поверх і квартиру.",
      },
    ],
  },
  scenario: {
    title: "Викликати сантехніка",
    partner: "Manolo, сантехнік",
    icon: "👷",
    setting: "На кухні протікає кран. Ви дзвоните майстру Маноло, щоб домовитися про ремонт.",
    goals: ["Пояснити, що не працює", "Дізнатися ціну і день", "Назвати поверх і квартиру"],
    script: [
      {
        es: "Reparaciones Manolo, buenos días. ¿Qué problema tiene?",
        uk: "Ремонт Маноло, доброго ранку. Яка у Вас проблема?",
        suggest: [
          { es: "Buenos días. Hay una fuga de agua en la cocina.", uk: "Доброго ранку. На кухні тече вода." },
          { es: "Hola. El grifo no funciona.", uk: "Вітаю. Кран не працює." },
        ],
      },
      {
        es: "Entiendo. ¿Es urgente o puede esperar a mañana?",
        uk: "Розумію. Це терміново чи може зачекати до завтра?",
        suggest: [
          { es: "Es urgente. ¿Puede venir hoy?", uk: "Це терміново. Можете прийти сьогодні?" },
          { es: "Puede esperar. ¿Cuándo va a venir?", uk: "Може зачекати. Коли Ви прийдете?" },
        ],
      },
      {
        es: "Puedo ir mañana a las diez. Seguramente voy a tener que cambiar el grifo.",
        uk: "Можу прийти завтра о десятій. Мабуть, доведеться замінити кран.",
        suggest: [
          { es: "Muy bien. ¿Cuánto va a costar?", uk: "Добре. Скільки це коштуватиме?" },
          { es: "Necesito un presupuesto, por favor.", uk: "Мені потрібен кошторис, будь ласка." },
        ],
      },
      {
        es: "Unos sesenta euros, con el grifo nuevo. Voy a tardar una hora. ¿Le parece bien?",
        uk: "Десь шістдесят євро, з новим краном. Це займе годину. Вас влаштовує?",
        suggest: [
          { es: "Sí, me parece bien.", uk: "Так, мене влаштовує." },
          { es: "De acuerdo. Tengo que salir a las doce.", uk: "Домовились. Я мушу вийти о дванадцятій." },
        ],
      },
      {
        es: "Perfecto. ¿Me dice la dirección y el piso?",
        uk: "Чудово. Скажете адресу і поверх?",
        suggest: [
          { es: "Calle Real, número diez, tercero B.", uk: "Вулиця Реаль, десять, третій поверх, квартира B." },
          { es: "Es el tercero B. Hay ascensor.", uk: "Це третій поверх, квартира B. Ліфт є." },
        ],
      },
      {
        es: "Apuntado. Voy a llamar al telefonillo mañana a las diez. ¡Hasta mañana!",
        uk: "Записав. Завтра о десятій подзвоню в домофон. До завтра!",
        suggest: [{ es: "Muchas gracias. ¡Hasta mañana!", uk: "Дуже дякую. До завтра!" }],
      },
    ],
  },
};
