function invalid(error: string) {
  return Response.json({ error }, { status: 400 });
}

function unavailable() {
  return Response.json({ error: "We couldn't save your request. Please try again or email us." }, { status: 503 });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected a JSON request." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 16384) {
    return Response.json({ error: "The request is too large." }, { status: 413 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return invalid("Invalid request.");

  // Only the hidden website field is a spam trap. Company is required for sales enquiries.
  if (body.website) return Response.json({ ok: true });

  const { name, email, company, industry = "", workforce = "", interest = "", message = "" } = body;
  if (typeof name !== "string" || !name.trim() || name.length > 120) return invalid("Please enter your name.");
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return invalid("Please enter a valid email address.");
  }
  if (typeof company !== "string" || !company.trim() || company.length > 160) return invalid("Please enter your company.");
  if (typeof industry !== "string" || industry.length > 100) return invalid("Please shorten the industry name.");
  if (typeof workforce !== "string" || workforce.length > 40) return invalid("Please select a workforce range.");
  if (typeof interest !== "string" || interest.length > 100) return invalid("Please shorten your area of interest.");
  if (typeof message !== "string" || message.length > 1500) return invalid("Please use 1,500 characters or fewer.");

  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("Demo request storage is not configured.");
    return unavailable();
  }

  try {
    const response = await fetch(`${url}/rest/v1/edith_demo_requests`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        company: company.trim(),
        industry: industry.trim(),
        workforce: workforce.trim(),
        interest: interest.trim(),
        message: message.trim(),
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Demo request insert failed", response.status);
      return unavailable();
    }
    return Response.json({ ok: true });
  } catch {
    console.error("Demo request storage is unreachable.");
    return unavailable();
  }
}
