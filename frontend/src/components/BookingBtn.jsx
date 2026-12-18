import { useEffect, useState } from "react";

const API = "http://localhost:3000";

export default function BookingBtn({ sessionId, memberId, fyldt, onChange, onFejl }) {
  // hold, medlem, om der er fyldt, og besked ved ændring
  const [bookingId, setBookingId] = useState(null); // null = ikke tilmeldt
  const [henter, setHenter] = useState(true); // true = knappen henter eller sender data.

  // Spørger backend, om brugeren er tilmeldt
  useEffect(() => {
    async function hentBooking() {
      setBookingId(null);
      setHenter(true);
      if (memberId == null) {
        setHenter(false); // intet at hente, så knappen må gerne kunne klikkes (og vise fejlbesked)
        return;
      }
      // henter medlemmets booking
      try {
        const svar = await fetch(`${API}/bookings?member_id=${memberId}`);
        if (!svar.ok) throw new Error(svar.status);
        const bookings = await svar.json();

        const booking = bookings.find((b) => Number(b.member_id) === memberId && Number(b.session_id) === sessionId && b.status === "booked"); // find aktiv booking på dette hold

        setBookingId(booking ? booking.id : null);
        setHenter(false);
      } catch (fejl) {
        console.error("Kunne ikke hente bookinger:", fejl);
      }
    }
    hentBooking();
  }, [sessionId, memberId]); // kør igen, hvis hold eller medlem skifter

  // Book eller meld fra
  async function håndterKlik() {
    if (memberId == null) {
      onFejl("Vælg hvem du er i menuen øverst, før du kan booke.");
      return;
    }
    if (booket) {
      onFejl("Du er allerede tilmeldt holdet");
      return;
    }
    if (fyldt) {
      onFejl("Desværre kan du ikke booke, da holdet er fyldt");
      return;
    }
    onFejl(null);
    setHenter(true); // slå knappen fra, så man ikke klikker to gange
    try {
      if (bookingId === null) {
        const svar = await fetch(`${API}/bookings`, {
          method: "POST", // opret ny booking
          headers: { "Content-Type": "application/json" }, // vi sender JSON
          body: JSON.stringify({ member_id: memberId, session_id: sessionId }), // hvem og hvilket hold
        });
        if (svar.status === 409) {
          onFejl("Du har nået dit maksimale antal bookinger for dit medlemskab.");
          return;
        }
        if (!svar.ok) throw new Error(svar.status);
        const nyBooking = await svar.json(); // læs den nye booking
        setBookingId(nyBooking.id); // gem dens id
      }
      onChange?.(); // sig til, at antal pladser skal opdateres
    } catch (fejl) {
      console.error("Noget gik galt:", fejl);
      onFejl("Det lykkedes ikke. Prøv igen.");
    } finally {
      // kører altid til sidst
      setHenter(false); // tænd knappen igen
    }
  }

  const booket = bookingId !== null;
  const spærret = fyldt || booket; // har man booket, kan man stadig melde fra
  const låst = spærret || memberId == null; // må ikke booke, men kan klikkes og vise fejl

  return (
    <button
      onClick={håndterKlik}
      disabled={henter}
      className={`relative w-20 py-1.5 bg-(--color-accent) font-bold italic text-(--color-sort) transition-transform duration-300
      ${låst ? "cursor-not-allowed" : "cursor-pointer hover:scale-105"}
      ${spærret ? "opacity-50" : ""}`}
    >
      {booket ? "BOOKET" : "BOOK"}
      {booket && <span className="absolute -top-3 -right-2 text-2xl not-italic text-white">✓</span>}
    </button>
  );
}
