export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  location: string;
  orderMethod: string;
  instagramHandle: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lara-boutique',
  persianName: 'لارا بوتیک',
  latinName: 'LARA BOUTIQUE',
  domainTitle: 'پوشاک زنانه و دخترانه · کژوال و مینیمال',
  slogan: 'سادگی گرم، استایل هر روز تو',
  location: 'میانه، آذربایجان شرقی',
  orderMethod: 'ثبت سفارش از طریق دایرکت اینستاگرام و خرید حضوری',
  instagramHandle: 'lara.boutique',
  description:
    'لارا بوتیک، فروش حضوری و آنلاین انواع پوشاک زنانه و دخترانه شامل بارانی، مانتو، شلوار، شومیز، ست راحتی، دورس و هودی در میانه، آذربایجان شرقی با تمرکز بر استایل‌های کژوال، مینیمال و روزمره.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه لارا بوتیک؛ محصولات، قیمت‌ها، سایزها و موجودی نمایشی هستند و ثبت سفارش واقعی در این نسخه انجام نمی‌شود.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/182575645_154203873315849_8091684709006370825_n_04d9de96.jpg`,
  palette: {
    primary: '#8F6B3A',
    primaryHover: '#75562C',
    primarySoft: 'rgba(143, 107, 58, 0.12)',
    secondary: '#4A5D52',
    background: '#F9F8F6',
    surface: '#FFFFFF',
    surfaceAlt: '#F2EFE9',
    text: '#232528',
    muted: '#6B655D',
    border: '#E6E0D6',
    dark: '#24272B',
    darkElevated: '#2F3338',
  },
  searchKeywords: [
    'بارانی کمربنددار',
    'مانتو لینن',
    'شومیز سفید',
    'شلوار بگ',
    'هودی پاییزی',
    'ست راحتی',
    'دورس',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
