import React from 'react';
import {
  AlertTriangle,
  Check,
  Download,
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
import {
  AppLanguage,
  BudgetCategory,
  HiddenCostItem,
  PaymentTerm,
  VenueOption,
} from '../types';
import {
  BUDGET_EN_MAP,
  HIDDEN_COST_EN_MAP,
  PAYMENT_TERM_EN_MAP,
} from '../i18n/translations';
import {
  exportBudgetCsv,
  formatRupiahCompact,
  formatRupiahFull,
} from '../utils/formatters';
import { CircularRingProgress } from '../components/BotanicalAccent';

interface BudgetPageProps {
  language: AppLanguage;
  venueOption: VenueOption;
  totalBudgetCap: number;
  categories: BudgetCategory[];
  paymentTerms: PaymentTerm[];
  hiddenCosts: HiddenCostItem[];
  onChangeVenueOption: (opt: VenueOption) => void;
  onUpdateCategoryAmount: (id: string, field: 'allocatedAmount' | 'paidAmount', value: number) => void;
  onTogglePaymentTerm: (id: string) => void;
  onToggleHiddenCost: (id: string) => void;
  onUpdateHiddenCostExtra: (id: string, value: number) => void;
}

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

export const BudgetPage: React.FC<BudgetPageProps> = ({
  language,
  venueOption,
  totalBudgetCap,
  categories,
  paymentTerms,
  hiddenCosts,
  onChangeVenueOption,
  onUpdateCategoryAmount,
  onTogglePaymentTerm,
  onToggleHiddenCost,
  onUpdateHiddenCostExtra,
}) => {
  const isEn = language === 'en';
  const activeCategories = categories.filter((c) => {
    if (c.venueMode === 'ALL') return true;
    if (venueOption === 'THERA_DESAGHA') return c.venueMode === 'THERA_ONLY';
    return c.venueMode === 'PLATARAN_ONLY';
  });

  const extraCostsTotal = hiddenCosts.reduce((sum, h) => sum + h.extraPaid, 0);
  const totalAllocated = activeCategories.reduce((sum, c) => sum + c.allocatedAmount, 0) + extraCostsTotal;
  const totalPaid = activeCategories.reduce((sum, c) => sum + c.paidAmount, 0) + extraCostsTotal;
  const remainingCap = totalBudgetCap - totalPaid;
  const overAmount = Math.max(totalAllocated, totalPaid) - totalBudgetCap;
  const isOverBudget = overAmount > 0;

  const paidTermsTotal = paymentTerms
    .filter((t) => t.isPaid)
    .reduce((sum, t) => sum + t.targetAmount, 0);

  return (
    <div className="space-y-6">
      {/* Venue Switcher + Top KPI */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2C2523]">
              {isEn
                ? 'IDR 100M Budget Calculator & Venue Simulator'
                : 'Kalkulator Anggaran Rp100 Juta & Simulasi Venue'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Compare split venue rental at Thera by Desagha against Plataran Bandung bundled package in real time.'
                : 'Bandingkan skema sewa terpisah Thera by Desagha dengan paket gabungan Plataran Bandung secara real-time.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
              <button
                type="button"
                onClick={() => onChangeVenueOption('THERA_DESAGHA')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  venueOption === 'THERA_DESAGHA'
                    ? 'bg-[#4A1C24] text-[#F7F3EE]'
                    : 'text-[#2C2523] hover:bg-white/60'
                }`}
              >
                {isEn
                  ? 'Thera by Desagha (20M + 26M)'
                  : 'Thera by Desagha (Rp20 Jt + Rp26 Jt)'}
              </button>
              <button
                type="button"
                onClick={() => onChangeVenueOption('PLATARAN_BANDUNG')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  venueOption === 'PLATARAN_BANDUNG'
                    ? 'bg-[#4A1C24] text-[#F7F3EE]'
                    : 'text-[#2C2523] hover:bg-white/60'
                }`}
              >
                {isEn
                  ? 'Plataran Bandung (46M Bundle)'
                  : 'Plataran Bandung (Paket Rp46 Jt)'}
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                exportBudgetCsv(
                  categories,
                  venueOption,
                  extraCostsTotal,
                  language,
                  (id, fallback) => (isEn ? BUDGET_EN_MAP[id]?.name || fallback : fallback)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-xs font-medium text-[#4A1C24] hover:border-[#4A1C24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isEn ? 'Export Budget CSV' : 'Ekspor CSV Anggaran'}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/60 p-4">
            <p className="text-xs font-medium text-[#9E8A84]">
              {isEn ? 'Master Budget Cap' : 'Plafon Anggaran Induk'}
            </p>
            <p className="mt-1 font-editorial text-2xl font-semibold text-[#2C2523] tabular-nums">
              {formatRupiahFull(totalBudgetCap)}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/60 p-4">
            <p className="text-xs font-medium text-[#9E8A84]">
              {isEn ? 'Total Allocated + Extras' : 'Total Alokasi + Tambahan'}
            </p>
            <p
              className={`mt-1 font-editorial text-2xl font-semibold tabular-nums ${
                totalAllocated > totalBudgetCap ? 'text-[#991B1B]' : 'text-[#2C2523]'
              }`}
            >
              {formatRupiahFull(totalAllocated)}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/60 p-4">
            <p className="text-xs font-medium text-[#9E8A84]">
              {isEn ? 'Total Paid to Date' : 'Total Realisasi Terbayar'}
            </p>
            <p className="mt-1 font-editorial text-2xl font-semibold text-[#4A1C24] tabular-nums">
              {formatRupiahFull(totalPaid)}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/60 p-4">
            <p className="text-xs font-medium text-[#9E8A84]">
              {isEn ? 'Remaining Under Cap' : 'Sisa Dana Terhadap Plafon'}
            </p>
            <p
              className={`mt-1 font-editorial text-2xl font-semibold tabular-nums ${
                remainingCap < 0 ? 'text-[#991B1B]' : 'text-[#2C2523]'
              }`}
            >
              {formatRupiahFull(remainingCap)}
            </p>
          </div>
        </div>

        {isOverBudget && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">
                {isEn
                  ? `Over-Budget Alert: +${formatRupiahFull(overAmount)}`
                  : `Peringatan Melebihi Anggaran (Over-Budget): +${formatRupiahFull(overAmount)}`}
              </span>
              <p className="mt-0.5">
                {isEn
                  ? 'Total allocation or paid amount exceeds the IDR 100,000,000 cap. Review hidden cost entries or adjust category allocations.'
                  : 'Total alokasi atau realisasi pembayaran melampaui batas Rp100.000.000. Periksa pos biaya tambahan atau sesuaikan alokasi kategori lain.'}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Budget Categories Detail */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5DDD3]">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn
                ? `Budget Line Items (${activeCategories.length} Active Categories)`
                : `Rincian Pos Anggaran (${activeCategories.length} Kategori Aktif)`}
            </h3>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn
                ? 'Edit paid amounts directly to update ring progress charts across the dashboard.'
                : 'Ubah nominal terbayar secara langsung untuk memperbarui grafik cincin di seluruh dashboard.'}
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[#E5DDD3] text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                <th className="py-3 pr-4">{isEn ? 'Expense Category' : 'Kategori Pengeluaran'}</th>
                <th className="py-3 px-3 text-center">{isEn ? 'Progress' : 'Progres'}</th>
                <th className="py-3 px-4 text-right">{isEn ? 'Allocated (IDR)' : 'Alokasi (Rp)'}</th>
                <th className="py-3 px-4 text-right">{isEn ? 'Paid Amount (IDR)' : 'Realisasi Terbayar (Rp)'}</th>
                <th className="py-3 pl-4 text-right">{isEn ? 'Remaining Balance' : 'Sisa Kewajiban'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD3] text-sm">
              {activeCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.iconKey];
                const pct =
                  cat.allocatedAmount > 0
                    ? Math.round((cat.paidAmount / cat.allocatedAmount) * 100)
                    : 0;
                const remaining = cat.allocatedAmount - cat.paidAmount;
                const shareOfCap = ((cat.allocatedAmount / totalBudgetCap) * 100).toFixed(1).replace('.', isEn ? '.' : ',');
                const enCat = isEn ? BUDGET_EN_MAP[cat.id] : undefined;

                return (
                  <tr key={cat.id} className="hover:bg-[#F7F3EE]/50 transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F7F3EE] text-[#4A1C24] border border-[#E5DDD3]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-semibold text-[#2C2523]">
                            {enCat?.name || cat.name}{' '}
                            <span className="ml-1 text-xs font-normal text-[#9E8A84] tabular-nums">
                              ({shareOfCap}%)
                            </span>
                          </p>
                          <p className="text-xs text-[#9E8A84]">{enCat?.notes || cat.notes}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-center">
                      <CircularRingProgress
                        percentage={pct}
                        size={46}
                        strokeWidth={4}
                        color={pct > 100 ? '#991B1B' : pct >= 100 ? '#4A1C24' : '#C59B96'}
                      >
                        <span className="text-[10px] font-semibold text-[#2C2523] tabular-nums">
                          {pct}%
                        </span>
                      </CircularRingProgress>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={cat.allocatedAmount}
                        onChange={(e) =>
                          onUpdateCategoryAmount(
                            cat.id,
                            'allocatedAmount',
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className="w-36 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1.5 text-xs text-right font-medium text-[#2C2523] tabular-nums focus:border-[#4A1C24] focus:outline-none"
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={cat.paidAmount}
                        onChange={(e) =>
                          onUpdateCategoryAmount(
                            cat.id,
                            'paidAmount',
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className="w-36 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1.5 text-xs text-right font-semibold text-[#4A1C24] tabular-nums focus:border-[#4A1C24] focus:outline-none"
                      />
                    </td>
                    <td className="py-3.5 pl-4 text-right font-medium tabular-nums text-[#2C2523]">
                      <span className={remaining < 0 ? 'text-[#991B1B]' : ''}>
                        {formatRupiahFull(remaining)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Row 3: Cashflow 5 Terms + Hidden Costs Checklist */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* 5 Payment Terms */}
        <section className="xl:col-span-7 rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5DDD3]">
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                {isEn
                  ? 'Cashflow Schedule (5 Payment Terms)'
                  : 'Jadwal Arus Kas (5 Termin Pembayaran)'}
              </h3>
              <p className="mt-0.5 text-xs text-[#9E8A84]">
                {isEn
                  ? 'Staged disbursements @ IDR 20,000,000 from 18 Months Out to H-14'
                  : 'Skema pencairan bertahap @ Rp20.000.000 dari H-18 Bulan hingga H-14 Hari'}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#4A1C24] tabular-nums">
              {isEn ? 'Settled:' : 'Terpenuhi:'} {formatRupiahCompact(paidTermsTotal, language)} / {isEn ? 'Rp100M' : 'Rp100 Jt'}
            </span>
          </div>

          <div className="mt-2 divide-y divide-[#E5DDD3]">
            {paymentTerms.map((term) => {
              const enTerm = isEn ? PAYMENT_TERM_EN_MAP[term.id] : undefined;
              return (
                <label
                  key={term.id}
                  className="flex items-start justify-between gap-4 py-3.5 cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={term.isPaid}
                      onChange={() => onTogglePaymentTerm(term.id)}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        term.isPaid
                          ? 'border-[#4A1C24] bg-[#4A1C24] text-[#F7F3EE]'
                          : 'border-[#C59B96] bg-white text-transparent group-hover:border-[#4A1C24]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          term.isPaid ? 'text-[#4A1C24]' : 'text-[#2C2523]'
                        }`}
                      >
                        {enTerm?.termName || term.termName}{' '}
                        <span className="font-normal text-xs text-[#9E8A84]">
                          · {enTerm?.timelineLabel || term.timelineLabel}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#9E8A84]">
                        {enTerm?.description || term.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-[#2C2523] tabular-nums">
                      {formatRupiahFull(term.targetAmount)}
                    </p>
                    <p className="text-[11px] font-medium text-[#9E8A84]">
                      {term.isPaid
                        ? isEn
                          ? 'Paid'
                          : 'Lunas'
                        : isEn
                        ? 'Pending'
                        : 'Menunggu'}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Hidden Costs Checklist */}
        <section className="xl:col-span-5 rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[#E5DDD3]">
              <h3 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                {isEn ? 'Hidden Costs Checklist' : 'Checklist Biaya Tersembunyi'}
              </h3>
              <p className="mt-0.5 text-xs text-[#9E8A84]">
                {isEn
                  ? 'Verify potential extra charges and enter actual amounts if billed outside package.'
                  : 'Verifikasi pos rawan pembengkakan biaya; masukkan nominal bila ada biaya tambahan di luar paket.'}
              </p>
            </div>

            <div className="mt-2 divide-y divide-[#E5DDD3]">
              {hiddenCosts.map((hc) => {
                const enHc = isEn ? HIDDEN_COST_EN_MAP[hc.id] : undefined;
                return (
                  <div key={hc.id} className="py-3.5 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hc.isVerified}
                        onChange={() => onToggleHiddenCost(hc.id)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          hc.isVerified
                            ? 'border-[#4A1C24] bg-[#4A1C24] text-[#F7F3EE]'
                            : 'border-[#C59B96] bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#2C2523]">
                          {enHc?.title || hc.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#9E8A84]">
                          {enHc?.estimatedNote || hc.estimatedNote}
                        </p>
                      </div>
                    </label>
                    <div className="pl-8 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#9E8A84]">
                        {isEn ? 'Actual extra cost (IDR):' : 'Biaya tambahan aktual (Rp):'}
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={50000}
                        value={hc.extraPaid}
                        onChange={(e) =>
                          onUpdateHiddenCostExtra(hc.id, Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-32 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs text-right tabular-nums focus:border-[#4A1C24] focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E5DDD3] flex items-center justify-between text-xs">
            <span className="text-[#9E8A84]">
              {isEn ? 'Total Recorded Extra Costs:' : 'Total Biaya Tambahan Tercatat:'}
            </span>
            <span className="font-semibold text-[#4A1C24] tabular-nums">
              {formatRupiahFull(extraCostsTotal)}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
