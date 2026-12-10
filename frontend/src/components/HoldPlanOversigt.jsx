import React from "react";
import HoldDagsListe from "./HoldDagsListe";
import ClassTypeCard from "./ClassTypeCard";

export default function HoldPlanOversigt() {
  return (
    <div>
      <h2>HoldPlanOversigt</h2>
      <HoldDagsListe />
      <ClassTypeCard />
    </div>
  );
}
