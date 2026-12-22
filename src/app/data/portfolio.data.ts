export interface Certificate {
  title: string;
  subtitle: string;
  school: string;
  date: string;
  id: string;
  hours: string;
  hoursValue: number;
  hoursUnit: 'hours' | 'months';
  icon: string;
  color: string;
  image?: string;
}

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  icon: string;
  color: string;
  demo?: string;
  code?: string;
}

export interface TimelineItem {
  title: string;
  org: string;
  period: string;
  desc: string;
  color: string;
}

export const PERSON = {
  name: 'Сергей Исаев',
  firstName: 'Сергей',
  lastName: 'Исаев',
  role: 'Angular Developer',
  age: 39,
  city: 'Нижний Новгород, Россия',
  email: 'isaev.isaev152@yandex.ru',
  phone: '+7 (904) 918-41-42',
  telegram: 'https://t.me/',
  github: 'https://github.com/Sergey1522',
  linkedin: 'https://www.linkedin.com/',
  status: 'Открыт к предложениям · Junior Frontend',
  tagline: 'Магия кода в каждой строке',
};

export const ABOUT_TEXT = [
  'Меня зовут Сергей Исаев, мне 39 лет. В 2025 году я принял осознанное решение сменить профессию и войти в IT.',
  'Прошёл обучение в школе itlogia по направлению Frontend-разработки с отличием. Сейчас активно изучаю Angular — фреймворк, который покорил меня своей структурой, типизацией и масштабируемостью. Параллельно углубляю знания TypeScript, RxJS и современных подходов к архитектуре приложений.',
  'Мой жизненный опыт — это преимущество. Я умею работать в команде, брать ответственность, доводить дела до конца и учиться на ошибках. Сейчас я ищу возможность применить эти навыки в IT-компании и расти как разработчик.',
];

export const SKILLS = [
  { name: 'Angular', level: 75 },
  { name: 'TypeScript', level: 70 },
  { name: 'RxJS', level: 60 },
  { name: 'HTML5 / CSS3 / SCSS', level: 85 },
  { name: 'JavaScript (ES6+)', level: 75 },
  { name: 'NgRx / State Management', level: 50 },
];

export const TECH_STACK = [
  { name: 'Angular', icon: 'fa-brands fa-angular', color: 'text-red-500' },
  { name: 'TypeScript', icon: 'fa-solid fa-code', color: 'text-blue-400' },
  { name: 'RxJS', icon: 'fa-solid fa-r', color: 'text-purple-400' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: 'text-orange-400' },
  { name: 'Figma', icon: 'fa-brands fa-figma', color: 'text-pink-400' },
  { name: 'Tailwind', icon: 'fa-solid fa-wind', color: 'text-cyan-300' },
  { name: 'npm', icon: 'fa-brands fa-npm', color: 'text-red-400' },
  { name: 'Jasmine', icon: 'fa-solid fa-vial', color: 'text-green-400' },
  { name: 'Angular CLI', icon: 'fa-solid fa-rocket', color: 'text-amber-400' },
];

export const ALSO_LEARNING = [
  'REST API',
  'Signals',
  'Standalone Components',
  'Angular Material',
  'Responsive Design',
  'Webpack',
];

export const SOFT_SKILLS = [
  {
    title: 'Командная работа',
    desc: '15+ лет опыта',
    icon: 'fa-solid fa-handshake',
    color: 'text-red-400',
  },
  {
    title: 'Ответственность',
    desc: 'Довожу до конца',
    icon: 'fa-solid fa-bullseye',
    color: 'text-amber-400',
  },
  {
    title: 'Обучаемость',
    desc: 'Постоянно учусь',
    icon: 'fa-solid fa-book-open',
    color: 'text-orange-400',
  },
  {
    title: 'Тайм-менеджмент',
    desc: 'Ценю время',
    icon: 'fa-solid fa-clock',
    color: 'text-yellow-400',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: 'Сертификат о прохождении интенсива',
    subtitle: 'Frontend Start',
    school: 'Айтилогия',
    date: '12 декабря 2023',
    id: '№ 10408',
    hours: 'Онлайн-интенсив',
    hoursValue: 1,
    hoursUnit: 'months',
    icon: 'fa-solid fa-laptop-code',
    color: 'from-purple-500 to-indigo-500',
    image: 'assets/images/certificates/itlogia-frontend-start.jpg',
  },
  {
    title: 'Сертификат о прохождении курса',
    subtitle: 'Frontend-разработчик',
    school: 'Айтилогия',
    date: '10 декабря 2026',
    id: '№ 1028',
    hours: '12-месячный курс',
    hoursValue: 12,
    hoursUnit: 'months',
    icon: 'fa-graduation-cap',
    color: 'from-red-500 to-orange-500',
    image: 'assets/images/certificates/itlogia-frontend-course.jpg',
  },

  {
    title: 'Удостоверение о повышении квалификации',
    subtitle: 'Программирование на JavaScript — Базовый курс',
    school: 'ННГУ им. Н.И. Лобачевского',
    date: '30 октября 2019',
    id: '№ 33-1771',
    hours: '36 часов',
    hoursValue: 36,
    hoursUnit: 'hours',
    icon: 'fa-solid fa-certificate',
    color: 'from-blue-600 to-cyan-500',
    image: 'assets/images/certificates/nnnu-js.jpg',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Калькулятор питания',
    desc: 'SPA на Angular для расчёта КБЖУ. Сложная валидация, динамическая форма тренировок, Angular v21 (Standalone Components, Signals), кастомные Toasts.',
    tags: ['Angular 21', 'TypeScript', 'Signals', 'SCSS'],
    icon: 'fa-solid fa-calculator',
    color: 'from-red-500 to-orange-500',
    demo: 'https://sergey1522.github.io/nutrition-calculator/',
    code: 'https://github.com/Sergey1522/nutrition-calculator',
  },
  {
    title: 'Серверная часть (Node.js / Express)',
    desc: 'REST API с подключением к MongoDB: хранение данных, маршрутизация, обработка запросов, отправка заявок на почту.',
    tags: ['Node.js', 'Express', 'MongoDB', 'REST'],
    icon: 'fa-solid fa-server',
    color: 'from-orange-500 to-amber-500',
    demo: 'https://github.com/Sergey1522/da-candles-backend',
    code: 'https://github.com/Sergey1522/da-candles-backend',
  },
  {
    title: 'Интернет-магазин',
    desc: 'Адаптивная верстка с Angular и SCSS. Корректное отображение на экранах любого размера.',
    tags: ['HTML5', 'SCSS', 'Angular', 'Адаптив'],
    icon: 'fa-solid fa-cart-shopping',
    color: 'from-amber-500 to-yellow-500',
    demo: 'https://sergey1522.github.io/da-candles/',
    code: 'https://github.com/Sergey1522/da-candles',
  },
  {
    title: 'Портфолио на Angular',
    desc: 'Этот сайт-портфолио: Standalone Components, Signals, Reactive Forms, кастомные анимации и тёмная тема.',
    tags: ['Angular 17+', 'Signals', 'SCSS'],
    icon: 'fa-solid fa-user-tie',
    color: 'from-red-600 to-red-400',
    demo: 'https://sergey1522.github.io/portfolio/',
    code: 'https://github.com/Sergey1522/portfolio/',
  },
];

export const LEARNING_PATH: TimelineItem[] = [
  {
    title: 'Frontend-разработчик',
    org: 'itlogia · Школа программирования',
    period: '2025',
    desc: 'Комплексный курс: HTML, CSS, JavaScript, Angular. Дипломный проект — SPA-приложение.',
    color: '#dd0031',
  },
  {
    title: 'Angular: полный курс',
    org: 'Самостоятельное изучение',
    period: '2025 — н.в.',
    desc: 'Углублённое изучение RxJS, NgRx, Signals, Standalone Components, Angular Material.',
    color: '#ff6b35',
  },
  {
    title: 'TypeScript Pro',
    org: 'Онлайн-курс',
    period: '2025',
    desc: 'Продвинутые типы, дженерики, декораторы, паттерны типизации.',
    color: '#f5b400',
  },
];

export const GOALS: TimelineItem[] = [
  {
    title: 'Junior Frontend Developer',
    org: 'Сейчас',
    period: 'Сейчас',
    desc: 'Поиск первой работы в IT-компании. Готов к стажировке или junior-позиции.',
    color: '#f5b400',
  },
  {
    title: 'Middle Angular Developer',
    org: 'Планы',
    period: '6–12 мес.',
    desc: 'Углубить знания архитектуры, SSR, оптимизации производительности.',
    color: '#ff6b35',
  },
  {
    title: 'Senior & Team Lead',
    org: 'Планы',
    period: '2–3 года',
    desc: 'Вести проекты, менторить начинающих, участвовать в архитектурных решениях.',
    color: '#dd0031',
  },
];
export const TOTAL_STUDY_MONTHS = CERTIFICATES.reduce((sum, c) => {
  if (c.hoursUnit === 'months') return sum + c.hoursValue;
  return sum + Math.round(c.hoursValue / 36);
}, 0);
