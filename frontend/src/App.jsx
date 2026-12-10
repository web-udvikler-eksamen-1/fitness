import "./App.css";
import Nav from "./components/Nav.jsx";
import { Routes, Route } from "react-router";
import Forside from "./pages/Index.jsx";
import MineBookinger from "./pages/MineBookinger.jsx";
import MinProfil from "./pages/MinProfil.jsx";
import Instruktorer from "./pages/Instruktorer.jsx";
import Instruktor from "./pages/Instruktor.jsx";

function App() {
  // const [classTypes, setClassTypes] = useState([]);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   fetch("http://localhost:3000/classTypes")
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error(`HTTP-fejl: ${response.status}`);
  //       }
  //       return response.json();
  //     })
  //     .then(setClassTypes)
  //     .catch((error) => {
  //       console.error("Kunne ikke hente holdtyper:", error);
  //       setError("Kunne ikke hente holdtyper.");
  //     });
  // }, []);

  return (
    <main>
      {/* <h1>Holdtyper</h1>
      {error ? <p>{error}</p> : <pre>{JSON.stringify(classTypes, null, 2)}</pre>} */}
      <Nav />
      <div className="gap-16 px-6 flex flex-col">
        <Routes>
          <Route path="/" element={<Forside />} />
          <Route path="/mine-bookinger" element={<MineBookinger />} />
          <Route path="/min-profil" element={<MinProfil />} />
          <Route path="/instruktorer" element={<Instruktorer />} />
          <Route path="/instruktorer/:id" element={<Instruktor />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;
