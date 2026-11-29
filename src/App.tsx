import React, { useEffect, useState } from 'react';
import { Globe, Menu, Settings } from 'lucide-react';
import {
  AppLanguage,
  AppState,
  GuestEntry,
  PageId,
  QuickNote,
  QuickNoteCategory,
  RsvpStatus,
  ScheduleOption,
  TaskItem,
  VendorItem,
  VenueOption,
  WeddingConfig,
} from './types';
import { createInitialSeedState, STORAGE_KEY } from './data/seedData';
import { PAGE_TITLES_I18N } from './i18n/translations';
import { exportFullBackupJson } from './utils/formatters';
import { Sidebar } from './components/Sidebar';
import { ConfirmResetModal, SettingsModal } from './components/Modals';
import { DashboardPage } from './pages/DashboardPage';
import { TasksPage } from './pages/TasksPage';
import { VendorsPage } from './pages/VendorsPage';
import { GuestsPage } from './pages/GuestsPage';
import { BudgetPage } from './pages/BudgetPage';
import { TimelinePage } from './pages/TimelinePage';
import { SopWoPage } from './pages/SopWoPage';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSeedState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || typeof parsed !== 'object' || !parsed.config || !Array.isArray(parsed.tasks)) {
      return createInitialSeedState();
    }
    const seed = createInitialSeedState();
    const isOnlyLegacySeedGuests =
      Array.isArray(parsed.guests) &&
      parsed.guests.length > 0 &&
      parsed.guests.every((g) => /^g-(?:[1-9]|1[0-6])$/.test(g.id));

    return {
      ...seed,
      ...parsed,
      guests: isOnlyLegacySeedGuests ? [] : Array.isArray(parsed.guests) ? parsed.guests : [],
      quickNotes: Array.isArray(parsed.quickNotes) ? parsed.quickNotes : seed.quickNotes,
      config: {
        ...parsed.config,
        language: parsed.config.language === 'en' ? 'en' : 'id',
        groomName:
          !parsed.config.groomName || parsed.config.groomName === 'Calon Mempelai Pria'
            ? 'Antonio Anandityo Bagaskara'
            : parsed.config.groomName,
        brideName:
          !parsed.config.brideName || parsed.config.brideName === 'Calon Mempelai Wanita'
            ? 'Anastasya Dewinta Maharani'
            : parsed.config.brideName,
      },
    };
  } catch {
    return createInitialSeedState();
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const language: AppLanguage = state.config.language || 'id';
  const isEn = language === 'en';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Language switcher
  const handleToggleLanguage = (lang: AppLanguage) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, language: lang },
    }));
  };

  // Config updates
  const handleSaveConfig = (updated: Partial<WeddingConfig>) => {
    const nextLang = updated.language || language;
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, ...updated },
    }));
    showToast(
      nextLang === 'en'
        ? 'Couple and wedding day settings saved.'
        : 'Pengaturan mempelai dan hari pernikahan disimpan.'
    );
  };

  const handleChangeScheduleOption = (opt: ScheduleOption) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, selectedScheduleOption: opt },
    }));
  };

  const handleChangeWeddingDate = (date: string) => {
    if (!date) return;
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, weddingDate: date },
    }));
  };

  const handleChangeVenueOption = (opt: VenueOption) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, selectedVenueOption: opt },
    }));
  };

  // Tasks handlers
  const handleToggleTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
      ),
    }));
  };

  const handleAddTask = (task: Omit<TaskItem, 'id'>) => {
    const newTask: TaskItem = {
      ...task,
      id: `task-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
    showToast(isEn ? 'New task added.' : 'Tugas baru ditambahkan.');
  };

  const handleDeleteTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  // Vendor handlers
  const handleUpdateVendor = (id: string, updated: Partial<VendorItem>) => {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) => (v.id === id ? { ...v, ...updated } : v)),
    }));
    showToast(isEn ? 'Vendor details updated.' : 'Data vendor diperbarui.');
  };

  // Guest handlers
  const handleAddGuest = (guest: Omit<GuestEntry, 'id'>) => {
    const newGuest: GuestEntry = {
      ...guest,
      id: `guest-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      guests: [newGuest, ...prev.guests],
    }));
    showToast(
      isEn
        ? `Guest "${guest.fullName}" added.`
        : `Tamu "${guest.fullName}" berhasil ditambahkan.`
    );
  };

  const handleUpdateGuestRsvp = (id: string, status: RsvpStatus) => {
    setState((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => (g.id === id ? { ...g, rsvpStatus: status } : g)),
    }));
  };

  const handleDeleteGuest = (id: string) => {
    setState((prev) => ({
      ...prev,
      guests: prev.guests.filter((g) => g.id !== id),
    }));
  };

  // Budget handlers
  const handleUpdateCategoryAmount = (
    id: string,
    field: 'allocatedAmount' | 'paidAmount',
    value: number
  ) => {
    setState((prev) => ({
      ...prev,
      budgetCategories: prev.budgetCategories.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      ),
    }));
  };

  const handleTogglePaymentTerm = (id: string) => {
    setState((prev) => ({
      ...prev,
      paymentTerms: prev.paymentTerms.map((t) =>
        t.id === id ? { ...t, isPaid: !t.isPaid } : t
      ),
    }));
  };

  const handleToggleHiddenCost = (id: string) => {
    setState((prev) => ({
      ...prev,
      hiddenCosts: prev.hiddenCosts.map((h) =>
        h.id === id ? { ...h, isVerified: !h.isVerified } : h
      ),
    }));
  };

  const handleUpdateHiddenCostExtra = (id: string, value: number) => {
    setState((prev) => ({
      ...prev,
      hiddenCosts: prev.hiddenCosts.map((h) =>
        h.id === id ? { ...h, extraPaid: value } : h
      ),
    }));
  };

  // SOP & Shot list handlers
  const handleToggleShotList = (id: string) => {
    setState((prev) => ({
      ...prev,
      shotList: prev.shotList.map((s) =>
        s.id === id ? { ...s, isCompleted: !s.isCompleted } : s
      ),
    }));
  };

  const handleResetShotList = () => {
    setState((prev) => ({
      ...prev,
      shotList: prev.shotList.map((s) => ({ ...s, isCompleted: false })),
    }));
  };

  const handleToggleSopCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      sopChecks: prev.sopChecks.map((c) =>
        c.id === id ? { ...c, isChecked: !c.isChecked } : c
      ),
    }));
  };

  // Quick Notes handlers
  const handleAddQuickNote = (content: string, category: QuickNoteCategory) => {
    const note: QuickNote = {
      id: `qn-${Date.now()}`,
      content: content.trim(),
      category,
      createdAt: new Date().toISOString(),
      isPinned: false,
    };
    setState((prev) => ({
      ...prev,
      quickNotes: [note, ...(prev.quickNotes || [])],
    }));
    showToast(isEn ? 'Quick note saved.' : 'Catatan cepat disimpan.');
  };

  const handleUpdateQuickNote = (id: string, content: string, category: QuickNoteCategory) => {
    setState((prev) => ({
      ...prev,
      quickNotes: (prev.quickNotes || []).map((n) =>
        n.id === id ? { ...n, content: content.trim(), category, isEdited: true } : n
      ),
    }));
  };

  const handleTogglePinQuickNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      quickNotes: (prev.quickNotes || []).map((n) =>
        n.id === id ? { ...n, isPinned: !n.isPinned } : n
      ),
    }));
  };

  const handleDeleteQuickNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      quickNotes: (prev.quickNotes || []).filter((n) => n.id !== id),
    }));
  };

  // Backup & Reset handlers
  const handleExportJson = () => {
    exportFullBackupJson(state);
    showToast(
      isEn
        ? 'JSON backup file downloaded.'
        : 'Berkas cadangan JSON berhasil diunduh.'
    );
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState;
        if (parsed && parsed.config && Array.isArray(parsed.tasks) && Array.isArray(parsed.guests)) {
          setState({
            ...parsed,
            config: {
              ...parsed.config,
              language: parsed.config.language === 'en' ? 'en' : 'id',
            },
          });
          showToast(
            isEn
              ? 'JSON backup restored successfully.'
              : 'Data cadangan JSON berhasil dipulihkan.'
          );
        } else {
          showToast(
            isEn
              ? 'JSON file format does not match dashboard schema.'
              : 'Format berkas JSON tidak sesuai skema dashboard.'
          );
        }
      } catch {
        showToast(
          isEn ? 'Failed to read JSON backup file.' : 'Gagal membaca berkas JSON cadangan.'
        );
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    const fresh = createInitialSeedState();
    fresh.config.language = language;
    setState(fresh);
    setResetModalOpen(false);
    showToast(
      isEn
        ? 'All data restored to initial 2028 proposal defaults.'
        : 'Seluruh data berhasil dikembalikan ke proposal awal 2028.'
    );
  };

  return (
    <div className="min-h-screen flex bg-[#F7F3EE] text-[#2C2523]">
      <Sidebar
        language={language}
        activePage={activePage}
        onNavigate={setActivePage}
        groomName={state.config.groomName}
        brideName={state.config.brideName}
        onOpenSettings={() => setSettingsOpen(true)}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onRequestReset={() => setResetModalOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Editorial Top Header */}
        <header className="sticky top-0 z-30 border-b border-[#E5DDD3] bg-[#F7F3EE]/95 backdrop-blur-sm px-5 sm:px-8 py-4">
          <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={isEn ? 'Open navigation menu' : 'Buka menu navigasi'}
                className="lg:hidden rounded-xl border border-[#E5DDD3] bg-[#FCFBF9] p-2 text-[#4A1C24] hover:bg-white cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2C2523] truncate leading-tight">
                  {PAGE_TITLES_I18N[language][activePage]}
                </h1>
                <p className="text-xs text-[#9E8A84] truncate">
                  {state.config.groomName} &amp; {state.config.brideName}
                  <span aria-hidden="true"> · </span>
                  {isEn
                    ? 'Bandung Cathedral 350 Pax & Intimate 100 Pax'
                    : 'Katedral Bandung 350 Pax & Intimate 100 Pax'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Dual Language Toggle (ID / EN) */}
              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center rounded-xl border border-[#E5DDD3] bg-[#FCFBF9] p-1"
              >
                <Globe className="h-3.5 w-3.5 text-[#9E8A84] ml-2 mr-1.5 hidden sm:block" />
                <button
                  type="button"
                  onClick={() => handleToggleLanguage('id')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'id'
                      ? 'bg-[#4A1C24] text-[#F7F3EE]'
                      : 'text-[#2C2523] hover:bg-[#F7F3EE]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleLanguage('en')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#4A1C24] text-[#F7F3EE]'
                      : 'text-[#2C2523] hover:bg-[#F7F3EE]'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD3] bg-[#FCFBF9] px-3.5 py-2 text-xs font-medium text-[#4A1C24] hover:border-[#C59B96] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Settings className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {isEn ? 'Couple & Date' : 'Ubah Nama & Tanggal'}
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-5 sm:px-8 py-6 sm:py-8">
          <div className="max-w-[1280px] mx-auto">
            {activePage === 'dashboard' && (
              <DashboardPage
                language={language}
                state={state}
                onToggleTask={handleToggleTask}
                onChangeScheduleOption={handleChangeScheduleOption}
                onChangeWeddingDate={handleChangeWeddingDate}
                onNavigate={setActivePage}
                onAddQuickNote={handleAddQuickNote}
                onUpdateQuickNote={handleUpdateQuickNote}
                onTogglePinQuickNote={handleTogglePinQuickNote}
                onDeleteQuickNote={handleDeleteQuickNote}
              />
            )}

            {activePage === 'tasks' && (
              <TasksPage
                language={language}
                tasks={state.tasks}
                onToggleTask={handleToggleTask}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
              />
            )}

            {activePage === 'vendors' && (
              <VendorsPage
                language={language}
                vendors={state.vendors}
                onUpdateVendor={handleUpdateVendor}
              />
            )}

            {activePage === 'guests' && (
              <GuestsPage
                language={language}
                guests={state.guests}
                config={state.config}
                onAddGuest={handleAddGuest}
                onUpdateGuestRsvp={handleUpdateGuestRsvp}
                onDeleteGuest={handleDeleteGuest}
              />
            )}

            {activePage === 'budget' && (
              <BudgetPage
                language={language}
                venueOption={state.config.selectedVenueOption}
                totalBudgetCap={state.config.totalBudgetCap}
                categories={state.budgetCategories}
                paymentTerms={state.paymentTerms}
                hiddenCosts={state.hiddenCosts}
                onChangeVenueOption={handleChangeVenueOption}
                onUpdateCategoryAmount={handleUpdateCategoryAmount}
                onTogglePaymentTerm={handleTogglePaymentTerm}
                onToggleHiddenCost={handleToggleHiddenCost}
                onUpdateHiddenCostExtra={handleUpdateHiddenCostExtra}
              />
            )}

            {activePage === 'timeline' && (
              <TimelinePage
                language={language}
                weddingDate={state.config.weddingDate}
                scheduleOption={state.config.selectedScheduleOption}
                venueOption={state.config.selectedVenueOption}
                onChangeScheduleOption={handleChangeScheduleOption}
              />
            )}

            {activePage === 'sop' && (
              <SopWoPage
                language={language}
                shotList={state.shotList}
                sopChecks={state.sopChecks}
                onToggleShotList={handleToggleShotList}
                onResetShotList={handleResetShotList}
                onToggleSopCheck={handleToggleSopCheck}
              />
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <SettingsModal
        key={`${settingsOpen}-${state.config.weddingDate}-${state.config.groomName}-${state.config.brideName}-${language}`}
        language={language}
        config={state.config}
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveConfig}
      />

      <ConfirmResetModal
        language={language}
        isOpen={resetModalOpen}
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#4A1C24] px-4 py-3 text-xs font-medium text-[#F7F3EE] shadow-lg border border-[#D4AF9A]/30"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
