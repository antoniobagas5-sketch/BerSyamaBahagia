import React, { useState } from 'react';
import { Check, Clock, Circle, Search, Edit3, Save, X } from 'lucide-react';
import { AppLanguage, VendorItem, VendorStatus } from '../types';
import { VENDOR_EN_MAP } from '../i18n/translations';
import { formatRupiahFull } from '../utils/formatters';

interface VendorsPageProps {
  language: AppLanguage;
  vendors: VendorItem[];
  onUpdateVendor: (id: string, updated: Partial<VendorItem>) => void;
}

export const VendorsPage: React.FC<VendorsPageProps> = ({
  language,
  vendors,
  onUpdateVendor,
}) => {
  const isEn = language === 'en';
  const [statusFilter, setStatusFilter] = useState<'ALL' | VendorStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<VendorItem>>({});

  const totalContract = vendors.reduce((sum, v) => sum + v.contractValue, 0);
  const totalDp = vendors.reduce((sum, v) => sum + v.dpPaid, 0);
  const totalRemaining = totalContract - totalDp;
  const bookedCount = vendors.filter((v) => v.status === 'Booked').length;

  const getDisplayVendor = (v: VendorItem) => {
    const en = isEn ? VENDOR_EN_MAP[v.id] : undefined;
    return {
      category: en?.category || v.category,
      vendorName: en?.vendorName || v.vendorName,
      picRole: en?.picRole || v.picRole,
      notes: en?.notes || v.notes,
    };
  };

  const filtered = vendors.filter((v) => {
    if (statusFilter !== 'ALL' && v.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const disp = getDisplayVendor(v);
      return (
        disp.vendorName.toLowerCase().includes(q) ||
        disp.category.toLowerCase().includes(q) ||
        disp.picRole.toLowerCase().includes(q) ||
        v.vendorName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const startEditing = (v: VendorItem) => {
    setEditingId(v.id);
    setDraft({
      vendorName: v.vendorName,
      status: v.status,
      contractValue: v.contractValue,
      dpPaid: v.dpPaid,
      picRole: v.picRole,
      notes: v.notes,
    });
  };

  const saveEditing = (id: string) => {
    onUpdateVendor(id, {
      vendorName: draft.vendorName?.trim() || 'Vendor',
      status: draft.status,
      contractValue: Math.max(0, Number(draft.contractValue) || 0),
      dpPaid: Math.max(0, Number(draft.dpPaid) || 0),
      picRole: draft.picRole?.trim() || 'PIC',
      notes: draft.notes || '',
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <p className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Booked Vendors' : 'Vendor Terkunci'}
          </p>
          <p className="mt-1.5 font-editorial text-3xl font-semibold text-[#4A1C24] tabular-nums">
            {bookedCount}{' '}
            <span className="text-base font-sans font-normal text-[#9E8A84]">
              / {vendors.length}
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <p className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Total Contract Value' : 'Total Nilai Kontrak'}
          </p>
          <p className="mt-1.5 font-editorial text-2xl font-semibold text-[#2C2523] tabular-nums">
            {formatRupiahFull(totalContract)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <p className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Total Deposit Paid' : 'Total DP Terbayar'}
          </p>
          <p className="mt-1.5 font-editorial text-2xl font-semibold text-[#4A1C24] tabular-nums">
            {formatRupiahFull(totalDp)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-5">
          <p className="text-xs font-medium text-[#9E8A84]">
            {isEn ? 'Remaining Balance' : 'Sisa Tagihan Vendor'}
          </p>
          <p className="mt-1.5 font-editorial text-2xl font-semibold text-[#2C2523] tabular-nums">
            {formatRupiahFull(totalRemaining)}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <section className="rounded-2xl border border-[#E5DDD3] bg-[#FCFBF9] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5DDD3]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2C2523]">
              {isEn ? 'Vendor Management Hub' : 'Pusat Pengelolaan Vendor'}
            </h2>
            <p className="mt-0.5 text-xs text-[#9E8A84]">
              {isEn
                ? 'Update booking statuses, contract amounts, and deposits paid per vendor.'
                : 'Perbarui status kesepakatan, nominal kontrak, dan DP terbayar per vendor.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-[#E5DDD3] bg-[#F7F3EE] p-1">
              {[
                { key: 'ALL', label: isEn ? 'All' : 'Semua' },
                { key: 'Booked', label: isEn ? 'Booked' : 'Terkunci' },
                { key: 'In Progress', label: isEn ? 'In Progress' : 'Dalam Proses' },
                { key: 'Inquiry', label: isEn ? 'Inquiry' : 'Penjajakan' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key as 'ALL' | VendorStatus)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === tab.key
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
                placeholder={isEn ? 'Search vendor or PIC...' : 'Cari vendor atau PIC...'}
                className="rounded-xl border border-[#E5DDD3] bg-white pl-8 pr-3 py-1.5 text-xs text-[#2C2523] focus:border-[#4A1C24] focus:outline-none w-48"
              />
            </div>
          </div>
        </div>

        {/* Vendor Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#E5DDD3] text-[11px] font-semibold uppercase tracking-wider text-[#9E8A84]">
                <th className="py-3 pr-4">
                  {isEn ? 'Category & Vendor Name' : 'Kategori & Nama Vendor'}
                </th>
                <th className="py-3 px-4">{isEn ? 'Status' : 'Status'}</th>
                <th className="py-3 px-4 text-right">
                  {isEn ? 'Contract Value' : 'Nilai Kontrak'}
                </th>
                <th className="py-3 px-4 text-right">
                  {isEn ? 'Deposit Paid' : 'DP Terbayar'}
                </th>
                <th className="py-3 px-4 text-right">
                  {isEn ? 'Remaining' : 'Sisa Tagihan'}
                </th>
                <th className="py-3 px-4">PIC WO</th>
                <th className="py-3 pl-4 text-right">{isEn ? 'Action' : 'Aksi'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD3] text-sm">
              {filtered.map((v) => {
                const isEditing = editingId === v.id;
                const remaining = Math.max(0, v.contractValue - v.dpPaid);
                const disp = getDisplayVendor(v);

                if (isEditing) {
                  return (
                    <tr key={v.id} className="bg-[#F7F3EE]/60">
                      <td className="py-3 pr-4 align-top">
                        <p className="text-[11px] font-medium text-[#9E8A84] mb-1">
                          {disp.category}
                        </p>
                        <input
                          type="text"
                          value={draft.vendorName || ''}
                          onChange={(e) => setDraft({ ...draft, vendorName: e.target.value })}
                          className="w-full rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs text-[#2C2523]"
                        />
                        <input
                          type="text"
                          value={draft.notes || ''}
                          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                          placeholder={isEn ? 'Negotiation notes...' : 'Catatan negosiasi...'}
                          className="mt-1.5 w-full rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-[11px] text-[#9E8A84]"
                        />
                      </td>
                      <td className="py-3 px-4 align-top">
                        <select
                          value={draft.status}
                          onChange={(e) => setDraft({ ...draft, status: e.target.value as VendorStatus })}
                          className="rounded-lg border border-[#E5DDD3] bg-white px-2 py-1 text-xs text-[#2C2523]"
                        >
                          <option value="Booked">{isEn ? 'Booked' : 'Terkunci'}</option>
                          <option value="In Progress">{isEn ? 'In Progress' : 'Dalam Proses'}</option>
                          <option value="Inquiry">{isEn ? 'Inquiry' : 'Penjajakan'}</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 align-top text-right">
                        <input
                          type="number"
                          min={0}
                          step={100000}
                          value={draft.contractValue ?? 0}
                          onChange={(e) => setDraft({ ...draft, contractValue: Number(e.target.value) })}
                          className="w-32 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs text-right tabular-nums"
                        />
                      </td>
                      <td className="py-3 px-4 align-top text-right">
                        <input
                          type="number"
                          min={0}
                          step={100000}
                          value={draft.dpPaid ?? 0}
                          onChange={(e) => setDraft({ ...draft, dpPaid: Number(e.target.value) })}
                          className="w-32 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs text-right tabular-nums"
                        />
                      </td>
                      <td className="py-3 px-4 align-top text-right text-xs text-[#9E8A84] tabular-nums">
                        {formatRupiahFull(Math.max(0, (draft.contractValue || 0) - (draft.dpPaid || 0)))}
                      </td>
                      <td className="py-3 px-4 align-top">
                        <input
                          type="text"
                          value={draft.picRole || ''}
                          onChange={(e) => setDraft({ ...draft, picRole: e.target.value })}
                          className="w-full rounded-lg border border-[#E5DDD3] bg-white px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="py-3 pl-4 align-top text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => saveEditing(v.id)}
                            aria-label={isEn ? 'Save vendor changes' : 'Simpan perubahan vendor'}
                            className="rounded-lg bg-[#4A1C24] p-1.5 text-[#F7F3EE] hover:bg-[#3A151C] cursor-pointer"
                          >
                            <Save className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            aria-label={isEn ? 'Cancel edit' : 'Batal edit vendor'}
                            className="rounded-lg border border-[#E5DDD3] bg-white p-1.5 text-[#2C2523] hover:bg-[#F7F3EE] cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={v.id} className="hover:bg-[#F7F3EE]/50 transition-colors">
                    <td className="py-3.5 pr-4 align-top">
                      <p className="text-[11px] font-medium text-[#9E8A84]">{disp.category}</p>
                      <p className="font-semibold text-[#2C2523]">{disp.vendorName}</p>
                      {disp.notes && (
                        <p className="mt-0.5 text-xs text-[#9E8A84] max-w-xs">{disp.notes}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <select
                        value={v.status}
                        onChange={(e) =>
                          onUpdateVendor(v.id, { status: e.target.value as VendorStatus })
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer focus:outline-none ${
                          v.status === 'Booked'
                            ? 'border-[#4A1C24]/30 bg-[#4A1C24]/8 text-[#4A1C24]'
                            : v.status === 'In Progress'
                            ? 'border-[#C59B96]/50 bg-[#C59B96]/15 text-[#2C2523]'
                            : 'border-[#E5DDD3] bg-white text-[#9E8A84]'
                        }`}
                      >
                        <option value="Booked">{isEn ? 'Booked' : 'Terkunci'}</option>
                        <option value="In Progress">{isEn ? 'In Progress' : 'Dalam Proses'}</option>
                        <option value="Inquiry">{isEn ? 'Inquiry' : 'Penjajakan'}</option>
                      </select>
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-[#9E8A84]">
                        {v.status === 'Booked' ? (
                          <Check className="h-3 w-3 text-[#4A1C24]" />
                        ) : v.status === 'In Progress' ? (
                          <Clock className="h-3 w-3 text-[#C59B96]" />
                        ) : (
                          <Circle className="h-3 w-3 text-[#9E8A84]" />
                        )}
                        <span>
                          {v.status === 'Booked'
                            ? isEn
                              ? 'Active Contract'
                              : 'Kontrak Aktif'
                            : v.status === 'In Progress'
                            ? isEn
                              ? 'Negotiation / Tasting'
                              : 'Negosiasi / Tasting'
                            : isEn
                            ? 'Initial Inquiry'
                            : 'Tahap Awal'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-medium text-[#2C2523] tabular-nums">
                      {formatRupiahFull(v.contractValue)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-medium text-[#4A1C24] tabular-nums">
                      {formatRupiahFull(v.dpPaid)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right text-[#9E8A84] tabular-nums">
                      {formatRupiahFull(remaining)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-xs text-[#2C2523]">
                      {disp.picRole}
                    </td>
                    <td className="py-3.5 pl-4 align-top text-right">
                      <button
                        type="button"
                        onClick={() => startEditing(v)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5DDD3] bg-white px-2.5 py-1 text-xs font-medium text-[#2C2523] hover:border-[#4A1C24] hover:text-[#4A1C24] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>{isEn ? 'Edit' : 'Ubah'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
