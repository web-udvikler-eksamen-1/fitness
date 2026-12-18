import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";

export default function Instruktor() {
  const { id } = useParams(); // id fra adressen, fx "2"
  const [instruktor, setInstruktor] = useState(null);

  useEffect(() => {
    //henter instructor med useeffect
    fetch(`http://localhost:3000/instructors/${id}`)
      .then((response) => response.json()) // laver svaret om til JSON
      .then((data) => setInstruktor(data)); //  gem instruktøren
  }, [id]); //så henter den igen hvis id'et skifter
  console.log(instruktor);

  if (!instruktor) return <p>Indlæser...</p>; //sørger for at siden ikke crasher hvis dataen ikke er klar
  return (
    <div className="bg-black px-6 flex-1">
      <div className="max-w-5xl mx-auto w-full py-16 flex flex-col gap-10">
        <Link to="/instruktorer" className="uppercase italic font-bold">
          ← Gå tilbage
        </Link>

        <div className="flex gap-16">
          <div className="w-72 h-80 bg-gray-300 shrink-0"></div>

          <div className="flex flex-col gap-6">
            <div>
              <h1>
                {instruktor.first_name} {instruktor.last_name}
              </h1>
              <p className="text-(--color-accent) underline italic">{instruktor.email}</p>
            </div>

            <p className="max-w-md">{instruktor.bio}</p>

            <div className="flex flex-col gap-4">
              <h2>Underviser i</h2>
              {/* qualifications er én tekst ("Spinning, Core"). split(", ") laver den om til en liste,
                  så vi kan lave en boks pr. hold. && forhindrer crash, hvis den er null */}
              <div className="flex flex-wrap gap-5">
                {instruktor.qualifications &&
                  instruktor.qualifications.split(", ").map((hold) => (
                    <p key={hold} className="border border-white w-36 py-3 text-center uppercase">
                      {hold}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
