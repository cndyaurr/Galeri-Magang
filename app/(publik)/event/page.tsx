import type { Metadata } from "next";
import EventContent from "@/components/public/event-content";
import { StitchBehavior } from "@/components/public/stitch-behavior";

export const metadata: Metadata = { title: "Event & Kemitraan Kampus" };

export default function Page() {
  return (
    <StitchBehavior script="event">
      <EventContent />
    </StitchBehavior>
  );
}
