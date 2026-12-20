import { caseStudies } from './case-studies';

export const company = {
  name: '合同会社YottaByte',
  representative: '加藤獅',
  address: '神奈川県三浦郡葉山町木古庭426-1',
  email: 'contact@yottabyte.jp',
};

export const socialLinks = [
  { label: 'note', href: 'https://note.com/raio_kato', logo: '/brands/note.svg' },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yottabyte_llc/',
    logo: '/brands/instagram-gradient.png',
  },
  { label: 'X', href: 'https://x.com/RaioKato', logo: '/brands/x.png' },
];

export const photos = {
  coast: '/images/shonan-hayama.webp',
  portrait: '/images/company-message-20261208.webp',
  companyOffice: '/generated/08-shonan-company-office.webp',
  companyCoast: '/images/shonan-morito.webp',
  companyLandscape: '/images/shonan-tateishi.webp',
  serviceCoast: '/images/shonan-zushi-fuji.webp',
  hero: '/generated/01-office-hero.webp',
  office: '/generated/07-shonan-office-lounge.webp',
  development: '/generated/03-development.webp',
  workshop: '/generated/04-workshop.webp',
};

export const companyGallery = [
  { src: '/images/shonan-zushi-marina.webp', alt: '逗子マリーナのヤシ並木' },
  { src: '/images/shonan-zushi-sailing.webp', alt: '逗子海岸の海辺とヨット' },
  { src: '/images/shonan-tateishi-coast.webp', alt: '横須賀・立石公園から望む海岸線' },
  { src: '/images/shonan-tateishi-sunset.webp', alt: '横須賀・立石海岸の夕日' },
];

export const navigation = [
  { href: '/company/', label: '企業情報' },
  { href: '/service/', label: '事業内容' },
  { href: '/case/', label: '対応事例' },
  { href: '/news/', label: 'お知らせ' },
];

export const services = [
  {
    id: 'development',
    en: 'SYSTEM DEVELOPMENT',
    title: 'システム開発',
    image: '/illustrations/service-development.svg',
    summary: 'Webサービスから社内の業務システムまで。事業に合う仕組みを設計・開発',
    description:
      '企画・要件整理から画面設計、データベース・API設計、実装、保守・改善まで対応します。事業の目的と日々の運用を理解し、必要な機能を一緒に具体化します。',
    items: [
      'Webアプリケーション開発',
      '業務システム・kintone開発',
      'データベース・API設計',
      '既存プロダクトの保守・改善',
      '技術設計・開発方針のご相談',
    ],
  },
  {
    id: 'automation',
    en: 'AUTOMATION SUPPORT',
    title: '業務改善・自動化',
    image: '/illustrations/service-automation.svg',
    summary: '転記・集計・情報の分散を、kintoneやAPI連携で改善。日々の手作業を仕組みに',
    description:
      '日々の作業や情報の流れを整理し、システム連携や自動化で業務を改善します。現場の使いやすさを大切に、導入後の運用まで見据えた仕組みを設計します。',
    items: [
      '現行業務の整理・課題の可視化',
      'kintoneを活用した業務改善',
      'APIを使ったシステム連携',
      'データ集計・レポートの自動化',
      '導入後の運用・改善支援',
    ],
  },
  {
    id: 'ai',
    en: 'AI & LLM SOLUTIONS',
    title: 'AI・LLM活用',
    image: '/illustrations/service-ai.svg',
    summary: '社内検索、文章生成、問い合わせ対応。生成AI・LLMを、実務で使える機能へ',
    description:
      'AIを使うこと自体を目的にせず、業務に役立つ使い方を一緒に考えます。文章生成、問い合わせ対応、社内検索など、利用場面に合わせた設計と実装を行います。',
    items: [
      'AI活用の企画・技術相談',
      '文章生成・問い合わせ対応の支援',
      '社内情報の検索・活用',
      '既存サービスへのAI機能の実装',
      'プロトタイプ開発・検証',
    ],
  },
];

export const websiteService = {
  id: 'website',
  en: 'WEBSITE DESIGN',
  title: 'HP制作',
  image: '/illustrations/service-website.svg',
  description:
    '伝えたい魅力や情報を整理し、事業に合うホームページを制作します。構成・デザインから実装、スマートフォン対応、公開後の改善まで、目的に合わせて一緒に考えます。',
  items: [
    'サイトの目的・掲載情報の整理',
    'ページ構成・デザインの制作',
    'スマートフォンに対応した実装',
    'お問い合わせにつながる導線の設計',
    '公開後の更新・改善のご相談',
  ],
};

export const cases = caseStudies;
export const caseCategories = [...services, websiteService];

export const newsCategories = [{ id: 'news', label: 'お知らせ' }];

type NewsItem = {
  id: string;
  date: string;
  category: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
  hero?: 'publications';
  heroImage?: { src: string; alt: string; width: number; height: number };
};

export const news: NewsItem[] = [
  {
    id: 'representative-books',
    date: '2026.12.20',
    category: 'news',
    title: '代表・加藤獅の著書をご紹介します',
    body: '代表・加藤獅の著書『AIに奪われる仕事』『16歳の高校生がIT企業のエンジニアになった話』を、会社情報ページに掲載しました。AIと仕事の関わりや、知識ゼロからプログラミングを学びエンジニアになるまでの歩みをまとめた2冊です。書影や内容の紹介、購入先は、代表の著書欄からご覧いただけます。',
    link: { href: '/company/#publications', label: '代表の著書を見る' },
    hero: 'publications',
  },
  {
    id: 'neo-website-case',
    date: '2026.12.14',
    category: 'news',
    title: '株式会社Neoのホームページ制作実績を公開しました',
    body: '神奈川県横須賀市の株式会社Neoのホームページ制作について、対応事例に掲載しました。大規模修繕工事・建物調査診断・内装リフォームを行う同社の事業内容や会社情報を整理し、施工実績、採用情報、お問い合わせへ進めるコーポレートサイトを制作しています。事例ページでは、実際のサイト画面とあわせて、ページ構成や制作内容をご紹介しています。ぜひご覧ください。',
    link: { href: '/case/neo-website/', label: 'Neoの制作事例を見る' },
    heroImage: {
      src: '/images/cases/neo-website-desktop.jpg',
      alt: '株式会社Neoのコーポレートサイトのトップページ',
      width: 1272,
      height: 812,
    },
  },
  {
    id: 'note-launch',
    date: '2026.11.30',
    category: 'news',
    title: '公式noteを開設しました',
    body: 'このたび、合同会社YottaByteの公式noteを開設しました。ホームページのブログでお届けしているシステム開発、AI活用、業務改善・自動化、HP制作などの記事を、noteでも発信していきます。葉山・湘南を拠点とするIT企業として、日々の仕事や事業に役立つヒントをわかりやすくお届けします。ぜひご覧いただき、フォローしていただけるとうれしいです。',
    link: { href: 'https://note.com/yottabyte_llc', label: '公式noteを見る' },
  },
  {
    id: 'blog-launch',
    date: '2026.11.23',
    category: 'news',
    title: 'ブログを開設しました',
    body: 'このたび、合同会社YottaByteのホームページにブログを開設しました。システム開発、AI活用、業務改善・自動化、HP制作など、技術と仕事にまつわる情報を発信していきます。日々の仕事や、新しい取り組みを考えるときのヒントになるよう、わかりやすくお届けしていきます。ぜひご覧ください。',
    link: { href: '/blog/', label: 'ブログを見る' },
  },
  {
    id: 'website-launch',
    date: '2026.10',
    category: 'news',
    title: 'ホームページを開設しました',
    body: 'このたび、合同会社YottaByteのホームページを開設しました。サービス内容や対応事例、企業情報などをご案内しています。今後ともよろしくお願いいたします。',
  },
];

export const faqs = [
  [
    '構想の段階から相談できますか？',
    'はい。具体的な仕様が決まっていない段階でも、課題や目的を整理するところからご相談いただけます。',
  ],
  [
    '予算はどのくらい必要ですか？',
    '開発内容や支援範囲に応じて、個別にお見積もりいたします。ご希望の範囲や条件をお問い合わせ時にお知らせください。',
  ],
  [
    '納品後の運用も相談できますか？',
    '保守運用や機能の改善についてもご相談いただけます。運用体制や必要な支援内容に合わせて対応方針を検討します。',
  ],
] as const;

export const routePaths = [
  '/company',
  '/service',
  '/service/automation',
  '/case',
  '/news',
  '/contact',
  '/contact-thanks',
  '/privacypolicy',
  '/navigation',
  '/404',
  ...caseCategories.map((s) => `/case/category/${s.id}`),
  ...cases.map((c) => `/case/${c.id}`),
  ...(newsCategories.length > 1 ? newsCategories.map((c) => `/news/category/${c.id}`) : []),
  ...news.map((n) => `/news/${n.id}`),
];
