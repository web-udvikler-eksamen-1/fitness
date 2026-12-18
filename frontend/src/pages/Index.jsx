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

  useEffect(() => {
    if (!fejl) return; // ingen fejl = intet at gøre

    const timer = setTimeout(() => setFejl(null), 3000); // fjern fejlen efter 4 sek.

    return () => clearTimeout(timer); // ryd op, hvis der kommer en ny fejl før tiden er gået
  }, [fejl]);

  return (
    <>
      <Hero />
      <HoldPlanOversigt valgtType={valgtType} onVælg={setValgtType} ugeOffset={ugeOffset} onUgeSkift={setUgeOffset} />
      <HoldDagsListe memberId={memberId} valgtType={valgtType} onFejl={setFejl} ugeOffset={ugeOffset} />
      {fejl && (
        <div className="animate-glid-ind fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-6">
          <FejlBesked besked={fejl} />
        </div>
      )}
    </>
  );
}
