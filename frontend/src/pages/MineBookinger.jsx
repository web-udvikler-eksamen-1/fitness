import BookedHoldListe from "../components/BookedHoldListe";
import Historik from "../components/Historik";
import { useEffect, useState } from "react";

export default function MineBookinger({ memberId }) {
  const [bookings, setBookings] = useState([]);
  const [member, setMember] = useState(null);
  function hentBookinger() {
    if (!memberId) return; // stop, hvis der ikke er valgt et medlem endnu
    //henter bookinger med useeffect
    fetch(`http://localhost:3000/members/${memberId}/bookings`)
      .then((response) => response.json()) // laver svaret om til JSON
      .then((data) => setBookings(data)); //  gem listen i state

    fetch(`http://localhost:3000/members/${memberId}`)
      .then((response) => response.json())
      .then((data) => setMember(data));
  }

  useEffect(() => {
    hentBookinger();
  }, [memberId]);
  console.log(bookings);

  return (
    <>
      <div className="bg-white text-black -mx-6 px-6 pb-16 pt-8">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div>
            <h1>Mine Bookinger</h1>
            {member && ( //betyder vis kun p hvis member har en værdi
              <p className="uppercase italic font-light">
                {member.first_name} {member.last_name} · {member.membership_name} · {member.active_bookings} af {member.max_active_bookings} aktive bookinger brugt
              </p>
            )}
          </div>

          <BookedHoldListe bookings={bookings} onChange={hentBookinger} />
          {/* OBS-teksten */}
          <p className="italic">
            <strong className="font-extrabold">OBS!</strong> Afmelding skal ske senest 2 timer før holdstart.
          </p>
        </div>
      </div>

      <Historik bookings={bookings} />
    </>
  );
}
