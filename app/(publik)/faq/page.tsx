import type { Metadata } from "next";
import FaqContent from "@/components/public/faq-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Pusat Bantuan & FAQ" };

export default function Page() {
  return (
    <StitchBehavior script="faq">
      <FaqContent />
    </StitchBehavior>
  );
}
