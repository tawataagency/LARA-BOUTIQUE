export type CategoryId =
  | 'all'
  | 'coats'
  | 'trousers'
  | 'shomiz'
  | 'loungewear'
  | 'dors'
  | 'hoodies'
  | 'seasonal';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک کژوال و مینیمال لارا بوتیک',
  },
  {
    id: 'coats',
    title: 'بارانی و مانتو',
    shortTitle: 'بارانی و مانتو',
    description: 'بارانی‌های کمربنددار، مانتوهای لینن و مدل‌های روزمره',
  },
  {
    id: 'trousers',
    title: 'شلوار',
    shortTitle: 'شلوار',
    description: 'شلوارهای پارچه‌ای بگ، کمر بلند و فیت راحت',
  },
  {
    id: 'shomiz',
    title: 'شومیز',
    shortTitle: 'شومیز',
    description: 'شومیزهای نخی، پاپلین و استایل‌های ساده و شیک',
  },
  {
    id: 'loungewear',
    title: 'ست راحتی',
    shortTitle: 'ست راحتی',
    description: 'ست‌های دو تکه نرم و مناسب استفاده روزمره و منزل',
  },
  {
    id: 'dors',
    title: 'دورس',
    shortTitle: 'دورس',
    description: 'دورس‌های پنبه سنگین و قواره آزاد برای پاییز و زمستان',
  },
  {
    id: 'hoodies',
    title: 'هودی',
    shortTitle: 'هودی',
    description: 'هودی‌های کلاهدار داخل‌کرک با رنگ‌های گرم و خنثی',
  },
  {
    id: 'seasonal',
    title: 'پوشاک فصلی',
    shortTitle: 'پوشاک فصلی',
    description: 'پلیورهای بافت ریز، پافر و گزینه‌های گرم فصل',
  },
];
