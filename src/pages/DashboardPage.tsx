import React, { useEffect, useState } from 'react';
import {
  Check,
  Circle,
  Clock,
  ArrowRight,
  AlertTriangle,
  Calendar,
  Pin,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  StickyNote,
} from 'lucide-react';
import {
  AppLanguage,
  AppState,
  PageId,
  QuickNoteCategory,
  ScheduleOption,
} from '../types';
import { MILESTONE_BUCKETS } from '../data/seedData';
import {
  MILESTONE_LABELS_I18N,
  QUICK_NOTE_EN_MAP,
  TASK_EN_MAP,
  VENDOR_EN_MAP,
} from '../i18n/translations';
import {
  calculateWeddingCountdown,
  formatRupiahCompact,
  formatRupiahFull,
  formatWeddingDate,
} from '../utils/formatters';
import {
  BotanicalCornerSVG,
  GuestDonutChart,
} from '../components/BotanicalAccent';
import { BudgetDonutChart } from '../components/BudgetDonutChart';

interface DashboardPageProps {
  language: AppLanguage;
  state: AppState;
  onToggleTask: (taskId: string) => void;
  onChangeScheduleOption: (opt: ScheduleOption) => void;
  onChangeWeddingDate: (date: string) => void;
  onNavigate: (page: PageId) => void;
  onAddQuickNote: (content: string, category: QuickNoteCategory) => void;
  onUpdateQuickNote: (id: string, content: string, category: QuickNoteCategory) => void;
  onTogglePinQuickNote: (id: string) => void;
  onDeleteQuickNote: (id: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  language,
  state,
  onToggleTask,
  onChangeScheduleOption,
  onChangeWeddingDate,
  onNavigate,
  onAddQuickNote,
  onUpdateQuickNote,
  onTogglePinQuickNote,
  onDeleteQuickNote,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [editingDate, setEditingDate] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [noteCategory, setNoteCategory] = useState<QuickNoteCategory>('idea');
  const [noteFilter, setNoteFilter] = useState<'all' | QuickNoteCategory>('all');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteContent, setEditingNoteContent] = useState('');
  const [editingNoteCategory, setEditingNoteCategory] = useState<QuickNoteCategory>('idea');
  const isEn = language === 'en';

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const countdown = calculateWeddingCountdown(
    state.config.weddingDate,
    state.config.selectedScheduleOption,
    now
  );

  // Next 5 pending tasks
  const pendingTasks = state.tasks.filter((t) => !t.isCompleted);
  const nextFiveTasks = pendingTasks.slice(0, 5);
  const totalTasks = state.tasks.length;
  const completedTasks = totalTasks - pendingTasks.length;

  // Guest stats
  const totalGerejaPax = state.guests.reduce((sum, g) => sum + g.paxCount, 0);
  const totalResepsiPax = state.guests
    .filter((g) => g.invitationTier === 'GEREJA_AND_RESEPSI')
    .reduce((sum, g) => sum + g.paxCount, 0);

  const attendingPax = state.guests
    .filter((g) => g.rsvpStatus === 'Attending')
    .reduce((sum, g) => sum + g.paxCount, 0);
  const respondedOnlyPax = state.guests
    .filter((g) => g.rsvpStatus === 'Responded')
    .reduce((sum, g) => sum + g.paxCount, 0);
  const declinedPax = state.guests
    .filter((g) => g.rsvpStatus === 'Declined')
    .reduce((sum, g) => sum + g.paxCount, 0);
  const invitedPax = state.guests
    .filter((g) => g.rsvpStatus === 'Invited')
    .reduce((sum, g) => sum + g.paxCount, 0);

  const respondedTotal = attendingPax + respondedOnlyPax + declinedPax;
  const respondedPercent = totalGerejaPax > 0 ? (respondedTotal / totalGerejaPax) * 100 : 0;

  // Active budget categories based on selected venue
  const activeBudgetCategories = state.budgetCategories.filter((c) => {
    if (c.venueMode === 'ALL') return true;
    if (state.config.selectedVenueOption === 'THERA_DESAGHA') {
      return c.venueMode === 'THERA_ONLY';
    }
    return c.venueMode === 'PLATARAN_ONLY';
  });

  const extraCostsTotal = state.hiddenCosts.reduce((sum, h) => sum + h.extraPaid, 0);
  const totalAllocated = activeBudgetCategories.reduce((sum, c) => sum + c.allocatedAmount, 0);
  const totalPaid = activeBudgetCategories.reduce((sum, c) => sum + c.paidAmount, 0) + extraCostsTotal;
  const budgetCap = state.config.totalBudgetCap;
  const remainingBudget = budgetCap - totalPaid;
  const isOverBudget = totalAllocated > budgetCap || totalPaid > budgetCap;

  const vendorStatusLabel = (status: string) => {
    if (isEn) return status;
    if (status === 'Booked') return 'Terkunci';
    if (status === 'In Progress') return 'Proses';
    return 'Penjajakan';
  };

  const milestoneTexts = MILESTONE_LABELS_I18N[language];

  return (
    <div className="space-y-6">
      {/* Row 1: Countdown + Next Five Tasks */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Wedding Countdown Widget */}
        <section className="xl:col-span-7 relative overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7 flex flex-col justify-between">
          <BotanicalCornerSVG className="absolute -top-2 -right-2 h-28 w-28" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[#9E8A84]">
                  {isEn ? 'Wedding Countdown' : 'Hitung Mundur Hari Pernikahan'}
                </p>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold leading-snug text-[#2C2523]">
                  {state.config.groomName} &amp; {state.config.brideName}
                </h2>
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
                <button
                  type="button"
                  onClick={() => onChangeScheduleOption('OPSI_A_1000')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    state.config.selectedScheduleOption === 'OPSI_A_1000'
                      ? 'bg-[#4A1C24] text-[#F7F3EE]'
                      : 'text-[#2C2523] hover:bg-white/60'
                  }`}
                >
                  {isEn ? 'Option A · 10:00 WIB' : 'Opsi A · 10.00 WIB'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeScheduleOption('OPSI_B_1200')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    state.config.selectedScheduleOption === 'OPSI_B_1200'
                      ? 'bg-[#4A1C24] text-[#F7F3EE]'
                      : 'text-[#2C2523] hover:bg-white/60'
                  }`}
                >
                  {isEn ? 'Option B · 12:00 WIB' : 'Opsi B · 12.00 WIB'}
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9E8A84]">
              <span className="font-medium text-[#4A1C24]">
                {formatWeddingDate(state.config.weddingDate, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isEn
                  ? 'St. Peter Cathedral Bandung (350 Pax)'
                  : 'Katedral Santo Petrus Bandung (350 Pax)'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {state.config.selectedVenueOption === 'THERA_DESAGHA'
                  ? 'Thera by Desagha (100 Pax)'
                  : 'Plataran Bandung (100 Pax)'}
              </span>
            </div>
          </div>

          <div className="relative z-10 my-6">
            {countdown.isPast ? (
              <div className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] px-5 py-6 text-center">
                <p className="font-editorial text-3xl font-semibold text-[#4A1C24]">
                  {isEn ? 'Today is the Wedding Day!' : 'Hari Pernikahan Telah Tiba'}
                </p>
                <p className="mt-1 text-xs text-[#9E8A84]">
                  {isEn
                    ? 'All 8 WO crew members are in active D-Day execution mode.'
                    : 'Seluruh koordinasi 8 kru WO berada dalam mode eksekusi hari-H.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {[
                  { value: countdown.weeks, label: isEn ? 'WEEKS' : 'MINGGU' },
                  { value: countdown.days, label: isEn ? 'DAYS' : 'HARI' },
                  { value: countdown.hours, label: isEn ? 'HRS' : 'JAM' },
                  { value: countdown.minutes, label: isEn ? 'MINS' : 'MENIT' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/70 px-3 py-4 text-center"
                  >
                    <div className="font-editorial text-3xl sm:text-5xl font-semibold text-[#4A1C24] tabular-nums leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-[#9E8A84]">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DDD3]">
            {editingDate ? (
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={state.config.weddingDate}
                  onChange={(e) => onChangeWeddingDate(e.target.value)}
                  className="rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs text-[#2C2523] tabular-nums focus:border-[#4A1C24] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setEditingDate(false)}
                  className="rounded-lg bg-[#4A1C24] px-3 py-1 text-xs font-medium text-[#F7F3EE] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEn ? 'Done' : 'Selesai'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditingDate(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A1C24] hover:underline cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{isEn ? 'Change Target Date' : 'Ubah Tanggal Target'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('timeline')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C2523] hover:text-[#4A1C24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {isEn
                  ? `View Rundown (${state.config.selectedScheduleOption === 'OPSI_A_1000' ? 'Option A' : 'Option B'})`
                  : `Lihat Rundown ${state.config.selectedScheduleOption === 'OPSI_A_1000' ? 'Opsi A' : 'Opsi B'}`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* Next Five Tasks Widget */}
        <section className="xl:col-span-5 rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                  {isEn ? 'Next Five Tasks' : '5 Tugas Berikutnya'}
                </h2>
                <p className="mt-0.5 text-xs text-[#9E8A84] tabular-nums">
                  {isEn
                    ? `${completedTasks} of ${totalTasks} preparation tasks completed`
                    : `${completedTasks} dari ${totalTasks} tugas persiapan selesai`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4A1C24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isEn ? 'All Tasks' : 'Semua Tugas'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 divide-y divide-[#E5DDD3]">
              {nextFiveTasks.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="font-editorial text-xl font-medium text-[#4A1C24]">
                    {isEn ? 'All Tasks Completed' : 'Seluruh Tugas Selesai'}
                  </p>
                  <p className="mt-1 text-xs text-[#9E8A84]">
                    {isEn
                      ? 'Every couple preparation step and WO pre-event checklist item is complete.'
                      : 'Semua langkah persiapan mempelai dan pra-hari H tim WO telah ditandai tuntas.'}
                  </p>
                </div>
              ) : (
                nextFiveTasks.map((task) => {
                  const enTask = isEn ? TASK_EN_MAP[task.id] : undefined;
                  const titleText = enTask?.title || task.title;
                  const phaseText = enTask?.divisionOrPhase || task.divisionOrPhase;

                  return (
                    <label
                      key={task.id}
                      className="flex items-start gap-3 py-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={task.isCompleted}
                        onChange={() => onToggleTask(task.id)}
                        className="sr-only"
                      />
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#C59B96] bg-white text-transparent group-hover:border-[#4A1C24] transition-colors">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#2C2523] leading-snug group-hover:text-[#4A1C24] transition-colors">
                          {titleText}
                        </p>
                        <p className="mt-1 text-[11px] text-[#9E8A84]">
                          {task.ownerType === 'COUPLE'
                            ? isEn
                              ? 'Couple'
                              : 'Mempelai'
                            : isEn
                            ? 'WO Team'
                            : 'Tim WO'}
                          <span aria-hidden="true"> · </span>
                          <span className="truncate">{phaseText.split(':')[0]}</span>
                        </p>
                      </div>
                    </label>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E5DDD3] flex items-center justify-between text-xs text-[#9E8A84]">
            <span>
              {isEn
                ? 'Check off an item to advance the queue automatically'
                : 'Centang tugas untuk memajukan antrean otomatis'}
            </span>
            <span className="tabular-nums font-medium text-[#4A1C24]">
              {isEn ? `${pendingTasks.length} left` : `${pendingTasks.length} tersisa`}
            </span>
          </div>
        </section>
      </div>

      {/* Row 2: Vendor Status Grid + Guest Progress */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Vendor Status Grid */}
        <section className="xl:col-span-7 rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                  {isEn ? 'Vendor Status' : 'Status Vendor Utama'}
                </h2>
                <p className="mt-0.5 text-xs text-[#9E8A84]">
                  {isEn
                    ? 'Summary of 9 core vendors for Cathedral (350 Pax) & Reception (100 Pax)'
                    : 'Ringkasan 9 pos vendor untuk Katedral (350 Pax) & Resepsi (100 Pax)'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('vendors')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4A1C24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isEn ? 'Manage Vendors' : 'Kelola Vendor'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {state.vendors.map((v) => {
                const isBooked = v.status === 'Booked';
                const isProgress = v.status === 'In Progress';
                const enV = isEn ? VENDOR_EN_MAP[v.id] : undefined;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onNavigate('vendors')}
                    className="text-left rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/55 p-3.5 hover:border-[#C59B96] hover:bg-white transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2C2523] truncate">
                        {enV?.category || v.category}
                      </span>
                      {isBooked ? (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4A1C24] text-[#F7F3EE]">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : isProgress ? (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C59B96] text-[#4A1C24]">
                          <Clock className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E5DDD3] text-[#9E8A84]">
                          <Circle className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-[#9E8A84] truncate">
                      {enV?.vendorName || v.vendorName}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] border-t border-[#E5DDD3]/80 pt-2">
                      <span
                        className={`font-medium ${
                          isBooked
                            ? 'text-[#4A1C24]'
                            : isProgress
                            ? 'text-[#2C2523]'
                            : 'text-[#9E8A84]'
                        }`}
                      >
                        {vendorStatusLabel(v.status)}
                      </span>
                      <span className="tabular-nums font-medium text-[#2C2523]">
                        {formatRupiahCompact(v.contractValue, language)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Guest Progress Widget */}
        <section className="xl:col-span-5 relative overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7 flex flex-col justify-between">
          <BotanicalCornerSVG className="absolute -bottom-3 -right-3 h-24 w-24 rotate-90" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                  {isEn ? 'Guest Progress & Quotas' : 'Progres Tamu & Kuota'}
                </h2>
                <p className="mt-0.5 text-xs text-[#9E8A84]">
                  {isEn
                    ? '350 Church Ceremony vs 100 Intimate Reception'
                    : 'Pemisahan kuota 350 Gereja vs 100 Resepsi Intimate'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('guests')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4A1C24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isEn ? 'Guest List' : 'Daftar Tamu'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
              <GuestDonutChart
                respondedPercent={respondedPercent}
                attendingCount={attendingPax}
                respondedOnlyCount={respondedOnlyPax}
                invitedCount={invitedPax}
                declinedCount={declinedPax}
                totalCount={totalGerejaPax}
                centerLabel={isEn ? 'Responded' : 'Konfirmasi'}
              />

              <div className="w-full flex-1 space-y-2.5">
                {[
                  { label: isEn ? 'Invited' : 'Diundang', count: invitedPax, color: 'bg-[#D9CEC2]' },
                  { label: isEn ? 'Responded' : 'Merespons', count: respondedOnlyPax, color: 'bg-[#C59B96]' },
                  { label: isEn ? 'Attending' : 'Hadir', count: attendingPax, color: 'bg-[#4A1C24]' },
                  { label: isEn ? 'Declined' : 'Berhalangan', count: declinedPax, color: 'bg-[#9E8A84]' },
                ].map((bar) => {
                  const pct = totalGerejaPax > 0 ? Math.round((bar.count / totalGerejaPax) * 100) : 0;
                  return (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#2C2523] font-medium">{bar.label}</span>
                        <span className="tabular-nums text-[#9E8A84]">
                          {bar.count} pax ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bar.color} transition-all duration-300`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-5 pt-4 border-t border-[#E5DDD3] grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] font-medium text-[#9E8A84]">
                {isEn ? 'Church Ceremony' : 'Pemberkatan Gereja'}
              </p>
              <p className="mt-0.5 font-editorial text-xl font-semibold text-[#2C2523] tabular-nums">
                {totalGerejaPax} <span className="text-sm font-sans font-normal text-[#9E8A84]">/ 350 Pax</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#9E8A84]">
                {isEn ? 'Intimate Reception' : 'Resepsi Intimate'}
              </p>
              <p className="mt-0.5 font-editorial text-xl font-semibold text-[#4A1C24] tabular-nums">
                {totalResepsiPax} <span className="text-sm font-sans font-normal text-[#9E8A84]">/ 100 Pax</span>
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Budget Overview by Category */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Budget Overview by Category' : 'Ringkasan Anggaran per Kategori'}
            </h2>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn ? 'Venue Mode:' : 'Mode Venue:'}{' '}
              <span className="font-medium text-[#4A1C24]">
                {state.config.selectedVenueOption === 'THERA_DESAGHA'
                  ? isEn
                    ? 'Thera by Desagha (Split)'
                    : 'Thera by Desagha (Terpisah)'
                  : isEn
                  ? 'Plataran Bandung (Bundled)'
                  : 'Plataran Bandung (Paket Gabungan)'}
              </span>
              <span aria-hidden="true"> · </span>
              {isEn ? 'Budget Cap' : 'Plafon Induk'}{' '}
              <span className="tabular-nums font-medium text-[#2C2523]">{formatRupiahFull(budgetCap)}</span>
              <span aria-hidden="true"> · </span>
              {isEn ? 'Paid' : 'Terbayar'}{' '}
              <span className="tabular-nums font-medium text-[#4A1C24]">{formatRupiahFull(totalPaid)}</span>
              <span aria-hidden="true"> · </span>
              {isEn ? 'Remaining' : 'Sisa Dana'}{' '}
              <span className="tabular-nums font-medium text-[#2C2523]">{formatRupiahFull(remainingBudget)}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('budget')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] px-3.5 py-2 text-xs font-medium text-[#4A1C24] hover:border-[#C59B96] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isEn ? 'Simulator & Terms' : 'Simulasi & Termin'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {isOverBudget && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-2.5 text-xs text-[#991B1B]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              {isEn
                ? 'Over-Budget Alert: Total allocated or paid amount exceeds the Rp100,000,000 cap. Review the Budget page.'
                : 'Peringatan Anggaran: Total alokasi atau realisasi pembayaran melebihi plafon Rp100.000.000. Periksa menu Anggaran.'}
            </span>
          </div>
        )}

        <BudgetDonutChart
          language={language}
          categories={activeBudgetCategories}
          totalBudgetCap={budgetCap}
          totalPaid={totalPaid}
          onSelectCategory={() => onNavigate('budget')}
        />
      </section>

      {/* Row 4: Monthly Milestones Timeline */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Monthly Milestones' : 'Linimasa Tonggak Bulanan'}
            </h2>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn
                ? 'Automatically synced from the 18 couple steps and WO pre-event tasks'
                : 'Progres otomatis tersinkronisasi dari 18 langkah mempelai dan tugas pra-hari H Tim WO'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tasks')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#4A1C24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isEn ? 'View Detailed Phases' : 'Lihat Rincian Tahap'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MILESTONE_BUCKETS.map((bucket, idx) => {
            const bucketTasks = state.tasks.filter((t) => t.milestoneBucket === bucket.key);
            const doneCount = bucketTasks.filter((t) => t.isCompleted).length;
            const totalCount = bucketTasks.length;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
            const isFull = totalCount > 0 && doneCount === totalCount;
            const localized = milestoneTexts[bucket.key];

            return (
              <div
                key={bucket.key}
                className="relative flex flex-col rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/55 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-[#9E8A84] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
                      isFull
                        ? 'bg-[#4A1C24] text-[#F7F3EE]'
                        : doneCount > 0
                        ? 'bg-[#C59B96]/30 text-[#4A1C24]'
                        : 'border border-[#E5DDD3] bg-white text-[#9E8A84]'
                    }`}
                  >
                    {isFull ? <Check className="h-3.5 w-3.5" /> : `${pct}%`}
                  </span>
                </div>
                <p className="mt-3 font-editorial text-lg font-semibold text-[#2C2523]">
                  {localized?.label || bucket.label}
                </p>
                <p className="text-[11px] text-[#9E8A84]">{localized?.subtitle || bucket.subtitle}</p>
                <div className="mt-3 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#4A1C24] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#9E8A84] tabular-nums">
                  {doneCount}/{totalCount} {isEn ? 'done' : 'selesai'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Row 5: Quick Notes Section */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <BotanicalCornerSVG className="absolute -top-3 -right-3 h-24 w-24 opacity-70" />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E5DDD3]">
          <div>
            <div className="flex items-center gap-2">
              <StickyNote className="h-4 w-4 text-[#4A1C24]" />
              <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
                {isEn ? 'Quick Notes' : 'Catatan Cepat Mempelai'}
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn
                ? 'Jot down temporary ideas, personal reminders, or questions for your vendors — automatically saved.'
                : 'Catat ide sementara, pengingat pribadi, atau pertanyaan untuk vendor — tersimpan otomatis di browser.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
            {[
              { key: 'all', label: isEn ? 'All' : 'Semua' },
              { key: 'idea', label: isEn ? 'Ideas' : 'Ide' },
              { key: 'reminder', label: isEn ? 'Reminders' : 'Pengingat' },
              { key: 'vendor_question', label: isEn ? 'Vendor Questions' : 'Pertanyaan Vendor' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setNoteFilter(tab.key as 'all' | QuickNoteCategory)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  noteFilter === tab.key
                    ? 'bg-[#4A1C24] text-[#F7F3EE]'
                    : 'text-[#2C2523] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Note Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!noteInput.trim()) return;
              onAddQuickNote(noteInput, noteCategory);
              setNoteInput('');
            }}
            className="lg:col-span-4 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/70 p-4 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                  {isEn ? 'Note Category' : 'Kategori Catatan'}
                </label>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5DDD3] bg-white p-1">
                  {[
                    { key: 'idea', label: isEn ? 'Idea' : 'Ide' },
                    { key: 'reminder', label: isEn ? 'Reminder' : 'Pengingat' },
                    { key: 'vendor_question', label: isEn ? 'Vendor' : 'Vendor' },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setNoteCategory(opt.key as QuickNoteCategory)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        noteCategory === opt.key
                          ? 'bg-[#4A1C24] text-[#F7F3EE]'
                          : 'text-[#2C2523] hover:bg-[#F7F3EE]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                  {isEn ? 'Write a Note' : 'Tulis Catatan'}
                </label>
                <textarea
                  rows={4}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={
                    isEn
                      ? 'e.g. Ask florist about altar flower color palette or remind MC about family pronunciation...'
                      : 'Contoh: Tanyakan ke vendor dekor soal palet bunga altar atau ingatkan MC soal urutan sambutan...'
                  }
                  className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#2C2523] focus:border-[#4A1C24] focus:outline-none resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!noteInput.trim()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#4A1C24] px-4 py-2.5 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isEn ? 'Save Quick Note' : 'Simpan Catatan'}</span>
            </button>
          </form>

          {/* Notes List */}
          <div className="lg:col-span-8">
            {(() => {
              const notes = (state.quickNotes || [])
                .filter((n) => (noteFilter === 'all' ? true : n.category === noteFilter))
                .sort((a, b) => {
                  const pinDiff = (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
                  if (pinDiff !== 0) return pinDiff;
                  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                });

              const categoryLabel = (cat: QuickNoteCategory) => {
                if (cat === 'idea') return isEn ? 'Idea' : 'Ide';
                if (cat === 'reminder') return isEn ? 'Reminder' : 'Pengingat';
                return isEn ? 'Vendor Question' : 'Pertanyaan Vendor';
              };

              const formatNoteDate = (iso: string) => {
                const d = new Date(iso);
                if (isNaN(d.getTime())) return '';
                return new Intl.DateTimeFormat(isEn ? 'en-US' : 'id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                }).format(d);
              };

              if (notes.length === 0) {
                return (
                  <div className="h-full min-h-[190px] rounded-xl border border-dashed border-[#E5DDD3] bg-[#F7F3EE]/35 flex flex-col items-center justify-center p-6 text-center">
                    <p className="font-editorial text-xl font-semibold text-[#2C2523]">
                      {isEn ? 'No Quick Notes Yet' : 'Belum Ada Catatan Cepat'}
                    </p>
                    <p className="mt-1 text-xs text-[#9E8A84] max-w-sm">
                      {isEn
                        ? 'Add a temporary idea, reminder, or vendor question using the form on the left.'
                        : 'Tambahkan ide sementara, pengingat pribadi, atau pertanyaan vendor melalui kolom di sebelah kiri.'}
                    </p>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {notes.map((note) => {
                    const isEditing = editingNoteId === note.id;
                    const displayContent =
                      (isEn && !note.isEdited && QUICK_NOTE_EN_MAP[note.id]) || note.content;

                    if (isEditing) {
                      return (
                        <div
                          key={note.id}
                          className="rounded-xl border border-[#4A1C24]/40 bg-white p-4 space-y-3"
                        >
                          <select
                            value={editingNoteCategory}
                            onChange={(e) =>
                              setEditingNoteCategory(e.target.value as QuickNoteCategory)
                            }
                            className="w-full rounded-lg border border-[#E5DDD3] bg-[#F7F3EE]/50 px-2.5 py-1.5 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
                          >
                            <option value="idea">{isEn ? 'Idea' : 'Ide'}</option>
                            <option value="reminder">{isEn ? 'Reminder' : 'Pengingat'}</option>
                            <option value="vendor_question">
                              {isEn ? 'Vendor Question' : 'Pertanyaan Vendor'}
                            </option>
                          </select>
                          <textarea
                            rows={3}
                            value={editingNoteContent}
                            onChange={(e) => setEditingNoteContent(e.target.value)}
                            className="w-full rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-2 text-xs leading-relaxed text-[#2C2523] focus:border-[#4A1C24] focus:outline-none resize-none"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingNoteId(null)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs font-medium text-[#2C2523] hover:bg-[#F7F3EE] cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                              <span>{isEn ? 'Cancel' : 'Batal'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (!editingNoteContent.trim()) return;
                                onUpdateQuickNote(note.id, editingNoteContent, editingNoteCategory);
                                setEditingNoteId(null);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#4A1C24] px-3 py-1 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] cursor-pointer"
                            >
                              <Save className="h-3 w-3" />
                              <span>{isEn ? 'Save' : 'Simpan'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <article
                        key={note.id}
                        className={`rounded-xl border p-4 flex flex-col justify-between transition-colors ${
                          note.isPinned
                            ? 'border-[#C59B96] bg-[#F7F3EE]/85'
                            : 'border-[#E5DDD3] bg-[#F7F3EE]/45'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#9E8A84]">
                            <div className="flex items-center gap-1.5 min-w-0 truncate">
                              <span className="font-semibold text-[#4A1C24]">
                                {categoryLabel(note.category)}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{formatNoteDate(note.createdAt)}</span>
                              {note.isPinned && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#4A1C24] font-medium">
                                    {isEn ? 'Pinned' : 'Disematkan'}
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => onTogglePinQuickNote(note.id)}
                                aria-label={isEn ? 'Pin or unpin note' : 'Sematkan atau lepas catatan'}
                                className={`rounded-md p-1 transition-colors cursor-pointer ${
                                  note.isPinned
                                    ? 'text-[#4A1C24] bg-[#4A1C24]/10'
                                    : 'text-[#9E8A84] hover:text-[#4A1C24] hover:bg-white'
                                }`}
                              >
                                <Pin className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteId(note.id);
                                  setEditingNoteContent(displayContent);
                                  setEditingNoteCategory(note.category);
                                }}
                                aria-label={isEn ? 'Edit note' : 'Ubah catatan'}
                                className="rounded-md p-1 text-[#9E8A84] hover:text-[#4A1C24] hover:bg-white transition-colors cursor-pointer"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteQuickNote(note.id)}
                                aria-label={isEn ? 'Delete note' : 'Hapus catatan'}
                                className="rounded-md p-1 text-[#9E8A84] hover:text-[#991B1B] hover:bg-white transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#2C2523] whitespace-pre-wrap">
                            {displayContent}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </div>
      </section>
    </div>
  );
};
