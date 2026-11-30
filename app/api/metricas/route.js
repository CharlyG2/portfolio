import { createSign } from "crypto";
import { CASE_ORDER } from "@/lib/cases";

// Métricas públicas del portafolio, leídas de Google Analytics 4 (Data API)
// con una cuenta de servicio de solo lectura. Se recalcula como máximo una
// vez por hora, así que no hay una llamada a Google por cada visita.
//
// Variables en Vercel:
//   GA4_PROPERTY_ID       número de la propiedad (por defecto 566311923)
//   GA4_SERVICE_ACCOUNT   el JSON completo de la clave de la cuenta de servicio
export const dynamic = "force-dynamic";

const CACHE = { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" };

const PROPERTY_ID = process.env.GA4_PROPERTY_ID || "566311923";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";

// Devuelve las credenciales, o { reason } para saber qué falta sin exponer
// nada de la clave: "missing" (no hay variable) o "invalid" (no se pudo leer).
function credentials() {
  const raw = (process.env.GA4_SERVICE_ACCOUNT || "").trim();
  if (!raw) return { reason: "missing" };
  try {
    let text = raw.includes("{") ? raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1) : Buffer.from(raw, "base64").toString("utf8");
    let json = JSON.parse(text);
    if (typeof json === "string") json = JSON.parse(json);
    if (!json.client_email || !json.private_key) return { reason: "invalid" };
    return { email: json.client_email, key: json.private_key.replace(/\\n/g, "\n") };
  } catch {
    return { reason: "invalid" };
  }
}

async function accessToken({ email, key }) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: email,
    scope: SCOPE,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${sig}`,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

const range = [{ startDate: "30daysAgo", endDate: "today" }];
const num = (row, i = 0) => Number(row?.metricValues?.[i]?.value || 0);

export async function GET() {
  const creds = credentials();
  if (creds.reason) return Response.json({ configured: false, reason: creds.reason }, { headers: { "Cache-Control": "public, s-maxage=300" } });

  try {
    const token = await accessToken(creds);
    const res = await fetch(
      `https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY_ID}:batchRunReports`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          requests: [
            {
              dateRanges: range,
              metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "userEngagementDuration" }],
            },
            { dateRanges: range, dimensions: [{ name: "country" }], metrics: [{ name: "activeUsers" }], limit: 250 },
            {
              dateRanges: range,
              dimensions: [{ name: "pagePath" }],
              metrics: [{ name: "screenPageViews" }],
              dimensionFilter: { filter: { fieldName: "pagePath", stringFilter: { matchType: "BEGINS_WITH", value: "/casos/" } } },
              orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
              limit: 1,
            },
          ],
        }),
        cache: "no-store",
      }
    );
    if (!res.ok) throw new Error(`ga4 ${res.status}`);
    const [totals, countries, pages] = (await res.json()).reports || [];

    const t = totals?.rows?.[0];
    const visitors = num(t, 0);
    const sessions = num(t, 1);
    const slug = pages?.rows?.[0]?.dimensionValues?.[0]?.value?.split("/")[2];
    const top = CASE_ORDER.find((c) => c.slug === slug);

    return Response.json({
      configured: true,
      days: 30,
      visitors,
      sessions,
      // tiempo de atención promedio por visita, en segundos
      avgSeconds: sessions ? Math.round(num(t, 2) / sessions) : 0,
      countries: (countries?.rows || []).filter((r) => r.dimensionValues[0].value !== "(not set)").length,
      topCase: top ? { slug: top.slug, title: top.title } : null,
      updatedAt: new Date().toISOString(),
    }, { headers: CACHE });
  } catch (e) {
    console.error("[metricas]", e.message);
    return Response.json({ configured: true, error: true, step: String(e.message).split(" ").slice(0, 2).join(" ") }, { headers: { "Cache-Control": "public, s-maxage=300" } });
  }
}
