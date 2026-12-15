export default function ClassTypeCard({ navn, aktiv, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`min-h-11 lg:h-11 w-full border px-2 py-2 
      text-xs sm:text-sm uppercase cursor-pointer
      ${aktiv ? "border-[#76ffd1] bg-[#76ffd1] font-black text-black" : "border-white font-light text-white"}`}
    >
      {navn}
    </button>
  );
}
