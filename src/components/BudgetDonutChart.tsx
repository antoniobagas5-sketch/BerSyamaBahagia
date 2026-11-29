import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import {
  Building2,
  Utensils,
  Package,
  Sparkles,
  Camera,
  Shirt,
  Users,
  Church,
  Music,
  ShieldAlert,
} from 'lucide-react';
import { AppLanguage, BudgetCategory } from '../types';
import { BUDGET_EN_MAP } from '../i18n/translations';
import { formatRupiahCompact, formatRupiahFull } from '../utils/formatters';

interface BudgetDonutChartProps {
  language: AppLanguage;
  categories: BudgetCategory[];
  totalBudgetCap: number;
  totalPaid: number;
  onSelectCategory?: () => void;
}

interface BudgetDatum {
  id: string;
  name: string;
  allocatedAmount: number;
  paidAmount: number;
  remainingAmount: number;
  paidPercent: number;
  sharePercent: number;
  color: string;
  iconKey: BudgetCategory['iconKey'];
  notes: string;
}

const SLICE_PALETTE = [
  '#4A1C24', // Deep Burgundy
  '#6E2C37', // Wine Maroon
  '#8C4751', // Rose Burgundy
  '#A86D73', // Dusty Rosewood
  '#C59B96', // Muted Rose
  '#D4AF9A', // Blush Gold
  '#B79A8B', // Warm Sand Taupe
  '#9E8A84', // Warm Taupe
  '#7C6A65', // Cocoa Taupe
  '#524542', // Slate Espresso
];

const CATEGORY_ICONS: Record<BudgetCategory['iconKey'], React.FC<{ className?: string }>> = {
  venue: Building2,
  catering: Utensils,
  mealbox: Package,
  decor: Sparkles,
  photo: Camera,
  attire: Shirt,
  wo: Users,
  liturgy: Church,
  music: Music,
  buffer: ShieldAlert,
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: BudgetDatum }>;
  isEn: boolean;
}

const CustomBudgetTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  isEn,
}) => {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-[#E5DDD3] bg-[#FCFBF9] p-3.5 shadow-lg min-w-[230px] max-w-[270px]">
      <div className="flex items-center gap-2 pb-2 border-b border-[#E5DDD3]">
        <span
          className="h-2.5 w-2.5 rounded-full shrink-0"
          style={{ backgroundColor: item.color }}
        />
        <p className="text-xs font-semibold text-[#2C2523] leading-snug">
          {item.name}
        </p>
      </div>

      <div className="mt-2.5 space-y-1.5 text-xs">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#9E8A84]">{isEn ? 'Share of Cap' : 'Porsi Plafon'}</span>
          <span className="font-semibold text-[#2C2523] tabular-nums">
            {item.sharePercent.toFixed(1).replace('.', isEn ? '.' : ',')}%
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#9E8A84]">{isEn ? 'Allocated' : 'Alokasi'}</span>
          <span className="font-medium text-[#2C2523] tabular-nums">
            {formatRupiahFull(item.allocatedAmount)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#9E8A84]">{isEn ? 'Paid' : 'Terbayar'}</span>
          <span className="font-semibold text-[#4A1C24] tabular-nums">
            {formatRupiahFull(item.paidAmount)} ({item.paidPercent}%)
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#E5DDD3]/70">
          <span className="text-[#9E8A84]">{isEn ? 'Remaining' : 'Sisa Kewajiban'}</span>
          <span className="font-medium text-[#2C2523] tabular-nums">
            {formatRupiahFull(item.remainingAmount)}
          </span>
        </div>
      </div>
    </div>
  );
};

export const BudgetDonutChart: React.FC<BudgetDonutChartProps> = ({
  language,
  categories,
  totalBudgetCap,
  totalPaid,
  onSelectCategory,
}) => {
  const isEn = language === 'en';
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data: BudgetDatum[] = categories.map((cat, idx) => {
    const enCat = isEn ? BUDGET_EN_MAP[cat.id] : undefined;
    const paidPercent =
      cat.allocatedAmount > 0 ? Math.round((cat.paidAmount / cat.allocatedAmount) * 100) : 0;
    const sharePercent =
      totalBudgetCap > 0 ? (cat.allocatedAmount / totalBudgetCap) * 100 : 0;

    return {
      id: cat.id,
      name: enCat?.name || cat.name,
      allocatedAmount: cat.allocatedAmount,
      paidAmount: cat.paidAmount,
      remainingAmount: cat.allocatedAmount - cat.paidAmount,
      paidPercent,
      sharePercent,
      color: SLICE_PALETTE[idx % SLICE_PALETTE.length],
      iconKey: cat.iconKey,
      notes: enCat?.notes || cat.notes,
    };
  });

  const overallPaidPct =
    totalBudgetCap > 0 ? Math.round((totalPaid / totalBudgetCap) * 100) : 0;
  const focusedItem = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Recharts Interactive Donut */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[320px] h-[290px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="allocatedAmount"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={74}
                outerRadius={116}
                paddingAngle={2}
                stroke="#FCFBF9"
                strokeWidth={2}
                onMouseEnter={(_, index) => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectCategory?.()}
                className="cursor-pointer focus:outline-none"
              >
                {data.map((entry, idx) => {
                  const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
                  return (
                    <Cell
                      key={entry.id}
                      fill={entry.color}
                      fillOpacity={isDimmed ? 0.42 : 1}
                      className="transition-opacity duration-200"
                    />
                  );
                })}
              </Pie>
              <Tooltip
                content={({ active, payload }) => (
                  <CustomBudgetTooltip
                    active={active}
                    payload={payload as ReadonlyArray<{ payload?: BudgetDatum }>}
                    isEn={isEn}
                  />
                )}
                wrapperStyle={{ zIndex: 30, outline: 'none' }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Summary Inside Donut */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-12">
            {focusedItem ? (
              <>
                <span className="text-[11px] font-medium text-[#9E8A84] line-clamp-1">
                  {focusedItem.name}
                </span>
                <span className="mt-0.5 font-editorial text-2xl font-semibold text-[#4A1C24] tabular-nums leading-tight">
                  {formatRupiahCompact(focusedItem.allocatedAmount, language)}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#2C2523] tabular-nums">
                  {focusedItem.paidPercent}% {isEn ? 'paid' : 'terbayar'}
                </span>
              </>
            ) : (
              <>
                <span className="text-[11px] font-medium text-[#9E8A84]">
                  {isEn ? 'Total Paid' : 'Realisasi'}
                </span>
                <span className="mt-0.5 font-editorial text-3xl font-semibold text-[#4A1C24] tabular-nums leading-none">
                  {overallPaidPct}%
                </span>
                <span className="mt-1 text-[11px] font-medium text-[#2C2523] tabular-nums">
                  {formatRupiahCompact(totalPaid, language)}
                </span>
              </>
            )}
          </div>
        </div>
        <p className="mt-1 text-[11px] text-[#9E8A84] text-center">
          {isEn
            ? 'Hover any slice or item for breakdown · Click to edit in Budget'
            : 'Arahkan kursor untuk rincian · Klik untuk kelola di menu Anggaran'}
        </p>
      </div>

      {/* Right: Interactive Category Breakdown Legend */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {data.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.iconKey];
          const isHovered = hoveredIdx === idx;

          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => onSelectCategory?.()}
              className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                isHovered
                  ? 'border-[#4A1C24]/45 bg-white shadow-xs'
                  : 'border-[#E5DDD3] bg-[#F7F3EE]/50 hover:border-[#C59B96]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <Icon className="h-3.5 w-3.5 text-[#4A1C24] shrink-0" />
                  <span className="text-xs font-semibold text-[#2C2523] truncate">
                    {item.name}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#9E8A84] tabular-nums shrink-0">
                  {item.sharePercent.toFixed(1).replace('.', isEn ? '.' : ',')}%
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums">
                <span className="text-[#9E8A84]">
                  {formatRupiahCompact(item.allocatedAmount, language)}
                </span>
                <span className="font-semibold text-[#4A1C24]">
                  {formatRupiahCompact(item.paidAmount, language)} ({item.paidPercent}%)
                </span>
              </div>

              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, item.paidPercent)}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
