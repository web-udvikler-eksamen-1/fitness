import { useEffect, useState } from "react";

const API = "http://localhost:3000";

export default function BookingBtn({ sessionId, memberId, fyldt, onChange }) {
  // hold, medlem, om der er fyldt, og besked ved ændring
  const [bookingId, setBookingId] = useState(null); // null = ikke tilmeldt
  const [venter, setVenter] = useState(true); // true = knappen er slået fra

  // Spørger backend, om brugeren er tilmeldt
  useEffect(() => {
    async function hentBooking() {
      setBookingId(null);
      setVenter(true);
      if (memberId == null) return;
      // henter medlemmets booking
      try {
        const svar = await fetch(`${API}/bookings?member_id=${memberId}`);
        if (!svar.ok) throw new Error(svar.status);
        const bookings = await svar.json();

        const booking = bookings.find((b) => Number(b.member_id) === memberId && Number(b.session_id) === sessionId && b.status === "booked"); // find aktiv booking på dette hold

        setBookingId(booking ? booking.id : null);
        setVenter(false);
      } catch (fejl) {
        console.error("Kunne ikke hente bookinger:", fejl);
      }
    }
    hentBooking();
  }, [sessionId, memberId]); // kør igen, hvis hold eller medlem skifter

  // Book eller meld fra
  async function håndterKlik() {
    if (memberId == null) return;
    setVenter(true); // slå knappen fra, så man ikke klikker to gange
    try {
      if (bookingId === null) {
        const svar = await fetch(`${API}/bookings`, {
          method: "POST", // opret ny booking
          headers: { "Content-Type": "application/json" }, // vi sender JSON
          body: JSON.stringify({ member_id: memberId, session_id: sessionId }), // hvem og hvilket hold
        });
        if (!svar.ok) throw new Error(svar.status);
        const nyBooking = await svar.json(); // læs den nye booking
        setBookingId(nyBooking.id); // gem dens id
      } else {
        const svar = await fetch(`${API}/bookings/${bookingId}/cancel`, {
          method: "PATCH", // ændrer status, sletter ikke
        });
        if (!svar.ok) throw new Error(svar.status);
        setBookingId(null); // ikke længere tilmeldt
      }
      onChange?.(); // sig til, at antal pladser skal opdateres
    } catch (fejl) {
      console.error("Noget gik galt:", fejl);
      alert("Det lykkedes ikke. Prøv igen.");
    } finally {
      // kører altid til sidst
      setVenter(false); // tænd knappen igen
    }
  }

  const booket = bookingId !== null;
  const spærret = fyldt && !booket; // har man booket, kan man stadig melde fra

  return (
    <button
      onClick={håndterKlik}
      disabled={venter || spærret || memberId == null}
      className={`relative w-20 py-1.5 bg-(--color-accent) font-bold italic text-(--color-sort) cursor-pointer
      ${spærret ? "opacity-50 disabled:cursor-not-allowed" : "disabled:cursor-wait"}`}
    >
      {booket ? "BOOKET" : "BOOK"}
      {booket && <span className="absolute -top-3 -right-2 text-2xl not-italic text-white">✓</span>}
    </button>
  );
}
