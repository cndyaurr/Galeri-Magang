import type { Metadata } from "next";
import ForgotContent from "@/components/public/forgot-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Lupa Kata Sandi" };

export default function Page() {
  return (
    <StitchBehavior script="forgot">
      <ForgotContent />
    </StitchBehavior>
  );
}
