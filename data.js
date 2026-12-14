/* =====================================================================
   ВСЕ ДАННЫЕ САЙТА — ЗДЕСЬ. index.html трогать не нужно.

   Тексты на трёх языках пишутся так: { uk: '...', ro: '...', en: '...' }

   КАК ДОБАВИТЬ НОВЫЙ ПРОЕКТ:
   1. Создайте папку img/nazva-proektu/ и положите туда 1.jpg, 2.jpg ...
      (первое фото — обложка карточки, остальные листаются в галерее).
   2. Скопируйте один блок проекта в PROJECTS (от { до },) и поменяйте данные.
      Проект, который стоит выше в списке, показывается первым.
   ===================================================================== */

const SITE = {
  name: { uk: 'Дмитро', ro: 'Dmytro', en: 'Dmytro' },
  email: 'dmitrijserban82@gmail.com',
  telegram: 'otcseller777',    // ник БЕЗ @
  whatsapp: '40756388764',     // номер: только цифры, без + и пробелов. '' = кнопку не показывать
  age: 20,
  since: null,                 // год, когда начали делать сайты, например 2024. null = не показывать
  openToWork: true             // false = убрать бейдж «Відкритий до роботи»
};

/* ---------- ПРОЕКТЫ ---------- */
const PROJECTS = [
  {
    title: 'Зграя',
    url: 'https://zgraya-seven.vercel.app',
    images: ['img/zgraya/1.jpg', 'img/zgraya/2.jpg', 'img/zgraya/3.jpg'],
    tags: ['Відновлення сайту', 'UA · EN', 'Vercel'],
    type: {
      uk: 'Горілчаний бренд · відновлення і підтримка',
      ro: 'Brand de vodcă · restaurare și mentenanță',
      en: 'Vodka brand · restoration and support'
    },
    desc: {
      uk: 'Відновив сайт горілчаного бренду з двома мовними версіями, рецептами коктейлів і відео на новому хостингу та веду його підтримку.',
      ro: 'Am restaurat site-ul unui brand de vodcă, cu două versiuni lingvistice, rețete de cocktailuri și video, pe o nouă găzduire și asigur mentenanța lui.',
      en: 'Restored a vodka brand\'s website, with two language versions, cocktail recipes and video, on new hosting and now maintain it.'
    }
  },
  {
    title: 'ФОРМАТ',
    url: 'https://for-mat.shop',
    images: ['img/format/1.jpg', 'img/format/2.jpg', 'img/format/3.jpg'],
    tags: ['E-commerce', 'monobank', 'Нова пошта'],
    type: {
      uk: 'Інтернет-магазин · друк і наліпки',
      ro: 'Magazin online · print și autocolante',
      en: 'Online store · printing and stickers'
    },
    desc: {
      uk: 'Інтернет-магазин студії цифрового друку з каталогом наліпок і картин на полотні, друком за фото клієнта, онлайн-оплатою через monobank і доставкою Новою поштою.',
      ro: 'Magazin online pentru un studio de print digital, cu catalog de autocolante și tablouri pe pânză, print după fotografia clientului, plată online prin monobank și livrare cu Nova Poshta.',
      en: 'Online store for a digital printing studio with a catalogue of stickers and canvas prints, printing from customer photos, monobank online payment and Nova Poshta delivery.'
    }
  },
  {
    title: 'TviyLunch',
    url: 'https://tviylunch.com.ua',
    images: ['img/tviylunch/1.jpg', 'img/tviylunch/2.jpg'],
    tags: ['Stripe', 'LiqPay', 'Admin panel'],
    type: {
      uk: 'Кейтеринг · доставка обідів',
      ro: 'Catering · livrare prânzuri',
      en: 'Catering · lunch delivery'
    },
    desc: {
      uk: 'Доставка готових обідів: вибір комплексу або страв дня, кошик, онлайн-оплата через LiqPay і адмін-панель для замовлень та меню по днях.',
      ro: 'Livrare de prânzuri gata preparate: meniuri sau felurile zilei, coș, plată online prin LiqPay și panou de administrare pentru comenzi și meniul pe zile.',
      en: 'Ready-made lunch delivery: set meals or dishes of the day, cart, LiqPay online payment and an admin panel for orders and the daily menu.'
    }
  },
  {
    title: 'ADÁM MAISON',
    url: 'https://adamaison.com',
    images: ['img/adamaison/1.jpg', 'img/adamaison/2.jpg', 'img/adamaison/3.jpg'],
    tags: ['E-commerce', 'UA · EN · RU', 'Admin panel'],
    type: {
      uk: 'Інтернет-магазин · косметика',
      ro: 'Magazin online · cosmetice',
      en: 'Online store · cosmetics'
    },
    desc: {
      uk: 'Магазин професійної косметики та послуг салону: каталог із фільтрами, кілька мов і валют, власна адмін-панель для товарів, банерів, замовлень і записів.',
      ro: 'Magazin de cosmetice profesionale și servicii de salon: catalog cu filtre, mai multe limbi și valute, panou de administrare propriu pentru produse, bannere, comenzi și programări.',
      en: 'Store for professional cosmetics and salon services: filtered catalogue, multiple languages and currencies, and a custom admin panel for products, banners, orders and bookings.'
    }
  },
  {
    title: 'Rainbowls',
    url: 'https://www.rainbowls.ro',
    images: ['img/rainbowls/1.jpg', 'img/rainbowls/2.jpg', 'img/rainbowls/3.jpg'],
    tags: ['Full-Stack', 'Admin panel', 'Food Delivery'],
    type: { uk: 'Лендінг · ресторан', ro: 'Landing · restaurant', en: 'Landing · restaurant' },
    desc: {
      uk: 'Rainbowls — це заклад здорового фаст-кежуал харчування в Бухаресті, де готують яскраві поке-боули, салати, тости й десерти з вегетаріанськими та веганськими опціями та доставкою додому з чотирьох локацій міста.',
      ro: 'Rainbowls este un local fast-casual cu mâncare sănătoasă din București, care servește poke bowls colorate, salate, toasturi și deserturi, cu opțiuni vegetariene și vegane și livrare la domiciliu din patru locații din oraș.',
      en: 'Rainbowls is a healthy fast-casual spot in Bucharest serving colourful poke bowls, salads, toasts and desserts, with vegetarian and vegan options and home delivery from four locations across the city.'
    }
  }
];



/* ---------- ТЕГИ В ШАПКЕ ---------- */
const HERO_TAGS = ['Full-Stack Development', 'Admin panels', 'Online payments', 'E-commerce'];

/* ---------- СТЕК (вкладки). ПРОВЕРЬТЕ: уберите то, с чем не работаете, добавьте своё ---------- */
const STACK = [
  {
    tab: 'Frontend',
    items: [
      { name: 'React,Next,TypeScript,Vue', d: { uk: 'Адаптивна верстка під телефон і комп’ютер', ro: 'Layout responsive pentru telefon și desktop', en: 'Responsive layouts for phone and desktop' } },
      { name: 'JavaScript', d: { uk: 'Кошик, фільтри, галереї, мультимовність', ro: 'Coș, filtre, galerii, multilingv', en: 'Cart, filters, galleries, multi-language' } }
    ]
  },
  {
    tab: 'Backend',
    items: [
      { name: 'Node.js,Next.js,Python', d: { uk: 'Замовлення, товари, меню, заявки', ro: 'Comenzi, produse, meniu, cereri', en: 'Orders, products, menus, requests' } },
      { name: 'LiqPay,eMAG,NovaPost,Stripe', d: { uk: 'Онлайн-оплата карткою і статуси оплат', ro: 'Plată online cu cardul și statusuri', en: 'Card payments and payment statuses' } }
    ]
  },
  {
    tab: 'Data',
    items: [
      { name: 'MySQL,PostgreSQL,MongoDB,Supabase', d: { uk: 'Каталог, замовлення, клієнти', ro: 'Catalog, comenzi, clienți', en: 'Catalogue, orders, customers' } },
      { name: 'Import / export,Excel etc.', d: { uk: 'Масове завантаження товарів', ro: 'Încărcare în masă a produselor', en: 'Bulk product upload' } }
    ]
  },
  {
    tab: 'Design & deploy',
    items: [
      { name: 'UI design', d: { uk: 'Макети і візуальний стиль під бренд', ro: 'Machete și stil vizual pentru brand', en: 'Mockups and brand visual style' } },
      { name: 'Docker,Linux,DigitalOcean,CloudFlare', d: { uk: 'Деплой, домени, HTTPS', ro: 'Deploy, domenii, HTTPS', en: 'Deploy, domains, HTTPS' } },
      { name: 'Git / GitHub', d: { uk: 'Версії коду та автодеплой', ro: 'Versionare și deploy automat', en: 'Version control and auto-deploy' } }
    ]
  }
];
