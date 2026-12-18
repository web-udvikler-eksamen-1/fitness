export default function FejlBesked({ besked }) {
  return (
    <div className="bg-(--color-error) text-(--color-error-text-border) border-2 border-(--color-error-text-border) px-5 py-6 max-w-3xl mx-auto w-full">
      <p className="font-normal text-center">{besked}</p>
    </div>
  );
}
