import type { Metadata } from "next";
import ProgramContent from "@/components/public/program-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Program Magang" };

export default function Page() {
  return (
    <StitchBehavior script="program">
      <ProgramContent />
    </StitchBehavior>
  );
}
