export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 editorial-grid" />

      <div className="absolute -left-[42%] -top-[58%] h-[130%] w-[100%] rounded-full border border-royal/25 sm:-left-[32%] lg:-left-[24%]" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
