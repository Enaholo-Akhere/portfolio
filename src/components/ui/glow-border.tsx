import { BorderBeam } from "./border-beam";

// Softer, wider version of the border beam: two long arcs half a lap apart.
export function GlowBorder({ duration = 14, borderWidth = 1 }: { duration?: number; borderWidth?: number }) {
  return (
    <>
      <BorderBeam duration={duration} borderWidth={borderWidth} arc={160} colorFrom="#f472b6" colorTo="#a78bfa" />
      <BorderBeam duration={duration} delay={duration / 2} borderWidth={borderWidth} arc={160} colorFrom="#38bdf8" colorTo="#a78bfa" />
    </>
  );
}
