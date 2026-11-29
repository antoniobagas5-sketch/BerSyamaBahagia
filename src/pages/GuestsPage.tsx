import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import {
  AppLanguage,
  GuestEntry,
  GuestSide,
  InvitationTier,
  RsvpStatus,
  WeddingConfig,
} from '../types';
import {
  exportGuestsCsv,
  formatRupiahFull,
  formatWeddingDate,
} from '../utils/formatters';

interface GuestsPageProps {
  language: AppLanguage;
  guests: GuestEntry[];
  config: WeddingConfig;
  onAddGuest: (guest: Omit<GuestEntry, 'id'>) => void;
  onUpdateGuestRsvp: (id: string, status: RsvpStatus) => void;
  onDeleteGuest: (id: string) => void;
}

export const GuestsPage: React.FC<GuestsPageProps> = ({
  language,
  guests,
  config,
  onAddGuest,
  onUpdateGuestRsvp,
  onDeleteGuest,
}) => {
  const isEn = language === 'en';
  const [tierFilter, setTierFilter] = useState<'ALL' | InvitationTier>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [fullName, setFullName] = useState('');
  const [groupSide, setGroupSide] = useState<GuestSide>('Mempelai Pria');
  const [invitationTier, setInvitationTier] = useState<InvitationTier>('GEREJA_ONLY');
  const [paxCount, setPaxCount] = useState<number>(2);
  const [rsvpStatus, setRsvpStatus] = useState<RsvpStatus>('Invited');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'GEREJA' | 'RESEPSI' | null>(null);
  const [wordingLang, setWordingLang] = useState<AppLanguage>(language);

  useEffect(() => {
    setWordingLang(language);
  }, [language]);

  const totalGerejaPax = guests.reduce((sum, g) => sum + g.paxCount, 0);
  const totalGerejaOnlyPax = guests
    .filter((g) => g.invitationTier === 'GEREJA_ONLY')
    .reduce((sum, g) => sum + g.paxCount, 0);
  const totalResepsiPax = guests
    .filter((g) => g.invitationTier === 'GEREJA_AND_RESEPSI')
    .reduce((sum, g) => sum + g.paxCount, 0);

  const estimatedMealBoxCost = totalGerejaPax * 32_000;

  const filteredGuests = guests.filter((g) => {
    if (tierFilter !== 'ALL' && g.invitationTier !== tierFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        g.fullName.toLowerCase().includes(q) ||
        g.groupSide.toLowerCase().includes(q) ||
        (g.notes || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!fullName.trim()) {
      setValidationError(
        isEn
          ? 'Guest or family name is required.'
          : 'Nama tamu atau keluarga wajib diisi.'
      );
      return;
    }

    const safePax = Math.max(1, Math.min(20, Number(paxCount) || 1));

    if (invitationTier === 'GEREJA_AND_RESEPSI' && totalResepsiPax + safePax > 100) {
      setValidationError(
        isEn
          ? `Intimate Reception quota of 100 pax is full (${Math.max(
              0,
              100 - totalResepsiPax
            )} seats left). Please register under Church Ceremony Only.`
          : `Kuota Resepsi Intimate maksimal 100 pax telah penuh (tersisa ${Math.max(
              0,
              100 - totalResepsiPax
            )} pax). Daftarkan sebagai Tamu Pemberkatan Gereja saja.`
      );
      return;
    }

    if (invitationTier === 'GEREJA_ONLY' && totalGerejaOnlyPax + safePax > 350) {
      setValidationError(
        isEn
          ? `Church-Only guest quota of 350 pax will be exceeded (${Math.max(
              0,
              350 - totalGerejaOnlyPax
            )} seats left).`
          : `Kuota kategori Pemberkatan Gereja Saja maksimal 350 pax akan terlampaui (tersisa ${Math.max(
              0,
              350 - totalGerejaOnlyPax
            )} pax).`
      );
      return;
    }

    onAddGuest({
      fullName: fullName.trim(),
      groupSide,
      invitationTier,
      paxCount: safePax,
      rsvpStatus,
      notes: notes.trim() || undefined,
    });

    setFullName('');
    setNotes('');
    setPaxCount(2);
  };

  const formattedDate = formatWeddingDate(config.weddingDate, wordingLang);
  const ceremonyTime = config.selectedScheduleOption === 'OPSI_A_1000' ? '10.00 WIB' : '12.00 WIB';
  const ceremonyTimeEn = config.selectedScheduleOption === 'OPSI_A_1000' ? '10:00 AM WIB' : '12:00 PM WIB';
  const receptionTime = config.selectedScheduleOption === 'OPSI_A_1000' ? '14.00 – 16.30 WIB' : '15.30 – 18.00 WIB';
  const receptionTimeEn = config.selectedScheduleOption === 'OPSI_A_1000' ? '2:00 PM – 4:30 PM WIB' : '3:30 PM – 6:00 PM WIB';
  const venueLabel =
    config.selectedVenueOption === 'THERA_DESAGHA'
      ? 'Thera by Desagha, North Bandung'
      : 'Plataran Bandung, Jl. Diponegoro';

  const gerejaOnlyTemplate =
    wordingLang === 'en'
      ? `With deep gratitude to God Almighty, we joyfully invite you to attend the Holy Matrimony Blessing of ${config.groomName} & ${config.brideName} on:\n\nDate: ${formattedDate}\nTime: ${ceremonyTimeEn}\nVenue: St. Peter Cathedral Church Bandung (Jl. Merdeka No. 14)\n\nAs our evening gathering is an intimate family-only dinner with very limited seating, we kindly ask for your understanding that this invitation is for the Cathedral Blessing Ceremony accompanied by a warm meal box fellowship after Mass. Your prayers and presence at the altar mean the world to us.`
      : `Dengan penuh rasa syukur kepada Tuhan Yang Maha Kasih, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri Misa Pemberkatan Sakramen Perkawinan ${config.groomName} & ${config.brideName} pada:\n\nHari/Tanggal: ${formattedDate}\nPukul: ${ceremonyTime}\nTempat: Gereja Katedral Santo Petrus Bandung (Jl. Merdeka No. 14)\n\nSehubungan dengan konsep acara ramah tamah lanjutan yang bersifat sangat intim dan keterbatasan kapasitas tempat untuk keluarga inti, kami memohon maaf hanya dapat mengundang Bapak/Ibu/Saudara/i pada momen suci Pemberkatan Gereja disertai bingkisan konsumsi hangat selepas misa. Doa restu serta kehadiran Bapak/Ibu di altar Katedral merupakan kehormatan dan kebahagiaan terbesar bagi kami.`;

  const gerejaResepsiTemplate =
    wordingLang === 'en'
      ? `With joyful hearts, we invite you to celebrate the marriage of ${config.groomName} & ${config.brideName} on:\n\n1. Holy Matrimony Blessing: ${formattedDate}, at ${ceremonyTimeEn} at St. Peter Cathedral Church Bandung.\n2. Intimate Reception: ${receptionTimeEn} at ${venueLabel}.\n\nAs our Intimate Reception is limited to 100 cherished guests, kindly confirm your attendance (RSVP) along with your party size so we can reserve your seats.`
      : `Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk menjadi bagian dari hari bahagia ${config.groomName} & ${config.brideName} pada:\n\n1. Sakramen Perkawinan: ${formattedDate}, pukul ${ceremonyTime} di Gereja Katedral Santo Petrus Bandung.\n2. Intimate Reception: Pukul ${receptionTime} bertempat di ${
          config.selectedVenueOption === 'THERA_DESAGHA'
            ? 'Thera by Desagha, Bandung Utara'
            : 'Plataran Bandung, Jl. Diponegoro'
        }.\n\nMengingat kapasitas jamuan Intimate Reception terbatas untuk 100 tamu terpilih, mohon kesediaannya melakukan konfirmasi kehadiran (RSVP) beserta jumlah tamu agar kami dapat menyiapkan tempat terbaik bagi Anda.`;

  const copyWording = (type: 'GEREJA' | 'RESEPSI', text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(type);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const displaySide = (side: GuestSide) => {
    if (!isEn) return side;
    if (side === 'Mempelai Pria') return 'Groom Side';
    if (side === 'Mempelai Wanita') return 'Bride Side';
    return 'Family';
  };

  return (
    <div className="space-y-6">
      {/* Quota Monitor Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#9E8A84]">
              {isEn ? 'Total Cathedral Blessing Capacity' : 'Total Pemberkatan Katedral'}
            </span>
            <Users className="h-4 w-4 text-[#4A1C24]" />
          </div>
          <p className="mt-2 font-editorial text-3xl font-semibold text-[#2C2523] tabular-nums">
            {totalGerejaPax}{' '}
            <span className="text-base font-sans font-normal text-[#9E8A84]">/ 350 Pax</span>
          </p>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#4A1C24] transition-all"
              style={{ width: `${Math.min(100, (totalGerejaPax / 350) * 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#9E8A84] tabular-nums">
            {isEn ? 'Est. Meal Boxes:' : 'Estimasi Meal Box:'} {formatRupiahFull(estimatedMealBoxCost)} (@ Rp32.000)
          </p>
          {totalGerejaPax > 350 && (
            <p className="mt-1 text-[11px] font-medium text-[#991B1B] tabular-nums">
              {isEn
                ? `Exceeds 350-seat Cathedral ideal capacity (+${totalGerejaPax - 350} pax)`
                : `Melebihi kapasitas ideal 350 pax Katedral (+${totalGerejaPax - 350} pax)`}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <span className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Tier 1 · Church Ceremony Only' : 'Kategori 1 · Pemberkatan Gereja Saja'}
          </span>
          <p className="mt-2 font-editorial text-3xl font-semibold text-[#2C2523] tabular-nums">
            {totalGerejaOnlyPax}{' '}
            <span className="text-base font-sans font-normal text-[#9E8A84]">/ 350 Pax</span>
          </p>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#C59B96] transition-all"
              style={{ width: `${Math.min(100, (totalGerejaOnlyPax / 350) * 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#9E8A84] tabular-nums">
            {isEn ? 'Remaining Church-only quota:' : 'Sisa kuota gereja saja:'}{' '}
            {Math.max(0, 350 - totalGerejaOnlyPax)} pax
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <span className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Tier 2 · Ceremony + Intimate Reception' : 'Kategori 2 · Gereja + Resepsi Intimate'}
          </span>
          <p className="mt-2 font-editorial text-3xl font-semibold text-[#4A1C24] tabular-nums">
            {totalResepsiPax}{' '}
            <span className="text-base font-sans font-normal text-[#9E8A84]">/ 100 Pax</span>
          </p>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#4A1C24] transition-all"
              style={{ width: `${Math.min(100, totalResepsiPax)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#9E8A84] tabular-nums">
            {isEn ? 'Remaining Intimate Reception quota:' : 'Sisa kuota resepsi intimate:'}{' '}
            {Math.max(0, 100 - totalResepsiPax)} pax
          </p>
        </div>
      </div>

      {/* Add Guest Form + Table */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5DDD3]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Guest List Curation (350 vs 100 Pax)' : 'Tambah & Kurasi Daftar Tamu'}
            </h2>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn
                ? 'Automatically enforces caps of 350 Church-Only pax and 100 Intimate Reception pax.'
                : 'Sistem memvalidasi batas kuota maksimal 350 pax Gereja Saja dan 100 pax Resepsi Intimate.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => exportGuestsCsv(guests, language)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] px-4 py-2 text-xs font-medium text-[#4A1C24] hover:border-[#C59B96] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isEn ? 'Export Guests CSV' : 'Ekspor CSV Tamu'}</span>
          </button>
        </div>

        <form onSubmit={handleAddSubmit} className="mt-5 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/70 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2">
              <label className="block text-xs font-medium text-[#2C2523] mb-1">
                {isEn ? 'Guest / Family Name' : 'Nama Tamu / Keluarga'}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isEn ? 'e.g. Mr. Stefanus & Mrs. Maria' : 'Contoh: Bpk. Stefanus & Ibu Maria'}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1">
                {isEn ? 'Invitation Tier' : 'Kategori Undangan'}
              </label>
              <select
                value={invitationTier}
                onChange={(e) => setInvitationTier(e.target.value as InvitationTier)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-2.5 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="GEREJA_ONLY">
                  {isEn ? 'Church Only (Max 350)' : 'Gereja Saja (Maks 350)'}
                </option>
                <option value="GEREJA_AND_RESEPSI">
                  {isEn ? 'Church + Reception (Max 100)' : 'Gereja + Resepsi (Maks 100)'}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1">
                {isEn ? 'Side' : 'Pihak'}
              </label>
              <select
                value={groupSide}
                onChange={(e) => setGroupSide(e.target.value as GuestSide)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-2.5 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="Mempelai Pria">{isEn ? 'Groom Side' : 'Mempelai Pria'}</option>
                <option value="Mempelai Wanita">{isEn ? 'Bride Side' : 'Mempelai Wanita'}</option>
                <option value="Keluarga">{isEn ? 'Family' : 'Keluarga'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1">
                {isEn ? 'Pax Count' : 'Jumlah Pax'}
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={paxCount}
                onChange={(e) => setPaxCount(Number(e.target.value))}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] tabular-nums focus:border-[#4A1C24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1">
                {isEn ? 'Initial RSVP' : 'Status RSVP Awal'}
              </label>
              <select
                value={rsvpStatus}
                onChange={(e) => setRsvpStatus(e.target.value as RsvpStatus)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-2.5 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="Invited">{isEn ? 'Invited' : 'Diundang'}</option>
                <option value="Responded">{isEn ? 'Responded' : 'Merespons'}</option>
                <option value="Attending">{isEn ? 'Attending' : 'Hadir'}</option>
                <option value="Declined">{isEn ? 'Declined' : 'Berhalangan'}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isEn
                  ? 'Optional notes (e.g. VIP Table, shuttle passenger, church sector)'
                  : 'Catatan opsional (mis. Meja VIP, rombongan shuttle, atau sektor gereja)'
              }
              className="flex-1 min-w-[220px] rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A1C24] px-4 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isEn ? 'Add Guest' : 'Tambahkan Tamu'}</span>
            </button>
          </div>

          {validationError && (
            <div className="flex items-start gap-2 rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#991B1B]">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}
        </form>

        {/* Filter & Table */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
            {[
              { key: 'ALL', label: isEn ? 'All Guests' : 'Semua Tamu' },
              { key: 'GEREJA_ONLY', label: isEn ? 'Church Only (350)' : 'Gereja Saja (350)' },
              { key: 'GEREJA_AND_RESEPSI', label: isEn ? 'Church + Reception (100)' : 'Gereja + Resepsi (100)' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setTierFilter(tab.key as 'ALL' | InvitationTier)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tierFilter === tab.key
                    ? 'bg-[#4A1C24] text-[#F7F3EE]'
                    : 'text-[#2C2523] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9E8A84]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search guest name...' : 'Cari nama tamu...'}
              className="rounded-xl border border-[#E5DDD3] bg-white pl-8 pr-3 py-1.5 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none w-48"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5DDD3] text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                <th className="py-3 pr-4">{isEn ? 'Guest / Family Name' : 'Nama Tamu / Keluarga'}</th>
                <th className="py-3 px-4">{isEn ? 'Side' : 'Pihak'}</th>
                <th className="py-3 px-4">{isEn ? 'Invitation Tier' : 'Kategori Undangan'}</th>
                <th className="py-3 px-4 text-right">Pax</th>
                <th className="py-3 px-4">{isEn ? 'RSVP Status' : 'Status RSVP'}</th>
                <th className="py-3 pl-4 text-right">{isEn ? 'Remove' : 'Hapus'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD3] text-sm">
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="hover:bg-[#F7F3EE]/50 transition-colors">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-[#2C2523]">{guest.fullName}</p>
                    {guest.notes && (
                      <p className="text-[11px] text-[#9E8A84]">{guest.notes}</p>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#9E8A84]">{displaySide(guest.groupSide)}</td>
                  <td className="py-3 px-4 text-xs font-medium">
                    <span
                      className={
                        guest.invitationTier === 'GEREJA_AND_RESEPSI'
                          ? 'text-[#4A1C24]'
                          : 'text-[#2C2523]'
                      }
                    >
                      {guest.invitationTier === 'GEREJA_AND_RESEPSI'
                        ? isEn
                          ? 'Ceremony + Intimate Reception'
                          : 'Pemberkatan + Resepsi Intimate'
                        : isEn
                        ? 'Church Ceremony Only'
                        : 'Pemberkatan Gereja Saja'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-[#2C2523] tabular-nums">
                    {guest.paxCount}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={guest.rsvpStatus}
                      onChange={(e) =>
                        onUpdateGuestRsvp(guest.id, e.target.value as RsvpStatus)
                      }
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer focus:outline-none ${
                        guest.rsvpStatus === 'Attending'
                          ? 'border-[#4A1C24]/30 bg-[#4A1C24]/8 text-[#4A1C24]'
                          : guest.rsvpStatus === 'Responded'
                          ? 'border-[#C59B96]/50 bg-[#C59B96]/15 text-[#2C2523]'
                          : 'border-[#E5DDD3] bg-white text-[#9E8A84]'
                      }`}
                    >
                      <option value="Invited">{isEn ? 'Invited' : 'Diundang'}</option>
                      <option value="Responded">{isEn ? 'Responded' : 'Merespons'}</option>
                      <option value="Attending">{isEn ? 'Attending' : 'Hadir'}</option>
                      <option value="Declined">{isEn ? 'Declined' : 'Berhalangan'}</option>
                    </select>
                  </td>
                  <td className="py-3 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteGuest(guest.id)}
                      aria-label={isEn ? `Remove ${guest.fullName}` : `Hapus tamu ${guest.fullName}`}
                      className="rounded-lg p-1.5 text-[#9E8A84] hover:bg-[#F7F3EE] hover:text-[#4A1C24] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Polite Invitation Wording Cards (with quick ID/EN wording switcher) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Polite Invitation Wording Templates' : 'Templat Redaksi Undangan Santun'}
            </h3>
            <p className="text-xs text-[#9E8A84]">
              {isEn
                ? 'Choose Indonesian or English wording before copying to WhatsApp or digital invites.'
                : 'Pilih bahasa redaksi (Indonesia atau Inggris) sebelum menyalin ke undangan WhatsApp atau cetak.'}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#FCFBF9] p-1">
            <button
              type="button"
              onClick={() => setWordingLang('id')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                wordingLang === 'id' ? 'bg-[#4A1C24] text-[#F7F3EE]' : 'text-[#2C2523]'
              }`}
            >
              Redaksi Indonesia
            </button>
            <button
              type="button"
              onClick={() => setWordingLang('en')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                wordingLang === 'en' ? 'bg-[#4A1C24] text-[#F7F3EE]' : 'text-[#2C2523]'
              }`}
            >
              English Wording
            </button>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                    {wordingLang === 'en' ? 'Polite Template 01' : 'Templat Redaksi Santun 01'}
                  </p>
                  <h4 className="mt-1 font-editorial text-xl font-semibold text-[#2C2523]">
                    {wordingLang === 'en'
                      ? 'Church Ceremony Only Invite (350 Pax)'
                      : 'Undangan Khusus Pemberkatan Gereja (350 Pax)'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => copyWording('GEREJA', gerejaOnlyTemplate)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A1C24] px-3.5 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'GEREJA' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Copied' : 'Tersalin'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Copy Wording' : 'Salin Redaksi'}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-4 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2C2523] rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/70 p-4">
                {gerejaOnlyTemplate}
              </pre>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                    {wordingLang === 'en' ? 'Polite Template 02' : 'Templat Redaksi Santun 02'}
                  </p>
                  <h4 className="mt-1 font-editorial text-xl font-semibold text-[#2C2523]">
                    {wordingLang === 'en'
                      ? 'Ceremony + Intimate Reception Invite (100 Pax)'
                      : 'Undangan Pemberkatan + Resepsi Intimate (100 Pax)'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => copyWording('RESEPSI', gerejaResepsiTemplate)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A1C24] px-3.5 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'RESEPSI' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Copied' : 'Tersalin'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Copy Wording' : 'Salin Redaksi'}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-4 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2C2523] rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/70 p-4">
                {gerejaResepsiTemplate}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
