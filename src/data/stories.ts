import type { CategoryId } from './categories';

import trenchCoatImg from '../assets/images/lara_product_trench_coat_1798471258413.jpg';
import mantoLinenImg from '../assets/images/lara_product_manto_linen_1798471258665.jpg';
import shomizBlouseImg from '../assets/images/lara_product_shomiz_blouse_1798471258893.jpg';
import hoodieDorsImg from '../assets/images/lara_product_hoodie_dors_1798471259411.jpg';
import trousersWideImg from '../assets/images/lara_product_trousers_set_1798471255508.jpg';
import dorsCrewSvg from '../assets/images/lara_dors_crewneck.svg';
import loungeSetSvg from '../assets/images/lara_lounge_set.svg';
import seasonalKnitSvg from '../assets/images/lara_seasonal_knit.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'بارانی فصل',
    coverImage: trenchCoatImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'بارانی دو دکمه کمربنددار لارا',
        caption: 'انتخاب کلاسیک پاییز در رنگ شتری کرم و ذغالی، آماده ست‌کردن با شلوار بگ.',
        accentLabel: 'کالکشن پاییزه',
        targetProductId: 'lara-trench-classic',
        gradientClass: 'from-[#24272B] via-[#3A3024] to-[#1E2022]',
      },
      {
        id: 'st-1-2',
        headline: 'هماهنگی با شومیز و بافت',
        caption: 'دوخت آزاد سرشانه امکان لایه‌بندی راحت با پلیورهای سبک فصل را می‌دهد.',
        accentLabel: 'پیشنهاد استایل',
        targetProductId: 'lara-trench-classic',
        gradientClass: 'from-[#2B2620] via-[#4A3B2B] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-manto',
    title: 'مانتو لینن',
    coverImage: mantoLinenImg,
    slides: [
      {
        id: 'st-2-1',
        headline: 'مانتو مینیمال خاکی سنگی',
        caption: 'خنک، سبک و ساده با مچ پهن تاخورده برای استایل مرتب روزمره.',
        accentLabel: 'کژوال شیک',
        targetProductId: 'lara-manto-linen',
        gradientClass: 'from-[#2A2926] via-[#4A433A] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-shomiz',
    title: 'شومیز عاجی',
    coverImage: shomizBlouseImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ظرافت مچ پلیسه و دکمه مرواریدی',
        caption: 'شومیز عاجی چهارفصل لارا، قابل ترکیب با شلوار کاکائویی و بارانی کرم.',
        accentLabel: 'آیتم کاربردی',
        targetProductId: 'lara-shomiz-pearl',
        gradientClass: 'from-[#2E2A25] via-[#4E4234] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار بگ',
    coverImage: trousersWideImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار کمر بلند پیله‌دار کاکائویی',
        caption: 'برش آزاد و قد بلند که استایل را کشیده و مرتب نشان می‌دهد.',
        accentLabel: 'پایه کمد',
        targetProductId: 'lara-trousers-wide',
        gradientClass: 'from-[#24211E] via-[#4A392E] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی کرک‌دار',
    coverImage: hoodieDorsImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-5-1',
        headline: 'هودی اورسایز نخودی گرم',
        caption: 'داخل‌کرک نرم و کلاه دولایه برای روزهای خنک پاییز و زمستان.',
        accentLabel: 'راحتی پاییز',
        targetProductId: 'lara-hoodie-oat',
        gradientClass: 'from-[#262523] via-[#4A3F32] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس ساده',
    coverImage: dorsCrewSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'دورس یقه‌گرد پنبه سنگین',
        caption: 'آیتم بدون چاپ در تناژ گرم نسکافه‌ای و مشکی برای استایل مینیمال.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'lara-dors-crew',
        gradientClass: 'from-[#2B2622] via-[#504033] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-lounge',
    title: 'ست راحتی',
    coverImage: loungeSetSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست دو تکه بافت ریز شنی',
        caption: 'نرمی دلپذیر و رنگ‌بندی آرام برای منزل و سفر.',
        accentLabel: 'آرامش و استایل',
        targetProductId: 'lara-lounge-set',
        gradientClass: 'from-[#292622] via-[#473D32] to-[#24272B]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت فصل',
    coverImage: seasonalKnitSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'پلیور یقه ایستاده استخوانی',
        caption: 'ظرافت بافت پیچ برای ترکیب گرم زیر بارانی و پافر.',
        accentLabel: 'پاییز و زمستان',
        targetProductId: 'lara-seasonal-knit',
        gradientClass: 'from-[#24272B] via-[#3F3931] to-[#1E2022]',
      },
    ],
  },
];
