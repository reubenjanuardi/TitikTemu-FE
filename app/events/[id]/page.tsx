"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { useParams, useRouter } from "next/navigation";
import { REGISTER_EVENT_MUTATION } from "@/graphql/mutations";
import { EVENT_QUERY } from "@/graphql/queries";
import { useAuth } from "@/components/auth/AuthProvider";

type EventDetail = {
  id: string;
  title: string;
  description?: string | null;
  date?: string | null;
  venueId?: string | null;
  venueName?: string | null;
  location?: string | null;
  capacity?: number | null;
  participantCount?: number | null;
};

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { token } = useAuth();

  const { data, loading, error, refetch } = useQuery<{ event: EventDetail | null }>(
    EVENT_QUERY,
    {
      variables: { id: params.id },
    }
  );

  const [registerForEvent, { loading: registering }] = useMutation(
    REGISTER_EVENT_MUTATION
  );

  const event = data?.event;

  const handleRegister = async () => {
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      await registerForEvent({ variables: { eventId: params.id } });
      await refetch();
      alert("Pendaftaran berhasil!");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal mendaftar";
      alert(message);
    }
  };

  if (loading) return <p className="text-sm text-zinc-700">Memuat detail...</p>;
  if (error) return <p className="text-sm text-red-600">{error.message}</p>;
  if (!event) return <p className="text-sm text-zinc-700">Event tidak ditemukan.</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-zinc-600">
            Event Detail
          </p>
          <h1 className="text-3xl font-bold text-zinc-900">{event.title}</h1>
          {event.date && (
            <p className="text-sm text-zinc-600">
              {new Date(event.date).toLocaleString()}
            </p>
          )}
        </div>
        <button
          onClick={handleRegister}
          disabled={registering}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {registering ? "Memproses..." : "Daftar Event"}
        </button>
      </div>
      <p className="text-sm text-zinc-700">{event.description}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Info label="Lokasi" value={event.location ?? "-"} />
        <Info label="Venue" value={event.venueName ?? "-"} />
        <Info label="Kuota" value={event.capacity ?? "-"} />
        <Info label="Peserta" value={event.participantCount ?? "-"} />
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded border border-zinc-200 bg-white p-3">
      <p className="text-xs font-semibold uppercase text-zinc-500">{label}</p>
      <p className="text-sm text-zinc-800">{value}</p>
    </div>
  );
}
