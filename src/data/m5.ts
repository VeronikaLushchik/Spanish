import { type Module, words } from "./types.ts";

export const m5: Module = {
  id: "m5",
  n: 5,
  title: "Теревені і легкі плітки (Cotilleo)",
  about: "Живі реакції, сусіди, ціни, черги",
  icon: "🤭",
  local:
    "Заходячи в чергу, питають «¿Quién es la última?» (хто остання?). Це найпростіший спосіб почати розмову.",
  words: words("m5", [
    ["¡Qué fuerte!", "ке фуе́рте", "Оце так! Нічого собі!", "😱", 1],
    ["¡No me digas!", "но ме ді́ґас", "Та що ти кажеш!", "😮", 1],
    ["¿En serio?", "ен се́ріо", "Серйозно?", "🤨", 1],
    ["¡Qué pena!", "ке пе́на", "Як шкода!", "😢", 1],
    ["¡Qué bien!", "ке біе́н", "Як добре!", "🎉"],
    ["¡Qué vergüenza!", "ке берґуе́нса", "Який сором!", "🙈"],
    ["¡Menos mal!", "ме́нос маль", "Слава Богу, обійшлося!", "😮‍💨", 1],
    ["Ya lo sé", "я ло се", "Я вже знаю", "👌"],
    ["Dicen que…", "ді́сен ке", "Кажуть, що…", "🗯️", 1],
    ["Creo que sí", "кре́о ке сі", "Думаю, що так", "🙂", 1],
    ["Tiene razón", "тіе́не расо́н", "Ви маєте рацію", "✅", 1],
    ["la vecina", "ла бесі́на", "сусідка", "👩‍🦰"],
    ["el cotilleo", "ель котіє́о", "плітки", "🤫"],
    ["Se han separado", "се ан сепара́до", "Вони розійшлися", "💔"],
    ["la boda", "ла бо́да", "весілля", "💒"],
    ["Todo está muy caro", "то́до еста́ муй ка́ро", "Усе дуже дороге", "📈", 1],
    ["Ha subido el precio", "а субі́до ель пре́сіо", "Ціна зросла", "💸"],
    ["¡Qué cola!", "ке ко́ла", "Ну й черга!", "🧍‍♀️🧍🧍‍♂️"],
    ["¿Quién es la última?", "кіе́н ес ла у́льтіма", "Хто остання в черзі?", "🙋‍♀️", 1],
    ["el ruido", "ель руі́до", "шум", "🔊"],
    ["¿Se ha enterado?", "се а ентера́до", "Ви вже чули?", "👂"],
    ["Entre nosotras", "е́нтре носо́трас", "Між нами", "🤐"],
  ]),
  ruleTitle: "Емоції, думки, «ти» і «Ви»",
  rule: [
    {
      title: "¡Qué + слово!",
      text: "Найшвидший спосіб відреагувати. Після qué ставимо прикметник, прислівник або предмет, без артикля.",
      examples: [
        { es: "¡Qué caro!", uk: "Як дорого!" },
        { es: "¡Qué bonito!", uk: "Як гарно!" },
        { es: "¡Qué pena!", uk: "Як шкода!" },
      ],
    },
    {
      title: "Думаю, що… Кажуть, що…",
      text: "Після creo і dicen завжди йде que. В українській «що» інколи пропускаємо, в іспанській не можна.",
      examples: [
        { es: "Creo que tiene razón.", uk: "Думаю, Ви маєте рацію." },
        { es: "Dicen que va a llover.", uk: "Кажуть, буде дощ." },
        { es: "Creo que no.", uk: "Думаю, що ні." },
      ],
    },
    {
      title: "Tú чи usted",
      text: "Tú кажуть друзям, сусідам свого віку, колегам. Usted кажуть літнім людям, лікарю, клієнтам. З usted дієслово стоїть у тій самій формі, що й для «він / вона».",
      examples: [
        { es: "¿Tú qué crees?", uk: "Ти як думаєш?" },
        { es: "¿Usted qué cree?", uk: "Ви як думаєте?" },
        { es: "Nos podemos tutear.", uk: "Можемо перейти на «ти»." },
      ],
      tip: "Не впевнені? Почніть з usted. Вам самі скажуть: «¡Tutéame!»",
    },
  ],
  ruleQuestions: [
    {
      prompt: "¡___ caro está todo!",
      sub: "Як дорого все!",
      options: ["Que", "Qué", "Creo"],
      answer: 1,
      explain: "В окликах пишемо qué з наголосом: ¡Qué caro!",
    },
    {
      prompt: "Creo ___ la vecina tiene razón.",
      sub: "Думаю, сусідка має рацію.",
      options: ["de", "a", "que"],
      answer: 2,
      explain: "Після creo обов’язково que.",
    },
    {
      prompt: "Говорите з літнім клієнтом. Як запитати?",
      options: ["¿Usted qué cree?", "¿Tú qué crees?"],
      answer: 0,
      explain: "Літнім людям і клієнтам кажемо usted.",
    },
  ],
  sentences: [
    { uk: "Кажуть, що ціна зросла.", es: "Dicen que ha subido el precio.", alt: ["Dicen que el precio ha subido."], extra: ["han"], hint: "Dicen + que + решта речення." },
    { uk: "Думаю, що Ви маєте рацію.", es: "Creo que tiene razón.", extra: ["tienes"], hint: "«Ви»: tiene. «Ти»: tienes." },
    { uk: "Ну й дорога кава!", es: "¡Qué caro está el café!", extra: ["la"], hint: "Café чоловічого роду." },
    { uk: "Хто остання в черзі?", es: "¿Quién es la última?", extra: ["el"], hint: "Дослівно: «хто є остання»." },
    { uk: "Сусідка каже, що тут багато шуму.", es: "La vecina dice que hay mucho ruido.", extra: ["mucha"], hint: "«Є, існує»: hay. Ruido чоловічого роду." },
  ],
  reading: {
    title: "У черзі в пекарні",
    intro: "Ви стоїте в черзі за хлібом. Сусідка Пілар має новини.",
    lines: [
      { who: "Pilar", es: "¡Qué cola! ¿Se ha enterado de lo del cuarto?", uk: "Ну й черга! Ви чули про тих, що на четвертому?" },
      { who: "Olena", es: "No. ¿Qué ha pasado?", uk: "Ні. Що сталося?" },
      { who: "Pilar", es: "Dicen que se han separado. Él vive ahora con su madre.", uk: "Кажуть, вони розійшлися. Він тепер живе з мамою." },
      { who: "Olena", es: "¡No me diga! ¡Qué pena!", uk: "Та що Ви кажете! Як шкода!" },
      { who: "Pilar", es: "Sí. Y el pan ha subido otra vez. ¡Todo está muy caro!", uk: "Так. І хліб знову подорожчав. Усе дуже дороге!" },
      { who: "Olena", es: "Tiene razón. Creo que voy a comprar solo una barra.", uk: "Ви маєте рацію. Мабуть, куплю тільки один батон." },
    ],
    questions: [
      {
        prompt: "Що сталося із сусідами з четвертого?",
        options: ["Вони одружилися", "Вони розійшлися", "Вони переїхали до моря"],
        answer: 1,
        explain: "«Se han separado»: вони розійшлися.",
      },
      {
        prompt: "На що ще скаржиться Пілар?",
        options: ["На шум", "На погоду", "На ціну хліба"],
        answer: 2,
        explain: "«El pan ha subido otra vez»: хліб знову подорожчав.",
      },
      {
        prompt: "Чому Олена каже «No me diga», а не «No me digas»?",
        options: ["Вона звертається на «Ви»", "Вона говорить про минуле", "Вона сердиться"],
        answer: 0,
        explain: "Diga це форма для usted. З подругою кажемо «¡No me digas!».",
      },
    ],
  },
  scenario: {
    title: "Плітки в черзі",
    partner: "Pilar, сусідка",
    icon: "👵",
    setting: "Черга в пекарні довга, а сусідка Пілар дуже говірка. Реагуйте і підтримуйте розмову.",
    goals: ["Здивуватися або поспівчувати", "Висловити свою думку: creo que…", "Поговорити про ціни"],
    script: [
      {
        es: "¡Ay, hola! ¡Qué cola hay hoy! ¿Se ha enterado de lo de la vecina del quinto?",
        uk: "Ой, вітаю! Ну й черга сьогодні! Ви чули про сусідку з п’ятого?",
        suggest: [
          { es: "No. ¿Qué ha pasado?", uk: "Ні. Що сталося?" },
          { es: "¿En serio? ¡Cuente, cuente!", uk: "Серйозно? Розповідайте!" },
        ],
      },
      {
        es: "Pues dicen que se casa otra vez, ¡con setenta años!",
        uk: "Кажуть, вона знову виходить заміж, у сімдесят років!",
        suggest: [
          { es: "¡No me diga! ¡Qué bien!", uk: "Та що Ви кажете! Як добре!" },
          { es: "¡Qué fuerte! ¿Con quién?", uk: "Оце так! З ким?" },
        ],
      },
      {
        es: "Con el panadero, entre nosotras. Van a hacer una boda grande. ¿Usted qué cree?",
        uk: "З пекарем, між нами кажучи. Буде велике весілля. А Ви що думаєте?",
        suggest: [
          { es: "Creo que es muy bonito.", uk: "Думаю, це дуже гарно." },
          { es: "Creo que tienen razón.", uk: "Думаю, вони мають рацію." },
        ],
      },
      {
        es: "Sí, sí. Pero una boda hoy cuesta mucho. ¡Está todo carísimo! ¿Ha visto el precio del aceite?",
        uk: "Так, так. Але весілля нині дорого коштує. Усе страшенно дороге! Ви бачили ціну на олію?",
        suggest: [
          { es: "Sí, todo está muy caro.", uk: "Так, усе дуже дороге." },
          { es: "Tiene razón. ¡Qué caro!", uk: "Ви маєте рацію. Як дорого!" },
        ],
      },
      {
        es: "Y luego está el ruido de las obras. ¿A usted no le molesta?",
        uk: "А ще цей шум від ремонту. Вам не заважає?",
        suggest: [
          { es: "Sí, hay mucho ruido por la mañana.", uk: "Так, вранці дуже шумно." },
          { es: "Un poco. Dicen que van a terminar pronto.", uk: "Трохи. Кажуть, скоро закінчать." },
        ],
      },
      {
        es: "¡Menos mal! Bueno, ya me toca. ¡Hasta luego, guapa, y ni una palabra a nadie!",
        uk: "Слава Богу! Ну, моя черга. До зустрічі, красуне, і нікому ні слова!",
        suggest: [{ es: "¡Claro, entre nosotras! ¡Hasta luego!", uk: "Звісно, між нами! До зустрічі!" }],
      },
    ],
  },
};
