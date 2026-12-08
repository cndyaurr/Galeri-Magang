import type { Metadata } from "next";
import RegisterContent from "@/components/public/register-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Daftar Akun" };

export default function Page() {
  return (
    <StitchBehavior script="register">
      <RegisterContent />
    </StitchBehavior>
  );
}
