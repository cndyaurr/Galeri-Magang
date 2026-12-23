import { NextRequest, NextResponse } from "next/server";
import { authenticateApplicant } from "@/lib/application-upload";
import { getParticipantState } from "@/lib/participant";

export async function GET(request: NextRequest) {
  const user = await authenticateApplicant(request);

  if (!user) {
    return NextResponse.json(
      { message: "Silakan login terlebih dahulu." },
      { status: 401 },
    );
  }

  try {
    const state = await getParticipantState(user.userId);
    const application = state.latest;

    // Jadwal yang masih draf (belum dikirim admin) tidak ditampilkan ke peserta.
    if (application && (application.interview_status ?? "belum_dijadwalkan") === "belum_dijadwalkan") {
      application.interview_date = null;
      application.interview_time = null;
      application.interview_location = null;
    }

    return NextResponse.json({
      name: user.name,
      application,
      dashboard: state.accepted,
      active: Boolean(state.accepted),
      canApply: state.canApply,
      runningUntil: state.runningInternship?.end_date ?? null,
    });
  } catch (error) {
    console.error("APPLICATION STATUS ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil status pendaftaran." },
      { status: 500 },
    );
  }
}
