import { useState } from 'react';
import {
  Armchair,
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Gauge,
  Layers,
  Mail,
  Minus,
  Percent,
  Phone,
  Plus,
  ShieldCheck,
  Sun,
  TrendingDown,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  ADVANTAGES,
  APPLICATION_CASES,
  AdvantageItem,
  FAQ_ITEMS,
  HERO_METRICS,
  REVIEWS,
  TECH_FEATURES,
  TURNKEY_GUARANTEES,
  WORK_STEPS,
} from './data/content';
import { BrandLogo, Header } from './components/Header';
import { ImageWithFallback } from './components/ImageWithFallback';
import { LeadForm } from './components/LeadForm';
import { ConsultationModal, PrivacyPolicyModal } from './components/Modals';
import { QuickEstimator } from './components/QuickEstimator';

function AdvantageIcon({ name }: { name: AdvantageItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#F25C05]';
  switch (name) {
    case 'trending-down':
      return <TrendingDown className={cls} strokeWidth={1.75} />;
    case 'zap':
      return <Zap className={cls} strokeWidth={1.75} />;
    case 'shield-check':
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
    case 'clock':
      return <Clock className={cls} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} />;
    case 'check-circle':
      return <CheckCircle2 className={cls} strokeWidth={1.75} />;
    case 'armchair':
      return <Armchair className={cls} strokeWidth={1.75} />;
    case 'wrench':
      return <Wrench className={cls} strokeWidth={1.75} />;
    case 'sun':
      return <Sun className={cls} strokeWidth={1.75} />;
    case 'percent':
      return <Percent className={cls} strokeWidth={1.75} />;
    case 'file-text':
      return <FileText className={cls} strokeWidth={1.75} />;
    case 'gauge':
      return <Gauge className={cls} strokeWidth={1.75} />;
  }
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState<string>(
    'Рассчитаем стоимость отопления для вашего объекта'
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [activeTechId, setActiveTechId] = useState<string>(TECH_FEATURES[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const openConsultation = (title?: string) => {
    setModalTitle(title ?? 'Рассчитаем стоимость отопления для вашего объекта');
    setModalOpen(true);
  };

  const activeTech = TECH_FEATURES.find((item) => item.id === activeTechId) ?? TECH_FEATURES[0];
  const [featuredCase, ...secondaryCases] = APPLICATION_CASES;

  return (
    <div id="top" className="min-h-screen bg-[#0C1018] text-[#12161F]">
      {/* 1. Header — Single crisp row with official DD-Company logo + region label */}
      <Header onOpenConsultation={(title) => openConsultation(title)} />

      <main>
        {/* 2. Hero Section — Editorial Asymmetric Composition */}
        <section className="relative overflow-hidden bg-[#0C1018] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_75%_0%,rgba(242,92,5,0.14),transparent_65%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
            {/* Editorial Headline & Action Row */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <p className="text-xs sm:text-[13px] font-bold tracking-wide text-[#FF7A2F]">
                  Европейское би-карбоновое электроотопление
                </p>
                <h1 className="mt-3.5 text-[2.1rem] font-extrabold leading-[1.07] tracking-[-0.025em] text-white sm:text-[3rem] lg:text-[3.55rem]">
                  Би-карбоновый тёплый пол и электроотопление{' '}
                  <span className="text-[#FF6B1A]">«под ключ»</span>
                </h1>
              </div>

              <div className="flex flex-col justify-end lg:col-span-4 lg:pb-1">
                <p className="text-[15px] leading-[1.65] text-slate-300">
                  Основное или дополнительное отопление без котла и радиаторов. Индивидуальное
                  изготовление под ваши размеры, доставка и монтаж за 1 день. Указ №240 и рассрочка
                  0%.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultation('Бесплатный расчёт стоимости электроотопления')}
                    className="btn-ember inline-flex min-h-[50px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white whitespace-nowrap cursor-pointer"
                  >
                    <span>Рассчитать стоимость</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>

                  <a
                    href="#technology"
                    className="inline-flex min-h-[50px] items-center justify-center gap-1.5 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/50 hover:text-white whitespace-nowrap"
                  >
                    <span>О технологии</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0 text-[#FF7A2F]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Asymmetric Visual + Metrics Spread */}
            <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:items-stretch">
              {/* Primary Official DD-Company 3D House Cutaway */}
              <div className="lg:col-span-8">
                <div className="relative h-full min-h-[260px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-white/12 bg-[#141925]">
                  <ImageWithFallback
                    src="/images/dd/slider6.png.webp"
                    alt="Схема би-карбонового электроотопления и обогрева дома DD-Company"
                    fallbackTitle="Система электроотопления DD-Company"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C1018]/90 via-[#0C1018]/10 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                    <div>
                      <p className="text-xs font-bold text-[#FF873D]">
                        Комплексное отопление дома и тёплый пол
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-white">
                        Равномерный прогрев комнат без мокрой стяжки, труб и котельной
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-300">
                      Сертификаты ЕС и СНГ
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Secondary Official Wi-Fi Photo + Compact 2x2 Key Metrics */}
              <div className="flex flex-col gap-5 lg:col-span-4">
                <div className="relative min-h-[190px] flex-1 overflow-hidden rounded-2xl border border-white/12 bg-[#141925]">
                  <ImageWithFallback
                    src="/images/dd/slider1.png.webp"
                    alt="Управление электроотоплением загородного дома DD-Company со смартфона"
                    fallbackTitle="Wi-Fi управление отоплением"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C1018]/88 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <p className="text-xs font-bold text-[#FF873D]">Умный дом · Wi-Fi</p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Управление температурой со смартфона
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10">
                  {HERO_METRICS.map((metric) => (
                    <div key={metric.label} className="bg-[#131823] p-4 sm:p-5">
                      <div
                        className="text-2xl sm:text-[1.65rem] font-extrabold leading-none tracking-tight text-[#FF6B1A] tabular-nums"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-2 text-xs font-semibold text-slate-200">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Technology Section (#FFFFFF) — Synchronized Interactive Showcase */}
        <section id="technology" className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E65100]">
                  Инженерная основа
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#12161F]">
                  Уникальная технология би-карбонового кабеля
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-relaxed text-slate-600">
                  Выберите ключевой узел системы — покажем, как устроен би-карбоновый мат и почему
                  он служит десятилетиями без потери эффективности.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Left Interactive Editorial Selector */}
              <div className="flex flex-col justify-between gap-3 lg:col-span-5">
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {TECH_FEATURES.map((feature) => {
                    const isActive = activeTech.id === feature.id;
                    return (
                      <div key={feature.id}>
                        <button
                          type="button"
                          onClick={() => setActiveTechId(feature.id)}
                          aria-expanded={isActive}
                          className="group flex w-full items-start gap-4 py-5 text-left transition-colors cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 text-sm font-extrabold tabular-nums transition-colors ${
                              isActive
                                ? 'text-[#F25C05]'
                                : 'text-slate-400 group-hover:text-[#12161F]'
                            }`}
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {feature.number}
                          </span>
                          <div className="flex-1">
                            <h3
                              className={`text-lg font-extrabold leading-snug transition-colors ${
                                isActive
                                  ? 'text-[#12161F]'
                                  : 'text-slate-500 group-hover:text-[#12161F]'
                              }`}
                            >
                              {feature.title}
                            </h3>

                            <div className="accordion-content" data-open={isActive}>
                              <div className="accordion-inner">
                                <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                                  {feature.description}
                                </p>
                                <ul className="mt-4 space-y-2 pb-1">
                                  {feature.specs.map((spec) => (
                                    <li
                                      key={spec}
                                      className="flex items-center gap-2 text-xs font-bold text-[#12161F]"
                                    >
                                      <Check className="h-3.5 w-3.5 text-[#F25C05] shrink-0" />
                                      <span>{spec}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => openConsultation('Подбор би-карбоновой системы под мой объект')}
                    className="inline-flex min-h-[48px] items-center gap-2.5 text-sm font-extrabold text-[#E65100] transition-colors hover:text-[#12161F] cursor-pointer"
                  >
                    <span>Подобрать систему и узнать цену для вашего объекта</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>

              {/* Right Synchronized Official DD-Company Visual Stage */}
              <div className="lg:col-span-7">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9]">
                  <div className="relative flex-1 min-h-[280px] sm:min-h-[410px] overflow-hidden bg-[#12161F]">
                    <ImageWithFallback
                      key={activeTech.image}
                      src={activeTech.image}
                      alt={activeTech.imageAlt}
                      fallbackTitle={activeTech.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-extrabold text-[#F25C05] tabular-nums"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {activeTech.number}
                      </span>
                      <span className="text-sm font-bold text-[#12161F]">
                        {activeTech.imageCaption}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                      Толщина 2,8 мм · до 250°C
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Applications & Turnkey Standards (#F4F6F9) — Asymmetric 1+2 Magazine Layout */}
        <section id="applications" className="bg-[#F4F6F9] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E65100]">
                  Сферы применения и сервис под ключ
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#12161F]">
                  Одно инженерное решение — от жилого дома до бани и тёплых стен
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openConsultation('Вызов инженера на бесплатный замер')}
                className="inline-flex min-h-[46px] w-fit items-center justify-center gap-2 rounded-xl border border-[#12161F] bg-transparent px-5 py-2.5 text-sm font-bold text-[#12161F] transition-colors hover:bg-[#12161F] hover:text-white whitespace-nowrap cursor-pointer"
              >
                <span>Вызвать инженера на замер</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            {/* Featured Wide Horizontal Card (1) */}
            <article className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12">
              <div className="relative min-h-[260px] sm:min-h-[340px] lg:col-span-7 bg-[#12161F]">
                <ImageWithFallback
                  src={featuredCase.image}
                  alt={featuredCase.imageAlt}
                  fallbackTitle={featuredCase.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                <div>
                  <p className="text-xs font-bold text-[#E65100]">{featuredCase.tag}</p>
                  <h3 className="mt-2.5 text-2xl font-extrabold leading-snug text-[#12161F]">
                    {featuredCase.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    {featuredCase.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-5">
                  <div className="text-xs font-bold text-[#12161F]">{featuredCase.highlight}</div>
                  <button
                    type="button"
                    onClick={() => openConsultation(`Расчёт: ${featuredCase.title}`)}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#E65100] transition-colors hover:text-[#12161F] cursor-pointer"
                  >
                    <span>Рассчитать для дома или квартиры</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Secondary 2-Column Editorial Spread */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryCases.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="relative h-60 sm:h-72 overflow-hidden bg-[#12161F]">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-xs font-bold text-[#E65100]">{item.tag}</p>
                      <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#12161F]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <span className="text-xs font-bold text-[#12161F]">{item.highlight}</span>
                      <button
                        type="button"
                        onClick={() => openConsultation(`Расчёт: ${item.title}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E65100] transition-colors hover:text-[#12161F] whitespace-nowrap cursor-pointer"
                      >
                        <span>Узнать цену</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Clean 4-Column Turnkey Guarantee Rail */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {TURNKEY_GUARANTEES.map((g, idx) => (
                <div
                  key={g.label}
                  className={`p-6 ${idx === 1 ? 'sm:border-l sm:border-slate-200 lg:border-l-0' : ''} ${
                    idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0' : ''
                  }`}
                >
                  <span className="text-xs font-bold text-[#E65100]">{g.label}</span>
                  <h3 className="mt-2 text-[15px] font-extrabold text-[#12161F]">{g.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{g.detail}</p>
                </div>
              ))}
            </div>

            {/* Embedded Online Estimator */}
            <div className="mt-10">
              <QuickEstimator onRequestEstimate={(summaryTitle) => openConsultation(summaryTitle)} />
            </div>
          </div>
        </section>

        {/* 5. 12 Advantages — Swiss Architectural Hairline Matrix (#FFFFFF) */}
        <section id="advantages" className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E65100]">
                  Инженерные и финансовые плюсы
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#12161F]">
                  Преимущества систем DD-Company
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-slate-600">
                12 причин, почему би-карбоновый тёплый пол выбирают для основного и дополнительного
                отопления домов и квартир.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-200/85">
              <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {ADVANTAGES.map((adv, index) => (
                  <div
                    key={adv.id}
                    className="group flex flex-col justify-between bg-white p-6 sm:p-7 transition-colors duration-150 hover:bg-[#FFF9F5]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F25C05]/[0.08]">
                          <AdvantageIcon name={adv.icon} />
                        </div>
                        <span className="text-xs font-bold text-slate-300 tabular-nums transition-colors group-hover:text-[#F25C05]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[15.5px] font-extrabold leading-snug text-[#12161F]">
                        {adv.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. 5 Steps to Warmth (#0C1018) — Clean Architectural Process */}
        <section id="steps" className="bg-[#0C1018] py-20 sm:py-24 lg:py-28 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#FF7A2F]">
                  Прозрачный порядок работ
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
                  Как мы работаем — 5 шагов к теплу
                </h2>
              </div>

              <button
                type="button"
                onClick={() => openConsultation('Запись на бесплатный выезд инженера')}
                className="btn-ember inline-flex min-h-[50px] w-fit items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white whitespace-nowrap cursor-pointer"
              >
                <span>Записаться на бесплатный замер</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            {/* Interactive Filling Progress Bar */}
            <div className="mt-12">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-400">
                  Выбран этап{' '}
                  <strong className="font-extrabold text-white tabular-nums">
                    {activeStepIdx + 1} из {WORK_STEPS.length}
                  </strong>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span className="text-[#FF8A4C]">{WORK_STEPS[activeStepIdx].title}</span>
                </span>
                <span className="font-bold text-slate-400 tabular-nums">
                  {Math.round(((activeStepIdx + 1) / WORK_STEPS.length) * 100)}%
                </span>
              </div>

              <div
                aria-hidden="true"
                className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E65100] via-[#F25C05] to-[#FF924C] shadow-[0_0_16px_rgba(242,92,5,0.65)] transition-[width] duration-300 ease-out"
                  style={{ width: `${((activeStepIdx + 1) / WORK_STEPS.length) * 100}%` }}
                />
              </div>
            </div>

            <ol className="mt-5 grid grid-cols-1 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/12 bg-[#131823] lg:grid-cols-5 lg:divide-x lg:divide-y-0">
              {WORK_STEPS.map((step, idx) => {
                const isSelected = idx === activeStepIdx;
                const isCompleted = idx <= activeStepIdx;
                return (
                  <li key={step.number} className="relative flex">
                    <button
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      onMouseEnter={() => setActiveStepIdx(idx)}
                      onFocus={() => setActiveStepIdx(idx)}
                      aria-pressed={isSelected}
                      className={`group relative flex w-full flex-col justify-between p-6 sm:p-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F25C05] cursor-pointer ${
                        isSelected
                          ? 'bg-[#1A2233]'
                          : isCompleted
                            ? 'bg-[#151B28] hover:bg-[#192030]'
                            : 'bg-[#131823] hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ${
                          isSelected
                            ? 'bg-[#F25C05] opacity-100'
                            : isCompleted
                              ? 'bg-[#F25C05]/45 opacity-100'
                              : 'opacity-0'
                        }`}
                      />
                      <div>
                        <span
                          className={`text-3xl font-extrabold leading-none tabular-nums transition-colors duration-200 ${
                            isSelected
                              ? 'text-[#FF6B1A]'
                              : isCompleted
                                ? 'text-[#F25C05]/80'
                                : 'text-slate-500 group-hover:text-[#FF6B1A]'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {step.number}
                        </span>
                        <h3
                          className={`mt-5 text-base font-bold leading-snug transition-colors duration-200 ${
                            isCompleted ? 'text-white' : 'text-slate-200 group-hover:text-white'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-300">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 7. Client Reviews (#F4F6F9) */}
        <section id="reviews" className="bg-[#F4F6F9] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E65100]">
                  Опыт владельцев домов и квартир
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#12161F]">
                  Отзывы наших клиентов
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-slate-600">
                Реальные показатели расхода, скорости монтажа и комфорта после запуска би-карбоновой
                системы отопления.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="text-sm font-extrabold text-[#12161F]">{review.name}</div>
                        <div className="mt-1 text-xs font-medium text-slate-500">
                          {review.objectMeta}
                        </div>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <div
                          className="text-2xl font-extrabold leading-none text-[#E65100] tabular-nums"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {review.metricValue}
                        </div>
                        <div className="mt-1 text-[11px] font-medium text-slate-500">
                          {review.metricLabel}
                        </div>
                      </div>
                    </div>

                    <blockquote className="mt-5 text-[15px] leading-[1.7] text-[#12161F]">
                      «{review.quote}»
                    </blockquote>
                  </div>

                  <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700">
                    Итог: {review.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ Section — Asymmetric 2-Column Editorial Accordion (#FFFFFF) */}
        <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E65100]">
                  Ответы инженеров
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#12161F]">
                  Частые вопросы
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                  Отвечаем на главные вопросы об основном электроотоплении дома, напольных
                  покрытиях, гарантии 50 лет и подключении льготного тарифа.
                </p>

                <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F4F6F9] p-6">
                  <p className="text-sm font-extrabold text-[#12161F]">
                    Остались технические вопросы?
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Позвоните нам напрямую или оставьте заявку — инженер проконсультирует по вашему
                    проекту.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <button
                      type="button"
                      onClick={() => openConsultation('Вопрос инженеру DD-Company')}
                      className="btn-ember inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                    >
                      <span>Задать вопрос инженеру</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                    <a
                      href="tel:+375296532837"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2 text-sm font-bold tabular-nums text-[#12161F] transition-colors hover:border-[#F25C05] hover:text-[#E65100]"
                    >
                      <Phone className="h-4 w-4 text-[#F25C05]" />
                      <span>+375 (29) 653-28-37</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          aria-controls={`panel-${item.id}`}
                          className="group flex w-full min-h-[68px] items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#F25C05] cursor-pointer"
                        >
                          <span className="flex items-baseline gap-3.5">
                            <span className="text-xs font-bold text-[#F25C05] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[16px] sm:text-[17px] font-bold leading-snug text-[#12161F] transition-colors group-hover:text-[#E65100]">
                              {item.question}
                            </span>
                          </span>
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isOpen
                                ? 'border-[#F25C05] bg-[#F25C05] text-white'
                                : 'border-slate-200 bg-[#F4F6F9] text-[#12161F] group-hover:border-[#F25C05]/50'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        <div
                          id={`panel-${item.id}`}
                          className="accordion-content"
                          data-open={isOpen}
                        >
                          <div className="accordion-inner">
                            <p className="pb-6 pl-7 pr-4 text-[15px] leading-[1.7] text-slate-600">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Final Lead Capture Section (#0C1018) */}
        <section id="contacts" className="relative overflow-hidden bg-[#0C1018] py-20 sm:py-24 lg:py-28 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_80%_45%,rgba(242,92,5,0.14),transparent_68%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#FF7A2F]">
                  Бесплатный инженерный расчёт
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
                  Получите точную смету на би-карбоновое отопление под ваш дом
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  Подготовим расчёт мощности, количества контуров и ориентировочных зимних платежей
                  по льготному тарифу. Выезд инженера на замер и демонстрация кабеля — бесплатно.
                </p>

                <ul className="mt-8 space-y-3.5 text-sm sm:text-[15px] text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F25C05]" />
                    <span>Индивидуальное изготовление мата под геометрию комнат за ~4 дня</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F25C05]" />
                    <span>Оформление по Указу №240, материнскому капиталу и в рассрочку 0%</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F25C05]" />
                    <span>Официальный договор, сертификаты ЕС/СНГ и гарантия 50 лет</span>
                  </li>
                </ul>

                <div className="mt-9 border-t border-white/12 pt-7">
                  <div className="text-xs font-medium text-slate-400">Связаться напрямую</div>
                  <a
                    href="tel:+375296532837"
                    className="mt-1.5 inline-flex items-center gap-2 text-lg font-extrabold tabular-nums text-white transition-colors hover:text-[#FF8A4C]"
                  >
                    <Phone className="h-4 w-4 text-[#F25C05]" />
                    +375 (29) 653-28-37
                  </a>
                  <a
                    href="mailto:ddcompanyminsk@gmail.com"
                    className="mt-2 block w-fit text-sm font-medium text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#FF8A4C]"
                  >
                    ddcompanyminsk@gmail.com
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="surface-obsidian rounded-2xl border border-white/15 p-6 sm:p-9">
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      Заявка на бесплатный расчёт
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Заполните форму — инженер свяжется с вами для консультации и точного расчёта.
                    </p>
                  </div>
                  <div className="mt-6">
                    <LeadForm onOpenPrivacy={() => setPrivacyOpen(true)} variant="section" />
                  </div>
                  <div className="mt-7 border-t border-white/12 pt-6 text-sm leading-relaxed text-slate-300">
                    <p className="font-semibold text-white">ООО "Тепло и Комфорт"</p>
                    <p className="mt-1">УНП 193875046</p>
                    <p className="mt-1">220068, г. Минск, ул. Некрасова, д. 114, офис 5-40</p>
                    <p className="mt-1">Пн–пт 09:00–18:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — Clean DD-Company Style (no oblast text) */}
      <footer className="border-t border-white/10 bg-[#080B10] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo size="lg" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Европейский производитель и установщик би-карбоновых систем электроотопления и
                тёплого пола. Индивидуальное изготовление, доставка и монтаж под ключ за 1 день.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">Навигация</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#technology" className="transition-colors hover:text-white">
                    Технология
                  </a>
                </li>
                <li>
                  <a href="#applications" className="transition-colors hover:text-white">
                    Применение
                  </a>
                </li>
                <li>
                  <a href="#advantages" className="transition-colors hover:text-white">
                    Преимущества
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="text-left transition-colors hover:text-white cursor-pointer"
                  >
                    Политика конфиденциальности
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-white">Контакты</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="tel:+375296532837"
                    className="inline-flex items-center gap-2.5 font-bold tabular-nums text-white transition-colors hover:text-[#FF8A4C]"
                  >
                    <Phone className="h-4 w-4 text-[#F25C05] shrink-0" />
                    <span>+375 (29) 653-28-37</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+375296532837"
                    className="inline-flex items-center gap-2.5 font-bold tabular-nums text-white transition-colors hover:text-[#FF8A4C]"
                  >
                    <Phone className="h-4 w-4 text-[#F25C05] shrink-0" />
                    <span>+375 (29) 653-28-37</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ddcompanyminsk@gmail.com"
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#F25C05] shrink-0" />
                    <span>ddcompanyminsk@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <span>© 2026 DD-Company. Европейское электроотопление.</span>
            <button
              type="button"
              onClick={() => openConsultation('Заказать обратный звонок')}
              className="font-bold text-[#FF7A2F] transition-colors hover:text-white cursor-pointer"
            >
              Заказать бесплатный расчёт
            </button>
          </div>
        </div>
      </footer>

      {/* Pop-up Consultation Modal */}
      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        contextTitle={modalTitle}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
