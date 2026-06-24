const ITEMS = [
  { label: "Seit 2011" },
  { label: "Region Zürich" },
  { label: "Persönlich" },
  { label: "Diskret" },
  { label: "Zuverlässig" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Vertrauensmerkmale"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <div className="site-container py-7 sm:py-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:justify-between sm:gap-x-6">
          {ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-[0.85rem] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)]"
            >
              <span
                aria-hidden
                className="inline-block h-[6px] w-[6px] rounded-full bg-[var(--color-primary)]"
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
