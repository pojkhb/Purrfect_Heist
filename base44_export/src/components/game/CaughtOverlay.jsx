export default function CaughtOverlay({ fade, text }) {
  const k = Math.max(0, Math.min(1, fade));
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="absolute inset-0 bg-background" style={{ opacity: k * 0.92 }} />
      {text && k > 0.35 && (
        <div className="absolute inset-0 grid place-items-center">
          <p className="rounded-lg border border-border bg-card/95 px-4 py-2 text-sm font-semibold text-foreground shadow-lg">
            {text}
          </p>
        </div>
      )}
    </div>
  );
}