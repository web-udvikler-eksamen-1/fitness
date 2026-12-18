export default function ClassTypeCard({ navn, aktiv, onClick }) {
  return (
    // hover kun på de knapper der IKKE er valgt (ellers bliver teksten grøn på grøn baggrund)
    // transition-colors duration-300 = farven glider over 0,3 sek. i stedet for at skifte hårdt
    <button
      onClick={onClick}
      className={`min-h-11 lg:h-11 w-full border px-2 py-2
      text-xs sm:text-sm uppercase cursor-pointer transition-colors duration-300
      ${aktiv ? "border-(--color-accent) bg-(--color-accent) font-black text-black" : "border-white font-light text-white hover:border-(--color-accent) hover:text-(--color-accent)"}`}
    >
      {navn}
    </button>
  );
}
