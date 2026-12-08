import { useEffect, useState } from "react";

function App() {
  const [classTypes, setClassTypes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/classTypes")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP-fejl: ${response.status}`);
        }
        return response.json();
      })
      .then(setClassTypes)
      .catch((error) => {
        console.error("Kunne ikke hente holdtyper:", error);
        setError("Kunne ikke hente holdtyper.");
      });
  }, []);

  return (
    <main>
      <h1>Holdtyper</h1>
      {error ? <p>{error}</p> : <pre>{JSON.stringify(classTypes, null, 2)}</pre>}
    </main>
  );
}

export default App;
