import { useEffect, useState } from "react";
import FejlBesked from "./FejlBesked";
// memberId fortæller hvem vi skal hente
//medled indeholder det vi har hentet
const API = "http://localhost:3000";
export default function ProfilInfo({ memberId }) {
  const [medlem, setMedlem] = useState(null);
  const [fejlBesked, setFejlBesked] = useState(null);
  async function hentMedlem() {
    setMedlem(null);
    setFejlBesked(null);
    if (memberId == null) return;
    try {
      const svar = await fetch(`${API}/members/${memberId}`);
      if (!svar.ok) throw new Error(svar.status);
      setMedlem(await svar.json());
    } catch (fejl) {
      console.error("Kunne ikke finde bruger:", fejl);
      setFejlBesked("Kunne ikke hente medlemsoplysninger (404)");
    }
  }
  // Kører medlem
  useEffect(() => {
    hentMedlem();
  }, [memberId]);

  // Hvis der ikke er valgt bruger så står der bare "Vælg en bruger i navigationen."
  if (memberId == null) {
    return (
      <section className="grid content-start gap-2 bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <h2 className="italic! text-(--color-accent)!">Ingen bruger valgt</h2>
        <p className="uppercase">Vælg en bruger i navigationen.</p>
      </section>
    );
  }
  if (fejlBesked) {
    return (
      <section className="bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <FejlBesked besked={fejlBesked} />
      </section>
    );
  }
  if (!medlem) {
    return (
      <section className="grid content-start gap-2 bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
        <h2 className="italic! text-(--color-accent)!">Indlæser profil...</h2>
        <p className="uppercase">Henter medlemsoplysninger</p>
      </section>
    );
  }

  const medlemSiden = new Date(medlem.joined_at).toLocaleDateString("da-DK", {
    year: "numeric",
    day: "numeric",
    month: "long",
  });
  const fodselsdag = new Date(medlem.birth_date).toLocaleDateString("da-DK", {
    year: "numeric",
    day: "numeric",
    month: "long",
  });
  return (
    <section className="grid content-start gap-2 bg-black px-4 py-6 sm:px-8 lg:px-12 lg:py-10 w-full">
      <h2 className="italic! text-(--color-accent)!">
        {medlem.first_name} {medlem.last_name}
      </h2>
      <div className="grid grid-cols-[auto_auto] justify-start gap-x-6 gap-y-2 ">
        <div>
          <p className="uppercase">Medlemskab</p>
          <p className="uppercase font-bold!">{medlem.membership_name}</p>
        </div>
        <div>
          <p className="uppercase">Medlem siden</p>
          <p className="uppercase font-bold!">{medlemSiden}</p>
        </div>
        <div>
          <p className="uppercase">Fødselsdag</p>
          <p className="uppercase font-bold!">{fodselsdag}</p>
        </div>
        <div>
          <p className="uppercase">Medlemsnummer</p>
          <p className="uppercase font-bold!">{medlem.id}</p>
        </div>
      </div>
    </section>
  );
}
