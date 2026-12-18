import Knap from "./Knap";
import { useState } from "react";

const API = "http://localhost:3000";
export default function BookedHold({ booking, onChange }) {
  const [venter, setVenter] = useState(false);
  async function afmeldHold() {
    setVenter(true);
    try {
      const svar = await fetch(`${API}/bookings/${booking.id}/cancel`, {
        method: "PATCH",
      });

      if (!svar.ok) throw new Error(svar.status);

      console.log("Holdet er afmeldt");
      onChange?.();
    } catch (fejl) {
      console.error("Kunne ikke afmelde hold:", fejl);
    } finally {
      // kører altid til sidst
      setVenter(false); // tænd knappen igen
    }
  }
  return (
    <section className="flex items-center gap-12 text-white bg-black px-8 py-4">
      <div className="text-center">
        {/* starts_at kommer fra backenden som tekst (fx "2026-12-15T17:00:00.000Z").
          new Date() laver teksten om til en dato, og toLocaleString("da-DK")
          viser den i dansk format og dansk tid, fx "15.12.2026 18.00.00" */}
        <p className="uppercase font-light">{new Date(booking.starts_at).toLocaleDateString("da-DK", { day: "numeric", month: "short" })}</p>
        <p className="text-3xl font-bold">{new Date(booking.starts_at).toLocaleTimeString("da-DK", { timeStyle: "short" })}</p>
      </div>

      <div>
        <h3 className="uppercase">{booking.class_name}</h3>
        <div>
          <p className="uppercase">
            {booking.room_name} · Booket {new Date(booking.booked_at).toLocaleDateString("da-DK", { day: "numeric", month: "short" })}
          </p>
        </div>
      </div>
      <div className="ml-auto">
        <Knap farve="rød" className="uppercase px-6 py-3" onClick={afmeldHold} disabled={venter}>
          Afmeld
        </Knap>
      </div>
    </section>
  );
}
