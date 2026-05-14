'use client';

import { useMemo, useState } from 'react';
import { Baby, Bell, CheckCircle2, Dog, EyeOff, Flag, HeartHandshake, Lock, MapPin, Megaphone, Navigation, Plus, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { AddNoticeModal } from '@/components/AddNoticeModal';
import { NoticeCard } from '@/components/NoticeCard';
import type { FireworkNotice, NoiseLevel } from '@/lib/types';

const sampleNotices: FireworkNotice[] = [
  { id: 1, title: 'Small back garden fireworks', approximate_area: 'Kingsholm, Gloucester', postcode_district: 'GL1', event_date: '2026-11-05', start_time: '18:30', end_time: '19:00', distance_miles: 0.3, noise_level: 'Moderate', notice_type: 'Private garden', notes: 'A few family fireworks. No large display planned.', verified: true },
  { id: 2, title: 'Birthday sparklers and quieter fireworks', approximate_area: 'Longlevens, Gloucester', postcode_district: 'GL2', event_date: '2026-11-07', start_time: '19:45', end_time: '20:15', distance_miles: 1.1, noise_level: 'Low', notice_type: 'Private garden', notes: 'Mostly quieter fireworks, finishing early.', verified: false },
  { id: 3, title: 'Community display', approximate_area: 'Abbeymead, Gloucester', postcode_district: 'GL4', event_date: '2026-11-02', start_time: '20:00', end_time: '20:40', distance_miles: 2.4, noise_level: 'High', notice_type: 'Public display', notes: 'Larger display. Dogs, babies and young children nearby may need preparation.', verified: true },
  { id: 4, title: 'Wedding celebration fireworks', approximate_area: 'Cheltenham outskirts', postcode_district: 'GL51', event_date: '2026-08-15', start_time: '21:30', end_time: '21:45', distance_miles: 3.8, noise_level: 'Moderate', notice_type: 'Event venue', notes: 'Short planned display at a venue. Approximate area only.', verified: true },
];

const trustPrinciples = [
  'Approximate location only — no exact home addresses',
  'Anonymous posting by default',
  'Community awareness, not neighbour shaming',
  'Report abuse and remove identifying details',
  'Encourage responsible, legal firework use',
];

export default function Home() {
  const [notices, setNotices] = useState(sampleNotices);
  const [search, setSearch] = useState('');
  const [radius, setRadius] = useState(3);
  const [noiseFilter, setNoiseFilter] = useState<'All' | NoiseLevel>('All');
  const [showForm, setShowForm] = useState(false);

  const filteredNotices = useMemo(() => notices
    .filter((notice) => (notice.distance_miles || 0) <= radius)
    .filter((notice) => noiseFilter === 'All' || notice.noise_level === noiseFilter)
    .filter((notice) => `${notice.title} ${notice.approximate_area} ${notice.postcode_district} ${notice.notice_type}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => `${a.event_date}${a.start_time}`.localeCompare(`${b.event_date}${b.start_time}`)), [notices, radius, search, noiseFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-950 p-2 text-amber-300"><Sparkles className="h-5 w-5" /></div>
            <div><p className="text-lg font-bold leading-tight">Firework Watch</p><p className="text-xs text-slate-500">Know before the bangs begin.</p></div>
          </div>
          <button onClick={() => setShowForm(true)} className="rounded-2xl bg-slate-950 px-4 py-2 font-medium text-white"><Plus className="mr-2 inline h-4 w-4" />Add notice</button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-20"><div className="absolute left-12 top-16 h-32 w-32 rounded-full bg-purple-400 blur-3xl" /><div className="absolute right-20 top-8 h-40 w-40 rounded-full bg-amber-300 blur-3xl" /><div className="absolute bottom-4 left-1/2 h-32 w-32 rounded-full bg-sky-400 blur-3xl" /></div>
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.05fr_0.95fr] md:py-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90"><HeartHandshake className="h-4 w-4" /> UK-wide community firework awareness</div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Know before the bangs begin.</h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-200">Firework Watch helps families, parents, pet owners and local communities prepare by showing anonymous, approximate notices of planned fireworks nearby.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => setShowForm(true)} className="rounded-2xl bg-white px-5 py-4 font-semibold text-slate-950"><Plus className="mr-2 inline h-5 w-5" /> Add anonymous notice</button>
              <button className="rounded-2xl bg-white/15 px-5 py-4 font-semibold text-white"><Bell className="mr-2 inline h-5 w-5" /> Set family alert area</button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-4"><p className="text-3xl font-bold">UK</p><p className="text-sm text-slate-300">Postcode + GPS ready</p></div>
              <div className="rounded-3xl bg-white/10 p-4"><p className="text-3xl font-bold">0</p><p className="text-sm text-slate-300">Exact addresses shown</p></div>
              <div className="rounded-3xl bg-white/10 p-4"><p className="text-3xl font-bold">Anon</p><p className="text-sm text-slate-300">Posting by default</p></div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between"><div><p className="text-sm text-slate-300">Your family alert zone</p><h2 className="text-2xl font-semibold">UK postcode or current location</h2></div><Navigation className="h-8 w-8 text-amber-300" /></div>
            <div className="relative h-80 rounded-3xl bg-slate-900/80 p-4 shadow-inner">
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/30" />
              <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/50 bg-sky-300/10" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-lg shadow-sky-300/70" />
              <div className="absolute left-[58%] top-[36%] rounded-full bg-rose-400 p-2 shadow-lg"><MapPin className="h-4 w-4" /></div>
              <div className="absolute left-[33%] top-[62%] rounded-full bg-amber-300 p-2 text-slate-950 shadow-lg"><MapPin className="h-4 w-4" /></div>
              <div className="absolute left-[72%] top-[67%] rounded-full bg-purple-300 p-2 text-slate-950 shadow-lg"><MapPin className="h-4 w-4" /></div>
              <div className="absolute bottom-4 left-4 rounded-2xl bg-white/10 px-3 py-2 text-sm text-slate-200">Anonymous notices nearby</div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <section className="grid gap-4 md:grid-cols-4">
          <Feature icon={<Baby />} title="Parent-focused" text="Plan around bedtime, naps and school nights." />
          <Feature icon={<Dog />} title="Pet-friendly prep" text="Spot nearby displays and plan walks earlier." />
          <Feature icon={<EyeOff />} title="Approximate only" text="No exact home addresses shown publicly." />
          <Feature icon={<Flag />} title="Report abuse" text="Keep it helpful, kind and community-led." />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="h-fit rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold">Find UK firework notices</h2>
            <p className="mt-1 text-sm text-slate-600">Search by postcode, area or use your current location.</p>
            <div className="mt-4 space-y-4">
              <label className="block"><span className="text-sm font-medium text-slate-700">Postcode or area</span><div className="mt-2 flex items-center gap-2 rounded-2xl border bg-white px-3 py-2"><Search className="h-4 w-4 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g. GL1, Bristol, Manchester" className="w-full bg-transparent outline-none" /></div></label>
              <label className="block"><span className="text-sm font-medium text-slate-700">Alert radius: {radius} miles</span><input type="range" min="0.5" max="5" step="0.5" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="mt-3 w-full" /></label>
              <label className="block"><span className="text-sm font-medium text-slate-700">Noise level</span><div className="mt-2 flex flex-wrap gap-2">{(['All', 'Low', 'Moderate', 'High'] as const).map((level) => <button key={level} type="button" onClick={() => setNoiseFilter(level)} className={`rounded-2xl border px-3 py-2 text-sm font-medium ${noiseFilter === level ? 'bg-slate-950 text-white' : 'bg-white text-slate-700'}`}>{level}</button>)}</div></label>
              <button onClick={() => setShowForm(true)} className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-medium text-white"><Plus className="mr-2 inline h-4 w-4" />Share anonymously</button>
            </div>
          </aside>

          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold">Upcoming fireworks near your family</h2><p className="text-slate-600">Anonymous, approximate notices within your selected radius.</p></div><p className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">{filteredNotices.length} found</p></div>
            {filteredNotices.map((notice) => <NoticeCard key={notice.id} notice={notice} />)}
          </section>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border bg-white p-6 shadow-sm"><div className="flex items-center gap-3"><Lock className="h-6 w-6" /><h2 className="text-2xl font-bold">Trust and privacy rules</h2></div><div className="mt-5 space-y-3">{trustPrinciples.map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-3"><CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" /><p className="text-slate-700">{item}</p></div>)}</div></div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm"><div className="flex items-center gap-3"><Megaphone className="h-6 w-6" /><h2 className="text-2xl font-bold">Launch plan</h2></div><div className="mt-5 space-y-3"><Mini title="Audience" text="Parents, pet owners, local community groups, schools, vets and neighbourhood forums." /><Mini title="Growth hook" text="Lighting fireworks? Give your neighbours a heads-up." /><Mini title="First campaign" text="Launch before Bonfire Night with local Facebook groups, vets, schools and council/community pages." /></div></div>
        </section>
      </main>
      {showForm && <AddNoticeModal onClose={() => setShowForm(false)} onAdd={(notice) => setNotices([notice, ...notices])} />}
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <div className="rounded-3xl border bg-white p-5 shadow-sm"><div className="flex gap-3"> <span className="text-slate-700 [&>svg]:h-6 [&>svg]:w-6">{icon}</span><div><h3 className="font-semibold">{title}</h3><p className="text-sm text-slate-600">{text}</p></div></div></div>;
}

function Mini({ title, text }: { title: string; text: string }) {
  return <div className="rounded-2xl bg-slate-50 p-4"><h3 className="font-semibold">{title}</h3><p className="text-sm text-slate-600">{text}</p></div>;
}
