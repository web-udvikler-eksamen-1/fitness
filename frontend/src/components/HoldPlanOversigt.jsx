import { useState, useEffect } from "react";

import ClassTypeCard from "./ClassTypeCard";

const API = "http://localhost:3000";
// Laver fx "Uge 3 · mandag 18. – søndag 24. januar 2027"

function findUge(ugeOffset) {
  // Henter dagens dato i dansk tidszone
  const idag = Temporal.Now.plainDateISO("Europe/Copenhagen").add({ weeks: ugeOffset });

  // Finder mandag og søndag i den aktuelle uge
  const mandag = idag.subtract({ days: idag.dayOfWeek - 1 });
  const søndag = mandag.add({ days: 6 });

  // Henter ugenummeret
  const uge = idag.weekOfYear;

  // Henter søndagens månedsnavn på dansk
  const måned = søndag.toLocaleString("da-DK", { month: "long" });

  // Viser kun mandagens månedsnavn, hvis ugen går over to måneder
  const fraMåned = mandag.month === søndag.month ? "" : ` ${mandag.toLocaleString("da-DK", { month: "long" })}`;

  // Samler oplysningerne til en tekst
  return `Uge ${uge} · mandag ${mandag.day}.${fraMåned} – søndag ${søndag.day}. ${måned} ${søndag.year}`;
}

export default function HoldPlanOversigt({ valgtType, onVælg, ugeOffset, onUgeSkift }) {
  //hvilket hold der er valgt og funktion til at skifte det på listen
  const [typer, setTyper] = useState([]); // alle holdetyper

  // Henter holdtyper fra API'et
  useEffect(() => {
    async function hentData() {
      try {
        const typeSvar = await fetch(`${API}/classTypes`);

        if (!typeSvar.ok) {
          throw new Error("Fejl fra API");
        }
        setTyper(await typeSvar.json());
      } catch (fejl) {
        console.error("Kunne ikke hente holdplan:", fejl);
      }
    }

    hentData();
  }, []);

  return (
    <section id="holdplan" className="bg-(--color-sort) px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:py-12 text-(--color-hvid)">
      <h1>Holdplan</h1>

      <div className="flex items-center gap-4">
        <button type="button" aria-label="Forrige" onClick={() => onUgeSkift(ugeOffset - 1)} disabled={ugeOffset <= 0} className="inline-flex h-12 w-12 items-center justify-center  border border-(--color-hvid) text-4xl leading-none text-(--color-hvid) transition hover:border-(--color-accent) hover:text-(--color-accent) active:scale-95">
          <span aria-hidden="true" className="-translate-y-0.5">
            &lsaquo;
          </span>
        </button>
        <h2 className="ml-0  mt-2 text-sm sm:text-base lg:text-xl italic! font-thin!">{findUge(ugeOffset)}</h2>
        <button type="button" aria-label="Næste" onClick={() => onUgeSkift(ugeOffset + 1)} className="inline-flex h-12 w-12 items-center justify-center  border border-(--color-hvid)  text-4xl leading-none text-(--color-hvid) transition hover:border-(--color-accent) hover:text-(--color-accent) active:scale-95">
          <span aria-hidden="true" className="-translate-y-0.5">
            &rsaquo;
          </span>
        </button>
      </div>

      <div className="mt-6 lg:mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2 lg:gap-3">
        <ClassTypeCard navn="Alle hold" aktiv={valgtType === null} onClick={() => onVælg(null)} />

        {typer.map((type) => (
          <ClassTypeCard key={type.id} navn={type.class_name.replace(" og ", " & ")} aktiv={valgtType === type.id} onClick={() => onVælg(type.id)} />
        ))}
      </div>
    </section>
  );
}
