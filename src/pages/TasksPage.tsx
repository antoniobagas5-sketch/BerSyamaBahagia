import React, { useState } from 'react';
import { Check, Plus, Search, Trash2 } from 'lucide-react';
import { AppLanguage, MilestoneBucket, TaskItem, TaskOwnerType } from '../types';
import { MILESTONE_BUCKETS } from '../data/seedData';
import { MILESTONE_LABELS_I18N, TASK_EN_MAP } from '../i18n/translations';

interface TasksPageProps {
  language: AppLanguage;
  tasks: TaskItem[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Omit<TaskItem, 'id'>) => void;
  onDeleteTask: (taskId: string) => void;
}

const COUPLE_PHASES_ID = [
  'Tahap 1: Penentuan Tanggal & Lokasi (H-18 s.d. H-12 Bln)',
  'Tahap 2: Sakramen & Administrasi Katedral/Sipil (H-12 s.d. H-6 Bln)',
  'Tahap 3: Kurasi Tamu 350+100 & Detail (H-6 s.d. H-3 Bln)',
  'Tahap 4: Produksi Undangan, Fitting & TM (H-3 s.d. H-1 Bln)',
  'Tahap 5: Persiapan Fisik & Mental (H-7 s.d. Hari-H)',
];

const COUPLE_PHASES_EN = [
  'Phase 1: Date & Venue Selection (18–12 Mos Out)',
  'Phase 2: Sacrament & Cathedral/Civil Docs (12–6 Mos Out)',
  'Phase 3: 350+100 Guest Curation & Details (6–3 Mos Out)',
  'Phase 4: Invitations, Fitting & Technical Meeting (3–1 Mos Out)',
  'Phase 5: Physical & Mental Readiness (7 Days Out to D-Day)',
];

const WO_DIVISIONS_ID = [
  'Divisi 1: Project Manager',
  'Divisi 2: Gereja & Liturgi (350 Box)',
  'Divisi 3: Resepsi & Venue (100 Pax)',
  'Divisi 4: Manajemen Tamu & Protokol',
];

const WO_DIVISIONS_EN = [
  'Division 1: Project Manager',
  'Division 2: Church & Liturgy (350 Boxes)',
  'Division 3: Reception & Venue (100 Pax)',
  'Division 4: Guest Management & Protocol',
];

export const TasksPage: React.FC<TasksPageProps> = ({
  language,
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}) => {
  const isEn = language === 'en';
  const [ownerFilter, setOwnerFilter] = useState<'ALL' | TaskOwnerType>('COUPLE');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'DONE'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Add task form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newOwner, setNewOwner] = useState<TaskOwnerType>('COUPLE');
  const [newGroupIdx, setNewGroupIdx] = useState(0);
  const [newBucket, setNewBucket] = useState<MilestoneBucket>('12+');

  const coupleTasks = tasks.filter((t) => t.ownerType === 'COUPLE');
  const woTasks = tasks.filter((t) => t.ownerType === 'WO_TEAM');
  const coupleDone = coupleTasks.filter((t) => t.isCompleted).length;
  const woDone = woTasks.filter((t) => t.isCompleted).length;

  const getTaskDisplay = (t: TaskItem) => {
    const en = isEn ? TASK_EN_MAP[t.id] : undefined;
    return {
      title: en?.title || t.title,
      group: en?.divisionOrPhase || t.divisionOrPhase,
    };
  };

  const filtered = tasks.filter((t) => {
    if (ownerFilter !== 'ALL' && t.ownerType !== ownerFilter) return false;
    if (statusFilter === 'PENDING' && t.isCompleted) return false;
    if (statusFilter === 'DONE' && !t.isCompleted) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const disp = getTaskDisplay(t);
      return (
        disp.title.toLowerCase().includes(q) ||
        disp.group.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const groupedKeys: string[] = [];
  filtered.forEach((t) => {
    const grp = getTaskDisplay(t).group;
    if (!groupedKeys.includes(grp)) {
      groupedKeys.push(grp);
    }
  });

  const handleOwnerSwitchInForm = (owner: TaskOwnerType) => {
    setNewOwner(owner);
    setNewGroupIdx(0);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const groups = newOwner === 'COUPLE' ? COUPLE_PHASES_ID : WO_DIVISIONS_ID;
    const safeGroup = groups[newGroupIdx] || groups[0];
    onAddTask({
      title: newTitle.trim(),
      ownerType: newOwner,
      divisionOrPhase: safeGroup,
      milestoneBucket: newBucket,
      isCompleted: false,
    });
    setNewTitle('');
    setShowAddForm(false);
  };

  const milestoneTexts = MILESTONE_LABELS_I18N[language];
  const formGroups =
    newOwner === 'COUPLE'
      ? isEn
        ? COUPLE_PHASES_EN
        : COUPLE_PHASES_ID
      : isEn
      ? WO_DIVISIONS_EN
      : WO_DIVISIONS_ID;

  return (
    <div className="space-y-6">
      {/* Summary Header Card */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2C2523]">
              {isEn
                ? 'Couple & WO Team Task Checklist'
                : 'Daftar Tugas Calon Mempelai & Tim WO'}
            </h2>
            <p className="mt-1 text-xs text-[#9E8A84]">
              {isEn ? 'Couple' : 'Mempelai'} ({coupleDone}/{coupleTasks.length}{' '}
              {isEn ? 'steps' : 'langkah'})
              <span aria-hidden="true"> · </span>
              {isEn ? 'WO Pre-Event Team' : 'Tim WO Pra-Hari H'} ({woDone}/{woTasks.length}{' '}
              {isEn ? 'tasks' : 'tugas'})
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4A1C24] px-4 py-2 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{isEn ? 'Add New Task' : 'Tambah Tugas Baru'}</span>
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-5 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-4 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-[#2C2523] mb-1">
                  {isEn ? 'Task Description' : 'Deskripsi Tugas'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={
                    isEn
                      ? 'e.g. Confirm liturgy song list with Cathedral organist'
                      : 'Contoh: Konfirmasi daftar lagu liturgi ke organis Katedral'
                  }
                  className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2 text-sm text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2C2523] mb-1">
                  {isEn ? 'Owner' : 'Penanggung Jawab'}
                </label>
                <select
                  value={newOwner}
                  onChange={(e) => handleOwnerSwitchInForm(e.target.value as TaskOwnerType)}
                  className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
                >
                  <option value="COUPLE">{isEn ? 'Bride & Groom' : 'Calon Mempelai'}</option>
                  <option value="WO_TEAM">{isEn ? 'WO Pre-Event Team' : 'Tim WO Pra-Hari H'}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2C2523] mb-1">
                  {isEn ? 'Phase / Division' : 'Tahap / Divisi'}
                </label>
                <select
                  value={newGroupIdx}
                  onChange={(e) => setNewGroupIdx(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
                >
                  {formGroups.map((grp, idx) => (
                    <option key={grp} value={idx}>
                      {grp}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2C2523] mb-1">
                  {isEn ? 'Milestone Window' : 'Tonggak Waktu'}
                </label>
                <select
                  value={newBucket}
                  onChange={(e) => setNewBucket(e.target.value as MilestoneBucket)}
                  className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
                >
                  {MILESTONE_BUCKETS.map((b) => {
                    const loc = milestoneTexts[b.key];
                    return (
                      <option key={b.key} value={b.key}>
                        {loc?.label || b.label} — {loc?.subtitle || b.subtitle}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#2C2523] hover:bg-[#FCFBF9] cursor-pointer"
              >
                {isEn ? 'Cancel' : 'Batal'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#4A1C24] px-4 py-1.5 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A151C] cursor-pointer"
              >
                {isEn ? 'Save Task' : 'Simpan Tugas'}
              </button>
            </div>
          </form>
        )}

        {/* Filters Toolbar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DDD3]">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
            <button
              type="button"
              onClick={() => setOwnerFilter('COUPLE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                ownerFilter === 'COUPLE'
                  ? 'bg-[#4A1C24] text-[#F7F3EE]'
                  : 'text-[#2C2523] hover:bg-white/60'
              }`}
            >
              {isEn ? 'Couple (18 Steps)' : 'Calon Mempelai (18 Langkah)'}
            </button>
            <button
              type="button"
              onClick={() => setOwnerFilter('WO_TEAM')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                ownerFilter === 'WO_TEAM'
                  ? 'bg-[#4A1C24] text-[#F7F3EE]'
                  : 'text-[#2C2523] hover:bg-white/60'
              }`}
            >
              {isEn ? 'WO Pre-Event (4 Divisions)' : 'Tim WO Pra-Hari H (4 Divisi)'}
            </button>
            <button
              type="button"
              onClick={() => setOwnerFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                ownerFilter === 'ALL'
                  ? 'bg-[#4A1C24] text-[#F7F3EE]'
                  : 'text-[#2C2523] hover:bg-white/60'
              }`}
            >
              {isEn ? 'All Tasks' : 'Semua Tugas'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9E8A84]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search tasks...' : 'Cari tugas...'}
                className="rounded-xl border border-[#E5DDD3] bg-white pl-8 pr-3 py-1.5 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none w-44 sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PENDING' | 'DONE')}
              className="rounded-xl border border-[#E5DDD3] bg-white px-3 py-1.5 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none"
            >
              <option value="ALL">{isEn ? 'All Statuses' : 'Semua Status'}</option>
              <option value="PENDING">{isEn ? 'Pending' : 'Belum Selesai'}</option>
              <option value="DONE">{isEn ? 'Completed' : 'Selesai'}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Task Groups */}
      {groupedKeys.length === 0 ? (
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-10 text-center">
          <p className="font-editorial text-xl font-semibold text-[#2C2523]">
            {isEn ? 'No Matching Tasks Found' : 'Tidak Ada Tugas yang Cocok'}
          </p>
          <p className="mt-1 text-xs text-[#9E8A84]">
            {isEn
              ? 'Adjust your search keyword or status filter to view tasks.'
              : 'Ubah kata kunci pencarian atau filter status untuk melihat daftar tugas.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {groupedKeys.map((groupTitle) => {
            const items = filtered.filter((t) => getTaskDisplay(t).group === groupTitle);
            const groupDone = items.filter((t) => t.isCompleted).length;

            return (
              <section
                key={groupTitle}
                className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DDD3]">
                  <h3 className="font-editorial text-xl font-semibold text-[#2C2523]">
                    {groupTitle}
                  </h3>
                  <span className="text-xs font-medium text-[#9E8A84] tabular-nums">
                    {groupDone} / {items.length} {isEn ? 'completed' : 'selesai'}
                  </span>
                </div>

                <div className="mt-2 divide-y divide-[#E5DDD3]">
                  {items.map((task) => {
                    const disp = getTaskDisplay(task);
                    const locMilestone = milestoneTexts[task.milestoneBucket];
                    return (
                      <div
                        key={task.id}
                        className="flex items-start justify-between gap-4 py-3.5"
                      >
                        <label className="flex items-start gap-3 cursor-pointer flex-1 min-w-0">
                          <input
                            type="checkbox"
                            checked={task.isCompleted}
                            onChange={() => onToggleTask(task.id)}
                            className="sr-only"
                          />
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              task.isCompleted
                                ? 'border-[#4A1C24] bg-[#4A1C24] text-[#F7F3EE]'
                                : 'border-[#C59B96] bg-white text-transparent hover:border-[#4A1C24]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm leading-snug ${
                                task.isCompleted
                                  ? 'line-through text-[#9E8A84]'
                                  : 'font-medium text-[#2C2523]'
                              }`}
                            >
                              {task.stepNumber ? (
                                <span className="mr-1.5 font-semibold text-[#4A1C24] tabular-nums">
                                  {isEn ? `Step ${task.stepNumber}.` : `Langkah ${task.stepNumber}.`}
                                </span>
                              ) : null}
                              {disp.title}
                            </p>
                            <p className="mt-1 text-[11px] text-[#9E8A84]">
                              {task.ownerType === 'COUPLE'
                                ? isEn
                                  ? 'Bride & Groom'
                                  : 'Calon Mempelai'
                                : isEn
                                ? 'WO Team'
                                : 'Tim WO'}
                              <span aria-hidden="true"> · </span>
                              {isEn ? 'Milestone' : 'Tonggak'} {locMilestone?.label}
                            </p>
                          </div>
                        </label>

                        <button
                          type="button"
                          onClick={() => onDeleteTask(task.id)}
                          aria-label={isEn ? `Delete task ${disp.title}` : `Hapus tugas ${disp.title}`}
                          className="rounded-lg p-1.5 text-[#9E8A84] hover:bg-[#F7F3EE] hover:text-[#4A1C24] shrink-0 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
