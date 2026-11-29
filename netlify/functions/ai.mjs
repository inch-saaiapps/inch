export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }
  const rawKey = process.env.OPENROUTER_KEY || "";
  const key = rawKey.trim().replace(/^["']|["']$/g, "");
  if (!key) {
    return new Response(JSON.stringify({ error: { message: "OPENROUTER_KEY missing" } }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
  const body = await req.text();
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://inch3.netlify.app",
      "X-Title": "Inch Planner",
    },
    body,
  });
  const data = await res.text();
  return new Response(data, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
};
