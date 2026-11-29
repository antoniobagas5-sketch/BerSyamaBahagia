import React from 'react';
import { Check, Clock, RotateCcw, Shield, Users } from 'lucide-react';
import { AppLanguage, SOPChecklistItem, ShotListGroup } from '../types';
import { SOP_PROTOCOLS, WO_CREW_ROSTER } from '../data/seedData';
import {
  SHOT_LIST_EN_MAP,
  SOP_CHECK_EN_MAP,
  SOP_EN_MAP,
  WO_CREW_EN_MAP,
} from '../i18n/translations';

interface SopWoPageProps {
  language: AppLanguage;
  shotList: ShotListGroup[];
  sopChecks: SOPChecklistItem[];
  onToggleShotList: (id: string) => void;
  onResetShotList: () => void;
  onToggleSopCheck: (id: string) => void;
}

export const SopWoPage: React.FC<SopWoPageProps> = ({
  language,
  shotList,
  sopChecks,
  onToggleShotList,
  onResetShotList,
  onToggleSopCheck,
}) => {
  const isEn = language === 'en';
  const completedShots = shotList.filter((s) => s.isCompleted).length;
  const totalShotMinutes = shotList.reduce((sum, s) => sum + s.estimatedMinutes, 0);
  const elapsedMinutes = shotList
    .filter((s) => s.isCompleted)
    .reduce((sum, s) => sum + s.estimatedMinutes, 0);
  const remainingMinutes = Math.max(0, totalShotMinutes - elapsedMinutes);

  const completedSopChecks = sopChecks.filter((c) => c.isChecked).length;

  return (
    <div className="space-y-6">
      {/* 1. 8 Personel Hari-H */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DDD3]">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2C2523]">
              {isEn
                ? 'D-Day 8-Person WO Command Structure'
                : 'Struktur Komando 8 Personel Tim WO Hari-H'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Role allocation: 1 Project Manager · 4 Cathedral Church Division (350 Pax) · 3 Intimate Reception Division (100 Pax)'
                : 'Pembagian tugas terpadu: 1 Project Manager · 4 Divisi Gereja Katedral (350 Pax) · 3 Divisi Resepsi Intimate (100 Pax)'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A1C24]">
            <Users className="h-4 w-4" />
            <span>{isEn ? '8 Field Crew' : '8 Kru Lapangan'}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {WO_CREW_ROSTER.map((member, idx) => {
            const enM = isEn ? WO_CREW_EN_MAP[member.id] : undefined;
            const resps = enM?.responsibilities || member.responsibilities;
            return (
              <div
                key={member.id}
                className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/55 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#9E8A84]">
                    <span>0{idx + 1} · {enM?.division || member.division}</span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#4A1C24] leading-snug">
                    {enM?.roleTitle || member.roleTitle}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-[#2C2523]">
                    {enM?.assignedPerson || member.assignedPerson}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#2C2523]/90 leading-relaxed list-disc pl-4">
                    {resps.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Interactive Shot List Altar Katedral (35 Menit) */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E5DDD3]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn
                ? 'Cathedral Altar Shot List (12 Groups · 35-Minute Limit)'
                : 'Urutan Foto Altar Katedral (12 Grup · Batas 35 Menit)'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Led by the Church Photo Stage Manager averaging 2.5–3 mins per group to clear the altar on schedule.'
                : 'Dipandu Stage Manager Foto Gereja dengan rata-rata 2,5–3 menit per grup agar gerbang altar steril tepat waktu.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] px-4 py-2 text-xs">
              <span className="font-semibold text-[#4A1C24] tabular-nums">
                {completedShots}/12 {isEn ? 'Groups Done' : 'Grup Selesai'}
              </span>
              <span aria-hidden="true" className="text-[#9E8A84]">|</span>
              <span className="inline-flex items-center gap-1 text-[#2C2523] tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#4A1C24]" />
                {isEn ? `Est. Remaining: ${remainingMinutes} Mins` : `Estimasi Sisa: ${remainingMinutes} Menit`}
              </span>
            </div>

            <button
              type="button"
              onClick={onResetShotList}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs font-medium text-[#2C2523] hover:border-[#4A1C24] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isEn ? 'Reset Checklist' : 'Ulangi Checklist'}</span>
            </button>
          </div>
        </div>

        <div className="mt-4 h-2 w-full rounded-full bg-[#EFE8E0] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#4A1C24] transition-all duration-300"
            style={{ width: `${Math.round((completedShots / shotList.length) * 100)}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {shotList.map((shot) => (
            <label
              key={shot.id}
              className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                shot.isCompleted
                  ? 'border-[#4A1C24]/30 bg-[#4A1C24]/5'
                  : 'border-[#E5DDD3] bg-[#F7F3EE]/45 hover:border-[#C59B96]'
              }`}
            >
              <input
                type="checkbox"
                checked={shot.isCompleted}
                onChange={() => onToggleShotList(shot.id)}
                className="sr-only"
              />
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  shot.isCompleted
                    ? 'border-[#4A1C24] bg-[#4A1C24] text-[#F7F3EE]'
                    : 'border-[#C59B96] bg-white text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#9E8A84] tabular-nums">
                  <span>
                    {isEn
                      ? `Group ${String(shot.order).padStart(2, '0')}`
                      : `Grup ${String(shot.order).padStart(2, '0')}`}
                  </span>
                  <span>~{shot.estimatedMinutes} {isEn ? 'min' : 'mnt'}</span>
                </div>
                <p
                  className={`mt-0.5 text-xs leading-snug ${
                    shot.isCompleted
                      ? 'line-through text-[#9E8A84]'
                      : 'font-medium text-[#2C2523]'
                  }`}
                >
                  {(isEn && SHOT_LIST_EN_MAP[shot.id]) || shot.groupName}
                </p>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* 3. 5 Protokol Mitigasi Risiko & Logistik Bandung */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DDD3]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn
                ? '5 Bandung Risk Mitigation & Logistics Protocols'
                : '5 Protokol Mitigasi Risiko & Logistik Bandung'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Field guidelines for North Bandung weather, Cathedral–Setiabudi traffic, and D-Day logistics security.'
                : 'Panduan antisipasi cuaca Bandung Utara, lalu lintas Katedral–Setiabudi, dan keamanan logistik hari-H.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A1C24] tabular-nums">
            <Shield className="h-4 w-4" />
            <span>
              {completedSopChecks}/{sopChecks.length}{' '}
              {isEn ? 'Readiness Verified' : 'Kesiapan Terverifikasi'}
            </span>
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SOP_PROTOCOLS.map((protocol, idx) => {
            const relatedChecks = sopChecks.filter((c) => c.protocolId === protocol.id);
            const enP = isEn ? SOP_EN_MAP[protocol.id] : undefined;
            const notes = enP?.actionNotes || protocol.actionNotes;

            return (
              <div
                key={protocol.id}
                className="rounded-xl border border-[#E5DDD3] bg-[#F7F3EE]/50 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                    SOP 0{idx + 1} · {enP?.category || protocol.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#2C2523]">
                    {enP?.title || protocol.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9E8A84] leading-relaxed">
                    {enP?.summary || protocol.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs text-[#2C2523] list-disc pl-4">
                    {notes.map((note, nIdx) => (
                      <li key={nIdx}>{note}</li>
                    ))}
                  </ul>
                </div>

                {relatedChecks.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#E5DDD3] space-y-2">
                    <p className="text-[11px] font-semibold text-[#4A1C24]">
                      {isEn ? 'Field Readiness Verification:' : 'Verifikasi Lapangan:'}
                    </p>
                    {relatedChecks.map((chk) => (
                      <label
                        key={chk.id}
                        className="flex items-start gap-2.5 cursor-pointer text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={chk.isChecked}
                          onChange={() => onToggleSopCheck(chk.id)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            chk.isChecked
                              ? 'border-[#4A1C24] bg-[#4A1C24] text-[#F7F3EE]'
                              : 'border-[#C59B96] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span
                          className={
                            chk.isChecked ? 'line-through text-[#9E8A84]' : 'text-[#2C2523] font-medium'
                          }
                        >
                          {(isEn && SOP_CHECK_EN_MAP[chk.id]) || chk.label}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
