import React from "react";

// Opslagsobjekt ("ordbog"): databasen gemmer status på engelsk,
// her slår vi den op og får dansk tekst + Tailwind-farve tilbage.
// Ligger uden for komponenten, fordi den aldrig ændrer sig.
const statusTekst = {
  attended: { tekst: "Deltaget", farve: "text-(--color-accent)" },
  no_show: { tekst: "Udeblevet", farve: "text-(--color-rodbtn)" },
  cancelled: { tekst: "Afmeldt", farve: "text-white" },
  booked: { tekst: "Deltaget", farve: "text-(--color-accent)" }, // RET I DATABASEN
};

export default function Historik({ bookings }) {
  // Vis kun hold, der er startet/overstået (< betyder "før nu")
  const historik = bookings.filter((booking) => new Date(booking.starts_at) < new Date());

  return (
    <section className="bg-black text-white px-6 py-16 flex-1">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="mb-6">HISTORIK</h2>
        <table className="w-full border-collapse text-left uppercase border border-white">
          <thead>
            <tr className="border-b border-white">
              <th className="px-6 py-4">DATO</th>
              <th className="px-6 py-4">HOLD</th>
              <th className="px-6 py-4">SAL</th>
              <th className="px-6 py-4">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {historik.map((booking) => (
              <tr key={booking.id} className="border-b border-white">
                <td className="px-6 py-4 font-bold">{new Date(booking.starts_at).toLocaleDateString("da-DK", { day: "numeric", month: "short", year: "numeric" })}</td>
                <td className="px-6 py-4 font-bold">{booking.class_name}</td>
                <td className="px-6 py-4 font-bold">{booking.room_name}</td>
                {/* statusTekst[booking.status] slår bookingens status op i ordbogen.
                  .farve bruges som klasse, .tekst vises i cellen */}
                <td className={`px-6 py-4 font-bold ${statusTekst[booking.status].farve}`}>{statusTekst[booking.status].tekst}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* besked hvis man ikke har valgt en profil eller ikke har nogle tidligere hold */}
        {historik.length === 0 && <p>Du har ingen tidligere hold endnu.</p>}
      </div>
    </section>
  );
}
