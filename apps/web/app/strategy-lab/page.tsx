import type { Metadata } from "next";
import { StrategyLab } from "./strategy-lab";

export const metadata: Metadata = {
  title: "Strategy Lab · AlphaForgeGPT",
  description: "Turn a trading hypothesis into a reviewable Strategy Blueprint.",
};

export default function StrategyLabPage() {
  return <StrategyLab />;
}
