import { type Module, words } from "./types.ts";

export const m6: Module = {
  id: "m6",
  n: 6,
  title: "Робота в аптеці",
  about: "Рецепти, алергії, дозування, клієнти",
  icon: "💊",
  local:
    "Це навчальні діалоги, а не медичні поради. На роботі питання про ліки завжди вирішує farmacéutica або farmacéutico.",
  words: words("m6", [
    ["¿En qué puedo ayudarle?", "ен ке пуе́до аюда́рле", "Чим можу Вам допомогти?", "🙋‍♀️", 1],
    ["la receta", "ла ресе́та", "рецепт", "📋"],
    ["¿Tiene receta?", "тіе́не ресе́та", "У Вас є рецепт?", "📄", 1],
    ["la tarjeta sanitaria", "ла тархе́та саніта́ріа", "медична картка", "💳"],
    ["¿Tiene alergia a algo?", "тіе́не але́рхіа а а́льґо", "У Вас є на щось алергія?", "🤧", 1],
    ["¿Toma otra medicación?", "то́ма о́тра медікасіо́н", "Ви приймаєте інші ліки?", "💊", 1],
    ["el comprimido", "ель компрімі́до", "таблетка", "⚪"],
    ["el jarabe", "ель хара́бе", "сироп", "🍯"],
    ["la pomada", "ла пома́да", "мазь", "🧴"],
    ["la caja", "ла ка́ха", "коробка, упаковка", "📦"],
    ["cada ocho horas", "ка́да о́чо о́рас", "кожні вісім годин", "🕗", 1],
    ["antes de comer", "а́нтес де коме́р", "до їди", "🍽️", 1],
    ["después de comer", "деспуе́с де коме́р", "після їди", "🥣", 1],
    ["durante siete días", "дура́нте сіе́те ді́ас", "протягом семи днів", "🗓️"],
    ["Tome uno con agua", "то́ме у́но кон а́ґуа", "Прийміть одну, запийте водою", "💧", 1],
    ["Espere un momento", "еспе́ре ун моме́нто", "Зачекайте хвилинку", "✋", 1],
    ["Pase por aquí", "па́се пор акі́", "Проходьте сюди", "👉", 1],
    ["No nos queda", "но нос ке́да", "У нас закінчилося", "🚫"],
    ["Tenemos una alternativa", "тене́мос у́на альтернаті́ба", "У нас є заміна", "🔄", 1],
    ["el genérico", "ель хене́ріко", "генерик, дешевший аналог", "🏷️"],
    ["Voy a preguntar a la farmacéutica", "бой а преґунта́р а ла фармасе́утіка", "Я запитаю фармацевтку", "👩‍⚕️", 1],
    ["el dolor de cabeza", "ель доло́р де кабе́са", "головний біль", "🤕"],
    ["la tos, la fiebre", "ла тос, ла фіе́бре", "кашель, температура", "🤒"],
    ["¡Que se mejore!", "ке се мехо́ре", "Одужуйте!", "🌷", 1],
  ]),
  ruleTitle: "Ввічливі вказівки і запитання клієнту",
  rule: [
    {
      title: "Прийміть, зачекайте, проходьте",
      text: "Для «Ви» закінчення міняється навпаки. Дієслова на -ar отримують -e, дієслова на -er та -ir отримують -a.",
      examples: [
        { es: "tomar: tome", uk: "приймати: прийміть" },
        { es: "esperar: espere", uk: "чекати: зачекайте" },
        { es: "leer: lea", uk: "читати: прочитайте" },
      ],
      tip: "Додайте «por favor», і вказівка звучить турботливо: «Espere un momento, por favor».",
    },
    {
      title: "Не робіть цього",
      text: "Просто поставте no попереду. Форма для «Ви» та сама.",
      examples: [
        { es: "No tome más de tres al día.", uk: "Не приймайте більше трьох на день." },
        { es: "No conduzca.", uk: "Не сідайте за кермо." },
      ],
    },
    {
      title: "Запитуємо про стан",
      text: "Більшість запитань у аптеці починаються з ¿Tiene…? або ¿Toma…? Порядок слів не міняємо, тільки піднімаємо голос наприкінці.",
      examples: [
        { es: "¿Tiene alergia?", uk: "У Вас є алергія?" },
        { es: "¿Tiene fiebre?", uk: "У Вас є температура?" },
        { es: "¿Toma otra medicación?", uk: "Ви приймаєте інші ліки?" },
      ],
    },
  ],
  ruleQuestions: [
    {
      prompt: "___ un momento, por favor.",
      sub: "Зачекайте хвилинку, будь ласка.",
      options: ["Espera", "Espere", "Esperar"],
      answer: 1,
      explain: "Для клієнта (usted) -ar міняється на -e: espere. Espera скажемо другові.",
    },
    {
      prompt: "¿___ alergia a algún medicamento?",
      sub: "У Вас є алергія на якісь ліки?",
      options: ["Tiene", "Es", "Está"],
      answer: 0,
      explain: "Алергію «мають»: ¿tiene alergia?",
    },
    {
      prompt: "___ un comprimido después de comer.",
      sub: "Прийміть одну таблетку після їди.",
      options: ["Toma", "Tomo", "Tome"],
      answer: 2,
      explain: "Ввічлива вказівка від tomar: tome.",
    },
  ],
  sentences: [
    { uk: "У Вас є алергія на якісь ліки?", es: "¿Tiene alergia a algún medicamento?", extra: ["tienes"], hint: "Tiene alergia a + на що саме." },
    { uk: "Прийміть одну таблетку після їди.", es: "Tome un comprimido después de comer.", alt: ["Después de comer tome un comprimido."], extra: ["antes"], hint: "Після: después de. До: antes de." },
    { uk: "Зачекайте хвилинку, будь ласка.", es: "Espere un momento, por favor.", alt: ["Por favor, espere un momento."], extra: ["una"], hint: "Momento чоловічого роду." },
    { uk: "Я запитаю фармацевтку.", es: "Voy a preguntar a la farmacéutica.", extra: ["el"], hint: "Voy + a + дієслово. Перед людиною ще одне a." },
    { uk: "У нас є дешевша заміна.", es: "Tenemos una alternativa más barata.", extra: ["barato"], hint: "Alternativa жіночого роду, тому barata." },
  ],
  reading: {
    title: "Ранок в аптеці",
    intro: "Перший клієнт дня. Олена працює помічницею в аптеці.",
    lines: [
      { who: "Olena", es: "Buenos días. ¿En qué puedo ayudarle?", uk: "Доброго ранку. Чим можу Вам допомогти?" },
      { who: "Cliente", es: "Tengo tos y me duele la garganta. Aquí está la receta.", uk: "У мене кашель і болить горло. Ось рецепт." },
      { who: "Olena", es: "Gracias. ¿Tiene alergia a algún medicamento?", uk: "Дякую. У Вас є алергія на якісь ліки?" },
      { who: "Cliente", es: "No, pero tomo pastillas para la tensión.", uk: "Ні, але я приймаю таблетки від тиску." },
      { who: "Olena", es: "Espere un momento, por favor. Voy a preguntar a la farmacéutica.", uk: "Зачекайте хвилинку, будь ласка. Я запитаю фармацевтку." },
      { who: "Olena", es: "Todo está bien. Tome el jarabe cada ocho horas, después de comer.", uk: "Усе гаразд. Приймайте сироп кожні вісім годин, після їди." },
    ],
    questions: [
      {
        prompt: "Що турбує клієнта?",
        options: ["Кашель і горло", "Головний біль", "Алергія"],
        answer: 0,
        explain: "«Tengo tos y me duele la garganta»: кашель і болить горло.",
      },
      {
        prompt: "Чому Олена пішла запитати фармацевтку?",
        options: ["Немає рецепта", "Сироп закінчився", "Клієнт приймає інші ліки"],
        answer: 2,
        explain: "«Tomo pastillas para la tensión»: він п’є таблетки від тиску.",
      },
      {
        prompt: "Як приймати сироп?",
        options: ["Раз на день до їди", "Кожні вісім годин після їди", "Кожні дві години"],
        answer: 1,
        explain: "«Cada ocho horas, después de comer».",
      },
    ],
  },
  scenario: {
    title: "Клієнт з рецептом",
    partner: "Don José, клієнт",
    icon: "👴",
    setting: "Ви за прилавком аптеки. Заходить дон Хосе, він трохи недочуває і хвилюється.",
    goals: ["Привітатися і запропонувати допомогу", "Запитати про рецепт і алергію", "Покликати фармацевтку, якщо є сумнів"],
    script: [
      {
        es: "Buenos días, señora. Vengo del médico, no me encuentro bien.",
        uk: "Доброго ранку, сеньйоро. Я від лікаря, мені недобре.",
        suggest: [
          { es: "Buenos días. ¿En qué puedo ayudarle?", uk: "Доброго ранку. Чим можу Вам допомогти?" },
          { es: "Buenos días. ¿Tiene receta?", uk: "Доброго ранку. У Вас є рецепт?" },
        ],
      },
      {
        es: "Sí, aquí tengo la receta y la tarjeta. El médico me ha dado un antibiótico.",
        uk: "Так, ось рецепт і картка. Лікар призначив мені антибіотик.",
        suggest: [
          { es: "Gracias. ¿Tiene alergia a algún medicamento?", uk: "Дякую. У Вас є алергія на якісь ліки?" },
          { es: "Muy bien. ¿Toma otra medicación?", uk: "Добре. Ви приймаєте інші ліки?" },
        ],
      },
      {
        es: "Uy, sí. Creo que tengo alergia a la penicilina, pero no se lo he dicho al médico.",
        uk: "Ой, так. Здається, у мене алергія на пеніцилін, але я не сказав лікарю.",
        suggest: [
          { es: "Espere un momento, por favor. Voy a preguntar a la farmacéutica.", uk: "Зачекайте хвилинку, будь ласка. Я запитаю фармацевтку." },
          { es: "Gracias por decirlo. Pase por aquí, por favor.", uk: "Дякую, що сказали. Проходьте сюди, будь ласка." },
        ],
      },
      {
        es: "De acuerdo, espero. ¿Es grave? ¿Qué va a hacer la farmacéutica?",
        uk: "Гаразд, чекаю. Це серйозно? Що зробить фармацевтка?",
        suggest: [
          { es: "Tranquilo. Va a llamar al médico.", uk: "Не хвилюйтеся. Вона подзвонить лікарю." },
          { es: "Va a buscar una alternativa.", uk: "Вона пошукає заміну." },
        ],
      },
      {
        es: "Ah, muy bien. También tengo mucha tos. ¿Tiene un jarabe sin azúcar?",
        uk: "А, дуже добре. Ще в мене сильний кашель. Є сироп без цукру?",
        suggest: [
          { es: "Sí, tenemos uno. Voy a preguntar a la farmacéutica.", uk: "Так, є один. Я запитаю фармацевтку." },
          { es: "No nos queda, pero tenemos una alternativa.", uk: "Закінчився, але в нас є заміна." },
        ],
      },
      {
        es: "Muchas gracias, señora. Es usted muy amable. ¡Hasta luego!",
        uk: "Дуже дякую, сеньйоро. Ви дуже люб’язні. До побачення!",
        suggest: [{ es: "De nada. ¡Que se mejore!", uk: "Нема за що. Одужуйте!" }],
      },
    ],
  },
};
