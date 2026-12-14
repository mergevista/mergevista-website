const maxBodyBytes = 16 * 1024;
const emailPattern = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;

function field(value, maxLength) {
  const normalized = typeof value === "string" ? value.trim() : "";
  return normalized.length <= maxLength ? normalized : "";
}

function respond(status, jsonBody) {
  return { status, headers: { "Cache-Control": "no-store" }, jsonBody };
}

export function createContactRequestHandler(sendMessage) {
  return async (request, context) => {
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return respond(415, { error: "Expected a JSON request." });
    }
    if (Number(request.headers.get("content-length")) > maxBodyBytes) {
      return respond(413, { error: "Message is too long." });
    }

    let body;
    try {
      const raw = await request.text();
      if (Buffer.byteLength(raw, "utf8") > maxBodyBytes) {
        return respond(413, { error: "Message is too long." });
      }
      body = JSON.parse(raw);
    } catch {
      return respond(400, { error: "Invalid request." });
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return respond(400, { error: "Invalid request." });
    }
    if (typeof body.website === "string" && body.website.trim()) {
      return respond(202, { ok: true });
    }

    const name = field(body.name, 120);
    const email = field(body.email, 254);
    const message = field(body.message, 2000);
    if (!name || !emailPattern.test(email) || !message) {
      return respond(400, { error: "Please enter a name, valid email, and message." });
    }

    try {
      await sendMessage({ name, email, message });
      return respond(202, { ok: true });
    } catch {
      context?.error("Contact request email could not be sent.");
      return respond(503, { error: "The contact form is temporarily unavailable." });
    }
  };
}
