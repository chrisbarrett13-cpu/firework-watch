'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import type { FireworkNotice, NoiseLevel, NoticeType } from '@/lib/types';

type FormState = Omit<FireworkNotice, 'id' | 'verified' | 'distance_miles'>;

const defaultForm: FormState = {
  title: '',
  approximate_area: '',
  postcode_district: '',
  event_date: '2026-11-05',
  start_time: '19:00',
  end_time: '19:20',
  noise_level: 'Moderate',
  notice_type: 'Private garden',
  notes: '',
};

export function AddNoticeModal({ onClose, onAdd }: { onClose: () => void; onAdd: (notice: FireworkNotice) => void }) {
  const [form, setForm] = useState<FormState>(defaultForm);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onAdd({ ...form, id: Date.now(), verified: false, distance_miles: Number((Math.random() * 2.6 + 0.2).toFixed(1)) });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <form onSubmit={submit} className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Add anonymous firework notice</h2>
            <p className="text-sm text-slate-600">Post using an approximate area only — never your full address.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full px-3 py-2 hover:bg-slate-100">✕</button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-2xl border px-4 py-3 md:col-span-2" />
          <input required placeholder="Approx area" value={form.approximate_area} onChange={(e) => setForm({ ...form, approximate_area: e.target.value })} className="rounded-2xl border px-4 py-3" />
          <input required placeholder="Postcode district, e.g. GL1" value={form.postcode_district} onChange={(e) => setForm({ ...form, postcode_district: e.target.value.toUpperCase() })} className="rounded-2xl border px-4 py-3" />
          <input required type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} className="rounded-2xl border px-4 py-3" />
          <select value={form.noise_level} onChange={(e) => setForm({ ...form, noise_level: e.target.value as NoiseLevel })} className="rounded-2xl border px-4 py-3">
            <option>Low</option><option>Moderate</option><option>High</option>
          </select>
          <input required type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} className="rounded-2xl border px-4 py-3" />
          <input required type="time" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} className="rounded-2xl border px-4 py-3" />
          <select value={form.notice_type} onChange={(e) => setForm({ ...form, notice_type: e.target.value as NoticeType })} className="rounded-2xl border px-4 py-3 md:col-span-2">
            <option>Private garden</option><option>Public display</option><option>Event venue</option><option>Wedding / celebration</option>
          </select>
          <textarea placeholder="Helpful notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="min-h-24 rounded-2xl border px-4 py-3 md:col-span-2" />
        </div>
        <div className="mt-5 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
          <Info className="mr-2 inline h-4 w-4" /> Firework Watch is for community awareness, family preparation and responsible legal firework use — not for identifying exact households.
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-2xl bg-slate-100 px-4 py-2 font-medium">Cancel</button>
          <button type="submit" className="rounded-2xl bg-slate-950 px-4 py-2 font-medium text-white">Publish anonymous notice</button>
        </div>
      </form>
    </div>
  );
}
