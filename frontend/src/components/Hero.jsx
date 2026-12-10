import { useEffect, useState } from "react";
import "../index.css";
import hero1 from "../assets/hero/hero1.webp";
import hero2 from "../assets/hero/hero2.webp";
import hero3 from "../assets/hero/hero3.webp";
import hero4 from "../assets/hero/hero4.webp";
import hero5 from "../assets/hero/hero5.webp";

const billeder = [hero1, hero2, hero3, hero4, hero5];
export default function Hero() {
  const [aktueltBillede, setAktueltBillede] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setAktueltBillede((forrige) => (forrige + 1) % billeder.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="relative w-full h-80 md:h-auto md:aspect-1512/594 overflow-hidden">
      {billeder.map((billede, index) => (
        <img key={billede} src={billede} alt="Billeder fra fitnesscenteret" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-2000 ease-in-out ${index === aktueltBillede ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="leading-none tracking-tighter text-[clamp(2.5rem,8.5vw,7rem)]!">Frids Fitcenter</h1>
        <h4 className="mt-4 text-(--color-accent) italic!">
          Det sværeste skridt er det første ind ad døren.
          <br />
          Resten klarer vi sammen.
        </h4>
      </div>
    </section>
  );
}
