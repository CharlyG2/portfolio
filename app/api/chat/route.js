import Anthropic from "@anthropic-ai/sdk";
import { PROFILE } from "@/lib/profile";
import { portfolioText, systemPrompt } from "@/lib/chat-knowledge";

// Asistente para reclutadores. La llave de Anthropic vive solo acá, en el
// servidor (variable ANTHROPIC_API_KEY en Vercel): el navegador nunca la ve.
// Si la variable no está, el chat igual se muestra y ofrece los contactos.
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MODEL = "claude-haiku-5-5"; // el modelo más económico y rápido
const MAX_TURNS = 12; // mensajes de historial que se mandan
const MAX_USER_CHARS = 800; // largo máximo de una pregunta
const MAX_ASSISTANT_CHARS = 2400;

// Freno contra abuso, por IP. Vive en la memoria de cada instancia del
// servidor, así que es un freno de buena fe: el tope real de gasto es el
// límite mensual que se configura en la consola de Anthropic.
const LIMITS = [
  { windowMs: 10 * 60 * 1000, max: 15 }, // 15 preguntas cada 10 minutos
  { windowMs: 24 * 60 * 60 * 1000, max: 60 }, // 60 al día
];
const GLOBAL_PER_DAY = 1500; // tope por instancia y día
const hits = new Map();
let globalDay = { day: "", count: 0 };

function rateLimited(ip) {
  const now = Date.now();
  const day = new Date().toISOString().slice(0, 10);
  if (globalDay.day !== day) globalDay = { day, count: 0 };
  if (globalDay.count >= GLOBAL_PER_DAY) return true;

  const list = (hits.get(ip) || []).filter((t) => now - t < LIMITS[1].windowMs);
  for (const { windowMs, max } of LIMITS) {
    if (list.filter((t) => now - t < windowMs).length >= max) {
      hits.set(ip, list);
      return true;
    }
  }
  list.push(now);
  hits.set(ip, list);
  globalDay.count++;
  // limpieza para que el mapa no crezca sin fin
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < LIMITS[1].windowMs)) hits.delete(k);
  }
  return false;
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

// ¿Está configurada la llave? (sin decir nada de la llave misma)
export async function GET() {
  return json({ configured: Boolean(process.env.ANTHROPIC_API_KEY?.trim()) });
}

function cleanMessages(input) {
  if (!Array.isArray(input) || input.length === 0) return null;
  const msgs = input.slice(-MAX_TURNS).map((m) => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: typeof m?.content === "string" ? m.content.trim() : "",
  }));
  // el historial tiene que partir con el usuario y terminar con el usuario
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  const last = msgs[msgs.length - 1];
  if (!last || last.role !== "user" || !last.content) return null;
  if (last.content.length > MAX_USER_CHARS) return "too_long";
  return msgs
    .filter((m) => m.content)
    .map((m) => ({
      ...m,
      content: m.content.slice(0, m.role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS),
    }));
}

export async function POST(req) {
  // solo se acepta desde el propio sitio
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json({ error: "forbidden" }, 403);
  }

  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) return json({ error: "not_configured" }, 503);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) return json({ error: "rate_limited" }, 429);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const messages = cleanMessages(body?.messages);
  if (messages === "too_long") return json({ error: "too_long" }, 400);
  if (!messages) return json({ error: "bad_request" }, 400);

  // En producción el contenido se lee siempre del dominio público, nunca
  // de un encabezado que mande el visitante.
  const siteOrigin = process.env.NODE_ENV === "production" ? PROFILE.siteUrl : new URL(req.url).origin;
  const knowledge = await portfolioText(siteOrigin);

  const client = new Anthropic({ apiKey, maxRetries: 1, timeout: 25_000 });
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (t) => controller.enqueue(encoder.encode(t));
      try {
        const s = client.messages.stream({
          model: MODEL,
          max_tokens: 1200,
          output_config: { effort: "low" },
          system: [{ type: "text", text: systemPrompt(knowledge), cache_control: { type: "ephemeral" } }],
          messages,
        });
        let wrote = false;
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            wrote = true;
            send(event.delta.text);
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal" || !wrote) {
          send(
            `${wrote ? "\n\n" : ""}Eso no lo puedo responder por acá. Si quieres, escríbele directo a Charly a ${PROFILE.email}.`
          );
        }
      } catch (err) {
        const code =
          err instanceof Anthropic.AuthenticationError
            ? "auth"
            : err instanceof Anthropic.RateLimitError
            ? "busy"
            : err instanceof Anthropic.APIError
            ? `api_${err.status}`
            : "network";
        console.error("[chat]", code, err?.message);
        // marcador que la interfaz reconoce para mostrar el error con contactos
        send(`\u0000ERROR:${code}`);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
