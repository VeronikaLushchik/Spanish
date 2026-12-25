import { lessons, type Module, questions } from "./types.ts";

export const m5: Module = {
  id: "m5",
  n: 5,
  title: "Теревені і легкі плітки (Cotilleo)",
  about: "Живі реакції, сусіди, ціни, черги",
  icon: "🤭",
  local:
    "Заходячи в чергу, питають «¿Quién es la última?» (хто остання?). Це найпростіший спосіб почати розмову.",
  lessons: lessons("m5", [
    {
      title: "Живі реакції",
      goal: "Здивуєтеся, порадієте або поспівчуваєте одним реченням",
      words: [
        ["la pena", "жаль, смуток", "😢"],
        ["fuerte", "сильний", "💪"],
        ["la vergüenza", "сором", "🙈"],
        ["bueno", "добрий, хороший", "👍"],
        ["la sorpresa", "сюрприз", "🎁"],
        ["¿en serio?", "серйозно?", "🤨", "в|серйозно"],
        ["¡menos mal!", "слава Богу, обійшлося!", "😮‍💨", "менше|погано"],
        ["la noticia", "новина", "📰"],
      ],
      rule: {
        title: "¡Qué + слово!",
        text: [
          "Найшвидший спосіб відреагувати: qué і одне слово. Артикль тут не ставимо.",
          "Можна додати решту: ¡Qué caro está el pan! Дослівно: «Який дорогий є хліб!»",
        ],
        pattern: [
          ["як, який", "¡Qué"],
          ["що", "pena!"],
        ],
        forms: [["вона", "buena", "добра, хороша"]],
        examples: [
          ["¡Qué bien!", "Як добре!"],
          ["¡Qué pena!", "Як шкода!"],
          ["¡Qué fuerte!", "Оце так! (дослівно: як сильно)"],
          ["¡Menos mal! El médico es muy bueno.", "Слава Богу! Лікар дуже добрий."],
          ["¡Qué frío hace hoy!", "Як холодно сьогодні!"],
        ],
        tip: "Навіть якщо зрозуміли не все, ¡Qué fuerte! і ¿En serio? підтримають будь-яку розмову.",
      },
      checks: [
        ["¡___ pena!", "Як шкода!", "Qué|Cómo|Muy", "Для емоцій завжди qué."],
        ["Сусідка каже, що знайшла роботу. Що відповісте?", "", "¡Qué bien!|¡Qué pena!|¡Qué vergüenza!", "Це добра новина: ¡Qué bien!"],
      ],
      sentences: [
        ["Як шкода!", "¡Qué pena!", "Лише два слова.", "la"],
        ["Який гарний сюрприз!", "¡Qué buena sorpresa!", "Sorpresa жіночого роду: buena.", "bueno"],
        ["Як холодно сьогодні!", "¡Qué frío hace hoy!", "який + холод + робить + сьогодні.", "es", "¡Qué frío hoy hace!"],
        ["Який дорогий хліб!", "¡Qué caro está el pan!", "який + дорогий + є + що.", "cara"],
        ["Серйозно? Оце так!", "¿En serio? ¡Qué fuerte!", "Дві короткі реакції поспіль.", "bien"],
        ["Це дуже добра новина.", "Es una noticia muy buena.", "Noticia жіночого роду.", "bueno", "Es una muy buena noticia."],
      ],
    },
    {
      title: "Думаю, що… Кажуть, що…",
      goal: "Висловите свою думку і перекажете, що чули",
      words: [
        ["creo", "я думаю, вважаю", "💭"],
        ["dicen", "кажуть", "🗯️"],
        ["que", "що (між частинами речення)", "🔗", "", "Без рисочки. А в запитаннях і вигуках пишемо qué."],
        ["la razón", "рація, правда", "✅"],
        ["la verdad", "правда", "💎"],
        ["claro", "звісно", "👌"],
        ["cerrar", "зачинити, закрити", "🔒"],
        ["quizás", "можливо", "🤷‍♀️"],
      ],
      rule: {
        title: "Дві частини і міст que",
        text: [
          "Спершу кажемо creo («думаю») або dicen («кажуть»), потім que, а далі звичайне речення.",
          "Українською «що» можна пропустити. Іспанською que обов’язкове.",
        ],
        pattern: [
          ["кажуть", "Dicen"],
          ["що", "que"],
          ["звичайне речення", "va a llover"],
        ],
        forms: [
          ["ти", "crees", "ти думаєш"],
          ["він, вона, Ви", "cree", "думає; Ви думаєте"],
          ["він, вона, Ви", "dice", "каже; Ви кажете"],
        ],
        examples: [
          ["Creo que sí.", "Думаю, що так."],
          ["Creo que no.", "Думаю, що ні."],
          ["Creo que tiene razón.", "Думаю, Ви маєте рацію."],
          ["Dicen que va a llover.", "Кажуть, буде дощ."],
          ["Quizás tiene razón.", "Можливо, Ви маєте рацію."],
        ],
      },
      checks: [
        ["Creo ___ sí.", "Думаю, що так.", "que|qué|de", "Міст між частинами: que без рисочки."],
        ["___ que va a llover.", "Кажуть, буде дощ.", "Dicen|Creo|Dice", "«Вони кажуть»: dicen."],
        ["Usted ___ razón.", "Ви маєте рацію.", "tiene|es|está", "Рацію «мають»: tiene razón."],
      ],
      sentences: [
        ["Думаю, що так.", "Creo que sí.", "думаю + що + так.", "no"],
        ["Кажуть, завтра буде дощ.", "Dicen que mañana va a llover.", "кажуть + що + речення.", "creo", "Dicen que va a llover mañana."],
        ["Думаю, Ви маєте рацію.", "Creo que tiene razón.", "«Ви маєте»: tiene.", "tienes"],
        ["Кармен каже, що це правда.", "Carmen dice que es verdad.", "«Вона каже»: dice.", "dicen"],
        ["Кажуть, магазин закриється.", "Dicen que la tienda va a cerrar.", "іде + a + закрити.", "cierra", "Dicen que va a cerrar la tienda."],
        ["Звісно, це дуже дорого.", "Claro, es muy caro.", "Claro на початку.", "está"],
      ],
    },
    {
      title: "«Ти» чи «Ви»",
      goal: "Оберете правильне звертання до друга, сусіда чи клієнта",
      words: [
        ["la señora", "пані", "👵"],
        ["el señor", "пан", "👴"],
        ["el amigo", "друг", "🧑‍🤝‍🧑"],
        ["el vecino", "сусід", "🙋‍♂️"],
        ["mayor", "літній, старший", "🧓"],
        ["joven", "молодий, молода", "🧑"],
        ["siempre", "завжди", "♾️"],
        ["la persona", "людина, особа", "👤"],
      ],
      rule: {
        title: "Одне запитання, дві форми",
        text: [
          "Tú: друзі, діти, колеги, сусіди вашого віку. Usted: літні люди, лікар, клієнти, незнайомі.",
          "Дієслово для tú зазвичай має -s наприкінці. Для usted цього -s немає.",
        ],
        pattern: [
          ["до друга", "¿Tú qué crees?"],
          ["до клієнта", "¿Usted qué cree?"],
        ],
        forms: [
          ["ти", "puedes", "ти можеш"],
          ["вони", "vecinos", "сусіди"],
          ["de + el разом", "del", "з, від (de + el)"],
        ],
        examples: [
          ["¿Cómo estás?", "Як ти?"],
          ["¿Cómo está usted?", "Як Ви?"],
          ["¿Tienes hijos?", "Ти маєш дітей?"],
          ["¿Tiene hijos, señora?", "Ви маєте дітей, пані?"],
          ["Es una persona joven.", "Це молода людина."],
        ],
        tip: "Не впевнені? Починайте з usted. Іспанці самі запропонують перейти на «ти».",
      },
      checks: [
        ["Говорите з літнім клієнтом. Як запитаєте?", "", "¿Cómo está usted?|¿Cómo estás?", "Клієнтам і літнім людям кажемо usted."],
        ["Говорите з подругою. Як запитаєте?", "", "¿Tú qué crees?|¿Usted qué cree?", "З подругою на «ти»: crees."],
        ["¿___ ayudar, señor?", "Можете допомогти, пане?", "Puede|Puedes", "Пану кажемо «Ви»: puede, без -s."],
      ],
      sentences: [
        ["Як Ви, пані?", "¿Cómo está, señora?", "«Ви»: está.", "estás", "Señora, ¿cómo está?"],
        ["Ти що думаєш?", "¿Tú qué crees?", "«Ти»: crees.", "cree", "¿Qué crees tú?"],
        ["А Ви що думаєте?", "¿Y usted qué cree?", "«Ви»: cree.", "crees", "¿Y qué cree usted?"],
        ["Мій сусід дуже літній.", "Mi vecino es muy mayor.", "Після mi артикль не потрібен.", "está"],
        ["Можеш мені допомогти, друже?", "¿Me puedes ayudar, amigo?", "«Ти»: puedes.", "puede", "Amigo, ¿me puedes ayudar?"],
        ["Сусіди завжди вдома.", "Los vecinos están siempre en casa.", "«Вони є»: están.", "son", "Los vecinos siempre están en casa."],
      ],
    },
    {
      title: "Новини про сусідів",
      goal: "Підтримаєте легку розмову про новини",
      words: [
        ["¡no me digas!", "та що ти кажеш!", "😮", "не|мені|кажи"],
        ["¿qué ha pasado?", "що сталося?", "❓", "що|є|сталося"],
        ["la boda", "весілля", "💒"],
        ["separado", "розійшлися (після se han)", "💔"],
        ["el ruido", "шум", "🔊"],
        ["hacen", "роблять", "🔨"],
        ["otra vez", "знову", "🔁", "інший|раз"],
        ["entre nosotras", "між нами (жінками)", "🤫", "між|нами"],
      ],
      rule: {
        title: "Переказуємо новину",
        text: [
          "З’єднуємо те, що вже знаємо: dicen que + минуле. Dicen que se han separado: «кажуть, вони розійшлися».",
          "¡No me digas! кажемо на «ти». Якщо співрозмовник на «Ви», міняємо на ¡No me diga!",
        ],
        pattern: [
          ["кажуть, що", "Dicen que"],
          ["вони", "se han"],
          ["розійшлися", "separado"],
        ],
        forms: [["Ви", "diga", "кажіть"]],
        examples: [
          ["¿Qué ha pasado?", "Що сталося?"],
          ["Dicen que se han separado.", "Кажуть, вони розійшлися."],
          ["¡No me diga! ¡Qué pena!", "Та що Ви кажете! Як шкода!"],
          ["Los vecinos hacen mucho ruido.", "Сусіди сильно шумлять."],
        ],
        tip: "Entre nosotras: «між нами». Так іспанки починають найцікавіше.",
      },
      checks: [
        ["Літня сусідка розповідає новину. Що скажете?", "", "¡No me diga!|¡No me digas!", "На «Ви»: diga, без -s."],
        ["Dicen que se ___ separado.", "Кажуть, вони розійшлися.", "han|ha|he", "«Вони»: han."],
      ],
      sentences: [
        ["Що сталося?", "¿Qué ha pasado?", "Готова фраза з трьох слів.", "han"],
        ["Кажуть, вони розійшлися.", "Dicen que se han separado.", "«Вони»: han.", "ha"],
        ["Завтра весілля.", "Mañana hay una boda.", "«Є, відбувається»: hay.", "un", "Hay una boda mañana."],
        ["Сусіди знову сильно шумлять.", "Los vecinos hacen mucho ruido otra vez.", "роблять + багато + шуму + знову.", "muy", "Los vecinos hacen otra vez mucho ruido.", "Otra vez los vecinos hacen mucho ruido."],
        ["Між нами, це неправда.", "Entre nosotras, no es verdad.", "«Не є правда».", "sí", "No es verdad, entre nosotras."],
        ["Та що ти кажеш! Як добре!", "¡No me digas! ¡Qué bien!", "На «ти»: digas.", "diga"],
      ],
    },
    {
      title: "Ціни і черги",
      goal: "Станете в чергу і поскаржитеся на ціни",
      words: [
        ["la cola", "черга", "🧍‍♀️🧍"],
        ["la última", "остання", "🙋‍♀️"],
        ["subir", "підійматися, дорожчати", "📈"],
        ["subido", "подорожчав (після ha)", "💸"],
        ["el precio", "ціна", "🏷️"],
        ["demasiado", "занадто", "😖"],
        ["el aceite", "олія", "🫒"],
        ["la panadería", "пекарня", "🥖"],
      ],
      rule: {
        title: "Багато: чотири форми",
        text: [
          "Перед предметом «багато» підлаштовується: mucho ruido, mucha cola, muchos días, muchas horas.",
          "А перед ознакою завжди muy: muy caro, muy cara.",
        ],
        pattern: [
          ["є", "Hay"],
          ["багато", "mucha"],
          ["чого", "cola"],
        ],
        forms: [
          ["вона", "mucha", "багато"],
          ["вони (він)", "muchos", "багато"],
        ],
        examples: [
          ["¡Qué cola!", "Ну й черга!"],
          ["¿Quién es la última?", "Хто остання?"],
          ["Ha subido el precio del aceite.", "Ціна на олію зросла."],
          ["Voy a la panadería.", "Я йду до пекарні."],
          ["Todo está demasiado caro.", "Усе занадто дороге."],
        ],
      },
      checks: [
        ["Hay ___ cola.", "Велика черга.", "mucha|mucho|muy", "Cola жіночого роду: mucha."],
        ["Todo está ___ caro.", "Усе дуже дороге.", "muy|mucho|mucha", "Перед ознакою: muy."],
      ],
      sentences: [
        ["Хто остання?", "¿Quién es la última?", "хто + є + остання.", "el"],
        ["Усе дуже дороге.", "Todo está muy caro.", "Перед ознакою: muy.", "mucho"],
        ["Хліб знову подорожчав.", "El pan ha subido otra vez.", "«Він»: ha.", "he", "Ha subido otra vez el pan.", "Otra vez ha subido el pan."],
        ["Сьогодні велика черга.", "Hoy hay mucha cola.", "сьогодні + є + багато + черги.", "mucho", "Hay mucha cola hoy."],
        ["Кажуть, олія подорожчає.", "Dicen que va a subir el aceite.", "кажуть + що + іде a дорожчати.", "subido", "Dicen que el aceite va a subir."],
        ["Олія занадто дорога.", "El aceite es demasiado caro.", "Aceite чоловічого роду.", "cara"],
      ],
    },
  ]),
  reading: {
    title: "У черзі в пекарні",
    intro: "Ви стоїте в черзі за хлібом. Сусідка Пілар має новини.",
    lines: [
      { who: "Pilar", es: "¡Qué cola! ¿Es usted la última?", uk: "Ну й черга! Ви остання?" },
      { who: "Olena", es: "Sí, señora. ¿Cómo está?", uk: "Так, пані. Як Ви?" },
      { who: "Pilar", es: "Bien. Entre nosotras, dicen que los vecinos del segundo se han separado.", uk: "Добре. Між нами, кажуть, сусіди з другого розійшлися." },
      { who: "Olena", es: "¡No me diga! ¡Qué pena!", uk: "Та що Ви кажете! Як шкода!" },
      { who: "Pilar", es: "Sí. Y el pan ha subido otra vez. ¡Todo está muy caro!", uk: "Так. І хліб знову подорожчав. Усе дуже дороге!" },
      { who: "Olena", es: "Tiene razón. Creo que hoy no compro aceite.", uk: "Ви маєте рацію. Думаю, сьогодні я не купую олію." },
    ],
    questions: questions([
      ["Що сталося із сусідами з другого поверху?", "", "Вони розійшлися|У них весілля|Вони шумлять", "«Se han separado»: вони розійшлися."],
      ["На що ще скаржиться Пілар?", "", "На ціну хліба|На шум|На погоду", "«El pan ha subido otra vez»: хліб знову подорожчав."],
      ["Чому Олена каже «No me diga», а не «No me digas»?", "", "Вона звертається на «Ви»|Вона говорить про минуле|Вона сердиться", "Diga це форма для usted. З подругою кажемо «¡No me digas!»."],
    ]),
  },
  scenario: {
    title: "Плітки в черзі",
    partner: "Pilar, сусідка",
    icon: "👵",
    setting: "Черга в пекарні довга, а сусідка Пілар дуже говірка. Реагуйте і підтримуйте розмову.",
    goals: ["Здивуватися або поспівчувати", "Висловити свою думку: creo que…", "Поговорити про ціни"],
    script: [
      {
        es: "¡Hola! ¡Qué cola hay hoy! Tengo una noticia de la vecina del segundo.",
        uk: "Вітаю! Ну й черга сьогодні! У мене новина про сусідку з другого.",
        suggest: [
          { es: "¿En serio? ¿Qué ha pasado?", uk: "Серйозно? Що сталося?" },
          { es: "¡No me diga! ¿Es una noticia buena?", uk: "Та що Ви кажете! Це добра новина?" },
        ],
      },
      {
        es: "Dicen que va a tener una boda. ¡Y es muy mayor!",
        uk: "Кажуть, у неї буде весілля. А вона дуже літня!",
        suggest: [
          { es: "¡No me diga! ¡Qué bien!", uk: "Та що Ви кажете! Як добре!" },
          { es: "¡Qué fuerte! ¿Con quién?", uk: "Оце так! З ким?" },
        ],
      },
      {
        es: "Con un señor de la panadería, entre nosotras. ¿Usted qué cree?",
        uk: "З паном із пекарні, між нами. А Ви що думаєте?",
        suggest: [
          { es: "Creo que es muy bonito.", uk: "Думаю, це дуже гарно." },
          { es: "Creo que es una buena sorpresa.", uk: "Думаю, це гарний сюрприз." },
        ],
      },
      {
        es: "Sí, claro. Pero una boda cuesta mucho. ¡Todo está muy caro! Y el aceite ha subido otra vez.",
        uk: "Так, звісно. Але весілля дорого коштує. Усе дуже дороге! І олія знову подорожчала.",
        suggest: [
          { es: "Tiene razón. ¡Qué caro!", uk: "Ви маєте рацію. Як дорого!" },
          { es: "Sí, el pan también ha subido.", uk: "Так, хліб також подорожчав." },
        ],
      },
      {
        es: "¿Y los vecinos? Hacen mucho ruido por la mañana, ¿verdad?",
        uk: "А сусіди? Сильно шумлять уранці, правда?",
        suggest: [
          { es: "Sí, siempre hacen mucho ruido.", uk: "Так, завжди сильно шумлять." },
          { es: "Creo que no. Están siempre en el trabajo.", uk: "Думаю, ні. Вони завжди на роботі." },
        ],
      },
      {
        es: "¡Menos mal! Ahora voy yo. ¡Hasta luego, y muchas gracias!",
        uk: "Слава Богу! Тепер моя черга. До зустрічі, і дуже дякую!",
        suggest: [{ es: "¡Hasta luego, señora Pilar!", uk: "До зустрічі, пані Пілар!" }],
      },
    ],
  },
};
