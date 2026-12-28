import type { CategoryId } from './categories';

import trenchCoatImg from '../assets/images/lara_product_trench_coat_1798471258413.jpg';
import mantoLinenImg from '../assets/images/lara_product_manto_linen_1798471258665.jpg';
import shomizBlouseImg from '../assets/images/lara_product_shomiz_blouse_1798471258893.jpg';
import hoodieDorsImg from '../assets/images/lara_product_hoodie_dors_1798471259411.jpg';
import trousersWideImg from '../assets/images/lara_product_trousers_set_1798471255508.jpg';
import dorsCrewSvg from '../assets/images/lara_dors_crewneck.svg';
import loungeSetSvg from '../assets/images/lara_lounge_set.svg';
import seasonalKnitSvg from '../assets/images/lara_seasonal_knit.svg';
import shomizPoplinSvg from '../assets/images/lara_shomiz_poplin.svg';
import seasonalVestSvg from '../assets/images/lara_seasonal_vest.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  sizeTag: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  complementaryIds?: string[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
  seasonLabel?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lara-trench-classic',
    title: 'بارانی دو دکمه کمربنددار لارا مدل Classic Trench',
    englishModel: 'Classic Trench Coat',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'coats',
    categoryLabel: 'بارانی و مانتو',
    seasonLabel: 'پاییز و بهار',
    image: trenchCoatImg,
    gallery: [trenchCoatImg, trousersWideImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن فصل',
    bestSellerRank: 1,
    complementaryIds: ['lara-trousers-wide', 'lara-shomiz-pearl', 'lara-seasonal-knit'],
    shortDescription:
      'بارانی کوتاه‌تر از مچ با کمربند قابل تنظیم، یقه انگلیسی کلاسیک و تن‌خور خوش‌فرم برای استایل روزمره و نیمه‌رسمی.',
    fullDescription:
      'این مدل نمایشی با دوخت تمیز، دکمه‌های هم‌رنگ و برش استاندارد روی شانه طراحی شده تا به‌راحتی روی شومیز یا بافت‌های سبک پاییزی قرار بگیرد. رنگ‌بندی گرم و خنثی آن با شلوارهای بگ کاکائویی و مشکی هماهنگ می‌شود.',
    variants: [
      {
        id: 'trench-camel-sm',
        label: 'شتری کرم · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'شتری کرم',
        colorHex: '#C4A47C',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 2890000,
        originalPrice: 3250000,
        stock: 6,
        image: trenchCoatImg,
      },
      {
        id: 'trench-camel-lxl',
        label: 'شتری کرم · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'شتری کرم',
        colorHex: '#C4A47C',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲-۴۶)',
        sizeTag: 'L/XL',
        price: 2890000,
        originalPrice: 3250000,
        stock: 4,
        image: trenchCoatImg,
      },
      {
        id: 'trench-charcoal-sm',
        label: 'مشکی ذغالی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'مشکی ذغالی',
        colorHex: '#2B2D30',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 2950000,
        stock: 3,
        image: trenchCoatImg,
      },
      {
        id: 'trench-olive-lxl',
        label: 'زیتونی سنگی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'زیتونی سنگی',
        colorHex: '#5A6151',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲-۴۶)',
        sizeTag: 'L/XL',
        price: 2950000,
        stock: 0,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'نوع پوشاک', value: 'بارانی دو دکمه کمربنددار زنانه (نمونه)' },
      { label: 'جنس پارچه', value: 'کجراه گاباردین مقاوم و سبک (اطلاعات نمایشی)' },
      { label: 'قد لباس', value: 'حدود ۹۵ سانتی‌متر' },
      { label: 'تن‌خور', value: 'نرمال و قابل تنظیم با کمربند' },
      { label: 'فصل مناسب', value: 'پاییز، اواخر زمستان و بهار' },
      { label: 'نحوه شست‌وشو', value: 'خشکشویی یا شست‌وشوی ملایم با آب سرد' },
    ],
    faqs: [
      {
        question: 'آیا برای زیر بارانی می‌توان از پلیور بافت استفاده کرد؟',
        answer: 'بله، الگوی آزاد آستین و سرشانه اجازه می‌دهد زیر این مدل از بافت نازک یا متوسط استفاده کنید.',
      },
      {
        question: 'ثبت سفارش و استعلام سایز چگونه انجام می‌شود؟',
        answer: 'در نسخه واقعی فروشگاه، سفارش و هماهنگی ارسال از طریق دایرکت اینستاگرام لارا بوتیک و یا خرید حضوری در میانه انجام می‌شود.',
      },
    ],
  },
  {
    id: 'lara-manto-linen',
    title: 'مانتو بلند لینن یقه دیپلمات لارا مدل Minimal Linen',
    englishModel: 'Minimal Linen Manto',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'coats',
    categoryLabel: 'بارانی و مانتو',
    seasonLabel: 'بهار و تابستان',
    image: mantoLinenImg,
    gallery: [mantoLinenImg, shomizBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    complementaryIds: ['lara-trousers-wide', 'lara-shomiz-poplin', 'lara-shomiz-pearl'],
    shortDescription:
      'مانتو مینیمال خنک با یقه دیپلمات، مچ پهن تاخورده و دکمه‌های چوبی مات برای استایل روزمره و اداری.',
    fullDescription:
      'طراحی ساده و آزاد مانتو لینن لارا با رنگ‌های طبیعی و خنثی، انتخابی سبک و راحت برای استفاده طولانی در طول روز است. برش راسته و مچ‌های پهن به این مدل حالتی مرتب و مدرن می‌دهد.',
    variants: [
      {
        id: 'manto-taupe-1',
        label: 'خاکی سنگی · سایز ۱ (۳۶-۴۰)',
        colorName: 'خاکی سنگی',
        colorHex: '#9C907F',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 1680000,
        originalPrice: 1920000,
        stock: 8,
        image: mantoLinenImg,
      },
      {
        id: 'manto-taupe-2',
        label: 'خاکی سنگی · سایز ۲ (۴۲-۴۶)',
        colorName: 'خاکی سنگی',
        colorHex: '#9C907F',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲-۴۶)',
        sizeTag: 'L/XL',
        price: 1680000,
        originalPrice: 1920000,
        stock: 5,
        image: mantoLinenImg,
      },
      {
        id: 'manto-cream-free',
        label: 'کرم استخوانی · فری‌سایز',
        colorName: 'کرم استخوانی',
        colorHex: '#DFD6C7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۴)',
        sizeTag: 'Free',
        price: 1650000,
        stock: 4,
        image: mantoLinenImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'لینن نخی سبک و تنفس‌پذیر (نمونه)' },
      { label: 'یقه و آستین', value: 'یقه دیپلمات با مچ برگردان پهن' },
      { label: 'قد مانتو', value: 'حدود ۱۱۵ سانتی‌متر' },
      { label: 'نکته نگهداری', value: 'اتوکشی با بخار ملایم از پشت پارچه' },
    ],
    faqs: [
      {
        question: 'آیا پارچه لینن پس از شست‌وشو تغییر فرم می‌دهد؟',
        answer: 'برای حفظ فرم طبیعی، شست‌وشوی ملایم با آب ۳۰ درجه و خشک‌کردن روی چوب‌لباسی توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'lara-shomiz-pearl',
    title: 'شومیز آستین پلیسه دکمه مرواریدی لارا',
    englishModel: 'Pleated Cuff Shomiz',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز',
    seasonLabel: 'چهارفصل',
    image: shomizBlouseImg,
    gallery: [shomizBlouseImg, trousersWideImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    complementaryIds: ['lara-trousers-wide', 'lara-trench-classic', 'lara-manto-linen'],
    shortDescription:
      'شومیز عاجی لطیف با مچ‌های پیلی‌دار ظریف و دکمه‌های مرواریدی، مناسب زیر مانتو و بارانی یا استایل مجلسی مینیمال.',
    fullDescription:
      'اگر به دنبال یک آیتم کاربردی برای ساخت استایل‌های هماهنگ هستید، این شومیز با فرم آزاد و سرشانه‌های افتاده به‌خوبی روی شلوار بگ کمر بلند می‌نشیند و ظاهری تمیز و زنانه می‌سازد.',
    variants: [
      {
        id: 'shomiz-ivory-sm',
        label: 'عاجی روشن · سایز ۳۶ تا ۴۰',
        colorName: 'عاجی روشن',
        colorHex: '#F3ECE0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 1180000,
        originalPrice: 1350000,
        stock: 9,
        image: shomizBlouseImg,
      },
      {
        id: 'shomiz-ivory-lxl',
        label: 'عاجی روشن · سایز ۴۲ تا ۴۶',
        colorName: 'عاجی روشن',
        colorHex: '#F3ECE0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲-۴۶)',
        sizeTag: 'L/XL',
        price: 1180000,
        originalPrice: 1350000,
        stock: 5,
        image: shomizBlouseImg,
      },
      {
        id: 'shomiz-champagne-sm',
        label: 'شامپاینی ملایم · سایز ۳۶ تا ۴۰',
        colorName: 'شامپاینی ملایم',
        colorHex: '#DCCBB2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 1220000,
        stock: 6,
        image: shomizBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پاپلین نخی نرم و سبک (نمونه)' },
      { label: 'جزئیات طراحی', value: 'مچ پیلی‌دار با دکمه‌های مرواریدی' },
      { label: 'قد شومیز', value: 'حدود ۷۰ سانتی‌متر' },
      { label: 'تن‌خور', value: 'راحت و آزاد' },
    ],
    faqs: [
      {
        question: 'آیا رنگ عاجی بدن‌نما است؟',
        answer: 'در نمونه توصیف‌شده، تراکم پارچه متوسط است و برای رنگ‌های روشن پوشیدن تاپ زیرین هم‌رنگ پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'lara-trousers-wide',
    title: 'شلوار پارچه‌ای بگ کمر بلند پیله‌دار لارا',
    englishModel: 'Tailored Wide Trousers',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'trousers',
    categoryLabel: 'شلوار',
    seasonLabel: 'چهارفصل',
    image: trousersWideImg,
    gallery: [trousersWideImg, trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    complementaryIds: ['lara-shomiz-pearl', 'lara-trench-classic', 'lara-seasonal-knit'],
    shortDescription:
      'شلوار بگ خوش‌ایست با پیله‌های جلویی، کمر بلند کش‌دوزی‌شده از داخل و پارچه لطیف مناسب چهارفصل.',
    fullDescription:
      'شلوار پارچه‌ای کمر بلند پیله‌دار یکی از پایه‌های اصلی کمد مینیمال است. دمپای آزاد و ریزش مرتب آن در کنار شومیز سفید، بافت استخوانی یا بارانی کرم ترکیبی چشم‌نواز می‌سازد.',
    variants: [
      {
        id: 'trousers-cocoa-38',
        label: 'کاکائویی گرم · سایز ۳۸',
        colorName: 'کاکائویی گرم',
        colorHex: '#7A5E4B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸',
        sizeTag: 'S/M',
        price: 1490000,
        originalPrice: 1720000,
        stock: 7,
        image: trousersWideImg,
      },
      {
        id: 'trousers-cocoa-40',
        label: 'کاکائویی گرم · سایز ۴۰',
        colorName: 'کاکائویی گرم',
        colorHex: '#7A5E4B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰',
        sizeTag: 'S/M',
        price: 1490000,
        originalPrice: 1720000,
        stock: 5,
        image: trousersWideImg,
      },
      {
        id: 'trousers-cocoa-42',
        label: 'کاکائویی گرم · سایز ۴۲',
        colorName: 'کاکائویی گرم',
        colorHex: '#7A5E4B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲',
        sizeTag: 'L/XL',
        price: 1490000,
        stock: 4,
        image: trousersWideImg,
      },
      {
        id: 'trousers-black-40',
        label: 'مشکی مات · سایز ۴۰',
        colorName: 'مشکی مات',
        colorHex: '#232528',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰',
        sizeTag: 'S/M',
        price: 1490000,
        stock: 6,
        image: trousersWideImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'فاستونی ظریف و کرپ پشمی سبک (نمونه)' },
      { label: 'فرم پاچه', value: 'گشاد (Wide Leg) با خط اتو مرتب' },
      { label: 'قد شلوار', value: 'حدود ۱۰۵ تا ۱۰۷ سانتی‌متر' },
      { label: 'فاق', value: 'بلند (High Waist)' },
    ],
    faqs: [
      {
        question: 'بین دو سایز چه عددی را انتخاب کنیم؟',
        answer: 'برای راحتی بیشتر در ناحیه کمر و باسن می‌توانید جدول راهنمای سایزبندی داخل صفحه را بررسی کنید و سایز نزدیک‌تر به دور کمر خود را برگزینید.',
      },
    ],
  },
  {
    id: 'lara-hoodie-oat',
    title: 'هودی اورسایز داخل‌کرک پاییزی لارا',
    englishModel: 'Cozy Oatmeal Hoodie',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'hoodies',
    categoryLabel: 'هودی',
    seasonLabel: 'پاییز و زمستان',
    image: hoodieDorsImg,
    gallery: [hoodieDorsImg, seasonalVestSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    complementaryIds: ['lara-seasonal-vest', 'lara-trousers-wide', 'lara-dors-crew'],
    shortDescription:
      'هودی نخودی گرم با کلاه دولایه، جیب کانگورویی و کش‌باف محکم در مچ و لبه پایین.',
    fullDescription:
      'این هودی با قواره آزاد و بافت داخل‌کرک نرم، انتخابی ایده‌آل برای روزهای خنک پاییز و استایل‌های دانشگاهی یا روزمره است. به‌آسانی زیر پافر و بارانی‌های اورسایز لایه‌بندی می‌شود.',
    variants: [
      {
        id: 'hoodie-oat-free',
        label: 'نخودی گرم · فری‌سایز (۳۶ تا ۴۶)',
        colorName: 'نخودی گرم',
        colorHex: '#D9C7AE',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۶)',
        sizeTag: 'Free',
        price: 1380000,
        originalPrice: 1580000,
        stock: 10,
        image: hoodieDorsImg,
      },
      {
        id: 'hoodie-espresso-free',
        label: 'قهوه‌ای اسپرسو · فری‌سایز (۳۶ تا ۴۶)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4E3B31',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۶)',
        sizeTag: 'Free',
        price: 1380000,
        originalPrice: 1580000,
        stock: 5,
        image: hoodieDorsImg,
      },
      {
        id: 'hoodie-slate-free',
        label: 'طوسی ملانژ · فری‌سایز (۳۶ تا ۴۶)',
        colorName: 'طوسی ملانژ',
        colorHex: '#8C8E91',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۶)',
        sizeTag: 'Free',
        price: 1380000,
        stock: 7,
        image: hoodieDorsImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس سه نخ پنبه داخل‌کرک (نمونه)' },
      { label: 'قواره', value: 'اورسایز راحت مناسب سایز ۳۶ تا ۴۶' },
      { label: 'قد هودی', value: 'حدود ۶۸ سانتی‌متر' },
      { label: 'نکته شست‌وشو', value: 'شست‌وشو با دمای ۳۰ درجه به‌صورت پشت‌ورو' },
    ],
    faqs: [
      {
        question: 'آیا کلاه هودی دولایه و ایستاده است؟',
        answer: 'بله، طراحی کلاه دولایه باعث می‌شود روی شانه فرم مرتبی داشته باشد.',
      },
    ],
  },
  {
    id: 'lara-dors-crew',
    title: 'دورس ساده یقه‌گرد پنبه سنگین لارا',
    englishModel: 'Heavyweight Dors Crewneck',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'dors',
    categoryLabel: 'دورس',
    seasonLabel: 'پاییز و زمستان',
    image: dorsCrewSvg,
    gallery: [dorsCrewSvg],
    hasVariants: true,
    bestSellerRank: 6,
    complementaryIds: ['lara-seasonal-vest', 'lara-trousers-wide', 'lara-shomiz-poplin'],
    shortDescription:
      'دورس مینیمال یقه‌گرد با کش‌باف ضخیم مچ و یقه، مناسب استایل لایه‌لایه روی شومیز یا زیر پافر.',
    fullDescription:
      'طراحی ساده بدون چاپ شلوغ این دورس اجازه می‌دهد آن را با هر شلوار جین یا پارچه‌ای ست کنید. از رنگ‌های خاکی و نسکافه‌ای برای ساخت یک کمد هماهنگ و گرم استفاده کنید.',
    variants: [
      {
        id: 'dors-mocha-free',
        label: 'نسکافه‌ای گرم · فری‌سایز',
        colorName: 'نسکافه‌ای گرم',
        colorHex: '#A89079',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۶)',
        sizeTag: 'Free',
        price: 1120000,
        originalPrice: 1290000,
        stock: 9,
        image: dorsCrewSvg,
      },
      {
        id: 'dors-black-free',
        label: 'مشکی مات · فری‌سایز',
        colorName: 'مشکی مات',
        colorHex: '#232528',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۶)',
        sizeTag: 'Free',
        price: 1120000,
        stock: 6,
        image: dorsCrewSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس پنبه با تراکم بالا (نمونه)' },
      { label: 'نوع یقه', value: 'یقه‌گرد کش‌باف' },
      { label: 'تن‌خور', value: 'آزاد (Relaxed Fit)' },
    ],
    faqs: [],
  },
  {
    id: 'lara-lounge-set',
    title: 'ست راحتی دو تکه بافت ریز لارا',
    englishModel: 'Soft Knit Lounge Set',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'loungewear',
    categoryLabel: 'ست راحتی',
    seasonLabel: 'چهارفصل',
    image: loungeSetSvg,
    gallery: [loungeSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    complementaryIds: ['lara-hoodie-oat', 'lara-seasonal-knit'],
    shortDescription:
      'ست بلوز و شلوار کمرکش نرم در تناژ شنی و موکا، مناسب استایل خانگی شیک و سفر.',
    fullDescription:
      'ست دو تکه لارا از بافت ریز سبک و تنفس‌پذیر تشکیل شده که در عین راحتی کامل، ظاهری مرتب و مینیمال برای استفاده روزانه در منزل و سفر دارد.',
    variants: [
      {
        id: 'lounge-sand-sm',
        label: 'کرم شنی · سایز ۱ (۳۶-۴۰)',
        colorName: 'کرم شنی',
        colorHex: '#D5C6B4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 1590000,
        originalPrice: 1850000,
        stock: 8,
        image: loungeSetSvg,
      },
      {
        id: 'lounge-sand-lxl',
        label: 'کرم شنی · سایز ۲ (۴۲-۴۶)',
        colorName: 'کرم شنی',
        colorHex: '#D5C6B4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (۴۲-۴۶)',
        sizeTag: 'L/XL',
        price: 1590000,
        originalPrice: 1850000,
        stock: 5,
        image: loungeSetSvg,
      },
      {
        id: 'lounge-mocha-sm',
        label: 'موکا · سایز ۱ (۳۶-۴۰)',
        colorName: 'موکا',
        colorHex: '#8C7460',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (۳۶-۴۰)',
        sizeTag: 'S/M',
        price: 1590000,
        stock: 4,
        image: loungeSetSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'بلوز آستین بلند + شلوار دمپا آزاد' },
      { label: 'جنس پارچه', value: 'تریکو بافت ریز لطیف (نمونه)' },
      { label: 'نحوه نگهداری', value: 'خشک‌کردن روی سطح صاف بدون آویزان‌کردن سنگین' },
    ],
    faqs: [],
  },
  {
    id: 'lara-seasonal-knit',
    title: 'پلیور بافت یقه ایستاده فصلی لارا',
    englishModel: 'Mock-Neck Cable Knit',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'seasonal',
    categoryLabel: 'پوشاک فصلی',
    seasonLabel: 'پاییز و زمستان',
    image: seasonalKnitSvg,
    gallery: [seasonalKnitSvg],
    hasVariants: true,
    bestSellerRank: 8,
    complementaryIds: ['lara-trench-classic', 'lara-trousers-wide', 'lara-seasonal-vest'],
    shortDescription:
      'پلیور بافت نرم با طرح پیچ ظریف و رنگ استخوانی، ایده‌آل برای زیر بارانی و پالتو.',
    fullDescription:
      'این پلیور بافت لطیف با یقه نیم‌ایستاده و گرمای متعادل، بدون ایجاد حجم اضافه به‌راحتی زیر بارانی‌های پاییزی و جلیقه‌های فصلی قرار می‌گیرد.',
    variants: [
      {
        id: 'knit-cream-free',
        label: 'استخوانی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'استخوانی',
        colorHex: '#EFEAE2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۴)',
        sizeTag: 'Free',
        price: 1340000,
        stock: 6,
        image: seasonalKnitSvg,
      },
      {
        id: 'knit-caramel-free',
        label: 'کاراملی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'کاراملی',
        colorHex: '#B68456',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۴)',
        sizeTag: 'Free',
        price: 1340000,
        stock: 3,
        image: seasonalKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت', value: 'نخ اکرلیک لطیف بدون پرزدهی (نمونه)' },
      { label: 'مدل یقه', value: 'نیم‌اسکی / ایستاده راحت' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [],
  },
  {
    id: 'lara-shomiz-poplin',
    title: 'شومیز کژوال دو جیب پاپلین لارا',
    englishModel: 'Casual Pocket Shomiz',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز',
    seasonLabel: 'چهارفصل',
    image: shomizPoplinSvg,
    gallery: [shomizPoplinSvg],
    hasVariants: false,
    bestSellerRank: 9,
    complementaryIds: ['lara-trousers-wide', 'lara-manto-linen'],
    shortDescription:
      'شومیز نخی کاربردی با دو جیب جلو و رنگ بژ گرم، مناسب ست روزمره یا لایه‌بندی زیر دورس.',
    fullDescription:
      'شومیز دو جیب پاپلین با تن‌خور نیمه‌آزاد، برای استفاده تنها در روزهای معتدل و یا به‌عنوان لایه زیرین زیر دورس و بافت در پاییز کاربرد فراوان دارد.',
    variants: [
      {
        id: 'poplin-beige-std',
        label: 'بژ شنی · فری‌سایز (۳۸ تا ۴۴)',
        colorName: 'بژ شنی',
        colorHex: '#D4C7B8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۸-۴۴)',
        sizeTag: 'Free',
        price: 1050000,
        originalPrice: 1200000,
        stock: 11,
        image: shomizPoplinSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ پاپلین نرم و کم‌چروک (نمونه)' },
      { label: 'جزئیات', value: 'دو جیب رویی و دکمه‌های هم‌تناژ' },
      { label: 'قد کار', value: 'حدود ۷۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'lara-seasonal-vest',
    title: 'پافر و جلیقه کوتاه فصلی لارا',
    englishModel: 'Minimal Quilted Vest',
    brandName: 'LARA BOUTIQUE',
    categoryId: 'seasonal',
    categoryLabel: 'پوشاک فصلی',
    seasonLabel: 'پاییز و زمستان',
    image: seasonalVestSvg,
    gallery: [seasonalVestSvg],
    hasVariants: true,
    complementaryIds: ['lara-hoodie-oat', 'lara-dors-crew', 'lara-seasonal-knit'],
    shortDescription:
      'جلیقه سبک و گرم ذغالی با دکمه‌های طلایی شامپاینی، هماهنگ با هودی و دورس.',
    fullDescription:
      'پافر کوتاه لارا با یقه ایستاده و لایه‌بندی سبک، برای تکمیل استایل‌های روزمره پاییز و زمستان در کنار هودی نخودی یا دورس نسکافه‌ای طراحی شده است.',
    variants: [
      {
        id: 'vest-charcoal-free',
        label: 'ذغالی مات · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'ذغالی مات',
        colorHex: '#3B3D40',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۴)',
        sizeTag: 'Free',
        price: 1750000,
        stock: 7,
        image: seasonalVestSvg,
      },
      {
        id: 'vest-beige-free',
        label: 'کرم بژ · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'کرم بژ',
        colorHex: '#CBBBA6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶-۴۴)',
        sizeTag: 'Free',
        price: 1750000,
        stock: 4,
        image: seasonalVestSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه میکرو مات ضدباد سبک (نمونه)' },
      { label: 'بسته‌شدن', value: 'دکمه فشاری شامپاینی' },
      { label: 'قد پافر', value: 'حدود ۶۴ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

export function getAllAvailableColors(): { colorHex: string; colorName: string }[] {
  const map = new Map<string, string>();
  for (const product of PRODUCTS) {
    for (const v of product.variants) {
      if (!map.has(v.colorHex)) {
        map.set(v.colorHex, v.colorName);
      }
    }
  }
  return Array.from(map.entries()).map(([colorHex, colorName]) => ({
    colorHex,
    colorName,
  }));
}

export const SIZE_FILTER_OPTIONS = [
  { id: 'all', label: 'همه سایزها' },
  { id: 'S/M', label: 'S/M (۳۶-۴۰)' },
  { id: 'L/XL', label: 'L/XL (۴۲-۴۶)' },
  { id: 'Free', label: 'فری‌سایز' },
];
