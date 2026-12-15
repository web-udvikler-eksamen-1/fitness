import React from "react";
import { Link } from "react-router";

export default function InstruktorCard({ instruktor }) {
  return (
    <Link to={`/instruktorer/${instruktor.id}`} className="flex flex-col items-center gap-3 border border-white px-4 py-3">
      <div className="size-20 rounded-full bg-gray-300"></div>
      <p className="underline">
        {instruktor.first_name} {instruktor.last_name}
      </p>
      <p>{instruktor.email}</p>
    </Link>
  );
}
