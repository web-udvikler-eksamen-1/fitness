import { NavLink, Link } from "react-router";
import { useEffect, useState } from "react";
import logo from "../assets/logo.webp";

export default function Nav({ memberId, setMemberId }) {
  const [members, setMembers] = useState([]); //laver en state til listen af medlemmer. og startværdien [] er tom

  function menuKlasse({ isActive }) {
    return isActive ? "text-(--color-accent)!" : "text-(--color-hvid)";
  }
  useEffect(() => {
    //henter medlemmerne med useeffect
    fetch("http://localhost:3000/members") // henter members fra backenden
      .then((response) => response.json()) // laver svaret om til JSON
      .then((data) => setMembers(data)); //  gem listen i state
  }, []);
  console.log(memberId);

  return (
    <nav className="flex flex-wrap items-center gap-8 px-10 py-6 bg-(--color-sort)">
      <Link to="/">
        <img src={logo} alt="Frids Fitcenter" className="h-10 w-auto" />
      </Link>
      <NavLink to="/#holdplan" className={menuKlasse}>
        Holdplan
      </NavLink>
      <NavLink to="/mine-bookinger" className={menuKlasse}>
        Mine Bookinger
      </NavLink>
      <NavLink to="/min-profil" className={menuKlasse}>
        Min Profil
      </NavLink>
      <NavLink to="/instruktorer" className={menuKlasse}>
        Instruktører
      </NavLink>

      {/* value={memberId ?? ""}: dropdownen viser altid det medlem, der er gemt i memberId. ?? "" betyder "hvis memberId er null, så brug tom tekst". Det er det, der vises, før man har valgt noget. */}
      <label className="ml-auto flex items-center gap-3">
        Du er:
        <select value={memberId ?? ""} onChange={(e) => setMemberId(Number(e.target.value))}>
          <option value="" disabled>
            Vælg bruger
          </option>
          {members.map((member) => (
            //laver et element (option) i en drop down for hvert member i databasen
            <option key={member.id} value={member.id}>
              {/* Hvad brugeren ser:*/}
              {member.first_name} {member.last_name} ({member.membership_name})
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
}
