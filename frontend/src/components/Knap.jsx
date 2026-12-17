export default function Knap({ children, onClick, disabled = false, className = "", farve = "grøn", type = "button" }) {
  // Bestemmer knappens farve
  const farveKlasse = farve === "rød" ? "bg-red-600 text-(--color-sort)" : "bg-(--color-accent) text-(--color-sort)";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`relative px-4 py-1.5 font-bold italic
      cursor-pointer disabled:cursor-not-allowed
      ${farveKlasse} ${className}`}
    >
      {children}
    </button>
  );
}
