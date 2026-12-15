import type { Metadata } from "next";
import Presenter from "./Presenter";

export const metadata: Metadata = { title: "Presenter view — BOT the Builder" };

export default function Page() {
  return <Presenter />;
}
