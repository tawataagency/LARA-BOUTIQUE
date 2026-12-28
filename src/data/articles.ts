import heroAutumnImg from '../assets/images/lara_hero_autumn_trench_1798471256786.jpg';
import mantoLinenImg from '../assets/images/lara_product_manto_linen_1798471258665.jpg';
import trousersWideImg from '../assets/images/lara_product_trousers_set_1798471255508.jpg';
import hoodieDorsImg from '../assets/images/lara_product_hoodie_dors_1798471259411.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-capsule-autumn',
    title: 'چگونه با ۶ لباس خنثی، یک کمد پاییزی هماهنگ و شیک بسازیم؟',
    excerpt:
      'با انتخاب هوشمندانه بارانی کرم، شلوار بگ کاکائویی، شومیز عاجی و هودی نخودی می‌توان ده‌ها ترکیب روزمره ساخت.',
    content: [
      'راز یک استایل مینیمال و مرتب، داشتن لباس‌های پرتعداد نیست؛ بلکه هماهنگی پالت رنگ بین آیتم‌های کلیدی است.',
      'وقتی بارانی شتری کرم را کنار شومیز عاجی و شلوار بگ کاکائویی قرار می‌دهید، تمام رنگ‌ها در یک خانواده گرم و آرام قرار می‌گیرند و انتخاب لباس روزانه بسیار سریع‌تر می‌شود.',
      'اضافه‌کردن یک هودی نخودی یا پلیور بافت استخوانی نیز تنوع کاربردی برای روزهای خنک‌تر پاییز و زمستان ایجاد می‌کند.',
    ],
    author: 'مجله لارا بوتیک',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroAutumnImg,
    featured: true,
  },
  {
    id: 'art-trench-layering',
    title: 'راهنمای ست‌کردن بارانی کمربنددار با شومیز، بافت و هودی',
    excerpt: 'ترفندهای ساده برای استفاده از یک بارانی کلاسیک در سه استایل روزمره، دانشگاهی و نیمه‌رسمی.',
    content: [
      'برای استایل نیمه‌رسمی، بارانی را با کمربند بسته روی شومیز آستین پلیسه و شلوار پیله‌دار بپوشید.',
      'در روزهای خنک و غیررسمی، قراردادن یک هودی نخودی زیر بارانی و بازگذاشتن دکمه‌ها، ترکیبی مدرن و کژوال می‌سازد.',
    ],
    author: 'تحریریه لارا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: hoodieDorsImg,
  },
  {
    id: 'art-wide-trousers-fit',
    title: 'در انتخاب شلوار بگ کمر بلند به چه نکاتی دقت کنیم؟',
    excerpt: 'بررسی قد مناسب دمپا، فرم پیله‌ها و انتخاب سایز دقیق بر اساس اندازه کمر و باسن.',
    content: [
      'شلوار بگ زمانی بهترین ایستایی را دارد که کمر آن دقیق روی خط کمر قرار بگیرد و پیله‌های جلو کشیده نشوند.',
      'پیش از انتخاب نهایی، حتماً اندازه دور کمر و قد شلوار را با جدول راهنمای سایزبندی فروشگاه مقایسه کنید.',
    ],
    author: 'تحریریه لارا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: trousersWideImg,
  },
  {
    id: 'art-linen-care',
    title: 'نکات شست‌وشو و نگهداری از مانتو لینن و بافت‌های لطیف',
    excerpt: 'راه‌های ساده برای جلوگیری از چروک عمیق، پرزدهی و تغییر فرم لباس‌های محبوبتان.',
    content: [
      'لباس‌های لینن را با آب سرد یا ولرم بشویید و زمانی که کمی نم دارند با حرارت ملایم از پشت اتو کنید.',
      'برای بافت‌ها و پلیورها، خشک‌کردن افقی روی حوله باعث می‌شود فرم سرشانه و قد لباس کاملاً حفظ شود.',
    ],
    author: 'تحریریه لارا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: mantoLinenImg,
  },
];
