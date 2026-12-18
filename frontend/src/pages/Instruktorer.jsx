import InstruktorListe from "../components/InstruktorListe";
import { useEffect, useState } from "react";

export default function Instruktorer() {
  const [instruktorer, setInstruktorer] = useState([]);
  // teksten fra søgefeltet
  const [sog, setSog] = useState("");

  useEffect(() => {
    //henter instruktører med useeffect
    fetch(`http://localhost:3000/instructors`)
      .then((response) => response.json()) // laver svaret om til JSON
      .then((data) => setInstruktorer(data)); //  gem listen i state
  }, []);
  console.log(instruktorer);

  // Søgning: kun instruktører hvis fornavn starter med søgeteksten
  // toLowerCase = ignorer store/små bogstaver. Tomt felt = alle vises
  const filtreret = instruktorer.filter((instruktor) => instruktor.first_name.toLowerCase().startsWith(sog.toLowerCase()));

  return (
    // Yderste div = sort baggrund i fuld bredde og højde. Indre div = centrerer indholdet
    <div className="bg-black px-6 flex-1">
      <div className="max-w-5xl mx-auto w-full flex flex-col gap-8 py-16">
        <div>
          <h1>Instruktører</h1>
          <p className="uppercase italic font-light">
            <strong className="font-bold text-(--color-accent)">{instruktorer.length} instruktører.</strong> Klik på et navn for at læse mere.
          </p>
        </div>

        {/* onChange gemmer hvert bogstav i sog → listen filtreres igen */}
        <input type="text" placeholder="søg efter instruktører" value={sog} onChange={(e) => setSog(e.target.value)} className="bg-white text-black px-4 py-2 max-w-md" />
        {/* sender kun de søgte instruktører videre */}
        <InstruktorListe instruktorer={filtreret} />
      </div>
    </div>
  );
}
