/**
 * Portfolio kontenti. Matn, narx, natija va rasmlarni shu fayldan o'zgartiring.
 *
 * projects[].metric — raqamli ko'rsatkich. Bo'sh yoki "[RAQAM]" bo'lsa saytda chiqmaydi.
 *   To'ldirish: "kuniga 40 ta buyurtma" kabi matn, [RAQAM] so'zini olib tashlang.
 * projects[].gallery — demo skrinshotlari. Bo'sh bo'lsa galereya chiqmaydi.
 *   "/projects/mini-1.jpg" yoki Google Drive ulashish havolasi.
 * services[].price — faqat qiymat, masalan "5 mln". Bo'sh yoki "[NARX]" bo'lsa
 *   kartada narx chiqmaydi; "Narx loyihaga qarab..." xizmatlar ro'yxati ostida bir marta.
 *   To'ldirilsa kartada "Narx: 5 mln dan".
 * projects[].status — "demo" yoki "live". Badge matni shu yerdan chiqadi.
 */

export type Locale = "uz" | "ru";

export type PortfolioLink = {
  label: string;
  href: string;
  /** Birinchi ochilish sekin bo'lishi mumkin (uyqudagi server). */
  slow?: boolean;
  /** Asosiy tugma. Saytdagi demo shu bo'ladi. */
  primary?: boolean;
};

export type ProjectRole = {
  title: string;
  detail: string;
};

export type ServiceView = {
  title: string;
  detail: string;
  price: string;
};

export type ProjectView = {
  id: string;
  title: string;
  summary: string;
  result: string;
  metric: string;
  tags: string[];
  image: string;
  video: string;
  gallery: string[];
  links: PortfolioLink[];
  roles: readonly ProjectRole[];
  featured: boolean;
  status: "demo" | "live";
  closed?: boolean;
};

const servicePrices = ["[NARX]", "[NARX]", "[NARX]"];

const projectFacts = [
  {
    id: "briket",
    tags: ["Node.js", "Express", "PostgreSQL", "React", "Telegram Mini App"],
    image: "/projects/briket-erp.jpg",
    video: "",
    gallery: [] as string[],
    metric: "[RAQAM]",
    status: "live" as const,
    featured: true,
    links: [
      { href: "/demo/briket-erp", primary: true },
      { href: "/demo/briket-mini-app", primary: true },
      { href: "https://briket-erp.onrender.com", slow: true },
      { href: "https://briket-erp.onrender.com/mijoz", slow: true },
    ],
  },
  {
    id: "konkurs-bot",
    tags: ["Python", "aiogram 3", "FastAPI", "PostgreSQL (Neon)"],
    image: "/projects/konkurs-bot.jpg",
    video: "",
    gallery: [] as string[],
    metric: "[RAQAM]",
    status: "live" as const,
    links: [
      { href: "/demo/konkurs-bot", primary: true },
      { href: "https://t.me/konkursga_qoshil_bot" },
    ],
  },
  {
    id: "soyabon",
    tags: ["React", "TypeScript", "Vite", "PostgreSQL", "PWA"],
    image: "/projects/kafe.jpg",
    video: "",
    gallery: [] as string[],
    metric: "[RAQAM]",
    status: "demo" as const,
    links: [{ href: "https://prism-cap-harbor-gem.grok.me", primary: true }],
  },
  {
    id: "sport-pit",
    tags: ["Node.js", "PostgreSQL (Neon)", "Bot API", "Telegram Mini App"],
    image: "/projects/sport-pit.svg",
    video: "",
    gallery: [] as string[],
    metric: "[RAQAM]",
    status: "demo" as const,
    links: [{ href: "https://proteino-demo.onrender.com", slow: true }],
  },
  {
    id: "dars-jurnali",
    tags: ["React", "TypeScript", "Vite", "PostgreSQL (Neon)", "Cloudflare Workers"],
    image: "/projects/dars-jurnali.svg",
    video: "",
    gallery: [] as string[],
    metric: "[RAQAM]",
    status: "live" as const,
    links: [{ href: "https://studymore.blackdiamond-biznes.workers.dev/" }],
  },
];

const messages = {
  uz: {
    role: "Full-stack dasturchi",
    slogan: "Muammoni tinglab, yechimni taklif qilaman va uni ishlaydigan tizimga aylantiraman.",
    rotating: ["Telegram botlar", "ERP tizimlar", "Mini App'lar"],
    profileAlt: "Adham Hoshimov",
    seo: {
      title: "Adham Hoshimov — full-stack dasturchi",
      description:
        "Kichik biznes uchun Telegram bot, Mini App va ichki boshqaruv tizimi. 4 ta tizim hozir ishlatilmoqda.",
    },
    telegramLabel: "Telegram'da yozish",
    aboutTitle: "Biznes uchun bot, Mini App va ERP yaratuvchi dasturchi",
    aboutLead:
      "Hozir 4 ta tizim real biznesda ishlatilmoqda: Briket boshqaruvi, mijoz buyurtma sahifasi, savdo agenti Mini App va Telegram konkurs boti. Najot Ta'lim va Mohirdev'da full-stack dasturlashni tamomlaganman.",
    aboutLeadLink: "4 ta tizim",
    aboutPoints: [
      {
        title: "Egasi",
        detail: "Briketda ombor, buyurtma, to'lov va jo'natma bitta paneldan ko'rinadi.",
      },
      {
        title: "Agent va mijoz",
        detail: "Savdo agenti Telegramda ishlaydi. Mijoz katalog sahifasidan buyurtma yuboradi.",
      },
      {
        title: "Kanal",
        detail: "Konkurs boti haqiqiy Telegram kanalida takliflarni sanaydi.",
      },
    ],
    aboutClose: "Kafe va Sport Pit namunadir. Haqiqiy biznes ulardan foydalanmaydi.",
    ageLabel: "yosh",
    aboutKicker: "Haqimda",
    summaryLabel: "Xulosa",
    nav: [
      { id: "haqimda", label: "Haqimda" },
      { id: "xizmatlar", label: "Xizmatlar" },
      { id: "loyihalar", label: "Loyihalar" },
      { id: "aloqa", label: "Aloqa" },
    ],
    servicesKicker: "Xizmatlar",
    servicesTitle: "Xizmatlar",
    services: [
      {
        title: "Telegram bot",
        detail: "Konkurs, taklif, buyurtma va xabar yuborish botlari.",
      },
      {
        title: "Telegram Mini App",
        detail:
          "Telegram ichidagi ilova: katalog, buyurtma va savdo agenti paneli. Kafe uchun stol QR ham shu yerga kiradi.",
      },
      {
        title: "Ichki boshqaruv tizimi",
        detail: "Ombor, buyurtma, to'lov va jo'natma. Kichik biznes uchun ERP.",
      },
    ],
    demoBadge: "Demo loyiha",
    liveBadge: "Ishlab turibdi",
    priceAsk: "Narx loyihaga qarab, Telegramda so'rang",
    formatPrice: (value: string) => `Narx: ${value} dan`,
    processKicker: "Qanday ishlayman",
    processTitle: "Qanday ishlayman",
    steps: [
      {
        title: "Suhbat va muammoni o'rganish",
        detail: "Biznes qanday ishlashini va qayeri qiyinligini birga aniqlaymiz.",
      },
      {
        title: "Demo ko'rsatish",
        detail: "Asosiy oqimni ishlaydigan demo ko'rinishida ko'rsataman.",
      },
      {
        title: "Ishga tushirish",
        detail: "Tizimni serverga chiqarib, ishlatishga topshiraman.",
      },
      {
        title: "Qo'llab-quvvatlash",
        detail: "Ishga tushgach savol va tuzatishlarda yordam beraman.",
      },
    ],
    projectsKicker: "Loyihalar",
    projectsTitle: "Loyihalar",
    projectsButton: "Loyihalarni ko'rish",
    resultLabel: "Natija",
    sampleLabel: "Namuna",
    slowNote: "Birinchi ochilish sekinroq bo'lishi mumkin — server uxlab qolgan bo'ladi.",
    closedLabel: "Yopiq loyiha",
    videoLabel: "Videoni ko'rish",
    projects: [
      {
        title: "Briket — ishlab chiqarish va yetkazish",
        summary:
          "Ko'mir briketi biznesi uchun ishlab turgan tizim. Xom ashyo, qadoqlash, mijoz, buyurtma, to'lov va jo'natma shu yerda. Egasi, savdo agenti va mijoz bir tizimning uch tomoni.",
        result: "Egasi, agent va mijozning ishi bitta tizimda tutashadi.",
        roles: [
          {
            title: "Egasi",
            detail: "Ombor, partiya, buyurtma, to'lov va jo'natmani paneldan ko'radi.",
          },
          {
            title: "Agent",
            detail: "Buyurtma va qarzni Telegram Mini App ichida yuritadi.",
          },
          {
            title: "Mijoz",
            detail: "Katalogdan miqdor tanlab buyurtma yuboradi.",
          },
        ],
        linkLabels: ["Egasi demosi", "Agent demosi", "Jonli tizim", "Mijoz sahifasi"],
      },
      {
        title: "Telegram konkurs bot",
        summary:
          "Yopiq Telegram kanal uchun taklif boti. Har bir odamga shaxsiy havola beradi. Konkurs va vebinar rejimlari, admin Mini App va CSV eksport bor. Haqiqiy kanalda ishlatilmoqda.",
        result: "Kanal takliflarni shu bot orqali sanaydi. Admin reyting va CSV ni o'zidan oladi.",
        roles: [],
        linkLabels: ["Saytdagi demo", "Botni ochish"],
      },
      {
        title: "Kafe/restoran tizimi",
        summary:
          "Kafe uchun to'liq namuna. Stoldagi QR, onlayn buyurtma, ofitsiant, oshxona, kassir, admin va egasi panellari, stollar xaritasi va kunni yopish hisoboti. Telefonga ilova sifatida o'rnatiladi (PWA).",
        result:
          "QR buyurtmadan kunni yopish hisobotigacha bo'lgan yo'l ochiladi. Haqiqiy kafe ishlatmaydi.",
        roles: [],
        linkLabels: ["Demoni ochish"],
      },
      {
        title: "Sport Pit — sport ozuqalari do'koni",
        summary:
          "Sport ozuqalari do'konining namunasi: sayt va Telegram Mini App. Katalog, chegirma, savat, 7 ta filial, buyurtma filial guruhiga tushadi. Egasi, filial admini va xodim rollari, bonus ballar, UZ/RU admin.",
        result:
          "52 ta sinov mahsuloti bilan katalogdan filial guruhidagi buyurtmagacha yo'l ochiladi. Haqiqiy do'kon ishlatmaydi.",
        roles: [],
        linkLabels: ["Demoni ochish"],
      },
      {
        title: "Dars Jurnali — o'quv markazi tizimi",
        summary:
          "O'qituvchi va o'quv markazlari uchun dars jurnali. Guruhlar, o'quvchilar, haftalik jadval (oflayn, onlayn yoki aralash), tezkor davomat (keldi, kelmadi, sababli), oylik to'lov va qarzdorlik, e'lonlar, uy vazifasi va hisobotlar bitta tizimda. O'quvchi portali guruh kodi va PIN orqali ochiladi: dars materiallari, jadval, vazifa topshirish, o'sish ko'rsatkichlari va to'lov holati. Kirish Google yoki email/parol bilan, 14 kunlik bepul sinov. Interfeys o'zbek, rus va ingliz tillarida, kunduzgi va tungi ko'rinish bor.",
        result:
          "jonli tizim: o'qituvchi paneli va o'quvchi portali Cloudflare Workers'da ishlaydi, ma'lumotlar Neon Postgres'da saqlanadi",
        roles: [],
        linkLabels: ["Jonli tizim"],
      },
    ],
    ticker: "Telegram botlar  •  Mini App  •  Ichki boshqaruv tizimlari  •  ",
    contactKicker: "Aloqa",
    contactTitle:
      "Biznes jarayonlaringizni tartibga solish va raqamlashtirishni boshlaymizmi? Menga Telegram'da yozing.",
    contactText:
      "Sizning biznesingiz uchun moslashtirilgan Telegram Mini App yoki ERP tizim qurishni muhokama qilamiz.",
    footerTelegram: "Telegram",
    skip: "Asosiy bo'limga o'tish",
    langLabel: "Til",
    themeLabel: "Ko'rinish",
    themeToLight: "Kunduzgi ko'rinish",
    themeToDark: "Tungi ko'rinish",
    menuOpen: "Menyuni ochish",
    menuClose: "Menyuni yopish",
    sectionsLabel: "Bo'limlar",
    mobileMenu: "Mobil menyu",
  },
  ru: {
    role: "Full-stack разработчик",
    slogan: "Выслушиваю задачу, предлагаю решение и превращаю его в рабочую систему.",
    rotating: ["Telegram-боты", "ERP-системы", "Mini App"],
    profileAlt: "Adham Hoshimov",
    seo: {
      title: "Adham Hoshimov — full-stack разработчик",
      description:
        "Telegram-бот, Mini App и внутренняя система для небольшого бизнеса. 4 системы сейчас в работе.",
    },
    telegramLabel: "Написать в Telegram",
    aboutTitle: "Разработчик ботов, Mini App и ERP для бизнеса",
    aboutLead:
      "Сейчас 4 системы используются в реальном бизнесе: управление Briket, страница заказа, Mini App агента и бот конкурса. Курсы full-stack я закончил в Najot Ta'lim и Mohirdev.",
    aboutLeadLink: "4 системы",
    aboutPoints: [
      {
        title: "Владелец",
        detail: "В Briket склад, заказы, оплаты и отгрузки видны с одной панели.",
      },
      {
        title: "Агент и клиент",
        detail: "Агент работает в Telegram. Клиент отправляет заказ со страницы каталога.",
      },
      {
        title: "Канал",
        detail: "Бот конкурса считает приглашения в реальном Telegram-канале.",
      },
    ],
    aboutClose: "Кафе и Sport Pit — образцы. Настоящий бизнес ими не пользуется.",
    ageLabel: "лет",
    aboutKicker: "Обо мне",
    summaryLabel: "Итог",
    nav: [
      { id: "haqimda", label: "Обо мне" },
      { id: "xizmatlar", label: "Услуги" },
      { id: "loyihalar", label: "Проекты" },
      { id: "aloqa", label: "Контакты" },
    ],
    servicesKicker: "Услуги",
    servicesTitle: "Услуги",
    services: [
      {
        title: "Telegram-бот",
        detail: "Боты для конкурсов, приглашений, заказов и рассылок.",
      },
      {
        title: "Telegram Mini App",
        detail:
          "Приложение внутри Telegram: каталог, заказ и панель торгового агента. QR на столе кафе тоже сюда.",
      },
      {
        title: "Внутренняя система",
        detail: "Склад, заказы, оплаты и отгрузки. ERP для небольшого бизнеса.",
      },
    ],
    demoBadge: "Демо-проект",
    liveBadge: "Работает",
    priceAsk: "Цена зависит от проекта — напишите в Telegram",
    formatPrice: (value: string) => `Цена: от ${value}`,
    processKicker: "Как я работаю",
    processTitle: "Как я работаю",
    steps: [
      {
        title: "Разговор и разбор задачи",
        detail: "Вместе выясняем, как устроен бизнес и где узкие места.",
      },
      {
        title: "Показ демо",
        detail: "Показываю основной сценарий в рабочем демо.",
      },
      {
        title: "Запуск",
        detail: "Выкладываю систему на сервер и передаю в работу.",
      },
      {
        title: "Поддержка",
        detail: "После запуска помогаю с вопросами и правками.",
      },
    ],
    projectsKicker: "Проекты",
    projectsTitle: "Проекты",
    projectsButton: "Смотреть проекты",
    resultLabel: "Результат",
    sampleLabel: "Образец",
    slowNote: "Первое открытие может быть медленнее — сервер мог уснуть.",
    closedLabel: "Закрытый проект",
    videoLabel: "Смотреть видео",
    projects: [
      {
        title: "Briket — производство и доставка",
        summary:
          "Рабочая система для бизнеса угольного брикета. Сырьё, фасовка, клиенты, заказы, оплаты и отгрузки. Владелец, торговый агент и клиент — три стороны одной системы.",
        result: "Работа владельца, агента и клиента сходится в одной системе.",
        roles: [
          {
            title: "Владелец",
            detail: "Смотрит склад, партии, заказы, оплаты и отгрузки с панели.",
          },
          {
            title: "Агент",
            detail: "Ведёт заказы и долги внутри Telegram Mini App.",
          },
          {
            title: "Клиент",
            detail: "Выбирает количество в каталоге и отправляет заказ.",
          },
        ],
        linkLabels: ["Демо владельца", "Демо агента", "Живая система", "Страница клиента"],
      },
      {
        title: "Telegram-бот конкурса",
        summary:
          "Бот приглашений для закрытого Telegram-канала. Даёт каждому личную ссылку. Есть режимы конкурса и вебинара, админ Mini App и экспорт CSV. Используется в реальном канале.",
        result: "Канал считает приглашения через этот бот. Администратор берёт рейтинг и CSV из него.",
        roles: [],
        linkLabels: ["Демо на сайте", "Открыть бота"],
      },
      {
        title: "Система для кафе и ресторана",
        summary:
          "Полный образец для кафе. QR на столе, онлайн-заказы, панели официанта, кухни, кассира, администратора и владельца, карта столов и отчёт закрытия дня. Ставится на телефон как приложение (PWA).",
        result: "Открыт путь от заказа по QR до отчёта закрытия дня. Настоящее кафе этим не пользуется.",
        roles: [],
        linkLabels: ["Открыть демо"],
      },
      {
        title: "Sport Pit — магазин спортивного питания",
        summary:
          "Образец магазина спортивного питания: сайт и Telegram Mini App. Каталог, скидки, корзина, 7 филиалов, заказ падает в группу филиала. Роли владельца, админа филиала и сотрудника, бонусы, админ-панель UZ/RU.",
        result:
          "На 52 тестовых товарах открыт путь от каталога до заказа в группе филиала. Настоящий магазин этим не пользуется.",
        roles: [],
        linkLabels: ["Открыть демо"],
      },
      {
        title: "Dars Jurnali — система для учебного центра",
        summary:
          "Журнал занятий для преподавателей и учебных центров. Группы, ученики, недельное расписание (офлайн, онлайн или смешанный формат), быстрая посещаемость (был, не был, по причине), ежемесячные оплаты и задолженность, объявления, домашние задания и отчёты — в одной системе. Портал ученика открывается по коду группы и PIN: материалы, расписание, сдача заданий, прогресс и статус оплаты. Вход через Google или email/пароль, 14 дней бесплатного пробного периода. Интерфейс на узбекском, русском и английском, есть дневная и ночная тема.",
        result:
          "живая система: панель преподавателя и портал ученика работают на Cloudflare Workers, данные хранятся в Neon Postgres",
        roles: [],
        linkLabels: ["Живая система"],
      },
    ],
    ticker: "Telegram-боты  •  Mini App  •  Внутренние системы  •  ",
    contactKicker: "Контакты",
    contactTitle:
      "Наведём порядок в бизнес-процессах и начнём цифровизацию? Напишите мне в Telegram.",
    contactText: "Обсудим Telegram Mini App или ERP-систему под ваш бизнес.",
    footerTelegram: "Telegram",
    skip: "Перейти к основному разделу",
    langLabel: "Язык",
    themeLabel: "Оформление",
    themeToLight: "Дневной вид",
    themeToDark: "Ночной вид",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    sectionsLabel: "Разделы",
    mobileMenu: "Мобильное меню",
  },
} as const;

export type PortfolioContent = ReturnType<typeof content>;

export function shownValue(value: string) {
  const text = value.trim();
  if (!text || /\[(RAQAM|NARX)\]/.test(text)) return "";
  return text;
}

export function content(locale: Locale) {
  const text = messages[locale];
  return {
    locale,
    name: "Adham Hoshimov",
    initials: "AH",
    age: 28,
    role: text.role,
    slogan: text.slogan,
    rotating: text.rotating,
    profileImage: "",
    profileAlt: text.profileAlt,
    seo: text.seo,
    telegram: {
      href: "https://t.me/Khoshimov_Adkham",
      label: text.telegramLabel,
    },
    phone: {
      href: "tel:+998976330330",
      label: "+998 97 633 03 30",
    },
    aboutTitle: text.aboutTitle,
    aboutLead: text.aboutLead,
    aboutLeadLink: text.aboutLeadLink,
    aboutPoints: text.aboutPoints,
    aboutClose: text.aboutClose,
    ageLabel: text.ageLabel,
    aboutKicker: text.aboutKicker,
    summaryLabel: text.summaryLabel,
    nav: text.nav,
    services: text.services.map((service, index) => ({
      ...service,
      price: servicePrices[index] ?? "",
    })) satisfies ServiceView[],
    servicesKicker: text.servicesKicker,
    servicesTitle: text.servicesTitle,
    demoBadge: text.demoBadge,
    liveBadge: text.liveBadge,
    priceAsk: text.priceAsk,
    formatPrice: text.formatPrice,
    processKicker: text.processKicker,
    processTitle: text.processTitle,
    steps: text.steps,
    projects: projectFacts.map((project, index) => {
      const translated = text.projects[index];
      return {
        id: project.id,
        title: translated?.title ?? project.id,
        summary: translated?.summary ?? "",
        result: translated?.result ?? "",
        metric: project.metric,
        tags: project.tags,
        image: project.image,
        video: project.video,
        gallery: project.gallery,
        status: project.status,
        featured: "featured" in project && project.featured === true,
        roles: translated?.roles ?? [],
        links: project.links.map((link, linkIndex) => ({
          href: link.href,
          label: translated?.linkLabels[linkIndex] ?? link.href,
          slow: "slow" in link ? link.slow : false,
          primary: "primary" in link ? link.primary : false,
        })),
      };
    }) satisfies ProjectView[],
    projectsKicker: text.projectsKicker,
    projectsTitle: text.projectsTitle,
    projectsButton: text.projectsButton,
    resultLabel: text.resultLabel,
    sampleLabel: text.sampleLabel,
    slowNote: text.slowNote,
    closedLabel: text.closedLabel,
    videoLabel: text.videoLabel,
    ticker: text.ticker,
    contactKicker: text.contactKicker,
    contactTitle: text.contactTitle,
    contactText: text.contactText,
    footerTelegram: text.footerTelegram,
    skip: text.skip,
    langLabel: text.langLabel,
    themeLabel: text.themeLabel,
    themeToLight: text.themeToLight,
    themeToDark: text.themeToDark,
    menuOpen: text.menuOpen,
    menuClose: text.menuClose,
    sectionsLabel: text.sectionsLabel,
    mobileMenu: text.mobileMenu,
  };
}

/** Standart til. Boshqa joylar `content(locale)` ishlatadi. */
export const portfolio = content("uz");
