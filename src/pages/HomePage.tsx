import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Sparkles, Ruler, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, getAllAvailableColors, SIZE_FILTER_OPTIONS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import trenchCoatImg from '../assets/images/lara_product_trench_coat_1798471258413.jpg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory, setIsSizeGuideOpen } = useStore();
  const [selectedColorHex, setSelectedColorHex] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');

  const availableColors = useMemo(() => getAllAvailableColors().slice(0, 8), []);

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.categoryId === activeCategory;
      const colorMatch =
        selectedColorHex === 'all' ||
        p.variants.some((v) => v.colorHex === selectedColorHex);
      const sizeMatch =
        selectedSize === 'all' ||
        p.variants.some((v) => v.sizeTag === selectedSize);
      return catMatch && colorMatch && sizeMatch;
    });
  }, [activeCategory, selectedColorHex, selectedSize]);

  const cozySeasonItems = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categoryId === 'hoodies' ||
          p.categoryId === 'dors' ||
          p.categoryId === 'loungewear' ||
          p.categoryId === 'seasonal'
      ),
    []
  );

  const hasActiveFilters =
    activeCategory !== 'all' || selectedColorHex !== 'all' || selectedSize !== 'all';

  const resetFilters = () => {
    setActiveCategory('all');
    setSelectedColorHex('all');
    setSelectedSize('all');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Dark Seasonal Collection Section */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-white pt-10 pb-10 sm:pb-12"
      >
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[#DFC496] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای منتخب {BRAND.persianName}
            </h2>
            <p className="text-xs text-stone-300 mt-1">
              آیتم‌های برگزیده کالکشن فصل با رنگ‌های گرم و خنثی
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                resetFilters();
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-[#F9F8F6] text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  setSelectedColorHex('all');
                  setSelectedSize('all');
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#DFC496]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-300 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/90 group-hover:text-white">
                  <span>مشاهده مدل‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#F4F1EC] p-1.5 shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform overflow-hidden">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Category, Color & Size Filters */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`کالکشن ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} مدل`}
            actionLabel="راهنمای سایزبندی"
            onAction={() => setIsSizeGuideOpen(true)}
          />

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Interactive Color & Size Filter Bar */}
          <div className="bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] p-3 sm:px-4 sm:py-3 mb-4 flex flex-wrap items-center justify-between gap-3">
            {/* Color Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold text-[var(--brand-muted)] whitespace-nowrap">
                فیلتر رنگ:
              </span>
              <button
                type="button"
                onClick={() => setSelectedColorHex('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border transition-colors ${
                  selectedColorHex === 'all'
                    ? 'bg-[var(--brand-dark)] text-white border-[var(--brand-dark)]'
                    : 'bg-[var(--brand-background)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]'
                }`}
              >
                همه
              </button>
              {availableColors.map((c) => {
                const active = selectedColorHex === c.colorHex;
                return (
                  <button
                    key={c.colorHex}
                    type="button"
                    onClick={() => setSelectedColorHex(active ? 'all' : c.colorHex)}
                    aria-label={`فیلتر رنگ ${c.colorName}`}
                    title={c.colorName}
                    className={`w-6 h-6 rounded-full border border-black/15 transition-transform cursor-pointer ${
                      active
                        ? 'ring-2 ring-[var(--brand-primary)] ring-offset-2 scale-110'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.colorHex }}
                  />
                );
              })}
            </div>

            {/* Size Filter & Reset */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold text-[var(--brand-muted)] whitespace-nowrap">
                سایز:
              </span>
              {SIZE_FILTER_OPTIONS.map((opt) => {
                const active = selectedSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedSize(opt.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                        : 'bg-[var(--brand-background)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>پاک کردن فیلتر</span>
                </button>
              )}
            </div>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="bg-[var(--brand-surface)] rounded-2xl border border-dashed border-[var(--brand-border)] p-8 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                محصولی با این ترکیب رنگ و سایز پیدا نشد
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-1">
                برای دیدن تمام لباس‌ها فیلترها را بازنشانی کنید.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <HorizontalProductCarousel
              products={filteredCatalog}
              promoBanner={
                <button
                  type="button"
                  onClick={() => navigate('/product/lara-trench-classic')}
                  className="w-full rounded-[22px] bg-gradient-to-b from-[#3A3024] via-[#2B2825] to-[#1E2022] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/10 text-[#DFC496] mx-auto">
                      <Sparkles className="w-6 h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      استایل هماهنگ فصل
                    </h3>
                    <p className="text-[11px] text-stone-300 leading-relaxed">
                      بارانی کلاسیک در کنار شومیز عاجی و شلوار بگ کاکائویی
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F9F8F6] text-[var(--brand-text)] text-xs font-bold">
                    <span>مشاهده بارانی</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              }
            />
          )}
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Seasonal Collection Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#24272B] via-[#3A3128] to-[#8F6B3A] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-semibold text-[#DFC496]">
                فروش حضوری و آنلاین · {BRAND.location}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                استایل‌های هماهنگ برای کمد روزمره تو
              </h2>
              <p className="text-xs sm:text-sm text-stone-200 mt-1.5 leading-relaxed">
                از راهنمای سایزبندی کمک بگیر، مدل‌های مکمل را ببین و خلاصه سفارشت را به‌سادگی در دایرکت اینستاگرام ارسال کن.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/lara-trench-classic')}
                  className="px-4 py-2 rounded-xl bg-[#F9F8F6] text-[var(--brand-text)] hover:bg-white text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده بارانی فصل
                </button>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>جدول سایزبندی</span>
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-[#F4F1EC] p-2 shadow-xl shrink-0 overflow-hidden">
              <img
                src={trenchCoatImg}
                alt="بارانی کمربنددار لارا بوتیک"
                loading="lazy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Cozy Season Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  setSelectedColorHex('all');
                  setSelectedSize('all');
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>مشاهده این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F4F1EC] p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="راحتی و گرمای فصل"
              subtitle="هودی، دورس، ست راحتی و بافت"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('hoodies');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={cozySeasonItems} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Style Marquee */}
      <BrandsMarquee />

      {/* 11. Style Magazine */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
