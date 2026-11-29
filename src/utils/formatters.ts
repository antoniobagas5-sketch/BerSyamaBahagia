import { AppLanguage, AppState, BudgetCategory, GuestEntry, ScheduleOption } from '../types';

export function formatRupiahFull(amount: number): string {
  const rounded = Math.round(amount);
  const absFormatted = new Intl.NumberFormat('id-ID').format(Math.abs(rounded));
  return rounded < 0 ? `-Rp${absFormatted}` : `Rp${absFormatted}`;
}

export function formatRupiahCompact(amount: number, lang: AppLanguage = 'id'): string {
  const abs = Math.abs(amount);
  const prefix = amount < 0 ? '-Rp' : 'Rp';
  const milSuffix = lang === 'en' ? 'M' : ' Jt';
  const kSuffix = lang === 'en' ? 'K' : ' Rb';
  if (abs >= 1_000_000) {
    const jt = abs / 1_000_000;
    const formatted = Number.isInteger(jt)
      ? jt.toString()
      : jt.toFixed(1).replace('.', lang === 'en' ? '.' : ',');
    return `${prefix}${formatted}${milSuffix}`;
  }
  if (abs >= 1_000) {
    const rb = abs / 1_000;
    const formatted = Number.isInteger(rb) ? rb.toString() : rb.toFixed(0);
    return `${prefix}${formatted}${kSuffix}`;
  }
  return `${prefix}${abs}`;
}

export function formatWeddingDate(isoDate: string, lang: AppLanguage = 'id'): string {
  if (!isoDate) return '-';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export interface CountdownBreakdown {
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
  totalMinutes: number;
}

export function calculateWeddingCountdown(
  weddingDate: string,
  scheduleOption: ScheduleOption,
  now: Date = new Date()
): CountdownBreakdown {
  const [year, month, day] = weddingDate.split('-').map(Number);
  const targetHour = scheduleOption === 'OPSI_A_1000' ? 10 : 12;
  const pad = (n: number) => String(n).padStart(2, '0');
  const isoTarget = `${year}-${pad(month)}-${pad(day)}T${pad(targetHour)}:00:00+07:00`;
  const targetMs = new Date(isoTarget).getTime();
  const diffMs = targetMs - now.getTime();

  if (isNaN(targetMs) || diffMs <= 0) {
    return {
      weeks: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      isPast: true,
      totalMinutes: 0,
    };
  }

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const minuteMs = 60 * 1000;
  const hourMs = 60 * minuteMs;
  const dayMs = 24 * hourMs;
  const weekMs = 7 * dayMs;

  const weeks = Math.floor(diffMs / weekMs);
  const remAfterWeeks = diffMs % weekMs;
  const days = Math.floor(remAfterWeeks / dayMs);
  const remAfterDays = remAfterWeeks % dayMs;
  const hours = Math.floor(remAfterDays / hourMs);
  const remAfterHours = remAfterDays % hourMs;
  const minutes = Math.floor(remAfterHours / minuteMs);

  return {
    weeks,
    days,
    hours,
    minutes,
    isPast: false,
    totalMinutes,
  };
}

export function downloadTextFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportGuestsCsv(guests: GuestEntry[], lang: AppLanguage = 'id'): void {
  const headers =
    lang === 'en'
      ? ['Full Name / Family', 'Side', 'Invitation Tier', 'Pax Count', 'RSVP Status', 'Notes']
      : ['Nama Lengkap / Keluarga', 'Pihak', 'Kategori Undangan', 'Jumlah Pax', 'Status RSVP', 'Catatan'];

  const tierLabel = (t: GuestEntry['invitationTier']) =>
    lang === 'en'
      ? t === 'GEREJA_AND_RESEPSI'
        ? 'Ceremony + Intimate Reception'
        : 'Church Ceremony Only'
      : t === 'GEREJA_AND_RESEPSI'
      ? 'Pemberkatan + Resepsi Intimate'
      : 'Pemberkatan Gereja Saja';

  const sideLabel = (s: GuestEntry['groupSide']) => {
    if (lang === 'id') return s;
    if (s === 'Mempelai Pria') return 'Groom Side';
    if (s === 'Mempelai Wanita') return 'Bride Side';
    return 'Family';
  };

  const statusLabel = (s: GuestEntry['rsvpStatus']) => {
    if (lang === 'en') return s;
    switch (s) {
      case 'Invited':
        return 'Diundang';
      case 'Responded':
        return 'Merespons';
      case 'Attending':
        return 'Hadir';
      case 'Declined':
        return 'Berhalangan';
    }
  };

  const rows = guests.map((g) => [
    escapeCsvCell(g.fullName),
    escapeCsvCell(sideLabel(g.groupSide)),
    escapeCsvCell(tierLabel(g.invitationTier)),
    escapeCsvCell(g.paxCount),
    escapeCsvCell(statusLabel(g.rsvpStatus)),
    escapeCsvCell(g.notes || ''),
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  downloadTextFile(
    '\uFEFF' + csv,
    lang === 'en' ? 'guests-bersyamabahagia.csv' : 'daftar-tamu-bersyamabahagia.csv',
    'text/csv;charset=utf-8;'
  );
}

export function exportBudgetCsv(
  categories: BudgetCategory[],
  venueMode: AppState['config']['selectedVenueOption'],
  extraCostsTotal: number,
  lang: AppLanguage = 'id',
  translateCategory?: (id: string, fallback: string) => string
): void {
  const active = categories.filter((c) => {
    if (c.venueMode === 'ALL') return true;
    if (venueMode === 'THERA_DESAGHA') return c.venueMode === 'THERA_ONLY';
    return c.venueMode === 'PLATARAN_ONLY';
  });
  const headers =
    lang === 'en'
      ? ['Budget Category', 'Allocated (IDR)', 'Paid (IDR)', 'Remaining (IDR)', 'Paid (%)', 'Notes']
      : ['Pos Anggaran', 'Alokasi (Rp)', 'Terbayar (Rp)', 'Sisa Kewajiban (Rp)', 'Persentase Terbayar (%)', 'Catatan'];

  const rows = active.map((c) => {
    const pct = c.allocatedAmount > 0 ? Math.round((c.paidAmount / c.allocatedAmount) * 100) : 0;
    const rem = Math.max(0, c.allocatedAmount - c.paidAmount);
    const name = translateCategory ? translateCategory(c.id, c.name) : c.name;
    return [
      escapeCsvCell(name),
      escapeCsvCell(c.allocatedAmount),
      escapeCsvCell(c.paidAmount),
      escapeCsvCell(rem),
      escapeCsvCell(`${pct}%`),
      escapeCsvCell(c.notes),
    ];
  });
  if (extraCostsTotal > 0) {
    rows.push([
      escapeCsvCell(lang === 'en' ? 'Actual Hidden / Extra Costs' : 'Biaya Tambahan / Hidden Costs Realisasi'),
      escapeCsvCell(0),
      escapeCsvCell(extraCostsTotal),
      escapeCsvCell(0),
      escapeCsvCell('-'),
      escapeCsvCell(lang === 'en' ? 'Added from hidden costs checklist' : 'Tambahan dari daftar verifikasi biaya tersembunyi'),
    ]);
  }
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  downloadTextFile(
    '\uFEFF' + csv,
    lang === 'en' ? 'budget-bersyamabahagia.csv' : 'anggaran-pernikahan-bersyamabahagia.csv',
    'text/csv;charset=utf-8;'
  );
}

export function exportFullBackupJson(state: AppState): void {
  const json = JSON.stringify(state, null, 2);
  downloadTextFile(json, 'cadangan-bersyamabahagia-2028.json', 'application/json;charset=utf-8;');
}
