import BookedHold from "./BookedHold";

export default function BookedHoldListe({ bookings, onChange }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="-mb-4">KOMMENDE HOLD</h2>
        {bookings.length === 0 && <p className="mt-6">Du har ingen bookinger endnu.</p>}
      </div>

      {/* Backenden sender ALLE medlemmets bookinger (også gamle og afmeldte),
          så vi sorterer først de forkerte fra med .filter() og viser resten med .map() */}
      {bookings
        // .filter() vise kun de bookinger som passer til betingelsen vi sætter, som at new Date(booking.starts_at) > new Date() → holdet starter senere end lige nu (new Date() uden noget = nu)
        // og at booking.status === "booked" → bookingen er aktiv (ikke afmeldt "cancelled", deltaget "attended" eller udeblevet "no_show")
        // && betyder, at BEGGE dele skal være opfyldt
        .filter((booking) => new Date(booking.starts_at) > new Date() && booking.status === "booked")

        // .sort() sorterer holdene efter dato, så det næste hold står øverst (a - b = tidligste først)
        //og tager 2 hold ad gangen indtel hele listen er i orden.
        .sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at))

        // booking={booking} sender hele booking-objektet videre som én prop
        .map((booking) => (
          <BookedHold key={booking.id} booking={booking} onChange={onChange} />
        ))}
    </div>
  );
}
