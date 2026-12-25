import { type Module, words } from "./types.ts";

export const m2: Module = {
  id: "m2",
  n: 2,
  title: "Побут, магазини і замовлення",
  about: "Покупки, повернення, кафе, банк, документи",
  icon: "🛍️",
  local:
    "Багато невеликих крамниць у Галісії зачиняються на обід, приблизно з 14:00 до 17:00. Плануйте справи на ранок або вечір.",
  words: words("m2", [
    ["¿Cuánto cuesta?", "куа́нто куе́ста", "Скільки коштує?", "💶", 1],
    ["Quería una bolsa", "кері́я у́на бо́льса", "Я хотіла б пакет", "🛍️"],
    ["¿Puedo pagar con tarjeta?", "пуе́до паґа́р кон тархе́та", "Можна заплатити карткою?", "💳", 1],
    ["en efectivo", "ен ефекті́бо", "готівкою", "💵"],
    ["la talla", "ла та́я", "розмір одягу", "📏"],
    ["el probador", "ель пробадо́р", "примірочна", "👗"],
    ["Quería recoger un pedido", "кері́я рекохе́р ун педі́до", "Я хотіла б забрати замовлення", "📦", 1],
    ["el número de pedido", "ель ну́меро де педі́до", "номер замовлення", "🔢"],
    ["Quería devolver esto", "кері́я деболбе́р е́сто", "Я хотіла б це повернути", "↩️", 1],
    ["cambiar", "камбіа́р", "обміняти", "🔄"],
    ["el tique de compra", "ель ті́ке де ко́мпра", "чек", "🧾"],
    ["Un café con leche, por favor", "ун кафе́ кон ле́че, пор фабо́р", "Каву з молоком, будь ласка", "☕"],
    ["La cuenta, por favor", "ла куе́нта, пор фабо́р", "Рахунок, будь ласка", "🍽️", 1],
    ["abrir una cuenta", "абрі́р у́на куе́нта", "відкрити рахунок у банку", "🏦"],
    ["Tengo cita a las diez", "те́нґо сі́та а лас діе́с", "У мене запис на десяту", "🗓️", 1],
    ["pedir cita previa", "педі́р сі́та пре́біа", "записатися на прийом", "📲"],
    ["el pasaporte", "ель пасапо́рте", "паспорт", "🛂"],
    ["una fotocopia", "у́на фотоко́піа", "ксерокопія", "📄"],
    ["¿Dónde firmo?", "до́нде фі́рмо", "Де підписати?", "✍️", 1],
    ["Me han robado el bolso", "ме ан роба́до ель бо́льсо", "У мене вкрали сумку", "👜", 1],
    ["poner una denuncia", "поне́р у́на дену́нсіа", "подати заяву в поліцію", "👮"],
    ["¿Me puede ayudar?", "ме пуе́де аюда́р", "Можете мені допомогти?", "🤝", 1],
  ]),
  ruleTitle: "Що я роблю і як ввічливо просити",
  rule: [
    {
      title: "Дієслова на -ar",
      text: "Забираємо -ar і додаємо закінчення. Найпотрібніші форми: «я» та «Ви».",
      examples: [
        { es: "yo pago, usted paga", uk: "я плачу, Ви платите" },
        { es: "tú pagas, nosotros pagamos", uk: "ти платиш, ми платимо" },
        { es: "¿Necesita una bolsa?", uk: "Вам потрібен пакет?" },
      ],
    },
    {
      title: "Дієслова на -er та -ir",
      text: "Вони схожі між собою. У формі «я» теж -o, далі з’являється -e.",
      examples: [
        { es: "yo vendo, usted vende", uk: "я продаю, Ви продаєте" },
        { es: "yo vivo, usted vive", uk: "я живу, Ви живете" },
        { es: "La tienda abre a las diez.", uk: "Магазин відчиняється о десятій." },
      ],
      tip: "Форма «я» майже завжди закінчується на -o: pago, vendo, vivo.",
    },
    {
      title: "Дві чарівні фрази",
      text: "Щоб просьба звучала м’яко, починайте з «Quería…» (я хотіла б) або «¿Me puede…?» (чи не могли б Ви мені). Далі йде дієслово в початковій формі.",
      examples: [
        { es: "Quería cambiar la talla.", uk: "Я хотіла б обміняти розмір." },
        { es: "¿Me puede ayudar?", uk: "Можете мені допомогти?" },
        { es: "¿Me puede dar el tique?", uk: "Можете дати мені чек?" },
      ],
    },
  ],
  ruleQuestions: [
    {
      prompt: "Yo ___ con tarjeta.",
      sub: "Я плачу карткою.",
      options: ["paga", "pago", "pagar"],
      answer: 1,
      explain: "Форма «я» закінчується на -o: yo pago.",
    },
    {
      prompt: "¿Me ___ ayudar, por favor?",
      sub: "Можете мені допомогти?",
      options: ["puede", "puedo", "quería"],
      answer: 0,
      explain: "Звертаємося на «Ви», тому puede. Puedo означає «я можу».",
    },
    {
      prompt: "Quería ___ este pedido.",
      sub: "Я хотіла б забрати це замовлення.",
      options: ["recojo", "recoge", "recoger"],
      answer: 2,
      explain: "Після quería дієслово стоїть у початковій формі: recoger.",
    },
  ],
  sentences: [
    { uk: "Я хотіла б забрати замовлення.", es: "Quería recoger un pedido.", extra: ["una"], hint: "Quería + дієслово в початковій формі." },
    { uk: "Можна заплатити карткою?", es: "¿Puedo pagar con tarjeta?", extra: ["puede"], hint: "«Чи я можу»: puedo." },
    { uk: "Я хотіла б обміняти розмір.", es: "Quería cambiar la talla.", extra: ["el"], hint: "Talla жіночого роду." },
    { uk: "Можете мені допомогти, будь ласка?", es: "¿Me puede ayudar, por favor?", alt: ["Por favor, ¿me puede ayudar?"], extra: ["puedo"], hint: "«Мені» (me) стоїть на початку." },
    { uk: "У мене запис на десяту.", es: "Tengo cita a las diez.", extra: ["soy"], hint: "Дослівно: «маю запис о десятій»." },
  ],
  reading: {
    title: "Повідомлення про замовлення",
    intro: "Вам прийшло повідомлення з магазину одягу.",
    lines: [
      { es: "Hola, Olena. Su pedido está en la tienda.", uk: "Вітаємо, Олено. Ваше замовлення в магазині." },
      { es: "Puede recoger el paquete de lunes a sábado, de diez a ocho.", uk: "Можете забрати пакунок з понеділка по суботу, з десятої до восьмої." },
      { es: "Necesita su pasaporte y el número de pedido.", uk: "Вам потрібні паспорт і номер замовлення." },
      { es: "Tiene quince días para cambiar o devolver la ropa.", uk: "У вас є п’ятнадцять днів, щоб обміняти або повернути одяг." },
      { es: "Para devolver, traiga el tique de compra. ¡Gracias!", uk: "Для повернення принесіть чек. Дякуємо!" },
    ],
    questions: [
      {
        prompt: "Що треба взяти, щоб забрати замовлення?",
        options: ["Паспорт і номер замовлення", "Готівку", "Фотографію"],
        answer: 0,
        explain: "«Necesita su pasaporte y el número de pedido».",
      },
      {
        prompt: "Коли магазин не видає пакунки?",
        options: ["У понеділок", "У суботу", "У неділю"],
        answer: 2,
        explain: "«De lunes a sábado»: з понеділка по суботу. Неділі немає.",
      },
      {
        prompt: "Скільки днів є на повернення?",
        options: ["П’ять", "П’ятнадцять", "Тридцять"],
        answer: 1,
        explain: "Quince означає п’ятнадцять.",
      },
    ],
  },
  scenario: {
    title: "Забрати й обміняти замовлення",
    partner: "Продавчиня в магазині",
    icon: "👩‍💼",
    setting: "Ви прийшли забрати онлайн-замовлення. Светр виявився малим, тож ви хочете інший розмір.",
    goals: ["Сказати, що хочете забрати замовлення", "Попросити інший розмір", "Запитати про оплату або чек"],
    script: [
      {
        es: "Buenas tardes. ¿Le puedo ayudar?",
        uk: "Добрий день. Можу Вам допомогти?",
        suggest: [
          { es: "Buenas tardes. Quería recoger un pedido.", uk: "Добрий день. Я хотіла б забрати замовлення." },
          { es: "Hola. Tengo un pedido a nombre de Olena.", uk: "Вітаю. У мене замовлення на ім’я Олена." },
        ],
      },
      {
        es: "Muy bien. ¿Me dice el número de pedido, por favor?",
        uk: "Добре. Скажете номер замовлення, будь ласка?",
        suggest: [
          { es: "Sí, es el dos, cinco, ocho.", uk: "Так, це два, п’ять, вісім." },
          { es: "Está aquí, en el móvil.", uk: "Він тут, у телефоні." },
        ],
      },
      {
        es: "Perfecto, aquí tiene: un jersey azul, talla M. ¿Quiere probárselo?",
        uk: "Чудово, ось: синій светр, розмір M. Хочете приміряти?",
        suggest: [
          { es: "Sí. ¿Dónde está el probador?", uk: "Так. Де примірочна?" },
          { es: "Es pequeño. Quería cambiar la talla.", uk: "Він малий. Я хотіла б обміняти розмір." },
        ],
      },
      {
        es: "Tenemos también la talla L. Es el mismo precio. ¿La quiere?",
        uk: "У нас є також розмір L. Ціна така сама. Бажаєте?",
        suggest: [
          { es: "Sí, la talla L, por favor.", uk: "Так, розмір L, будь ласка." },
          { es: "Sí, gracias. ¿Me puede dar el tique?", uk: "Так, дякую. Можете дати мені чек?" },
        ],
      },
      {
        es: "Aquí tiene el jersey y el tique. ¿Necesita una bolsa? Cuesta diez céntimos.",
        uk: "Ось светр і чек. Вам потрібен пакет? Він коштує десять центів.",
        suggest: [
          { es: "Sí, por favor. ¿Puedo pagar con tarjeta?", uk: "Так, будь ласка. Можна карткою?" },
          { es: "No, gracias. Tengo una bolsa.", uk: "Ні, дякую. У мене є пакет." },
        ],
      },
      {
        es: "Muy bien. Pues ya está todo. ¡Gracias y buenas tardes!",
        uk: "Добре. Тоді все готово. Дякую і гарного дня!",
        suggest: [{ es: "Gracias a usted. ¡Hasta luego!", uk: "Дякую Вам. До побачення!" }],
      },
    ],
  },
};
