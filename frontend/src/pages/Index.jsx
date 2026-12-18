import { useState, useEffect } from "react";
import Hero from "../components/Hero";
import HoldPlanOversigt from "../components/HoldPlanOversigt";
import HoldDagsListe from "../components/HoldDagsListe";
import FejlBesked from "../components/FejlBesked";

export default function Index({ memberId }) {
  const [valgtType, setValgtType] = useState(null); // null = alle hold
  const [fejl, setFejl] = useState(null);
  useEffect(() => {
    setFejl(null);
  }, [memberId]);
  return (
    <>
      <Hero />
      <HoldPlanOversigt valgtType={valgtType} onVælg={setValgtType} />
      <HoldDagsListe memberId={memberId} valgtType={valgtType} onFejl={setFejl} />
      {fejl && <FejlBesked besked={fejl} />}
    </>
  );
}
