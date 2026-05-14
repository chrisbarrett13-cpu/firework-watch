import { Bell, CalendarClock, Clock, Flag, MapPin, Users } from 'lucide-react';
import type { FireworkNotice } from '@/lib/types';

const noiseStyles = {
  Low: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Moderate: 'bg-amber-100 text-amber-800 border-amber-200',
  High: 'bg-rose-100 text-rose-800 border-rose-200',
};

function distanceLabel(distance?: number) {
  if (!distance) return 'Local area';
  if (distance < 0.5) return 'Very close';
  if (distance < 1.5) return 'Nearby';
  return 'Local area';
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function NoticeCard({ notice }: { notice: FireworkNotice }) {
  return (
    <article className="rounded-3xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold">{notice.title}</h3>
            <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${noiseStyles[notice.noise_level]}`}>
              {notice.noise_level} noise
            </span>
            {notice.verified && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">Verified area</span>
            )}
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-600">
            <MapPin className="h-4 w-4" /> {notice.approximate_area} · {notice.postcode_district}
            {notice.distance_miles ? ` · ${notice.distance_miles} miles away · ${distanceLabel(notice.distance_miles)}` : ''}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-3 py-2 text-right text-sm font-medium text-slate-700">
          <CalendarClock className="mb-1 ml-auto h-4 w-4" />
          {formatDate(notice.event_date)}
        </div>
      </div>

      <div className="mt-4 grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-[0.28fr_0.28fr_0.44fr]">
        <p className="flex items-center gap-2 font-semibold"><Clock className="h-4 w-4" /> {notice.start_time} – {notice.end_time}</p>
        <p className="flex items-center gap-2 text-slate-700"><Users className="h-4 w-4" /> {notice.notice_type}</p>
        <p className="text-slate-600">{notice.notes}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <button className="rounded-2xl px-3 py-2 hover:bg-slate-100"><Bell className="mr-2 inline h-4 w-4" />Alert me</button>
        <button className="rounded-2xl px-3 py-2 hover:bg-slate-100"><Flag className="mr-2 inline h-4 w-4" />Report issue</button>
      </div>
    </article>
  );
}
