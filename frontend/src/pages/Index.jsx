import { useState } from "react";
import Hero from "../components/Hero";
import HoldPlanOversigt from "../components/HoldPlanOversigt";
import HoldDagsListe from "../components/HoldDagsListe";
import FejlBesked from "../components/FejlBesked";

export default function Index({ memberId }) {
  const [valgtType, setValgtType] = useState(null); // null = alle hold

  return (
    <>
      <Hero />
      <HoldPlanOversigt valgtType={valgtType} onVælg={setValgtType} />
      <HoldDagsListe memberId={memberId} valgtType={valgtType} />
      <FejlBesked />
    </>
  );
}
