import { type Module, words } from "./types.ts";

export const m4: Module = {
  id: "m4",
  n: 4,
  title: "Смолтоки і про себе",
  about: "Переїзд, досвід, погода, сім’я",
  icon: "☕",
  local:
    "Погода тут найкраща тема для розмови. Дрібний дощ має навіть свою галісійську назву: orballo.",
  words: words("m4", [
    ["He venido de Ucrania", "е бені́до де укра́ніа", "Я приїхала з України", "✈️", 1],
    ["Vivo en Ferrol", "бі́бо ен ферро́ль", "Я живу у Ферролі", "🏡", 1],
    ["desde hace un mes", "де́сде а́се ун мес", "вже місяць", "📅"],
    ["He trabajado en una farmacia", "е трабаха́до ен у́на фарма́сіа", "Я працювала в аптеці", "💊", 1],
    ["veinte años", "бе́інте а́ньос", "двадцять років", "🎂"],
    ["Estoy aprendiendo español", "есто́й апрендіе́ндо еспаньо́ль", "Я вчу іспанську", "📚", 1],
    ["Estoy buscando trabajo", "есто́й буска́ндо траба́хо", "Я шукаю роботу", "🔎", 1],
    ["Me gusta mucho", "ме ґу́ста му́чо", "Мені дуже подобається", "❤️", 1],
    ["la gente", "ла хе́нте", "люди", "👥"],
    ["el mar", "ель мар", "море", "🌊"],
    ["¡Qué tiempo!", "ке тіе́мпо", "Ну й погода!", "🌦️", 1],
    ["Llueve mucho", "юе́бе му́чо", "Багато дощить", "🌧️"],
    ["Hace frío", "а́се фрі́о", "Холодно", "🥶"],
    ["Hace sol", "а́се соль", "Сонячно", "🌞"],
    ["el paraguas", "ель пара́ґуас", "парасолька", "☂️"],
    ["la familia", "ла фамі́ліа", "сім’я", "👨‍👩‍👧"],
    ["¿Tiene hijos?", "тіе́не і́хос", "У Вас є діти?", "🧒", 1],
    ["Tengo un hijo", "те́нґо ун і́хо", "У мене є син", "👦"],
    ["¿En qué trabaja?", "ен ке траба́ха", "Ким Ви працюєте?", "💼", 1],
    ["el perro, el gato", "ель пе́рро, ель ґа́то", "собака, кіт", "🐕"],
    ["¿Cómo se llama su perro?", "ко́мо се я́ма су пе́рро", "Як звати Вашого собаку?", "🐶"],
    ["¿Y usted?", "і усте́д", "А Ви?", "🫵", 1],
  ]),
  ruleTitle: "Що я вже зробила: he + дієслово",
  rule: [
    {
      title: "Як будувати",
      text: "Беремо маленьке слово haber у потрібній формі та дієслово із закінченням -ado або -ido. Ця друга частина ніколи не змінюється.",
      examples: [
        { es: "trabajar: he trabajado", uk: "працювати: я працювала" },
        { es: "vivir: he vivido", uk: "жити: я жила" },
        { es: "comer: he comido", uk: "їсти: я їла" },
      ],
      tip: "-ar стає -ado. -er та -ir стають -ido.",
    },
    {
      title: "Хто зробив",
      text: "Змінюється тільки перше слово.",
      examples: [
        { es: "he, has, ha", uk: "я, ти, він / вона / Ви" },
        { es: "hemos, habéis, han", uk: "ми, ви (друзі), вони" },
        { es: "¿Ha vivido en España?", uk: "Ви жили в Іспанії?" },
      ],
    },
    {
      title: "Коли казати",
      text: "Коли говоримо про свій досвід або про щось недавнє: сьогодні, цього тижня, вже, ще ні.",
      examples: [
        { es: "He trabajado en una farmacia.", uk: "Я працювала в аптеці." },
        { es: "Hoy ha llovido mucho.", uk: "Сьогодні багато дощило." },
        { es: "He venido con mi familia.", uk: "Я приїхала з родиною." },
      ],
      tip: "У Галісії часто скажуть коротше: «hoy llovió». Вас зрозуміють в обох випадках.",
    },
  ],
  ruleQuestions: [
    {
      prompt: "He ___ en una farmacia.",
      sub: "Я працювала в аптеці.",
      options: ["trabajar", "trabajado", "trabajo"],
      answer: 1,
      explain: "Trabajar закінчується на -ar, тому -ado: he trabajado.",
    },
    {
      prompt: "¿Usted ___ vivido en Madrid?",
      sub: "Ви жили в Мадриді?",
      options: ["he", "has", "ha"],
      answer: 2,
      explain: "Для usted беремо ha. He це «я», has це «ти».",
    },
  ],
  sentences: [
    { uk: "Я приїхала з України.", es: "He venido de Ucrania.", extra: ["ha"], hint: "«Я»: he. Venir стає venido." },
    { uk: "Я працювала в аптеці двадцять років.", es: "He trabajado en una farmacia veinte años.", alt: ["He trabajado veinte años en una farmacia."], extra: ["un"], hint: "Farmacia жіночого роду: una." },
    { uk: "Сьогодні багато дощило.", es: "Hoy ha llovido mucho.", alt: ["Ha llovido mucho hoy."], extra: ["he"], hint: "Про погоду завжди ha." },
    { uk: "Мені дуже подобається море.", es: "Me gusta mucho el mar.", alt: ["El mar me gusta mucho."], extra: ["la"], hint: "Me gusta + предмет з артиклем." },
    { uk: "Я живу у Ферролі вже місяць.", es: "Vivo en Ferrol desde hace un mes.", alt: ["Desde hace un mes vivo en Ferrol."], extra: ["vive"], hint: "«Вже місяць»: desde hace un mes." },
  ],
  reading: {
    title: "Розмова в парку",
    intro: "На лавці біля моря до вас заговорив сеньйор із собакою.",
    lines: [
      { who: "Antonio", es: "¡Qué tiempo! Hoy ha llovido toda la mañana.", uk: "Ну й погода! Сьогодні весь ранок дощило." },
      { who: "Olena", es: "Sí, pero ahora hace sol. ¿Cómo se llama su perro?", uk: "Так, але зараз сонячно. Як звати Вашого собаку?" },
      { who: "Antonio", es: "Se llama Lolo. ¿De dónde es usted?", uk: "Його звати Лоло. Звідки Ви?" },
      { who: "Olena", es: "Soy de Ucrania. He venido con mi hijo.", uk: "Я з України. Я приїхала із сином." },
      { who: "Antonio", es: "¿Y en qué trabaja?", uk: "А ким Ви працюєте?" },
      { who: "Olena", es: "He trabajado veinte años en una farmacia. Ahora estoy aprendiendo español.", uk: "Я двадцять років працювала в аптеці. Зараз вчу іспанську." },
    ],
    questions: [
      {
        prompt: "Яка була погода вранці?",
        options: ["Сонячно", "Дощ", "Сніг"],
        answer: 1,
        explain: "«Ha llovido toda la mañana»: весь ранок дощило. Сонце вийшло пізніше.",
      },
      {
        prompt: "З ким приїхала Олена?",
        options: ["Із сином", "Із сестрою", "Сама"],
        answer: 0,
        explain: "«He venido con mi hijo»: приїхала із сином.",
      },
      {
        prompt: "Що вона робить зараз?",
        options: ["Працює в лікарні", "Вчить іспанську", "Шукає собаку"],
        answer: 1,
        explain: "«Ahora estoy aprendiendo español».",
      },
    ],
  },
  scenario: {
    title: "Кава з новою знайомою",
    partner: "Lucía, знайома",
    icon: "👩",
    setting: "Лусія запросила вас на каву в центрі Феррола. Розкажіть про себе і розпитайте її.",
    goals: ["Розповісти про переїзд", "Сказати про роботу в аптеці", "Поставити Лусії хоча б одне запитання"],
    script: [
      {
        es: "¡Hola! ¡Qué tiempo! Hoy ha llovido todo el día. ¿Qué tal en Ferrol?",
        uk: "Привіт! Ну й погода! Сьогодні весь день дощить. Як тобі у Ферролі?",
        suggest: [
          { es: "Bien. Me gusta mucho el mar.", uk: "Добре. Мені дуже подобається море." },
          { es: "Muy bien. La gente es muy amable.", uk: "Дуже добре. Люди дуже привітні." },
        ],
      },
      {
        es: "¡Me alegro! ¿Has venido sola o con tu familia?",
        uk: "Я рада! Ти приїхала сама чи з родиною?",
        suggest: [
          { es: "He venido con mi hijo.", uk: "Я приїхала із сином." },
          { es: "He venido sola. ¿Y tú, tienes hijos?", uk: "Я приїхала сама. А ти маєш дітей?" },
        ],
      },
      {
        es: "Yo tengo dos hijas y un gato muy gordo. ¿Y en qué has trabajado en Ucrania?",
        uk: "У мене дві доньки й дуже товстий кіт. А ким ти працювала в Україні?",
        suggest: [
          { es: "He trabajado en una farmacia.", uk: "Я працювала в аптеці." },
          { es: "He trabajado veinte años en una farmacia. ¿Y tú?", uk: "Я двадцять років працювала в аптеці. А ти?" },
        ],
      },
      {
        es: "¡Qué interesante! Yo trabajo en un colegio. ¿Y estás buscando trabajo aquí?",
        uk: "Як цікаво! Я працюю в школі. А тут ти шукаєш роботу?",
        suggest: [
          { es: "Sí, estoy buscando trabajo en una farmacia.", uk: "Так, шукаю роботу в аптеці." },
          { es: "Sí, pero ahora estoy aprendiendo español.", uk: "Так, але зараз вчу іспанську." },
        ],
      },
      {
        es: "Pues hablas muy bien, de verdad. ¿Tomamos otro café la semana que viene?",
        uk: "Ти справді дуже добре говориш. Вип’ємо ще кави наступного тижня?",
        suggest: [
          { es: "Sí, me gusta mucho la idea.", uk: "Так, мені дуже подобається ця думка." },
          { es: "¡Claro! ¿Qué día?", uk: "Звісно! У який день?" },
        ],
      },
      {
        es: "¡Genial! Te escribo el lunes. ¡Y no olvides el paraguas!",
        uk: "Чудово! Напишу тобі в понеділок. І не забудь парасольку!",
        suggest: [{ es: "¡Gracias, Lucía! ¡Hasta luego!", uk: "Дякую, Лусіє! До зустрічі!" }],
      },
    ],
  },
};
