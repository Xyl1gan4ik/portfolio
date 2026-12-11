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
  telegram: 'username',        // ник БЕЗ @, например: dmitrij_serban
  age: 20,
  since: null,                 // год, когда начали делать сайты, например 2024. null = не показывать
  openToWork: true             // false = убрать бейдж «Відкритий до роботи»
};

/* ---------- ПРОЕКТЫ ---------- */
const PROJECTS = [
  {
    title: 'TviyLunch',
    url: 'https://tviylunch.com.ua',
    images: ['img/tviylunch/1.jpg', 'img/tviylunch/2.jpg'],
    tags: ['Vercel', 'LiqPay', 'Admin panel'],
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
  }
];

/* ---------- ТЕГИ В ШАПКЕ ---------- */
const HERO_TAGS = ['HTML · CSS · JS', 'Admin panels', 'Online payments', 'Vercel'];

/* ---------- СТЕК (вкладки). ПРОВЕРЬТЕ: уберите то, с чем не работаете, добавьте своё ---------- */
const STACK = [
  {
    tab: 'Frontend',
    items: [
      { name: 'HTML / CSS', d: { uk: 'Адаптивна верстка під телефон і комп’ютер', ro: 'Layout responsive pentru telefon și desktop', en: 'Responsive layouts for phone and desktop' } },
      { name: 'JavaScript', d: { uk: 'Кошик, фільтри, галереї, мультимовність', ro: 'Coș, filtre, galerii, multilingv', en: 'Cart, filters, galleries, multi-language' } }
    ]
  },
  {
    tab: 'Backend',
    items: [
      { name: 'API', d: { uk: 'Замовлення, товари, меню, заявки', ro: 'Comenzi, produse, meniu, cereri', en: 'Orders, products, menus, requests' } },
      { name: 'LiqPay', d: { uk: 'Онлайн-оплата карткою і статуси оплат', ro: 'Plată online cu cardul și statusuri', en: 'Card payments and payment statuses' } }
    ]
  },
  {
    tab: 'Data',
    items: [
      { name: 'Database', d: { uk: 'Каталог, замовлення, клієнти', ro: 'Catalog, comenzi, clienți', en: 'Catalogue, orders, customers' } },
      { name: 'Import / export', d: { uk: 'Масове завантаження товарів', ro: 'Încărcare în masă a produselor', en: 'Bulk product upload' } }
    ]
  },
  {
    tab: 'Design & deploy',
    items: [
      { name: 'UI design', d: { uk: 'Макети і візуальний стиль під бренд', ro: 'Machete și stil vizual pentru brand', en: 'Mockups and brand visual style' } },
      { name: 'Vercel', d: { uk: 'Деплой, домени, HTTPS', ro: 'Deploy, domenii, HTTPS', en: 'Deploy, domains, HTTPS' } },
      { name: 'Git / GitHub', d: { uk: 'Версії коду та автодеплой', ro: 'Versionare și deploy automat', en: 'Version control and auto-deploy' } }
    ]
  }
];

/* ---------- ПРИМЕРЫ КОДА. Лучше замените на куски из своих проектов ----------
   Код пишется между обратными кавычками ` `. Внутри кода не используйте ` и ${ */
const CODE = [
  {
    file: 'liqpay-callback.js',
    code: `// Перевірка підпису від LiqPay перед оновленням статусу замовлення
import crypto from 'node:crypto';

export function verifyLiqPay(data, signature, privateKey) {
  const expected = crypto
    .createHash('sha1')
    .update(privateKey + data + privateKey)
    .digest('base64');
  return expected === signature;
}

export function parsePayment(data) {
  const p = JSON.parse(Buffer.from(data, 'base64').toString('utf8'));
  return { orderId: p.order_id, status: p.status, amount: p.amount };
}`
  },
  {
    file: 'cart.js',
    code: `// Підрахунок суми кошика: комплекси + соуси та додатки
export function cartTotal(items) {
  return items.reduce((sum, item) => {
    const extras = (item.extras || [])
      .reduce((s, e) => s + e.price * e.qty, 0);
    return sum + item.price * item.qty + extras;
  }, 0);
}`
  },
  {
    file: 'i18n.js',
    code: `// Перемикач мов UA / RO / EN, як на цьому сайті
function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = DICT[lang][el.dataset.i18n];
  });
  localStorage.setItem('lang', lang);
}`
  }
];
