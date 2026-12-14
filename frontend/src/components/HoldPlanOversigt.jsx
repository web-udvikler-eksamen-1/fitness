import { useState, useEffect } from "react";
import HoldDagsListe from "./HoldDagsListe";
import ClassTypeCard from "./ClassTypeCard";

const API = "http://localhost:3000";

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

  useEffect(() => {
    async function hentData() {
      try {
        const [typeSvar, holdSvar] = await Promise.all([fetch(`${API}/classTypes`), fetch(`${API}/sessions`)]); // henter begge api kald på samme tid
        if (!typeSvar.ok || !holdSvar.ok) throw new Error("Fejl fra API"); // stopper ved fejl
        setTyper(await typeSvar.json()); // gemmer holdtyperne
        const hold = await holdSvar.json(); // læser holdene
        setFørsteDato(hold[0]?.starts_at ?? null); // gem første holds dato hvis der er et hold
      } catch (fejl) {
        console.error("kunne ikke hente holdplan:", fejl);
      }
    }
    hentData(); // kør funktionen
  }, []); // kun engang.

  return (
    <section className="bg-(--color-sort) px-16 py-12 text-(--color-hvid)">
      <h1>Holdplan</h1>
      {førsteDato && <h2 className="ml-16 mt-2 italic! font-thin! ">{findUge(førsteDato)}</h2>}
      <div className="mt-10 grid grid-cols-7 gap-3">
        <ClassTypeCard navn="Alle hold" aktiv={valgtType === null} onClick={() => onVælg(null)} />
        {typer.map((type) => (
          <ClassTypeCard key={type.id} navn={type.class_name.replace("og", "&")} aktiv={valgtType === type.id} onClick={() => onVælg(type.id)} />
        ))}
      </div>
    </section>
  );
  <HoldDagsListe />;
}
