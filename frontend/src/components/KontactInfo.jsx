import Knap from "./Knap.jsx";
import FejlBesked from "./FejlBesked.jsx";
import SuccesBesked from "./SuccesBesked.jsx";
import { useState, useEffect } from "react";

const API = "http://localhost:3000";
export default function KontactInfo({ memberId }) {
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [fejlBesked, setFejlBesked] = useState(null);
  const [succesBesked, setSuccesBesked] = useState(null);
  const [loading, setLoading] = useState(true);

  async function hentKontaktoplysninger() {
    setEmail("");
    setTelefon("");
    setFejlBesked(null);
    setSuccesBesked(null);
    if (memberId == null) return;
    setLoading(true);
    try {
      const svar = await fetch(`${API}/members/${memberId}`);
      if (!svar.ok) throw new Error(svar.status);
      const data = await svar.json();
      setEmail(data.email);
      setTelefon(data.phone);
    } catch (fejl) {
      console.error("Kunne ikke finde bruger:", fejl);
      setFejlBesked("Kunne ikke hente medlemsoplysninger (404)");
    } finally {
      setLoading(false);
    }
  }
  // Henter kontaktoplysninger, når den valgte bruger ændres
  useEffect(() => {
    hentKontaktoplysninger();
  }, [memberId]);

  // Funktion, der køres, når formularen indsendes
  async function gemÆndringer(event) {
    event.preventDefault();
    setFejlBesked(null);
    setSuccesBesked(null);
    try {
      const svar = await fetch(`${API}/members/${memberId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          phone: telefon,
        }),
      });
      if (!svar.ok) throw new Error(svar.status);
      setSuccesBesked("Dine kontaktoplysninger er blevet opdateret");
    } catch (fejl) {
      console.error("Kunne ikke gemme ændringer:", fejl);
      setFejlBesked("Kunne ikke gemme kontaktoplysninger");
    }
  }

  // Hvis der ikke er valgt bruger så står der bare "Vælg en bruger i navigationen."
  if (memberId == null) {
    return (
      <section className="grid content-start gap-2 bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <h2 className="italic! text-(--color-accent)!">Ingen bruger valgt</h2>
        <p className="uppercase">Vælg en bruger i navigationen.</p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="grid content-start gap-2 bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <h2 className="italic! text-(--color-accent)!">Indlæser profil...</h2>
        <p className="uppercase">Henter kontaktoplysninger</p>
      </section>
    );
  }

  return (
    <>
      <section className="bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <h2 className="uppercase font-black italic mb-6 ">Kontaktoplysninger</h2>

        <form onSubmit={gemÆndringer} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="uppercase font-light">
              E-mail
            </label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="example@mail.com" id="email" name="email" className="w-full bg-white text-black px-3 py-2" />
          </div>
          <div>
            <label htmlFor="telefon" className="uppercase font-light">
              Telefon
            </label>
            <input value={telefon} onChange={(e) => setTelefon(e.target.value)} type="tel" placeholder="+45xxxxxxxx" id="telefon" name="telefon" className="w-full bg-white text-black px-3 py-2" />
          </div>
          {fejlBesked && <FejlBesked besked={fejlBesked} />}
          {succesBesked && <SuccesBesked besked={succesBesked} />}
          <div>
            <Knap type="submit" className="uppercase px-6 py-3">
              Gem ændringer
            </Knap>
          </div>
        </form>
      </section>
    </>
  );
}
