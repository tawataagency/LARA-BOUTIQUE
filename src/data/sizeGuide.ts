export interface SizeGuideRow {
  sizeLabel: string;
  iranianSize: string;
  bustCm: string;
  waistCm: string;
  hipCm: string;
}

export const SIZE_GUIDE_ROWS: SizeGuideRow[] = [
  {
    sizeLabel: 'S / سایز ۱',
    iranianSize: '۳۶ - ۳۸',
    bustCm: '۸۴ تا ۸۹',
    waistCm: '۶۶ تا ۷۲',
    hipCm: '۹۰ تا ۹۶',
  },
  {
    sizeLabel: 'M / سایز ۱',
    iranianSize: '۳۸ - ۴۰',
    bustCm: '۹۰ تا ۹۵',
    waistCm: '۷۳ تا ۷۸',
    hipCm: '۹۷ تا ۱۰۲',
  },
  {
    sizeLabel: 'L / سایز ۲',
    iranianSize: '۴۲',
    bustCm: '۹۶ تا ۱۰۱',
    waistCm: '۷۹ تا ۸۴',
    hipCm: '۱۰۳ تا ۱۰۸',
  },
  {
    sizeLabel: 'XL / سایز ۲',
    iranianSize: '۴۴ - ۴۶',
    bustCm: '۱۰۲ تا ۱۰۹',
    waistCm: '۸۵ تا ۹۲',
    hipCm: '۱۰۹ تا ۱۱۶',
  },
  {
    sizeLabel: 'فری‌سایز',
    iranianSize: '۳۶ تا ۴۴/۴۶',
    bustCm: 'الگوی آزاد',
    waistCm: 'کمر راحت',
    hipCm: 'مناسب تا ۱۱۴',
  },
];

export const SIZE_MEASUREMENT_TIPS = [
  'برای اندازه‌گیری دقیق، متر خیاطی را نه خیلی سفت و نه خیلی آزاد دور بدن نگه دارید.',
  'اگر در انتخاب بین دو سایز مردد هستید، برای بارانی و هودی سایز بزرگ‌تر را برای راحتی در لایه‌بندی انتخاب کنید.',
  'اندازه‌های درج‌شده در این پیش‌نمایش استاندارد و نمایشی هستند؛ پیش از خرید نهایی در دایرکت اینستاگرام اندازه دقیق همان کار را استعلام بگیرید.',
];
