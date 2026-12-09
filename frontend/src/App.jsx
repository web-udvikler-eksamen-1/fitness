import { useEffect, useState } from "react";
import "./App.css";
import BookedHold from "./components/BookedHold.jsx";
import BookedHoldListe from "./components/BookedHoldListe.jsx";
import ClassTypeCard from "./components/ClassTypeCard.jsx";
import FejlBesked from "./components/FejlBesked.jsx";
import GronBtn from "./components/GronBtn.jsx";
import Hero from "./components/Hero.jsx";
import Historik from "./components/Historik.jsx";
import Hold from "./components/Hold.jsx";
import HoldDagsListe from "./components/HoldDagsListe.jsx";
import HoldPlanOversigt from "./components/HoldPlanOversigt.jsx";
import InstruktorCard from "./components/InstruktorCard.jsx";
import InstruktorListe from "./components/InstruktorListe.jsx";
import KontactInfo from "./components/KontactInfo.jsx";
import MeldDigUd from "./components/MeldDigUd.jsx";
import Nav from "./components/Nav.jsx";
import ProfilInfo from "./components/ProfilInfo.jsx";
import RodBtn from "./components/RodBtn.jsx";

function App() {
  // const [classTypes, setClassTypes] = useState([]);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   fetch("http://localhost:3000/classTypes")
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error(`HTTP-fejl: ${response.status}`);
  //       }
  //       return response.json();
  //     })
  //     .then(setClassTypes)
  //     .catch((error) => {
  //       console.error("Kunne ikke hente holdtyper:", error);
  //       setError("Kunne ikke hente holdtyper.");
  //     });
  // }, []);

  return (
    <main>
      {/* <h1>Holdtyper</h1>
      {error ? <p>{error}</p> : <pre>{JSON.stringify(classTypes, null, 2)}</pre>} */}
      <Nav />
      <div className="gap-16 px-6 flex flex-col">
        <Hero />
        <Hold />
        <HoldPlanOversigt />
        <HoldDagsListe />
        <ClassTypeCard />
        <InstruktorListe />
        <InstruktorCard />
        <ProfilInfo />
        <Historik />
        <BookedHoldListe />
        <BookedHold />
        <MeldDigUd />
        <KontactInfo />
        <FejlBesked />
        <GronBtn />
        <RodBtn />
      </div>
    </main>
  );
}

export default App;
