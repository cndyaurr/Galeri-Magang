export async function sendProfile(method: "PATCH" | "POST", body: unknown) {
  try {
    const response = await fetch("/api/profile", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    return { ok: response.ok, message: String(data.message) };
  } catch {
    return { ok: false, message: "Gagal menghubungi server. Coba lagi." };
  }
}
