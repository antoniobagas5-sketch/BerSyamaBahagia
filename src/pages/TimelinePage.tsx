import React from 'react';
import { Clock, MapPin, UserCheck } from 'lucide-react';
import { AppLanguage, ScheduleOption, VenueOption } from '../types';
import { RUNDOWN_OPSI_A, RUNDOWN_OPSI_B } from '../data/seedData';
import { RUNDOWN_EN_MAP } from '../i18n/translations';
import { formatWeddingDate } from '../utils/formatters';

interface TimelinePageProps {
  language: AppLanguage;
  weddingDate: string;
  scheduleOption: ScheduleOption;
  venueOption: VenueOption;
  onChangeScheduleOption: (opt: ScheduleOption) => void;
}

export const TimelinePage: React.FC<TimelinePageProps> = ({
  language,
  weddingDate,
  scheduleOption,
  venueOption,
  onChangeScheduleOption,
}) => {
  const isEn = language === 'en';
  const sessions = scheduleOption === 'OPSI_A_1000' ? RUNDOWN_OPSI_A : RUNDOWN_OPSI_B;

  const phaseStyle = (phase: string) => {
    switch (phase) {
      case 'Pemberkatan':
        return 'bg-[#4A1C24] text-[#F7F3EE]';
      case 'Resepsi':
        return 'bg-[#C59B96]/25 text-[#4A1C24]';
      case 'Transit':
        return 'bg-[#EFE8E0] text-[#2C2523]';
      default:
        return 'bg-[#F7F3EE] text-[#9E8A84] border border-[#E5DDD3]';
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#9E8A84]">
              {isEn ? 'Wedding Day Schedule' : 'Susunan Acara Hari Pernikahan'} ·{' '}
              {formatWeddingDate(weddingDate, language)}
            </p>
            <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#2C2523]">
              {isEn
                ? 'Rundown Comparison (Option A vs Option B)'
                : 'Perbandingan Rundown Acara (Opsi A vs Opsi B)'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Switching options automatically updates the Countdown widget and invitation templates.'
                : 'Memilih skenario otomatis memperbarui jam target pada Widget Hitung Mundur dan templat redaksi undangan.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
            <button
              type="button"
              onClick={() => onChangeScheduleOption('OPSI_A_1000')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scheduleOption === 'OPSI_A_1000'
                  ? 'bg-[#4A1C24] text-[#F7F3EE]'
                  : 'text-[#2C2523] hover:bg-white/60'
              }`}
            >
              {isEn
                ? 'Option A · Church 10:00 | Reception 14:00'
                : 'Opsi A · Gereja 10.00 | Resepsi 14.00'}
            </button>
            <button
              type="button"
              onClick={() => onChangeScheduleOption('OPSI_B_1200')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scheduleOption === 'OPSI_B_1200'
                  ? 'bg-[#4A1C24] text-[#F7F3EE]'
                  : 'text-[#2C2523] hover:bg-white/60'
              }`}
            >
              {isEn
                ? 'Option B · Church 12:00 | Reception 15:30'
                : 'Opsi B · Gereja 12.00 | Resepsi 15.30'}
            </button>
          </div>
        </div>

        {/* Contextual Recommendation Banner */}
        <div className="mt-5 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/80 px-4 py-3 text-xs text-[#2C2523] flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-semibold text-[#4A1C24]">
              {scheduleOption === 'OPSI_A_1000'
                ? isEn
                  ? 'Option A Recommendation (Ideal for Thera by Desagha):'
                  : 'Rekomendasi Opsi A (Ideal untuk Thera by Desagha):'
                : isEn
                ? 'Option B Recommendation (Ideal for Plataran Bandung):'
                : 'Rekomendasi Opsi B (Ideal untuk Plataran Bandung):'}
            </span>{' '}
            {scheduleOption === 'OPSI_A_1000'
              ? isEn
                ? 'A 10:00 WIB blessing provides a comfortable transit buffer through Setiabudi–Ledeng before late-afternoon North Bandung rain.'
                : 'Pemberkatan pukul 10.00 WIB memberikan jeda transit nyaman menembus koridor Setiabudi–Ledeng sebelum hujan sore Bandung Utara.'
              : isEn
              ? 'A 12:00 WIB blessing allows relaxed morning prep and a short 10-minute drive to Jl. Diponegoro for a warm dusk reception.'
              : 'Pemberkatan pukul 12.00 WIB memberi waktu persiapan pagi lebih santai dan jarak tempuh singkat ke Jl. Diponegoro untuk resepsi senja.'}
          </div>
          <span className="font-medium text-[#9E8A84]">
            {isEn ? 'Active venue:' : 'Venue aktif saat ini:'}{' '}
            <strong className="text-[#4A1C24]">
              {venueOption === 'THERA_DESAGHA' ? 'Thera by Desagha' : 'Plataran Bandung'}
            </strong>
          </span>
        </div>
      </section>

      {/* Chronological Timeline List */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="space-y-4">
          {sessions.map((session, idx) => {
            const enS = isEn ? RUNDOWN_EN_MAP[session.id] : undefined;
            return (
              <div
                key={session.id}
                className="flex flex-col md:flex-row md:items-start gap-4 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/45 p-5"
              >
                <div className="md:w-44 shrink-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#4A1C24] tabular-nums">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span>{session.timeRange} WIB</span>
                  </div>
                  <span
                    className={`mt-2 inline-block rounded-lg px-2.5 py-1 text-[11px] font-semibold ${phaseStyle(
                      session.phase
                    )}`}
                  >
                    {isEn ? `Session 0${idx + 1}` : `Sesi 0${idx + 1}`} ·{' '}
                    {enS?.phase || session.phase}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-editorial text-xl font-semibold text-[#2C2523]">
                    {enS?.title || session.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9E8A84]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#4A1C24]" />
                      <span>{enS?.location || session.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-[#4A1C24]" />
                      <span>PIC: {enS?.pic || session.pic}</span>
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#2C2523]/90">
                    {enS?.notes || session.notes}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
