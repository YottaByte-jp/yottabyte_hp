import { cases, caseCategories, company, news, newsCategories } from '@/app/_data/site';
import { innerPageInfo, innerServices } from '@/app/_components/shonan/innerContent';
import { blogCategories, blogPosts } from '@/app/_data/blog';
import { blogPreviewPaths } from '@/app/_data/blog-preview';

export const siteName = company.name;
export const siteTitle = '合同会社YottaByte | システム開発・業務改善・AI活用';
export const siteDescription =
  '合同会社YottaByteは、システム開発、業務改善・自動化、AI・LLM活用、技術設計を通じて事業の課題解決を支援します。';

const pages: Record<string, { title: string; description: string }> = {
  company: {
    title: '企業情報｜葉山・湘南のIT企業',
    description:
      '葉山・湘南を拠点とする合同会社YottaByteの企業情報。システム開発・業務改善・生成AI活用を通じて事業を支援します。会社概要、代表メッセージ、大切にしている考えをご紹介します。',
  },
  service: {
    title: '葉山・湘南のシステム開発・業務改善・AI活用',
    description:
      '葉山・湘南のYottaByteが、Webアプリ開発、kintone構築、API連携、業務自動化、生成AI・LLM導入を支援します。事業の目的と現場の課題を整理し、設計から実装・運用まで使い続けられる仕組みをつくります。',
  },
  'service/automation': {
    title: '葉山・湘南の業務改善・自動化｜kintone・API連携',
    description:
      '葉山・湘南のYottaByteが、業務改善・自動化を支援。転記・集計・情報の分散を見直し、kintoneやAPI連携、業務システム開発で使い続けられる仕組みをつくります。',
  },
  'service/website': {
    title: '湘南・葉山・横須賀のホームページ制作',
    description:
      '葉山を拠点とする合同会社YottaByteのホームページ制作。情報の整理、構成・デザイン、実装、スマートフォン対応、公開後の更新・改善をご相談いただけます。横須賀市の株式会社Neoの制作事例もご紹介しています。',
  },
  case: {
    title: 'ホームページ制作・システム開発・業務改善の対応事例',
    description:
      '横須賀市の株式会社Neoのホームページ制作をはじめ、Webサービス、決済、業務改善・自動化、生成AIの対応事例。実際の画面や案件ごとの取り組み、対応範囲をご紹介します。',
  },
  news: {
    title: 'お知らせ',
    description:
      '葉山・湘南のIT企業、合同会社YottaByteからのお知らせ。ホームページの開設など、会社からのご案内を掲載しています。',
  },
  blog: {
    title: 'ブログ｜システム開発・AI活用・仕事のヒント',
    description:
      '合同会社YottaByteのブログ。システム開発、業務改善・自動化、AI活用、HP制作など、技術と仕事にまつわるヒントをお届けします。',
  },
  contact: {
    title: 'お問い合わせ｜システム開発・AI活用のご相談',
    description:
      'YottaByteへのお問い合わせ。システム開発、業務改善・自動化、生成AI・LLM活用や協業のご相談・ご依頼を全国から承ります。構想の段階でも、お気軽にご相談ください。',
  },
  'contact-thanks': {
    title: 'お問い合わせ完了',
    description: '合同会社YottaByteへのお問い合わせを受け付けました。',
  },
  privacypolicy: {
    title: '個人情報保護方針',
    description:
      '合同会社YottaByteの個人情報保護方針。お問い合わせ情報の利用目的と管理、アクセス解析、個人情報に関するご相談窓口をご案内します。',
  },
  navigation: { title: 'メニュー', description: siteDescription },
  '404': {
    title: 'ページが見つかりません',
    description:
      'お探しのページが見つかりませんでした。合同会社YottaByteのトップページからご覧ください。',
  },
};

export function getPageSeo(path: string) {
  if (pages[path]) return pages[path];
  if (blogPreviewPaths.includes(path))
    return {
      title: 'ブログのデザインプレビュー',
      description: '公開記事には含まれないデザイン確認用のページです。',
    };
  if (path.startsWith('blog/category/')) {
    const category = blogCategories.find((item) => item.id === path.split('/')[2]);
    return {
      title: `${category?.label ?? 'ブログ'}の記事一覧`,
      description: `合同会社YottaByteの${category?.label ?? '技術と仕事'}に関する記事をご紹介します。`,
    };
  }
  if (path.startsWith('blog/')) {
    const post = blogPosts.find((item) => item.slug === path.split('/')[1]);
    return post ? { title: post.title, description: post.description } : pages.blog;
  }
  const service = innerServices.find((item) => path === `service/${item.id}`);
  if (service) return { title: service.title, description: service.description };
  if (['features', 'solutions', 'partner'].includes(path)) {
    const info = innerPageInfo(path);
    return {
      title: info.jp,
      description: `合同会社YottaByteの${info.jp}。葉山・湘南を拠点に、システム・AI開発、モバイルアプリ開発、HP制作を支援します。`,
    };
  }
  if (path.startsWith('case/category/')) {
    const service = caseCategories.find((item) => item.id === path.split('/')[2]);
    return {
      title: `${service?.title ?? 'サービス'}の対応事例`,
      description: `${service?.title ?? 'サービス'}の対応事例。案件ごとの取り組みと対応範囲、使用技術をご紹介します。`,
    };
  }
  if (path.startsWith('news/category/')) {
    const category = newsCategories.find((item) => item.id === path.split('/')[2]);
    return {
      title: category?.id === 'news' ? 'お知らせ一覧' : `${category?.label ?? '会社'}のお知らせ`,
      description: `合同会社YottaByteの${category?.label ?? '会社'}に関するお知らせ。葉山・湘南を拠点とするIT企業の最新情報をご案内します。`,
    };
  }
  const item = path.startsWith('case/')
    ? cases.find((entry) => entry.id === path.split('/')[1])
    : news.find((entry) => entry.id === path.split('/')[1]);
  return { title: item?.title ?? company.name, description: item?.body ?? siteDescription };
}

export const organizationData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://yottabyte.jp/#organization',
  name: company.name,
  alternateName: 'YottaByte',
  url: 'https://yottabyte.jp/',
  sameAs: ['https://info.gbiz.go.jp/hojin/ichiran?hojinBango=2021003018001'],
  logo: 'https://yottabyte.jp/yottabyte_logo-removebg-preview.png',
  description: siteDescription,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
    addressRegion: '神奈川県',
    addressLocality: '三浦郡葉山町',
    streetAddress: '木古庭426-1',
  },
  areaServed: { '@type': 'Country', name: '日本' },
  knowsAbout: [
    'システム開発',
    'Webアプリケーション開発',
    '業務改善・自動化',
    '生成AI・LLM活用',
    'kintone',
    'API連携',
  ],
};

export const websiteData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://yottabyte.jp/#website',
  name: siteName,
  alternateName: ['YottaByte', 'YottaByte LLC'],
  url: 'https://yottabyte.jp/',
  publisher: { '@id': organizationData['@id'] },
  inLanguage: 'ja',
};
