import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import Hero from "../components/Hero";
import HoldPlanOversigt from "../components/HoldPlanOversigt";
import HoldDagsListe from "../components/HoldDagsListe";
import FejlBesked from "../components/FejlBesked";

export default function Index({ memberId }) {
  const [valgtType, setValgtType] = useState(null); // null = alle hold
  const [fejl, setFejl] = useState(null);
  const [ugeOffset, setUgeOffset] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setFejl(null);
  }, [memberId]);

  useEffect(() => {
    if (location.hash === "#holdplan") {
      document.getElementById("holdplan")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location]);
  return (
    <>
      <Hero />
      <HoldPlanOversigt valgtType={valgtType} onVælg={setValgtType} ugeOffset={ugeOffset} onUgeSkift={setUgeOffset} />
      <HoldDagsListe memberId={memberId} valgtType={valgtType} onFejl={setFejl} ugeOffset={ugeOffset} />
      {fejl && <FejlBesked besked={fejl} />}
    </>
  );
}
