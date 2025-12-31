"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { EventCard } from "@/components/EventCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { EVENTS_QUERY } from "@/graphql/queries";
import { REGISTER_EVENT_MUTATION } from "@/graphql/mutations";

type Event = {
  id: string;
  title: string;
  description?: string | null;
  date?: string | null;
  location?: string | null;
  capacity?: number | null;
  participantCount?: number | null;
};

type EventsResponse = {
  events: {
    events: Event[];
  };
};

export default function Home() {
  const router = useRouter();
  const { token } = useAuth();
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const { data, loading, error, refetch } = useQuery<EventsResponse>(EVENTS_QUERY, {
    variables: { page: 1, limit: 10, upcoming: true },
    fetchPolicy: "cache-and-network",
  });

  const [registerEvent, { loading: registering }] = useMutation(
    REGISTER_EVENT_MUTATION
  );

  const handleRegister = async (eventId: string) => {
    if (!token) {
      router.push("/login");
      return;
    }

    setSelectedEvent(eventId);
    try {
      await registerEvent({ variables: { eventId } });
      await refetch();
      alert("Pendaftaran berhasil!");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal mendaftar";
      alert(message);
    } finally {
      setSelectedEvent(null);
    }
  };

  const events: Event[] = data?.events?.events ?? [];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-zinc-700 uppercase tracking-wide">
          Event Publik
        </p>
        <h1 className="text-3xl font-bold text-zinc-900">Temukan dan daftar</h1>
        <p className="text-sm text-zinc-600">
          Data diambil langsung dari TitikTemu GraphQL API. Klik detail untuk
          melihat informasi lengkap.
        </p>
      </header>

      {loading && <p className="text-sm text-zinc-700">Memuat events...</p>}
      {error && (
        <p className="text-sm text-red-600">
          Gagal memuat events: {error.message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onRegister={handleRegister}
            registering={registering && selectedEvent === event.id}
          />
        ))}
      </div>

      {!loading && events.length === 0 && (
        <p className="text-sm text-zinc-600">Belum ada event tersedia.</p>
      )}
    </div>
  );
}
