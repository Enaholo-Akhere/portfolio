import type { CSSProperties } from "react";

// Counts up as it scrolls into view: an @property integer rendered through a
// CSS counter (.ticker in globals.css). Screen readers get the plain number.
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  return (
    <>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span className="ticker" style={{ "--target": value } as CSSProperties} />
        {suffix}
      </span>
    </>
  );
}
