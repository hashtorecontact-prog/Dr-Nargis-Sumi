import { Lang, View } from './seo';

export type ServiceSlugView = 'services-gynecology' | 'services-obstetrics' | 'services-laparoscopy';

export interface ServiceDetailContent {
  view: ServiceSlugView;
  h1: string;
  badge: string;
  intro: string;
  conditionsTitle: string;
  conditions: { name: string; summary: string }[];
  treatmentTitle: string;
  treatmentOverview: string;
  treatmentPoints: string[];
  faqsTitle: string;
  faqs: { question: string; answer: string }[];
  relatedViews: { view: ServiceSlugView; label: string }[];
  references: { label: string; url: string }[];
}

export const SERVICE_PILLARS: Record<Lang, Record<ServiceSlugView, ServiceDetailContent>> = {
  bn: {
    'services-gynecology': {
      view: 'services-gynecology',
      badge: 'স্ত্রীরোগ ও প্রজনন স্বাস্থ্যসেবা',
      h1: 'স্ত্রীরোগ, হরমোন ও বন্ধ্যাত্ব চিকিৎসা — ঢাকা',
      intro:
        'নারীদের প্রজননতন্ত্র ও হরমোনজনিত বিভিন্ন সমস্যার সঠিক নির্ণয় এবং আধুনিক বিজ্ঞানভিত্তিক চিকিৎসার জন্য ডা. নার্গিস সুলতানা সুমি (MBBS, MCPS, FCPS, FACS) ঢাকায় বিশেষায়িত পরামর্শ ও চিকিৎসা সেবা প্রদান করেন।',
      conditionsTitle: 'যেসব স্ত্রীরোগ ও সমস্যার চিকিৎসা করা হয়',
      conditions: [
        {
          name: 'PCOS ও হরমোনজনিত সমস্যা',
          summary: 'পলিসিস্টিক ওভারি সিনড্রোম, হরমোনের ভারসাম্যহীনতা, অনিয়মিত মাসিক এবং ওজন ও মেটাবলিক সমন্বয় সংক্রান্ত পরামর্শ।',
        },
        {
          name: 'ইউটেরাইন ফাইব্রয়েড (জরায়ুর টিউমার)',
          summary: 'জরায়ুর নন-ক্যান্সারাস ফাইব্রয়েডের কারণে অতিরিক্ত রক্তপাত, তলপেটে ব্যথা বা গর্ভধারণে জটিলতার আধুনিক মূল্যায়ন।',
        },
        {
          name: 'ওভারিয়ান সিস্ট ও এন্ডোমেট্রিওসিস',
          summary: 'ডিম্বাশয়ের সিস্ট, তলপেটে দীর্ঘমেয়াদী ব্যথা, অতিরিক্ত ব্যথাযুক্ত মাসিক ও এন্ডোমেট্রিওসিস ব্যবস্থাপনা।',
        },
        {
          name: 'মাসিকজনিত অনিয়ম ও মেনোপজ পরবর্তী সমস্যা',
          summary: 'অনিয়মিত মাসিক, স্বাভাবিকের চেয়ে বেশি রক্তপাত, সাদাস্রাব এবং মেনোপজ পরবর্তী রক্তপাতের কারণ নির্ণয়।',
        },
        {
          name: 'বন্ধ্যাত্ব পরামর্শ ও রিপ্রোডাকটিভ মেডিসিন',
          summary: 'দম্পতিদের বন্ধ্যাত্বের কারণ মূল্যায়ন, ওভুলেশন ইন্ডাকশন, ICSI ও IVF সংক্রান্ত বৈজ্ঞানিক নির্দেশনা।',
        },
        {
          name: 'সার্ভাইক্যাল স্বাস্থ্য ও প্রতিরোধমূলক স্ক্রিনিং',
          summary: 'সার্ভাইক্যাল ক্যান্সার সচেতনতা, নিয়মিত গাইনি চেকআপ ও সংক্রমণ প্রতিরোধের সঠিক চিকিৎসা।',
        },
      ],
      treatmentTitle: 'চিকিৎসা পদ্ধতি ও পরামর্শ প্রক্রিয়া',
      treatmentOverview:
        'প্রতিটি রোগীর বয়স, উপসর্গ, মেডিকেল ইতিহাস এবং প্রয়োজনীয় ডায়াগনস্টিক রিপোর্ট পর্যালোচনা করে ধাপে ধাপে ব্যক্তিগত চিকিৎসা পরিকল্পনা তৈরি করা হয়।',
      treatmentPoints: [
        'বিস্তারিত ক্লিনিকাল ইতিহাস গ্রহণ ও প্রয়োজনীয় হরমোন ও আল্ট্রাসাউন্ড পরীক্ষা নির্ধারণ।',
        'প্রাথমিক পর্যায়ে জীবনযাত্রা পরিবর্তন ও ওষুধের মাধ্যমে হরমোন ও মাসিক নিয়ন্ত্রণ।',
        'বন্ধ্যাত্বের ক্ষেত্রে দম্পতি-কেন্দ্রিক মূল্যায়ন এবং প্রমাণভিত্তিক রিপ্রোডাকটিভ চিকিৎসা পরিকল্পনা।',
        'প্রয়োজনে ন্যূনতম কাটাছেঁড়ার ল্যাপারোস্কোপিক বা হিস্টেরোস্কোপিক সার্জারির পরামর্শ।',
      ],
      faqsTitle: 'স্ত্রীরোগ ও বন্ধ্যাত্ব বিষয়ক সাধারণ প্রশ্নোত্তর',
      faqs: [
        {
          question: 'কখন একজন গাইনি বিশেষজ্ঞের পরামর্শ নেওয়া উচিত?',
          answer:
            'অনিয়মিত বা অতিরিক্ত ব্যথাযুক্ত মাসিক, স্বাভাবিকের চেয়ে বেশি রক্তপাত, তলপেটে দীর্ঘস্থায়ী ব্যথা, অস্বাভাবিক সাদাস্রাব বা এক বছরের বেশি সময় চেষ্টা করেও গর্ভধারণ না হলে দ্রুত স্ত্রীরোগ বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।',
        },
        {
          question: 'PCOS কি চিকিৎসার মাধ্যমে নিয়ন্ত্রণ করা সম্ভব?',
          answer:
            'হ্যাঁ, সঠিক খাদ্যাভ্যাস, নিয়মিত ব্যায়াম এবং চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ সেবনের মাধ্যমে PCOS-এর উপসর্গ ও হরমোনজনিত সমস্যা নিয়ন্ত্রণে রাখা সম্ভব।',
        },
        {
          question: 'সব ওভারিয়ান সিস্ট বা ফাইব্রয়েডের জন্য কি অপারেশন লাগে?',
          answer:
            'না। অনেক ছোট সিস্ট বা উপসর্গহীন ফাইব্রয়েড নিয়মিত পর্যবেক্ষণ এবং ওষুধের মাধ্যমেই ব্যবস্থাপনা করা যায়। কেবল বড় আকার, তীব্র ব্যথা, অতিরিক্ত রক্তপাত বা জটিলতা থাকলে সার্জারির প্রয়োজন হতে পারে।',
        },
      ],
      relatedViews: [
        { view: 'services-obstetrics', label: 'প্রসূতি ও গর্ভকালীন সেবা' },
        { view: 'services-laparoscopy', label: 'ল্যাপারোস্কোপিক সার্জারি' },
      ],
      references: [
        { label: 'WHO – Sexual and Reproductive Health', url: 'https://www.who.int/health-topics/sexual-and-reproductive-health' },
        { label: 'OGSB – Obstetrical & Gynaecological Society of Bangladesh', url: 'https://www.ogsb.org/' },
      ],
    },
    'services-obstetrics': {
      view: 'services-obstetrics',
      badge: 'প্রসূতি ও নিরাপদ গর্ভকালীন সেবা',
      h1: 'প্রসূতি, গর্ভকালীন যত্ন ও প্রসবপূর্ব সেবা — ঢাকা',
      intro:
        'গর্ভাবস্থার শুরু থেকে সন্তান প্রসব ও প্রসব-পরবর্তী সময় পর্যন্ত মা ও শিশুর সুস্থতা নিশ্চিত করতে ডা. নার্গিস সুলতানা সুমি নিয়মিত অ্যান্টিনেটাল চেকআপ ও নিরাপদ প্রসূতি চিকিৎসাসেবা প্রদান করেন।',
      conditionsTitle: 'প্রসূতি ও গর্ভকালীন সেবার মূল ক্ষেত্রসমূহ',
      conditions: [
        {
          name: 'নিয়মিত প্রসবপূর্ব সেবা (Antenatal Care)',
          summary: 'গর্ভাবস্থার প্রতি ট্রাইমেস্টারে রক্তচাপ, ডায়াবেটিস, ওজন, রক্তশূন্যতা ও ভ্রূণের বৃদ্ধি পর্যবেক্ষণ।',
        },
        {
          name: 'ঝুঁকিপূর্ণ গর্ভাবস্থা ব্যবস্থাপনা (High-Risk Pregnancy)',
          summary: 'উচ্চ রক্তচাপ, গর্ভকালীন ডায়াবেটিস, যমজ গর্ভধারণ, পূর্ববর্তী গর্ভপাত বা জটিলতার ক্ষেত্রে নিবিড় পর্যবেক্ষণ।',
        },
        {
          name: 'নিরাপদ প্রসব পরিকল্পনা (Normal Delivery ও C-Section)',
          summary: 'মা ও শিশুর শারীরিক অবস্থা মূল্যায়ন করে স্বাভাবিক প্রসব বা প্রয়োজনে সিজারিয়ান সেকশন সম্পর্কে বৈজ্ঞানিক নির্দেশনা।',
        },
        {
          name: 'প্রসব-পরবর্তী পরিচর্যা (Postnatal Care)',
          summary: 'সন্তান জন্মের পর মায়ের শারীরিক সুস্থতা, রক্তক্ষরণ প্রতিরোধ, পুষ্টি ও মানসিক যত্ন বিষয়ে পরামর্শ।',
        },
      ],
      treatmentTitle: 'গর্ভকালীন চিকিৎসা ও পর্যবেক্ষণ পদ্ধতি',
      treatmentOverview:
        'গর্ভাবস্থায় সময়মতো চেকআপ এবং ঝুঁকির লক্ষণ দ্রুত শনাক্ত করা মা ও নবজাতকের নিরাপত্তার জন্য সবচেয়ে গুরুত্বপূর্ণ।',
      treatmentPoints: [
        'গর্ভধারণের প্রথম থেকেই নিয়মিত অ্যান্টিনেটাল ভিজিট ও প্রয়োজনীয় ল্যাব/আল্ট্রাসাউন্ড পরীক্ষা।',
        'গর্ভকালীন পুষ্টি, আয়রন-ফলিক অ্যাসিড ও ক্যালসিয়াম এবং বিপদচিহ্ন সম্পর্কে মা ও পরিবারকে সচেতন করা।',
        'ঝুঁকিপূর্ণ গর্ভবতী মায়েদের জন্য বিশেষ ফলো-আপ এবং প্রসবকালীন নিরাপদ প্রস্তুতি।',
        'গর্ভপাতের পর শারীরিক ও মানসিক পুনরুদ্ধারে যত্নশীল নির্দেশনা।',
      ],
      faqsTitle: 'গর্ভাবস্থা ও প্রসূতি সেবা বিষয়ক প্রশ্নোত্তর',
      faqs: [
        {
          question: 'গর্ভাবস্থায় কতবার ডাক্তারের কাছে চেকআপ করানো উচিত?',
          answer:
            'গর্ভধারণ নিশ্চিত হওয়ার পরপরই প্রথম চেকআপ করানো উচিত। সাধারণত প্রথম ২৮ সপ্তাহ পর্যন্ত মাসে একবার, ২৮-৩৬ সপ্তাহে দুই সপ্তাহ পরপর এবং ৩৬ সপ্তাহের পর প্রতি সপ্তাহে বা চিকিৎসকের পরামর্শ অনুযায়ী চেকআপ জরুরি।',
        },
        {
          question: 'কোন লক্ষণগুলো দেখা দিলে জরুরি ভিত্তিতে ডাক্তারের সাথে যোগাযোগ করতে হবে?',
          answer:
            'গর্ভাবস্থায় যোনিপথে রক্তপাত, তীব্র পেটব্যথা, প্রচণ্ড মাথাব্যথা বা চোখে ঝাপসা দেখা, হাত-মুখ হঠাৎ ফুলে যাওয়া, জ্বর অথবা বাচ্চার নড়াচড়া কমে গেলে দ্রুত চিকিৎসকের পরামর্শ নিতে হবে।',
        },
        {
          question: 'যমজ গর্ভধারণ বা ঝুঁকিপূর্ণ গর্ভাবস্থায় কী বাড়তি সতর্কতা প্রয়োজন?',
          answer:
            'এক্ষেত্রে নিয়মিত নিবিড় পর্যবেক্ষণ, পুষ্টিকর খাবার, পর্যাপ্ত বিশ্রাম এবং প্রসূতি বিশেষজ্ঞের নির্ধারিত সময়ে আল্ট্রাসাউন্ড ও পরীক্ষাগুলো নিয়মিত করা অত্যন্ত গুরুত্বপূর্ণ।',
        },
      ],
      relatedViews: [
        { view: 'services-gynecology', label: 'স্ত্রীরোগ ও বন্ধ্যাত্ব চিকিৎসা' },
        { view: 'services-laparoscopy', label: 'ল্যাপারোস্কোপিক সার্জারি' },
      ],
      references: [
        { label: 'WHO – Antenatal Care Recommendations', url: 'https://www.who.int/publications/i/item/9789241549912' },
        { label: 'FIGO – International Federation of Gynecology and Obstetrics', url: 'https://www.figo.org/' },
      ],
    },
    'services-laparoscopy': {
      view: 'services-laparoscopy',
      badge: 'মিনিম্যালি ইনভেসিভ গাইনি সার্জারি',
      h1: 'গাইনোকোলজিক্যাল ল্যাপারোস্কোপিক সার্জারি — ঢাকা',
      intro:
        'দিল্লি, ভারত থেকে গাইনি এন্ডোস্কোপিক (ল্যাপারোস্কপি ও হিসটেরোস্কপি) সার্জারিতে মাস্টার্স এবং FACS ডিগ্রিধারী ডা. নার্গিস সুলতানা সুমি জটিল স্ত্রীরোগের আধুনিক মিনিম্যালি ইনভেসিভ সার্জারি পরিচালনা করেন।',
      conditionsTitle: 'ল্যাপারোস্কোপিক সার্জারির উল্লেখযোগ্য ক্ষেত্র',
      conditions: [
        {
          name: 'ওভারিয়ান সিস্ট ও ডার্ময়েড/এন্ডোমেট্রিওমা অপসারণ',
          summary: 'ডিম্বাশয়ের সুস্থ অংশ সুরক্ষিত রেখে ল্যাপারোস্কোপির মাধ্যমে সিস্ট অপসারণের আধুনিক পদ্ধতি।',
        },
        {
          name: 'ল্যাপারোস্কোপিক ফাইব্রয়েড ও জরায়ু সংক্রান্ত সার্জারি',
          summary: 'প্রযোজ্য ক্ষেত্রে ছোট ছিদ্রের মাধ্যমে মায়োমেকটমি বা জরায়ুর জটিল সমস্যার সার্জিক্যাল সমাধান।',
        },
        {
          name: 'এন্ডোমেট্রিওসিস ও বন্ধ্যাত্বজনিত ডায়াগনস্টিক ল্যাপারোস্কোপি',
          summary: 'পেলভিক এন্ডোমেট্রিওসিস, অ্যাডহেশন বা ফ্যালোপিয়ান টিউবের সমস্যা নির্ণয় ও চিকিৎসা।',
        },
        {
          name: 'হিসটেরোস্কোপি (Hysteroscopy)',
          summary: 'জরায়ুর ভেতরের পলিপ, সেপ্টাম বা অস্বাভাবিক রক্তপাতের কারণ নির্ণয় ও চিকিৎসায় পেট না কেটে এন্ডোস্কোপিক পদ্ধতি।',
        },
      ],
      treatmentTitle: 'কেন আধুনিক ল্যাপারোস্কোপিক সার্জারি কার্যকর',
      treatmentOverview:
        'প্রথাগত বড় কাটাছেঁড়ার অপারেশনের পরিবর্তে ল্যাপারোস্কোপি ও হিসটেরোস্কোপি পদ্ধতিতে অতি ক্ষুদ্র ছিদ্র ও উচ্চমানের ক্যামেরার সাহায্যে সার্জারি করা হয়।',
      treatmentPoints: [
        'তুলনামূলক কম রক্তক্ষরণ এবং অপারেশন পরবর্তী ব্যথা কম হওয়া।',
        'ছোট ক্ষতচিহ্ন থাকায় ইনফেকশনের ঝুঁকি কম ও নান্দনিক দিক থেকে সুবিধাজনক।',
        'হাসপাতালে অবস্থানের সময় কম এবং দ্রুত স্বাভাবিক জীবনে ফিরে আসার সুযোগ।',
        'রোগীর অবস্থা ও মেডিকেল রিপোর্ট অনুযায়ী নিরাপদ অ্যানেস্থেসিয়া ও সার্জিক্যাল পরিকল্পনা।',
      ],
      faqsTitle: 'ল্যাপারোস্কোপিক সার্জারি বিষয়ক সাধারণ প্রশ্নোত্তর',
      faqs: [
        {
          question: 'ল্যাপারোস্কোপিক সার্জারির পর সুস্থ হতে কতদিন সময় লাগে?',
          answer:
            'সার্জারির ধরনের ওপর নির্ভর করে বেশিরভাগ রোগী ডায়াগনস্টিক বা সাধারণ ল্যাপারোস্কোপির পর কয়েক দিন থেকে ১-২ সপ্তাহের মধ্যে স্বাভাবিক দৈনন্দিন কাজকর্মে ফিরতে পারেন।',
        },
        {
          question: 'বন্ধ্যাত্ব চিকিৎসায় ল্যাপারোস্কোপি বা হিসটেরোস্কোপির ভূমিকা কী?',
          answer:
            'যেসব ক্ষেত্রে টিউবাল ব্লকেজ, এন্ডোমেট্রিওসিস, ওভারিয়ান সিস্ট বা জরায়ুর ভেতরে পলিপ/সেপ্টাম থাকে, সেসব সমস্যা নিখুঁতভাবে নির্ণয় ও সমাধানে ল্যাপারোস্কোপি ও হিসটেরোস্কোপি অত্যন্ত সহায়ক।',
        },
        {
          question: 'সকল রোগীর জন্য কি ল্যাপারোস্কোপি উপযুক্ত?',
          answer:
            'প্রায় বেশিরভাগ গাইনি সার্জারিতেই ল্যাপারোস্কোপি করা যায়, তবে রোগীর পূর্ববর্তী অপারেশন, টিউমারের আকার ও সামগ্রিক স্বাস্থ্য পরীক্ষা করে সার্জন চূড়ান্ত সিদ্ধান্ত নেন।',
        },
      ],
      relatedViews: [
        { view: 'services-gynecology', label: 'স্ত্রীরোগ ও বন্ধ্যাত্ব চিকিৎসা' },
        { view: 'services-obstetrics', label: 'প্রসূতি ও গর্ভকালীন সেবা' },
      ],
      references: [
        { label: 'ACOG – Laparoscopy & Minimally Invasive Gynecologic Surgery', url: 'https://www.acog.org/' },
        { label: 'American College of Surgeons (ACS)', url: 'https://www.facs.org/' },
      ],
    },
  },
  en: {
    'services-gynecology': {
      view: 'services-gynecology',
      badge: 'Gynecology & Reproductive Health',
      h1: 'Gynecology & Infertility Consultation in Dhaka',
      intro:
        'Dr. Nargis Sultana Sumi (MBBS, MCPS, FCPS, FACS) offers comprehensive evaluation and evidence-based treatment for gynecological conditions, hormonal disorders, and fertility concerns in Dhaka, Bangladesh.',
      conditionsTitle: 'Gynecological Conditions Treated',
      conditions: [
        {
          name: 'PCOS & Hormonal Disorders',
          summary: 'Diagnosis and structured care for Polycystic Ovary Syndrome, hormonal imbalances, irregular cycles, and metabolic health.',
        },
        {
          name: 'Uterine Fibroids',
          summary: 'Clinical assessment and medical or minimally invasive management for fibroids causing heavy bleeding or pelvic pressure.',
        },
        {
          name: 'Ovarian Cysts & Endometriosis',
          summary: 'Targeted care for functional or complex ovarian cysts, chronic pelvic pain, painful periods, and endometriosis.',
        },
        {
          name: 'Menstrual Disorders & Postmenopausal Care',
          summary: 'Evaluation of irregular menstruation, menorrhagia, abnormal discharge, and postmenopausal bleeding.',
        },
        {
          name: 'Infertility Consultation & Reproductive Medicine',
          summary: 'Couple-centered infertility assessment, ovulation induction, and evidence-based guidance on ICSI and IVF.',
        },
        {
          name: 'Preventive Cervical & Women’s Health',
          summary: 'Routine gynecological screening, cervical cancer awareness, and treatment of reproductive tract infections.',
        },
      ],
      treatmentTitle: 'Clinical Approach & Care Overview',
      treatmentOverview:
        'Each patient receives an individualized care plan based on clinical history, ultrasound imaging, hormone evaluation, and medical best practices.',
      treatmentPoints: [
        'Thorough diagnostic workup including hormone profiling and pelvic imaging.',
        'Conservative lifestyle guidance and targeted medication before considering surgical intervention.',
        'Fellowship-informed fertility counseling and reproductive medicine protocols.',
        'Seamless referral to minimally invasive laparoscopy or hysteroscopy when clinically indicated.',
      ],
      faqsTitle: 'Frequently Asked Questions on Gynecology & Infertility',
      faqs: [
        {
          question: 'When should I consult a gynecologist in Dhaka?',
          answer:
            'You should seek evaluation for persistent pelvic pain, irregular or very heavy menstrual bleeding, abnormal discharge, suspected ovarian cysts or fibroids, or difficulty conceiving after 12 months of trying.',
        },
        {
          question: 'Can PCOS be managed without surgery?',
          answer:
            'Yes. Most cases of PCOS are managed effectively through tailored nutrition, regular physical activity, cycle regulation, and physician-guided medical therapy.',
        },
        {
          question: 'Do all ovarian cysts or uterine fibroids require surgery?',
          answer:
            'No. Many small cysts resolve naturally and asymptomatic fibroids only require monitoring or medication. Surgery is recommended only when symptoms, size, or fertility impact make intervention necessary.',
        },
      ],
      relatedViews: [
        { view: 'services-obstetrics', label: 'Obstetrics & Pregnancy Care' },
        { view: 'services-laparoscopy', label: 'Laparoscopic Gynecological Surgery' },
      ],
      references: [
        { label: 'WHO – Sexual and Reproductive Health', url: 'https://www.who.int/health-topics/sexual-and-reproductive-health' },
        { label: 'OGSB – Obstetrical & Gynaecological Society of Bangladesh', url: 'https://www.ogsb.org/' },
      ],
    },
    'services-obstetrics': {
      view: 'services-obstetrics',
      badge: 'Obstetrics & Maternity Care',
      h1: 'Obstetrics & Pregnancy Care Specialist in Dhaka',
      intro:
        'From early conception through delivery and postpartum recovery, Dr. Nargis Sultana Sumi provides attentive antenatal monitoring, high-risk pregnancy care, and safe obstetric guidance in Dhaka.',
      conditionsTitle: 'Obstetric & Pregnancy Care Areas',
      conditions: [
        {
          name: 'Routine Antenatal Care (ANC)',
          summary: 'Trimester-based monitoring of maternal blood pressure, blood sugar, fetal growth, anemia prevention, and vaccinations.',
        },
        {
          name: 'High-Risk Pregnancy Care',
          summary: 'Close supervision for pregnancies complicated by hypertension, gestational diabetes, twin gestation, or prior pregnancy loss.',
        },
        {
          name: 'Normal Delivery & C-Section Planning',
          summary: 'Evidence-based birth planning prioritizing maternal and neonatal safety for vaginal delivery or medically indicated cesarean section.',
        },
        {
          name: 'Postnatal Care & Maternal Recovery',
          summary: 'Postpartum checkups covering physical healing, breastfeeding guidance, nutrition, and emotional well-being.',
        },
      ],
      treatmentTitle: 'Maternal Care Pathway',
      treatmentOverview:
        'Consistent antenatal follow-up helps detect potential maternal or fetal concerns early and supports a safe delivery experience.',
      treatmentPoints: [
        'Scheduled prenatal visits aligned with clinical milestones and fetal ultrasound assessments.',
        'Clear education on pregnancy nutrition, essential supplements, and warning symptoms.',
        'Individualized delivery readiness planning for both low-risk and high-risk pregnancies.',
        'Compassionate postpartum support, including recovery guidance after miscarriage when needed.',
      ],
      faqsTitle: 'Frequently Asked Questions on Pregnancy & Obstetrics',
      faqs: [
        {
          question: 'How often are antenatal checkups recommended during pregnancy?',
          answer:
            'After confirming pregnancy, visits are typically scheduled monthly up to 28 weeks, every two weeks between 28 and 36 weeks, and weekly from 36 weeks until delivery, or more frequently for high-risk pregnancies.',
        },
        {
          question: 'What pregnancy symptoms require immediate medical attention?',
          answer:
            'Seek prompt medical care for vaginal bleeding, severe abdominal pain, persistent headache or blurred vision, sudden swelling of the face or hands, high fever, or decreased fetal movement.',
        },
        {
          question: 'How is high-risk pregnancy managed in Dhaka?',
          answer:
            'High-risk pregnancies are managed through closer blood pressure and glucose tracking, targeted fetal monitoring, and coordinated hospital delivery planning under an experienced obstetrician.',
        },
      ],
      relatedViews: [
        { view: 'services-gynecology', label: 'Gynecology & Infertility Care' },
        { view: 'services-laparoscopy', label: 'Laparoscopic Gynecological Surgery' },
      ],
      references: [
        { label: 'WHO – Antenatal Care Recommendations', url: 'https://www.who.int/publications/i/item/9789241549912' },
        { label: 'FIGO – International Federation of Gynecology and Obstetrics', url: 'https://www.figo.org/' },
      ],
    },
    'services-laparoscopy': {
      view: 'services-laparoscopy',
      badge: 'Minimally Invasive Gynecological Surgery',
      h1: 'Gynecological Laparoscopic Surgery in Dhaka',
      intro:
        'Trained with a Master’s degree in Gynecological Endoscopic Surgery (Laparoscopy & Hysteroscopy) from Delhi, India and holding FACS fellowship, Dr. Nargis Sultana Sumi performs minimally invasive gynecological procedures in Dhaka.',
      conditionsTitle: 'Laparoscopic & Hysteroscopic Procedures',
      conditions: [
        {
          name: 'Laparoscopic Ovarian Cystectomy',
          summary: 'Minimally invasive removal of ovarian cysts and endometriomas while preserving healthy ovarian tissue.',
        },
        {
          name: 'Laparoscopic Fibroid & Uterine Surgery',
          summary: 'Keyhole surgical approaches for symptomatic uterine fibroids and complex gynecological conditions when indicated.',
        },
        {
          name: 'Endometriosis & Fertility-Enhancing Laparoscopy',
          summary: 'Diagnostic and operative laparoscopy for pelvic endometriosis, adhesions, and fallopian tube assessment.',
        },
        {
          name: 'Hysteroscopy',
          summary: 'Incision-free uterine cavity evaluation and treatment for endometrial polyps, uterine septa, or abnormal bleeding.',
        },
      ],
      treatmentTitle: 'Benefits of Minimally Invasive Surgery',
      treatmentOverview:
        'Compared with traditional open abdominal surgery, laparoscopy and hysteroscopy use tiny incisions and high-definition visualization for precise surgical care.',
      treatmentPoints: [
        'Reduced intraoperative blood loss and less postoperative pain.',
        'Smaller incisions resulting in minimal scarring and lower wound infection risk.',
        'Shorter hospital stays and faster return to daily activities.',
        'Careful preoperative evaluation to confirm candidacy and surgical safety.',
      ],
      faqsTitle: 'Frequently Asked Questions on Laparoscopic Surgery',
      faqs: [
        {
          question: 'How long does recovery take after gynecological laparoscopy?',
          answer:
            'Recovery depends on the procedure performed, though most patients resume light daily activities within a few days to 1–2 weeks after diagnostic or minor operative laparoscopy.',
        },
        {
          question: 'When are laparoscopy and hysteroscopy used for infertility?',
          answer:
            'They help accurately diagnose and treat structural causes of subfertility such as tubal adhesions, endometriosis, ovarian cysts, uterine polyps, or uterine septa.',
        },
        {
          question: 'Is every patient a candidate for laparoscopic surgery?',
          answer:
            'Many gynecological procedures can be performed laparoscopically, though final suitability is determined after reviewing imaging, lesion size, prior surgeries, and overall health.',
        },
      ],
      relatedViews: [
        { view: 'services-gynecology', label: 'Gynecology & Infertility Care' },
        { view: 'services-obstetrics', label: 'Obstetrics & Pregnancy Care' },
      ],
      references: [
        { label: 'ACOG – Minimally Invasive Gynecologic Surgery', url: 'https://www.acog.org/' },
        { label: 'American College of Surgeons (ACS)', url: 'https://www.facs.org/' },
      ],
    },
  },
};

export const VERIFIED_CREDENTIALS = {
  bn: [
    'এমবিবিএস (MBBS) — রাজশাহী মেডিকেল কলেজ',
    'বিসিএস (স্বাস্থ্য) ক্যাডার',
    'এমসিপিএস (MCPS) ও এফসিপিএস (FCPS) — প্রসূতি ও স্ত্রীরোগ',
    'এফএসিএস (FACS) — আমেরিকান কলেজ অফ সার্জনস',
    'মাস্টার্স ইন গাইনি এন্ডোস্কোপিক সার্জারি (ল্যাপারোস্কপি ও হিসটেরোস্কপি) — দিল্লি, ভারত',
    'ফেলোশিপ ইন রিপ্রোডাকটিভ মেডিসিন অ্যান্ড এআরটি (টেস্ট টিউব বেবি)',
  ],
  en: [
    'MBBS — Rajshahi Medical College',
    'BCS (Health) Cadre',
    'MCPS & FCPS — Gynecology & Obstetrics',
    'FACS — Fellow of the American College of Surgeons',
    "Master's in Gynecological Endoscopic Surgery (Laparoscopy & Hysteroscopy) — Delhi, India",
    'Fellowship in Reproductive Medicine & ART (Test Tube Baby)',
  ],
};
