import React from "react";
import { Link } from "react-router";

export default function InstruktorCard({ instruktor }) {
  return (
    // group = børnene kan reagere, når man hover over hele kortet (group-hover:)
    <Link to={`/instruktorer/${instruktor.id}`} className="group flex flex-col items-center gap-3 border border-white px-4 py-3 transition-colors duration-300 hover:border-(--color-accent) hover:text-(--color-accent)">
      <div className="size-20 rounded-full bg-gray-300"></div>
      <div className="items-center flex flex-col">
        <p className="transition-transform font-bold! duration-300 group-hover:scale-105">
          {instruktor.first_name} {instruktor.last_name}
        </p>
        <p className="text-xs!">{instruktor.email}</p>
      </div>
    </Link>
  );
}
