import { useEffect, useState } from "react";
import Hold from "./Hold";

export default function HoldDagsListe({ memberId, valgtType, onFejl, ugeOffset }) {
  // Modtager medlemmets ID og den valgte holdtype som props
  const idag = Temporal.Now.plainDateISO("Europe/Copenhagen").add({ weeks: ugeOffset });

  const mandag = idag.subtract({ days: idag.dayOfWeek - 1 });
  const søndag = mandag.add({ days: 6 });
  console.log("Mandag:", mandag.toString());
  console.log("Søndag:", søndag.toString());
  const [holdListe, setHoldListe] = useState([]);

  async function hentHold() {
    try {
      const svar = await fetch("http://localhost:3000/sessions");
      if (!svar.ok) throw new Error(svar.status);
      setHoldListe(await svar.json());
    } catch (fejl) {
      console.error("Kunne ikke hente hold:", fejl);
    }
  }
  // Kører hentHold
  useEffect(() => {
    hentHold();
  }, []);

  // Filtrerer holdene efter den valgte holdtype
  const filtreret =
    valgtType == null
      ? holdListe //( ?=if) Hvis ingen bestemt holdtype er valgt, vises alle hold
      : holdListe.filter((hold) => hold.class_type_id === valgtType); //(: = else) Ellers vises kun hold med det valgte holdtype-ID

  const ugeHold = filtreret.filter((hold) => {
    const holdDato = Temporal.Instant.from(hold.starts_at).toZonedDateTimeISO("Europe/Copenhagen").toPlainDate();
    return Temporal.PlainDate.compare(holdDato, mandag) >= 0 && Temporal.PlainDate.compare(holdDato, søndag) <= 0;
  });
  // Opretter et tomt objekt, som skal gruppere holdene efter dato
  const dage = {};
  // Gennemgår hvert hold i den filtrerede liste
  ugeHold.forEach((hold) => {
    // Omdanner holdets starttidspunkt til en dansk dato
    // Fx "mandag den 18. januar"
    const dag = new Date(hold.starts_at).toLocaleDateString("da-DK", {
      weekday: "long", // Viser ugedagens fulde navn
      day: "numeric", // Viser datoen som et tal
      month: "long", // Viser månedens fulde navn
    });
    // Hvis dagen ikke allerede findes i objektet,
    // oprettes et tomt array til dagens hold
    if (!dage[dag]) dage[dag] = [];
    dage[dag].push(hold);
  });

  return (
    <div className="mb-8">
      {ugeHold.length === 0 && <p className="mt-6 text-center text-black">Der er ingen hold denne uge.</p>}
      {Object.entries(dage).map(([dag, holdPåDagen]) => (
        <section key={dag} className="pt-4 sm:pt-5 lg:pt-6 px-4 sm:px-8 lg:px-16 space-y-3 bg-white">
          <h2 className="text-base sm:text-lg lg:text-xl font-black italic uppercase text-black">{dag}</h2>

          {holdPåDagen.map((hold) => (
            <Hold
              key={hold.id} // holdets id til react
              hold={hold} // sender oplysninger om holdet videre
              memberId={memberId} // sender den valgte brugers ID videre
              onChange={hentHold} // giver mulighed for at hente holdene igen
              onFejl={onFejl}
            />
          ))}
        </section>
      ))}
    </div>
  );
}
