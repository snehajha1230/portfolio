import Journey from "@/components/journey/Journey";
import JourneyNav from "@/components/journey/JourneyNav";
import { STOPS } from "@/lib/journey";

export default function Home() {
  return (
    <main className="relative bg-gokul-ink">
      <JourneyNav />
      <Journey />

      {/* The content spine. Scenes are presentation over this, not a
          replacement for it — see docs/04-architecture.md. */}
      <ul className="sr-only">
        {STOPS.map((stop) => (
          <li key={stop.id}>
            {stop.caption} — {stop.label}
          </li>
        ))}
      </ul>
    </main>
  );
}
