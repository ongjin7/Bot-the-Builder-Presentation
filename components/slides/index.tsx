import S1Cover from "./S1Cover";
import S2Agenda from "./S2Agenda";
import S3Eleven from "./S3Eleven";
import S4Architects from "./S4Architects";
import S5Experiments from "./S5Experiments";
import S6Iterations from "./S6Iterations";
import S7Reveal from "./S7Reveal";

const VIEWS = [S1Cover, S2Agenda, S3Eleven, S4Architects, S5Experiments, S6Iterations, S7Reveal] as const;

export function SlideView({ index, step }: { index: number; step: number }) {
  const V = VIEWS[index] as (p: { step: number }) => React.ReactNode;
  return <V step={step} />;
}
