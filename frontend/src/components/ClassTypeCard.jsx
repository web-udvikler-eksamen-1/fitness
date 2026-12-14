export default function ClassTypeCard({ navn, aktiv, onClick }) {
  return (
    <button onClick={onClick} className={`h-11 border px-2 text-sm uppercase cursor-pointer ${aktiv ? "border-[#76ffd1] bg-[#76ffd1] font-black text-black" : "border-white font-light text-white"}`}>
      {navn}
    </button>
  );
}
