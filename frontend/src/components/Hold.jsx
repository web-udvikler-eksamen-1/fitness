import GronBtn from "./GronBtn";

// Modtager tre props fra HoldDagsListe:
// hold = oplysninger om det enkelte hold
// memberId = medlemmets ID
// onChange = funktion til at genhente holdene efter en ændring
export default function Hold({ hold, memberId, onChange }) {
  const tid = new Date(hold.starts_at).toLocaleTimeString("da-DK", { hour: "2-digit", minute: "2-digit" }); // starttidspunkt laves til dansk tid
  const ledige = Math.max(hold.max_participants - hold.booked, 0); // beregner hvor mange ledige pladser der er på holdene

  return (
    <article className="grid grid-cols-[5rem_1fr_25rem_5rem] items-center gap-4 bg-black px-5 py-3 text-white">
      <span className="text-xl font-bold">{tid}</span>

      <div>
        <h3 className="text-xl font-bold uppercase">{hold.class_name}</h3>
        <p className="text-xs uppercase">
          <span className="text-(--color-accent) underline">
            {hold.first_name} {hold.last_name}
          </span>{" "}
          · {hold.room_name}
        </p>
      </div>

      <div className="text-xs uppercase mr-8">
        <p>{ledige === 0 ? "Fyldt, 0 ledige" : `${ledige} ud af ${hold.max_participants} ledige`}</p>
        <div className="mt-1 h-2 bg-neutral-800">
          <div className="h-2 bg-neutral-500" style={{ width: `${Math.min((hold.booked / hold.max_participants) * 100, 100)}%` }} />
        </div>
      </div>

      <GronBtn sessionId={hold.id} memberId={memberId} fyldt={ledige === 0} onChange={onChange} />
    </article>
  );
}
