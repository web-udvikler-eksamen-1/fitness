import { useState, useEffect } from "react";
import Knap from "./Knap.jsx";
import FejlBesked from "./FejlBesked.jsx";
import SuccesBesked from "./SuccesBesked.jsx";

const API = "http://localhost:3000";
export default function MeldDigUd({ memberId }) {
  const [fejlBesked, setFejlBesked] = useState(null);
  const [succesBesked, setSuccesBesked] = useState(null);

  useEffect(() => {
    setFejlBesked(null);
    setSuccesBesked(null);
  }, [memberId]);
  // Funktion, der køres ved klik på knappen
  async function sletProfil() {
    if (memberId == null) return;
    // Spørger brugeren, om de er sikre
    const bekræft = window.confirm("Er du sikker på, at du vil slette din profil?");
    // Stopper funktionen, hvis brugeren trykker annuller
    if (!bekræft) return;
    setFejlBesked(null);
    setSuccesBesked(null);
    try {
      const svar = await fetch(`${API}/members/${memberId}`, {
        method: "DELETE",
      });

      if (svar.status === 409) {
        setFejlBesked("Du har kommende bookinger. Afmeld dem først under Mine bookinger.");
        return;
      }
      if (!svar.ok) throw new Error(svar.status);
      setSuccesBesked("Din profil og dit medlemskab er blevet slettet");
    } catch (fejl) {
      console.error("Kunne ikke slette profil:", fejl);
      setFejlBesked("Kunne ikke slette din profil");
    }
  }
  return (
    <section className="bg-(--color-sort) px-4 sm:px-8 lg:px-16 py-10">
      <h3 className="uppercase text-(--color-rodbtn)! italic mb-4">Meld Dig Ud</h3>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="uppercase italic">SLET PROFIL OG MEDLEMSSKAB</h3>
          <p>Kun muligt, når du ikke har kommende bookinger. Afmeld dem først under Mine bookinger.</p>
        </div>
        <Knap disabled={memberId == null} farve="rød" onClick={sletProfil} className="self-start md:self-end shrink-0 uppercase">
          Slet
        </Knap>
      </div>
      {fejlBesked && <FejlBesked besked={fejlBesked} />}
      {succesBesked && <SuccesBesked besked={succesBesked} />}
    </section>
  );
}
