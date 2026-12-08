import type { Metadata } from "next";
import LowonganContent from "@/components/public/lowongan-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Lowongan Kerja" };

export default function Page() {
  return (
    <StitchBehavior script="lowongan">
      <LowonganContent />
    </StitchBehavior>
  );
}
