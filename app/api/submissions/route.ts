const labels = {
  contact: "Project inquiry",
  support: "Support request",
  newsletter: "Company updates opt-in",
  start: "Get started",
};
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(request: Request) {
  const {
    SITE_ORIGIN,
    TURNSTILE_SECRET_KEY,
    POSTMARK_SERVER_TOKEN,
    POSTMARK_FROM,
    POSTMARK_TO,
    POSTMARK_SUPPORT_TO,
  } = process.env;
  if (
    !SITE_ORIGIN ||
    !TURNSTILE_SECRET_KEY ||
    !POSTMARK_SERVER_TOKEN ||
    !POSTMARK_FROM ||
    !POSTMARK_TO
  )
    return fail(503);
  if (request.headers.get("origin") !== SITE_ORIGIN) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  let data;
  try {
    const reader = request.body!.getReader();
    const decoder = new TextDecoder();
    let raw = "",
      size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((size += value.length) > 32768) return fail(413);
      raw += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(raw + decoder.decode());
  } catch {
    return fail(400);
  }
  if (typeof data?.kind !== "string" || !Object.hasOwn(labels, data.kind))
    return fail(400);
  const kind = data.kind as keyof typeof labels;
  const field = (name: string) =>
    typeof data[name] === "string" ? data[name].trim() : "";
  const email = field("email"),
    token = field("token");
  if (
    !/^[a-z0-9_+.'%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
    email.length > 254 ||
    !token ||
    token.length > 2048
  )
    return fail(400);
  const lines = [labels[kind], "Email: " + email];
  if (kind === "support" || kind === "contact") {
    if (data.consent !== "on") return fail(400);
    for (const [name, limit] of Object.entries({
      fullName: 120,
      subject: 200,
      phone: 40,
      message: 5000,
    })) {
      const value = field(name);
      if (
        (!value && name !== "phone") ||
        value.length > limit ||
        (name !== "message" && /[\r\n]/.test(value))
      )
        return fail(400);
      if (value) lines.push(name + ": " + value);
    }
  }
  try {
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: TURNSTILE_SECRET_KEY,
          response: token,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!verification.ok) return fail(502);
    const check = await verification.json();
    if (
      !check.success ||
      check.hostname !== new URL(SITE_ORIGIN).hostname ||
      check.action !== kind
    )
      return fail(403);
    const result = await fetch("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Postmark-Server-Token": POSTMARK_SERVER_TOKEN,
      },
      body: JSON.stringify({
        From: POSTMARK_FROM,
        To: (kind === "support" && POSTMARK_SUPPORT_TO) || POSTMARK_TO,
        ReplyTo: email,
        Subject: "Cyntax.org | " + labels[kind],
        TextBody: lines.join("\n\n"),
        Tag: kind,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok || (await result.json()).ErrorCode !== 0) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
