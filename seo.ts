export type View =
  | 'home'
  | 'about'
  | 'services'
  | 'services-gynecology'
  | 'services-obstetrics'
  | 'services-laparoscopy'
  | 'experience'
  | 'blog'
  | 'contact'
  | 'not-found';

export type Lang = 'bn' | 'en';

export const SITE_URL = 'https://drnargissumi.com';
export const DOCTOR_IMAGE = 'https://lh3.googleusercontent.com/d/1i6DS1UX5sgBDa0YpKLnwQwNfG9eeA_Ze';
export const ABOUT_IMAGE = 'https://lh3.googleusercontent.com/d/1gKla6msXcqiYFjEABIvK0S2ZpCVKvHmR';
export const FAVICON_OG_IMAGE = 'https://lh3.googleusercontent.com/d/1oJTmFQB36XQ__yD16brCbL4Qv4psYBrz';
export const LAST_UPDATED_DATE = '2026-12-06';

export const ROUTE_PATHS: Record<Exclude<View, 'not-found'>, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  'services-gynecology': '/services/gynecology',
  'services-obstetrics': '/services/obstetrics',
  'services-laparoscopy': '/services/laparoscopic-surgery',
  experience: '/experience',
  blog: '/blog',
  contact: '/contact',
};

export const INDEXABLE_VIEWS: Exclude<View, 'not-found'>[] = [
  'home',
  'about',
  'services',
  'services-gynecology',
  'services-obstetrics',
  'services-laparoscopy',
  'experience',
  'blog',
  'contact',
];

export function pathToView(pathname: string): View {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/':
      return 'home';
    case '/about':
      return 'about';
    case '/services':
      return 'services';
    case '/services/gynecology':
      return 'services-gynecology';
    case '/services/obstetrics':
      return 'services-obstetrics';
    case '/services/laparoscopic-surgery':
      return 'services-laparoscopy';
    case '/experience':
      return 'experience';
    case '/blog':
      return 'blog';
    case '/contact':
      return 'contact';
    default:
      return 'not-found';
  }
}

export function getCanonicalUrl(view: Exclude<View, 'not-found'>): string {
  const path = ROUTE_PATHS[view];
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export interface RouteSEO {
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  keywords: string;
  ogType: 'website' | 'profile' | 'article';
  schemaType: 'WebPage' | 'ProfilePage' | 'MedicalWebPage' | 'CollectionPage' | 'ContactPage';
  breadcrumbs: { name: { en: string; bn: string }; view: Exclude<View, 'not-found'> }[];
}

export const ROUTE_SEO: Record<Exclude<View, 'not-found'>, RouteSEO> = {
  home: {
    title: {
      en: 'Dr. Nargis Sultana Sumi | Gynecologist & Laparoscopic Surgeon in Dhaka',
      bn: 'ডা. নার্গিস সুলতানা সুমি | গাইনি, প্রসূতি ও ল্যাপারোস্কোপিক সার্জন, ঢাকা',
    },
    description: {
      en: 'Consult Dr. Nargis Sultana Sumi (MBBS, MCPS, FCPS, FACS), Gynecology, Obstetrics & Laparoscopic Surgery Specialist in Dhaka, Bangladesh at Shantinagar.',
      bn: 'ঢাকার প্রসূতি, স্ত্রীরোগ, বন্ধ্যাত্ব ও ল্যাপারোস্কোপিক সার্জন ডা. নার্গিস সুলতানা সুমি (FCPS, FACS)-এর পরামর্শ ও পপুলার ডায়াগনস্টিক সেন্টার শান্তিনগর চেম্বার তথ্য জানুন।',
    },
    keywords:
      'Dr. Nargis Sultana Sumi, Gynecologist in Dhaka, Female Gynecologist in Dhaka, Gynecology Specialist in Bangladesh, Obstetrician in Dhaka, Laparoscopic Surgeon in Dhaka, Laparoscopic Surgeon in Bangladesh, Infertility Consultation in Dhaka, Popular Diagnostic Center Shantinagar',
    ogType: 'website',
    schemaType: 'WebPage',
    breadcrumbs: [{ name: { en: 'Home', bn: 'হোম' }, view: 'home' }],
  },
  about: {
    title: {
      en: 'About Dr. Nargis Sultana Sumi | Qualifications & Profile, Dhaka',
      bn: 'ডা. নার্গিস সুলতানা সুমি পরিচিতি | শিক্ষাগত যোগ্যতা ও প্রোফাইল, ঢাকা',
    },
    description: {
      en: 'Profile, MBBS, MCPS, FCPS, FACS credentials, and 25+ years experience of Dr. Nargis Sultana Sumi, Associate Professor at Mugda Medical College, Dhaka.',
      bn: 'মুগদা মেডিকেল কলেজ হাসপাতালের সহযোগী অধ্যাপক ডা. নার্গিস সুলতানা সুমির (MBBS, MCPS, FCPS, FACS) শিক্ষাগত যোগ্যতা, প্রশিক্ষণ ও ২৫+ বছরের অভিজ্ঞতা জানুন।',
    },
    keywords:
      'Dr. Nargis Sultana Sumi profile, Gynecologist and Obstetrician in Dhaka, Mugda Medical College Gynecology, FCPS FACS Gynecologist Bangladesh, Female Gynecologist in Dhaka',
    ogType: 'profile',
    schemaType: 'ProfilePage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'About Dr. Sumi', bn: 'পরিচিতি' }, view: 'about' },
    ],
  },
  services: {
    title: {
      en: 'Gynecology, Obstetrics & Laparoscopic Surgery in Dhaka | Dr. Sumi',
      bn: 'স্ত্রীরোগ, প্রসূতি ও ল্যাপারোস্কোপিক সার্জারি সেবা, ঢাকা | ডা. নার্গিস সুমি',
    },
    description: {
      en: "Women's healthcare in Dhaka, Bangladesh: Gynecology, Pregnancy Care, Infertility consultation, PCOS, fibroids, ovarian cysts, and laparoscopic surgery.",
      bn: 'ঢাকায় স্ত্রীরোগ, গর্ভকালীন সেবা, বন্ধ্যাত্ব পরামর্শ, পিসিওএস, ফাইব্রয়েড, ওভারিয়ান সিস্ট ও আধুনিক ল্যাপারোস্কোপিক সার্জারি সম্পর্কে বিস্তারিত জানুন।',
    },
    keywords:
      "Gynecology and Obstetrics Specialist Bangladesh, Women's Health Specialist in Bangladesh, PCOS Treatment in Dhaka, Uterine Fibroid Treatment, Ovarian Cyst Treatment, Laparoscopic Gynecological Surgery, Pregnancy Care Specialist in Dhaka",
    ogType: 'website',
    schemaType: 'MedicalWebPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Services', bn: 'সেবাসমূহ' }, view: 'services' },
    ],
  },
  'services-gynecology': {
    title: {
      en: 'Gynecology & Infertility Care in Dhaka | PCOS, Fibroids & Endometriosis',
      bn: 'স্ত্রীরোগ ও বন্ধ্যাত্ব চিকিৎসা, ঢাকা | পিসিওএস, ফাইব্রয়েড ও এন্ডোমেট্রিওসিস',
    },
    description: {
      en: 'Evidence-based gynecology & reproductive health care in Dhaka for PCOS, hormone disorders, uterine fibroids, ovarian cysts, and endometriosis.',
      bn: 'পিসিওএস, হরমোন সমস্যা, ইউটেরাইন ফাইব্রয়েড, ওভারিয়ান সিস্ট, এন্ডোমেট্রিওসিস, মাসিকের অনিয়ম ও বন্ধ্যাত্ব বিষয়ে বিশেষজ্ঞ স্ত্রীরোগ পরামর্শ।',
    },
    keywords:
      "Gynecology Specialist in Bangladesh, PCOS Treatment in Dhaka, Endometriosis Treatment, Uterine Fibroid Treatment, Ovarian Cyst Treatment, Infertility Consultation in Dhaka, Women's Reproductive Health Specialist",
    ogType: 'article',
    schemaType: 'MedicalWebPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Services', bn: 'সেবাসমূহ' }, view: 'services' },
      { name: { en: 'Gynecology', bn: 'স্ত্রীরোগ চিকিৎসা' }, view: 'services-gynecology' },
    ],
  },
  'services-obstetrics': {
    title: {
      en: 'Obstetrics & Pregnancy Care Specialist in Dhaka | Dr. Nargis Sultana Sumi',
      bn: 'প্রসূতি ও নিরাপদ গর্ভকালীন সেবা বিশেষজ্ঞ, ঢাকা | ডা. নার্গিস সুমি',
    },
    description: {
      en: 'Antenatal checkups, high-risk pregnancy management, safe delivery planning, and postnatal care by Dr. Nargis Sultana Sumi, Obstetrician in Dhaka, Bangladesh.',
      bn: 'গর্ভকালীন নিয়মিত চেকআপ, ঝুঁকিপূর্ণ গর্ভাবস্থার যত্ন, স্বাভাবিক প্রসব ও সিজারিয়ান পরিকল্পনা এবং প্রসব-পরবর্তী পরিচর্যায় অভিজ্ঞ প্রসূতি বিশেষজ্ঞ।',
    },
    keywords:
      'Obstetrician in Dhaka, Pregnancy Care Specialist in Dhaka, High Risk Pregnancy Specialist, Antenatal Care Dhaka, Postnatal Care Bangladesh, Gynecology and Obstetrics Specialist Bangladesh',
    ogType: 'article',
    schemaType: 'MedicalWebPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Services', bn: 'সেবাসমূহ' }, view: 'services' },
      { name: { en: 'Obstetrics & Pregnancy Care', bn: 'প্রসূতি ও গর্ভকালীন সেবা' }, view: 'services-obstetrics' },
    ],
  },
  'services-laparoscopy': {
    title: {
      en: 'Gynecological Laparoscopic Surgery in Dhaka | Minimally Invasive Care',
      bn: 'গাইনি ল্যাপারোস্কোপিক সার্জারি, ঢাকা | মিনিম্যালি ইনভেসিভ চিকিৎসা',
    },
    description: {
      en: 'Minimally invasive gynecological laparoscopy & hysteroscopy in Dhaka for ovarian cysts, fibroids, and endometriosis by Dr. Nargis Sultana Sumi.',
      bn: 'ওভারিয়ান সিস্ট, ইউটেরাইন ফাইব্রয়েড ও এন্ডোমেট্রিওসিসসহ জটিল স্ত্রীরোগের আধুনিক ল্যাপারোস্কোপিক ও হিস্টেরোস্কোপিক সার্জারি সেবা।',
    },
    keywords:
      'Laparoscopic Surgeon in Dhaka, Laparoscopic Surgeon in Bangladesh, Laparoscopic Gynecological Surgery, Minimally Invasive Gynecological Surgery, Ovarian Cyst Treatment, Uterine Fibroid Treatment',
    ogType: 'article',
    schemaType: 'MedicalWebPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Services', bn: 'সেবাসমূহ' }, view: 'services' },
      { name: { en: 'Laparoscopic Surgery', bn: 'ল্যাপারোস্কোপিক সার্জারি' }, view: 'services-laparoscopy' },
    ],
  },
  experience: {
    title: {
      en: 'Clinical Experience & Credentials | Dr. Nargis Sultana Sumi, Dhaka',
      bn: 'অভিজ্ঞতা ও কর্মজীবন | ডা. নার্গিস সুলতানা সুমি',
    },
    description: {
      en: '25+ years clinical experience in Gynecology, Obstetrics & Laparoscopic Surgery. Associate Professor at Mugda Medical College & Hospital, Dhaka.',
      bn: '২৫ বছরের বেশি ক্লিনিকাল অভিজ্ঞতা, মুগদা মেডিকেল কলেজ হাসপাতালে অধ্যাপনা এবং গাইনি ও ল্যাপারোস্কোপিক সার্জারিতে দক্ষতার বিবরণ।',
    },
    keywords:
      'Dr. Nargis Sultana Sumi experience, Mugda Medical College Gynecology Associate Professor, Laparoscopic Surgeon Bangladesh, Gynecology Specialist Dhaka',
    ogType: 'profile',
    schemaType: 'ProfilePage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Experience', bn: 'অভিজ্ঞতা' }, view: 'experience' },
    ],
  },
  blog: {
    title: {
      en: "Women's Health Blog, Videos & Medical Journals | Dr. Nargis Sumi",
      bn: 'নারী স্বাস্থ্য ব্লগ, ভিডিও পরামর্শ ও মেডিকেল জার্নাল | ডা. নার্গিস সুমি',
    },
    description: {
      en: 'Educational articles, video guidance, and medical journals on pregnancy care, infertility, IVF, PCOS, and laparoscopy by Dr. Nargis Sultana Sumi.',
      bn: 'গর্ভাবস্থার যত্ন, বন্ধ্যাত্ব, পিসিওএস, আইভিএফ, ল্যাপারোস্কোপিক সার্জারি ও নারী স্বাস্থ্য বিষয়ক চিকিৎসক-লিখিত পরামর্শ, ভিডিও ও জার্নাল পড়ুন।',
    },
    keywords:
      "Women's Health Blog Bangladesh, Pregnancy Tips Dhaka, Infertility Awareness Bangladesh, Laparoscopic Surgery Articles, Medical Journals Gynecology",
    ogType: 'website',
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Health Tips & Journals', bn: 'ব্লগ ও জার্নাল' }, view: 'blog' },
    ],
  },
  contact: {
    title: {
      en: 'Chamber Address & Appointment | Popular Diagnostic Shantinagar, Dhaka',
      bn: 'চেম্বার তথ্য ও সিরিয়াল | পপুলার ডায়াগনস্টিক সেন্টার, শান্তিনগর, ঢাকা',
    },
    description: {
      en: 'Visit Dr. Nargis Sultana Sumi at Popular Diagnostic Center, Building-3, Shantinagar, Dhaka. Visiting hours Sat–Thu 5 PM–9 PM (Fri Closed). Call 01893-245288.',
      bn: 'ডা. নার্গিস সুলতানা সুমির চেম্বার: পপুলার ডায়াগনস্টিক সেন্টার, ভবন-৩, শান্তিনগর, ঢাকা। শনি-বৃহস্পতি বিকাল ৫টা-রাত ৯টা। সিরিয়াল: 01893-245288।',
    },
    keywords:
      'Dr. Nargis Sultana Sumi chamber, Popular Diagnostic Center Shantinagar Gynecologist, Gynecologist appointment Dhaka, Female Gynecologist Shantinagar Dhaka',
    ogType: 'website',
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: { en: 'Home', bn: 'হোম' }, view: 'home' },
      { name: { en: 'Chamber & Contact', bn: 'যোগাযোগ ও চেম্বার তথ্য' }, view: 'contact' },
    ],
  },
};

export interface BlogPostSchemaInput {
  title: string;
  img: string;
  link: string;
}

export interface FAQSchemaItem {
  question: string;
  answer: string;
}

export function buildRouteSchemas(
  view: Exclude<View, 'not-found'>,
  lang: Lang,
  faqs?: FAQSchemaItem[],
  blogPosts?: BlogPostSchemaInput[]
): Record<string, unknown>[] {
  const seo = ROUTE_SEO[view];
  const canonical = getCanonicalUrl(view);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: seo.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name[lang],
      item: getCanonicalUrl(crumb.view),
    })),
  };

  const webPageSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': seo.schemaType,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: seo.title[lang],
    description: seo.description[lang],
    inLanguage: lang === 'bn' ? 'bn-BD' : 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#physician` },
    dateModified: LAST_UPDATED_DATE,
  };

  if (seo.schemaType === 'MedicalWebPage') {
    webPageSchema.lastReviewed = LAST_UPDATED_DATE;
    webPageSchema.reviewedBy = { '@id': `${SITE_URL}/#physician` };
  }

  const schemas: Record<string, unknown>[] = [webPageSchema, breadcrumbSchema];

  if (faqs && faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (view === 'blog' && blogPosts && blogPosts.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${canonical}#blog`,
      url: canonical,
      name: seo.title[lang],
      description: seo.description[lang],
      author: { '@id': `${SITE_URL}/#physician` },
      blogPost: blogPosts.slice(0, 12).map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        image: post.img,
        url: post.link,
        author: { '@id': `${SITE_URL}/#physician` },
        datePublished: LAST_UPDATED_DATE,
        dateModified: LAST_UPDATED_DATE,
      })),
    });
  }

  return schemas;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function syncDocumentHead(
  view: View,
  lang: Lang,
  faqs?: FAQSchemaItem[],
  blogPosts?: BlogPostSchemaInput[]
) {
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';

  if (view === 'not-found') {
    document.title =
      lang === 'bn'
        ? 'পৃষ্ঠা পাওয়া যায়নি | ডা. নার্গিস সুলতানা সুমি'
        : 'Page Not Found | Dr. Nargis Sultana Sumi';
    setMetaTag('name', 'robots', 'noindex, nofollow');
    return;
  }

  const seo = ROUTE_SEO[view];
  const canonical = getCanonicalUrl(view);
  const title = seo.title[lang];
  const description = seo.description[lang];

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', seo.keywords);
  setMetaTag('name', 'robots', 'index, follow, max-image-preview:large');

  setMetaTag('property', 'og:type', seo.ogType);
  setMetaTag('property', 'og:url', canonical);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);

  setMetaTag('property', 'twitter:url', canonical);
  setMetaTag('property', 'twitter:title', title);
  setMetaTag('property', 'twitter:description', description);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonical);

  // Update route-level JSON-LD safely without duplicating global physician schema
  const existingRouteSchema = document.getElementById('route-jsonld');
  if (existingRouteSchema) {
    existingRouteSchema.remove();
  }
  const script = document.createElement('script');
  script.id = 'route-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(buildRouteSchemas(view, lang, faqs, blogPosts));
  document.head.appendChild(script);
}
