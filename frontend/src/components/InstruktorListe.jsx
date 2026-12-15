import React from "react";
import InstruktorCard from "./InstruktorCard";

export default function InstruktorListe({ instruktorer }) {
  return (
    <div className="grid grid-cols-5 gap-5">
      {instruktorer.map((instruktor) => (
        <InstruktorCard key={instruktor.id} instruktor={instruktor} />
      ))}
    </div>
  );
}
