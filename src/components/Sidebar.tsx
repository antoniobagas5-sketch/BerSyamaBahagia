import React, { useRef } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Store,
  Users,
  Wallet,
  CalendarClock,
  ClipboardCheck,
  Settings,
  Download,
  Upload,
  RotateCcw,
  X,
} from 'lucide-react';
import { AppLanguage, PageId } from '../types';
import { NAV_LABELS_I18N } from '../i18n/translations';

interface SidebarProps {
  language: AppLanguage;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  groomName: string;
  brideName: string;
  onOpenSettings: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onRequestReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_IDS: { id: PageId; icon: React.FC<{ className?: string }> }[] = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'tasks', icon: CheckSquare },
  { id: 'vendors', icon: Store },
  { id: 'guests', icon: Users },
  { id: 'budget', icon: Wallet },
  { id: 'timeline', icon: CalendarClock },
  { id: 'sop', icon: ClipboardCheck },
];

export const Sidebar: React.FC<SidebarProps> = ({
  language,
  activePage,
  onNavigate,
  groomName,
  brideName,
  onOpenSettings,
  onExportJson,
  onImportJson,
  onRequestReset,
  mobileOpen,
  onCloseMobile,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEn = language === 'en';
  const navLabels = NAV_LABELS_I18N[language];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
      e.target.value = '';
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#4A1C24] text-[#F7F3EE] select-none">
      {/* Monogram Header */}
      <div className="flex items-start justify-between px-6 pt-7 pb-6 border-b border-[#F7F3EE]/12">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF9A]/50 bg-[#F7F3EE]/10 font-editorial text-lg font-semibold italic text-[#D4AF9A]">
              bS
            </div>
            <span className="font-editorial text-2xl font-semibold tracking-wide text-[#F7F3EE] whitespace-nowrap">
              berSyamaBahagia
            </span>
          </div>
          <p className="mt-2.5 text-xs font-medium leading-relaxed tracking-wide text-[#D4AF9A]">
            {groomName} &amp; {brideName}
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={isEn ? 'Close navigation menu' : 'Tutup menu navigasi'}
          className="lg:hidden rounded-lg p-1.5 text-[#F7F3EE]/80 hover:bg-[#F7F3EE]/10 hover:text-[#F7F3EE]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label={isEn ? 'Main Navigation' : 'Navigasi Utama'} className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
        {NAV_IDS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#F7F3EE] text-[#4A1C24] shadow-sm'
                  : 'text-[#F7F3EE]/85 hover:bg-[#F7F3EE]/10 hover:text-[#F7F3EE]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#4A1C24]' : 'text-[#D4AF9A]'}`} />
              <span className="truncate">{navLabels[item.id]}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Settings, Backup & Reset Controls */}
      <div className="px-4 py-5 border-t border-[#F7F3EE]/12 space-y-1.5">
        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#F7F3EE]/90 hover:bg-[#F7F3EE]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Settings className="h-3.5 w-3.5 text-[#D4AF9A] shrink-0" />
          <span>{isEn ? 'Couple & Date Settings' : 'Pengaturan Mempelai & Tanggal'}</span>
        </button>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onExportJson}
            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium bg-[#F7F3EE]/10 text-[#F7F3EE] hover:bg-[#F7F3EE]/18 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#D4AF9A] shrink-0" />
            <span>{isEn ? 'Export JSON' : 'Ekspor JSON'}</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium bg-[#F7F3EE]/10 text-[#F7F3EE] hover:bg-[#F7F3EE]/18 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-[#D4AF9A] shrink-0" />
            <span>{isEn ? 'Import JSON' : 'Impor JSON'}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={onRequestReset}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#D4AF9A] border border-[#D4AF9A]/30 hover:bg-[#F7F3EE]/10 hover:text-[#F7F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span>{isEn ? 'Reset to Initial Proposal' : 'Reset ke Data Proposal Awal'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2C2523]/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
