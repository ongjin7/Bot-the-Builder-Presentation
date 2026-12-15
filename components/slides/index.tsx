import S1Cover from "./S1Cover";
import S2Agenda from "./S2Agenda";
import S3Eleven from "./S3Eleven";
import S4Architects from "./S4Architects";
import S5Experiments from "./S5Experiments";
import S5Prototypes from "./S5Prototypes";
import S7Architecture from "./S7Architecture";
import S7Reveal from "./S7Reveal";
import S8Conclusion from "./S8Conclusion";

const VIEWS = [S1Cover, S2Agenda, S3Eleven, S4Architects, S5Prototypes, S5Experiments, S7Architecture, S7Reveal, S8Conclusion] as const;

/** No click-through builds: every slide opens with all of its content showing. */
export const ALL = 99;

export function SlideView({ index }: { index: number; step?: number }) {
  const V = VIEWS[index] as (p: { step: number }) => React.ReactNode;
  return <V step={ALL} />;
}
