// Tiny helper for calling the PrepAI backend.
// Local dev (npm run dev): backend on localhost:5000. Production: same origin as the page,
// because the backend serves the frontend. VITE_API_URL overrides both if ever needed.
const BASE =
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5000" : "");

export async function postJson(path, body) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the backend. Start it with: node server.js (inside the backend folder).");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}
