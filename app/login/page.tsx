import type { Metadata } from "next";
import LoginContent from "@/components/public/login-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Masuk" };

export default function Page() {
  return (
    <StitchBehavior script="login">
      <LoginContent />
    </StitchBehavior>
  );
}
