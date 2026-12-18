import "./App.css";
import { useState } from "react";
import Nav from "./components/Nav.jsx";
import { Routes, Route } from "react-router";
import Forside from "./pages/Index.jsx";
import MineBookinger from "./pages/MineBookinger.jsx";
import MinProfil from "./pages/MinProfil.jsx";
import Instruktorer from "./pages/Instruktorer.jsx";
import Instruktor from "./pages/Instruktor.jsx";

function App() {
  const [memberId, setMemberId] = useState(null); //her ændre man memberid, og ellers null hvis man ikke har valgt sin profil endnu
  return (
    <main className="min-h-screen flex flex-col">
      <Nav memberId={memberId} setMemberId={setMemberId} />
      <div className="flex flex-col flex-1">
        <Routes>
          <Route path="/" element={<Forside memberId={memberId} />} />
          <Route path="/mine-bookinger" element={<MineBookinger memberId={memberId} />} />
          <Route path="/min-profil" element={<MinProfil memberId={memberId} setMemberId={setMemberId} />} />
          <Route path="/instruktorer" element={<Instruktorer />} />
          <Route path="/instruktorer/:id" element={<Instruktor />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;
