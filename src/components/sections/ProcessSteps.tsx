const STEPS = [
  {
    title: "Anfrage stellen",
    text: "Rufen Sie uns an oder schreiben Sie uns – wir hören zu und nehmen uns Zeit.",
  },
  {
    title: "Beratung erhalten",
    text: "Wir besichtigen die Räume und erstellen ein unverbindliches, transparentes Angebot.",
  },
  {
    title: "Reinigung geniessen",
    text: "Unser eingespieltes Team reinigt zuverlässig und diskret – pünktlich und sorgfältig.",
  },
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {STEPS.map((step, i) => (
        <li key={step.title} className="relative">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-[3.5rem] font-bold leading-none text-[var(--color-primary)]/30">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 pt-2">
              <h3 className="font-serif text-[1.25rem] font-semibold text-[var(--color-primary-dark)]">
                {step.title}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-[var(--color-text-muted)]">
                {step.text}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
