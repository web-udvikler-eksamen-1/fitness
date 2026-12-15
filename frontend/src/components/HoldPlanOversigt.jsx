import { useState, useEffect } from "react";

import ClassTypeCard from "./ClassTypeCard";

const API = "http://localhost:3000";

// Kan laves med et lib, men ved ikke om vi må
// Laver fx "Uge 3 · mandag 18. – søndag 24. januar 2027"
function findUge(dato) {
  const mandag = new Date(dato); // kopi af datoen?
  mandag.setHours(0, 0, 0, 0); // sætter klokken til midnat
  mandag.setDate(mandag.getDate() - ((mandag.getDay() + 6) % 7)); // får den til at går tilbage til mandag
  // sætter ugen
  const søndag = new Date(mandag); // får den til at starte fra mandafg
  søndag.setDate(mandag.getDate() + 6); // og så 6 dage frem så er det søndag

  // Ugen hører til det år, torsdagen ligger i
  const torsdag = new Date(mandag); // får den til at starte fra mandag
  torsdag.setDate(mandag.getDate() + 3); // ligger 3 dage ttil så er det torsdag
  const nytår = new Date(torsdag.getFullYear(), 0, 1); // 1 januar samme år
  const nummer = Math.floor(Math.round((torsdag - nytår) / 86400000) / 7) + 1; // dage siden nytår / 7 = ugenummer
  const måned = (d) => d.toLocaleDateString("da-DK", { month: "long" }); // månedsnavn på dansk
  const fraMåned = mandag.getMonth() === søndag.getMonth() ? "" : ` ${måned(mandag)}`; // Viser kun den første måned hvis ugen lapper over to måneder

  return `Uge ${nummer} · mandag ${mandag.getDate()}.${fraMåned} – søndag ${søndag.getDate()}. ${måned(søndag)} ${søndag.getFullYear()}`; // samler til fuld tekst
}

export default function HoldPlanOversigt({ valgtType, onVælg }) {
  //hvilket hold der er valgt og funktion til at skifte det på listen
  const [typer, setTyper] = useState([]); // alle holdetyper
  const [førsteDato, setFørsteDato] = useState(null); // dato på første hold

  // Henter holdtyper og hold fra API'et
  useEffect(() => {
    async function hentData() {
      try {
        const typeSvar = await fetch(`${API}/classTypes`);
        const holdSvar = await fetch(`${API}/sessions`);

        if (!typeSvar.ok || !holdSvar.ok) {
          throw new Error("Fejl fra API");
        }

        const hold = await holdSvar.json();

        setTyper(await typeSvar.json());
        setFørsteDato(hold[0]?.starts_at);
      } catch (fejl) {
        console.error("Kunne ikke hente holdplan:", fejl);
      }
    }

    hentData();
  }, []);

  return (
    <section className="bg-(--color-sort) px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:py-12 text-(--color-hvid)">
      <h1>Holdplan</h1>

      {førsteDato && <h2 className="ml-0 sm:ml-8 lg:ml-16 mt-2 text-sm sm:text-base lg:text-xl italic! font-thin!">{findUge(førsteDato)}</h2>}

      <div className="mt-6 lg:mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2 lg:gap-3">
        <ClassTypeCard navn="Alle hold" aktiv={valgtType === null} onClick={() => onVælg(null)} />

        {typer.map((type) => (
          <ClassTypeCard key={type.id} navn={type.class_name.replace("og", "&")} aktiv={valgtType === type.id} onClick={() => onVælg(type.id)} />
        ))}
      </div>
    </section>
  );
}
