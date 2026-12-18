import { useState, useEffect } from "react";
import Knap from "./Knap.jsx";
import FejlBesked from "./FejlBesked.jsx";
import SuccesBesked from "./SuccesBesked.jsx";

const API = "http://localhost:3000";
export default function MeldDigUd({ memberId, setMemberId }) {
  const [fejlBesked, setFejlBesked] = useState(null);
  const [succesBesked, setSuccesBesked] = useState(null);
  const [visBekræft, setVisBekræft] = useState(false); // true = vis "er du sikker?"-boksen

  useEffect(() => {
    setFejlBesked(null);
    setVisBekræft(false);
  }, [memberId]);

  // Lås scroll på siden, mens bekræftelsesboksen er åben
  useEffect(() => {
    if (visBekræft) {
      document.body.style.overflow = "hidden"; // slå scroll fra
    }
    return () => {
      document.body.style.overflow = ""; // slå scroll til igen
    };
  }, [visBekræft]);

  useEffect(() => {
    if (!succesBesked) return;
    const timer = setTimeout(() => setSuccesBesked(null), 4000);
    return () => clearTimeout(timer);
  }, [succesBesked]);

  useEffect(() => {
    if (!fejlBesked) return;
    const timer = setTimeout(() => setFejlBesked(null), 4000);
    return () => clearTimeout(timer);
  }, [fejlBesked]);

  // Funktion, der køres ved klik på knappen
  async function sletProfil() {
    if (memberId == null) return;
    setVisBekræft(false);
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
      setMemberId(null); // ingen bruger valgt længere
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
        <Knap disabled={memberId == null} farve="rød" onClick={() => setVisBekræft(true)} className="self-start md:self-end shrink-0 uppercase">
          Slet
        </Knap>
      </div>
      {visBekræft && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center pt-6 px-6">
          <div
            className="bg-black text-white border-2 border-red-600
 px-5 py-6 flex flex-col items-center gap-4 w-full max-w-3xl animate-glid-ind"
          >
            <p className="font-normal text-center">Er du sikker på, at du vil slette din profil?</p>
            <div className="flex gap-4">
              <Knap farve="rød" onClick={sletProfil}>
                Ja, slet min profil
              </Knap>
              <Knap onClick={() => setVisBekræft(false)}>Annuller, behold min profil</Knap>
            </div>
          </div>
        </div>
      )}
      {fejlBesked && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-6 animate-glid-ind">
          <FejlBesked besked={fejlBesked} />
        </div>
      )}
      {succesBesked && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-6 animate-glid-ind">
          <SuccesBesked besked={succesBesked} />
        </div>
      )}
    </section>
  );
}
