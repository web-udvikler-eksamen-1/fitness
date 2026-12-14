import React from "react";
import Hold from "./Hold";
import GronBtn from "./GronBtn";

export default function HoldDagsListe() {
  return (
    <div>
      <h1>Holddagsliste</h1>
      <Hold />
      <GronBtn sessionId={1} memberId={1} />
    </div>
  );
}
