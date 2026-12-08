import type { Metadata } from "next";
import TentangContent from "@/components/public/tentang-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Tentang Kami" };

export default function Page() {
  return (
    <StitchBehavior>
      <TentangContent />
    </StitchBehavior>
  );
}
