import { useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';

interface QuickEstimatorProps {
  onRequestEstimate: (summaryTitle: string) => void;
}

type HeatingMode = 'primary' | 'comfort';
type FloorType = 'laminate' | 'tile' | 'parquet';

const FLOOR_OPTIONS: { id: FloorType; label: string; warmupNote: string }[] = [
  { id: 'laminate', label: 'Ламинат / Кварцвинил', warmupNote: 'Прогрев пола ~15–20 мин' },
  { id: 'tile', label: 'Плитка / Керамогранит', warmupNote: 'Прогрев пола ~10–15 мин' },
  { id: 'parquet', label: 'Паркетная доска', warmupNote: 'Мягкий режим до 28°C' },
];

export function QuickEstimator({ onRequestEstimate }: QuickEstimatorProps) {
  const [area, setArea] = useState<number>(85);
  const [mode, setMode] = useState<HeatingMode>('primary');
  const [floorType, setFloorType] = useState<FloorType>('laminate');

  const effectiveCoverage = mode === 'primary' ? 0.72 : 0.45;
  const heatedArea = Math.max(8, Math.round(area * effectiveCoverage));
  const floorFactor = floorType === 'tile' ? 0.96 : floorType === 'parquet' ? 1.03 : 1.0;
  const monthlyKwh = Math.round(heatedArea * (mode === 'primary' ? 24 : 13) * floorFactor);
  const monthlyBynPreferential = Math.max(18, Math.round(monthlyKwh * 0.055));
  const traditionalMonthlyByn = Math.round(monthlyBynPreferential / 0.58);
  const seasonSavingsByn = Math.round((traditionalMonthlyByn - monthlyBynPreferential) * 6);
  const installDays = area <= 110 ? '1 день' : '1–2 дня';

  const selectedFloor = FLOOR_OPTIONS.find((f) => f.id === floorType) ?? FLOOR_OPTIONS[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0E121B] bg-arch-grid p-6 sm:p-8 lg:p-10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-[#F25C05]/18 blur-3xl"
      />

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Controls Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF8A4C]">
            <Calculator className="h-4 w-4 text-[#F25C05]" />
            <span>Инженерный онлайн-расчёт</span>
          </div>

          <h3 className="mt-2.5 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Оцените расход и экономию системы для вашей площади
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Укажите параметры объекта — ориентировочный расчёт по льготному тарифу на
            электроотопление (от 5 коп/кВт·ч).
          </p>

          {/* Mode Toggle */}
          <div className="mt-6">
            <span className="block text-xs font-semibold text-slate-400">Назначение системы</span>
            <div className="mt-2 inline-grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#151B27] p-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setMode('primary')}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'primary'
                    ? 'bg-[#F25C05] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Основное отопление
              </button>
              <button
                type="button"
                onClick={() => setMode('comfort')}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'comfort'
                    ? 'bg-[#F25C05] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Дополнительный тёплый пол
              </button>
            </div>
          </div>

          {/* Area Slider */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="area-slider" className="text-xs font-semibold text-slate-400">
                Общая площадь помещения
              </label>
              <span
                className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {area} <span className="text-base font-semibold text-[#F25C05]">м²</span>
              </span>
            </div>
            <input
              id="area-slider"
              type="range"
              min={20}
              max={220}
              step={5}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="dd-range mt-3 w-full"
            />
            <div className="mt-1.5 flex justify-between text-[11px] font-medium text-slate-400 tabular-nums">
              <span>20 м²</span>
              <span>80 м²</span>
              <span>150 м²</span>
              <span>220 м²</span>
            </div>
          </div>

          {/* Floor Covering Selector */}
          <div className="mt-6">
            <span className="block text-xs font-semibold text-slate-400">Напольное покрытие</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FLOOR_OPTIONS.map((item) => {
                const active = floorType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFloorType(item.id)}
                    className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#F25C05] bg-[#F25C05]/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result Architectural Card */}
        <div className="lg:col-span-5">
          <div className="surface-obsidian rounded-2xl border border-white/12 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4 text-xs">
              <span className="font-semibold text-slate-400">Предварительный расчёт</span>
              <span className="font-bold text-[#FF8A4C]">{selectedFloor.warmupNote}</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-400">Зона укладки матов</div>
                <div
                  className="mt-1 text-2xl font-extrabold text-white tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  ~{heatedArea} м²
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Срок монтажа</div>
                <div
                  className="mt-1 text-2xl font-extrabold text-white tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {installDays}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#F25C05]/30 bg-[#F25C05]/10 p-4">
              <div className="text-xs font-semibold text-orange-100">
                Ориентир в зимний месяц (льготный тариф)
              </div>
              <div
                className="mt-1.5 text-3xl font-extrabold text-[#FF8A4C] tabular-nums"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                от {monthlyBynPreferential} руб/мес
              </div>
              <p className="mt-1.5 text-xs text-slate-300 tabular-nums">
                Экономия за отопительный сезон до{' '}
                <strong className="font-bold text-white">{seasonSavingsByn} руб.</strong> по
                сравнению с обычными системами (до 42%).
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestEstimate(
                  `Точная смета: ${area} м² (${
                    mode === 'primary' ? 'основное отопление' : 'тёплый пол'
                  }, ${selectedFloor.label.toLowerCase()})`
                )
              }
              className="btn-ember mt-5 flex w-full min-h-[50px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white cursor-pointer"
            >
              <span>Получить точную смету на {area} м²</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              Изготовление ~4 дня · Указ №240 · Рассрочка 0% до 6 мес.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
