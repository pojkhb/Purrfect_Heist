export default function Captions({ text }) {
  if (!text) return null;
  return (
    <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 select-none max-sm:bottom-[10.5rem]">
      <p className="w-max max-w-[min(36rem,calc(100vw-10rem))] rounded-2xl border border-border bg-card/85 px-3 py-1 text-center text-[11px] text-foreground shadow-sm backdrop-blur">
        {text}
      </p>
    </div>
  );
}