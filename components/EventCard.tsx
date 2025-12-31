import Link from "next/link";

type Event = {
  id: string;
  title: string;
  description?: string | null;
  date?: string | null;
  location?: string | null;
  capacity?: number | null;
  participantCount?: number | null;
};

export function EventCard({
  event,
  onRegister,
  registering,
}: {
  event: Event;
  onRegister?: (id: string) => void;
  registering?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">{event.title}</h3>
          {event.date && (
            <p className="text-sm text-zinc-600">{new Date(event.date).toLocaleString()}</p>
          )}
        </div>
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
          {event.capacity ? `${event.participantCount ?? 0}/${event.capacity}` : "Terbuka"}
        </span>
      </div>
      {event.description && (
        <p className="text-sm text-zinc-700">{event.description}</p>
      )}
      <div className="flex items-center justify-between text-sm text-zinc-700">
        <span>{event.location ?? "Lokasi menyusul"}</span>
        <div className="flex items-center gap-2">
          {onRegister && (
            <button
              onClick={() => onRegister(event.id)}
              disabled={registering}
              className="rounded bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
            >
              {registering ? "Memproses..." : "Daftar Event"}
            </button>
          )}
          <Link
            href={`/events/${event.id}`}
            className="rounded border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-100"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
