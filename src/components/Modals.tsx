import React, { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { AppLanguage, ScheduleOption, VenueOption, WeddingConfig } from '../types';

interface SettingsModalProps {
  language: AppLanguage;
  config: WeddingConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Partial<WeddingConfig>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  language,
  config,
  isOpen,
  onClose,
  onSave,
}) => {
  const [groomName, setGroomName] = useState(config.groomName);
  const [brideName, setBrideName] = useState(config.brideName);
  const [weddingDate, setWeddingDate] = useState(config.weddingDate);
  const [scheduleOption, setScheduleOption] = useState<ScheduleOption>(config.selectedScheduleOption);
  const [venueOption, setVenueOption] = useState<VenueOption>(config.selectedVenueOption);
  const [selectedLang, setSelectedLang] = useState<AppLanguage>(config.language || language);

  if (!isOpen) return null;

  const isEn = selectedLang === 'en';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      language: selectedLang,
      groomName: groomName.trim() || 'Antonio Anandityo Bagaskara',
      brideName: brideName.trim() || 'Anastasya Dewinta Maharani',
      weddingDate: weddingDate || '2028-05-20',
      selectedScheduleOption: scheduleOption,
      selectedVenueOption: venueOption,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2523]/50 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-lg rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD3] pb-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Couple & Wedding Day Settings' : 'Pengaturan Mempelai & Hari Pernikahan'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn
                ? 'Updates reflect immediately across the header, countdown, and invitation wording templates.'
                : 'Perubahan langsung memperbarui tajuk, hitung mundur, dan templat redaksi undangan.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close settings modal' : 'Tutup modal pengaturan'}
            className="rounded-lg p-1.5 text-[#9E8A84] hover:bg-[#F7F3EE] hover:text-[#2C2523]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? "Groom's Name" : 'Nama Calon Mempelai Pria'}
              </label>
              <input
                type="text"
                value={groomName}
                onChange={(e) => setGroomName(e.target.value)}
                placeholder={isEn ? 'e.g. Bagas' : 'Contoh: Bagas'}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? "Bride's Name" : 'Nama Calon Mempelai Wanita'}
              </label>
              <input
                type="text"
                value={brideName}
                onChange={(e) => setBrideName(e.target.value)}
                placeholder={isEn ? 'e.g. Syania' : 'Contoh: Syania'}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? 'Target Wedding Date (2028)' : 'Tanggal Target Pernikahan (2028)'}
              </label>
              <input
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] tabular-nums focus:border-[#4A1C24] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? 'Dashboard Language' : 'Bahasa Antarmuka'}
              </label>
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value as AppLanguage)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? 'Cathedral Blessing Schedule' : 'Jadwal Pemberkatan Katedral'}
              </label>
              <select
                value={scheduleOption}
                onChange={(e) => setScheduleOption(e.target.value as ScheduleOption)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="OPSI_A_1000">
                  {isEn ? 'Option A — 10:00 WIB (Rec. 14:00)' : 'Opsi A — 10.00 WIB (Resepsi 14.00)'}
                </option>
                <option value="OPSI_B_1200">
                  {isEn ? 'Option B — 12:00 WIB (Rec. 15:30)' : 'Opsi B — 12.00 WIB (Resepsi 15.30)'}
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2C2523] mb-1.5">
                {isEn ? 'Reception Venue Option' : 'Pilihan Venue Resepsi'}
              </label>
              <select
                value={venueOption}
                onChange={(e) => setVenueOption(e.target.value as VenueOption)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
              >
                <option value="THERA_DESAGHA">Thera by Desagha</option>
                <option value="PLATARAN_BANDUNG">Plataran Bandung</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5DDD3]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5DDD3] bg-white px-4 py-2 text-xs font-medium text-[#2C2523] hover:bg-[#F7F3EE] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isEn ? 'Cancel' : 'Batal'}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#4A1C24] px-5 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isEn ? 'Save Settings' : 'Simpan Pengaturan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ConfirmResetModalProps {
  language: AppLanguage;
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmResetModal: React.FC<ConfirmResetModalProps> = ({
  language,
  isOpen,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;
  const isEn = language === 'en';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2523]/50 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-md rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4A1C24]/10 text-[#4A1C24]">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#2C2523]">
              {isEn ? 'Reset to Initial Proposal Data?' : 'Kembalikan ke Data Proposal Awal?'}
            </h3>
            <p className="mt-1.5 text-sm text-[#9E8A84] leading-relaxed">
              {isEn
                ? 'All edits to your guest list, task completion, budget payments, and vendor notes will be restored to the 2028 proposal defaults.'
                : 'Seluruh perubahan pada daftar tamu, progres tugas, realisasi pembayaran, dan catatan vendor akan dikembalikan ke data awal proposal 2028.'}
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#E5DDD3] bg-white px-4 py-2 text-xs font-medium text-[#2C2523] hover:bg-[#F7F3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isEn ? 'Cancel' : 'Batal'}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#4A1C24] px-4 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isEn ? 'Yes, Reset Data' : 'Ya, Reset Data'}
          </button>
        </div>
      </div>
    </div>
  );
};
