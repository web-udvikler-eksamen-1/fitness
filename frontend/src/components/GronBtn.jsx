import { useEffect, useState } from "react";

const API = "http://localhost:3000";

export default function GronBtn({ sessionId, memberId, fyldt, onChange }) {
  const [bookingId, setBookingId] = useState(null); // null = ikke tilmeldt
  const [venter, setVenter] = useState(true);

  // Spørger backend, om brugeren er tilmeldt
  useEffect(() => {
    async function hentBooking() {
      try {
        const svar = await fetch(`${API}/bookings?member_id=${memberId}`);
        if (!svar.ok) throw new Error(svar.status);
        const bookings = await svar.json();

        const booking = bookings.find((b) => Number(b.member_id) === memberId && Number(b.session_id) === sessionId && b.status === "booked");

        setBookingId(booking ? booking.id : null);
        setVenter(false);
      } catch (fejl) {
        console.error("Kunne ikke hente bookinger:", fejl);
      }
    }
    hentBooking();
  }, [sessionId, memberId]);

  // Book eller meld fra
  async function håndterKlik() {
    setVenter(true);
    try {
      if (bookingId === null) {
        const svar = await fetch(`${API}/bookings`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ member_id: memberId, session_id: sessionId }),
        });
        if (!svar.ok) throw new Error(svar.status);
        const nyBooking = await svar.json();
        setBookingId(nyBooking.id);
      } else {
        const svar = await fetch(`${API}/bookings/${bookingId}/cancel`, {
          method: "PATCH",
        });
        if (!svar.ok) throw new Error(svar.status);
        setBookingId(null);
      }
      onChange?.();
    } catch (fejl) {
      console.error("Noget gik galt:", fejl);
      alert("Det lykkedes ikke. Prøv igen.");
    } finally {
      setVenter(false);
    }
  }

  const booket = bookingId !== null;
  const spærret = fyldt && !booket; // har man booket, kan man stadig melde fra

  return (
    <button
      onClick={håndterKlik}
      disabled={venter || spærret}
      className={`relative w-20 py-1.5 bg-(--color-accent) font-bold italic text-(--color-sort) cursor-pointer
      ${spærret ? "opacity-50 disabled:cursor-not-allowed" : "disabled:cursor-wait"}`}
    >
      {booket ? "BOOKET" : "BOOK"}
      {booket && <span className="absolute -top-3 -right-2 text-2xl not-italic text-white">✓</span>}
    </button>
  );
}
