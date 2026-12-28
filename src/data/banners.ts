import type { CategoryId } from './categories';

import heroAutumnImg from '../assets/images/lara_hero_autumn_trench_1798471256786.jpg';
import trenchCoatImg from '../assets/images/lara_product_trench_coat_1798471258413.jpg';
import mantoLinenImg from '../assets/images/lara_product_manto_linen_1798471258665.jpg';
import shomizBlouseImg from '../assets/images/lara_product_shomiz_blouse_1798471258893.jpg';
import hoodieDorsImg from '../assets/images/lara_product_hoodie_dors_1798471259411.jpg';
import trousersWideImg from '../assets/images/lara_product_trousers_set_1798471255508.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-autumn-collection',
    eyebrow: 'کالکشن پاییز و زمستان لارا بوتیک',
    title: 'سادگی گرم، استایل هر روز تو',
    subtitle: 'بارانی‌های کمربنددار، شومیزهای لطیف و بافت‌های خنثی برای ساخت یک کمد هماهنگ و شیک',
    ctaLabel: 'مشاهده کالکشن فصل',
    targetProductId: 'lara-trench-classic',
    image: heroAutumnImg,
    gradientBg: 'from-[#1E2023] via-[#26282C] to-[#3B332A]',
  },
  {
    id: 'slide-casual-hoodies',
    eyebrow: 'راحتی برای روزهای خنک',
    title: 'هودی، دورس و ست راحتی',
    subtitle: 'قواره‌های آزاد، پارچه‌های نرم و رنگ‌های گرم شنی، نخودی و اسپرسو برای استایل کژوال',
    ctaLabel: 'مشاهده هودی و دورس',
    targetCategory: 'hoodies',
    image: hoodieDorsImg,
    gradientBg: 'from-[#23211E] via-[#3A3128] to-[#24272B]',
  },
  {
    id: 'slide-minimal-workwear',
    eyebrow: 'ترکیب کاربردی چهارفصل',
    title: 'شومیز و شلوار بگ کمر بلند',
    subtitle: 'انتخاب‌های مرتب و خوش‌فرم برای دانشگاه، محل کار و قرارهای دوستانه',
    ctaLabel: 'دیدن شومیزها',
    targetCategory: 'shomiz',
    image: shomizBlouseImg,
    gradientBg: 'from-[#24272B] via-[#3A332B] to-[#1E2022]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-coats',
    tag: 'استایل بیرونی',
    title: 'بارانی و مانتو',
    subtitle: 'دوخت تمیز و رنگ‌های گرم',
    categoryId: 'coats',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#24272B] via-[#35302A] to-[#4A3B2B]',
  },
  {
    id: 'quad-shomiz',
    tag: 'ظرافت روزمره',
    title: 'شومیزهای مینیمال',
    subtitle: 'عاجی، شامپاینی و نخی',
    categoryId: 'shomiz',
    image: shomizBlouseImg,
    surfaceGradient: 'from-[#2C2824] via-[#453B30] to-[#24272B]',
  },
  {
    id: 'quad-trousers',
    tag: 'پایه هر استایل',
    title: 'شلوارهای بگ و کمر بلند',
    subtitle: 'راحت و خوش‌فرم',
    categoryId: 'trousers',
    image: trousersWideImg,
    surfaceGradient: 'from-[#232528] via-[#3D3129] to-[#2A2420]',
  },
  {
    id: 'quad-hoodies',
    tag: 'کژوال فصلی',
    title: 'هودی و دورس',
    subtitle: 'داخل‌کرک و قواره آزاد',
    categoryId: 'hoodies',
    image: hoodieDorsImg,
    surfaceGradient: 'from-[#2A2D31] via-[#3E372F] to-[#24272B]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-minimal', name: 'استایل مینیمال', subtitle: 'رنگ‌های گرم و خنثی' },
  { id: 'st-casual', name: 'کژوال روزمره', subtitle: 'راحتی و شیک‌پوشی' },
  { id: 'st-linen', name: 'بافت لینن', subtitle: 'خنک و تنفس‌پذیر' },
  { id: 'st-layer', name: 'لایه‌بندی پاییزی', subtitle: 'ترکیب شومیز و بافت' },
  { id: 'st-oversize', name: 'قواره آزاد', subtitle: 'فرم مدرن و راحت' },
  { id: 'st-warm', name: 'پالت شنی و موکا', subtitle: 'هماهنگ با هر آیتم' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-trench', name: 'بارانی و مانتو', subtitle: 'برش کلاسیک زنانه' },
  { id: 'st-wide', name: 'شلوار بگ', subtitle: 'کمر بلند و پیله‌دار' },
  { id: 'st-cotton', name: 'پنبه داخل‌کرک', subtitle: 'گرمای لطیف زمستان' },
  { id: 'st-lounge', name: 'ست راحتی', subtitle: 'مناسب منزل و سفر' },
  { id: 'st-mianeh', name: 'خرید حضوری', subtitle: 'میانه، آذربایجان شرقی' },
  { id: 'st-direct', name: 'سفارش آنلاین', subtitle: 'دایرکت اینستاگرام' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-manto',
    title: 'مانتوهای لینن و بارانی فصل',
    subtitle: 'مدل‌های سبک، خوش‌ایست و هماهنگ با شلوارهای بگ',
    categoryId: 'coats',
    image: mantoLinenImg,
  },
  {
    id: 'spot-trousers',
    title: 'ست‌های هماهنگ شومیز و شلوار',
    subtitle: 'انتخاب سریع برای استایل مرتب دانشگاه و محل کار',
    categoryId: 'trousers',
    image: trousersWideImg,
  },
];
