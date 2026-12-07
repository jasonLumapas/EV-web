import type { ChatTurn } from "@/domain/knowledge-document";
import { QdrantConfigurationError } from "@/infrastructure/qdrant-vector-knowledge-retriever";
import { GroqConfigurationError } from "@/infrastructure/groq/groq-client";
import { askStoreAssistant } from "@/infrastructure/store-assistant-dependencies";

export const runtime = "nodejs";

const MAX_BODY_LENGTH = 12_000;
const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_TURNS = 6;

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_LENGTH) {
    return Response.json({ error: "That message is too long." }, { status: 413 });
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_LENGTH) {
      return Response.json({ error: "That message is too long." }, { status: 413 });
    }
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  const body = payload as { message?: unknown; history?: unknown };
  if (typeof body.message !== "string") {
    return Response.json({ error: "Please enter a question." }, { status: 400 });
  }

  const message = body.message.trim();
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Questions must be between 1 and ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const history = sanitizeHistory(body.history);

  try {
    const result = await askStoreAssistant.execute(message, history);
    return Response.json(result);
  } catch (error) {
    if (error instanceof GroqConfigurationError) {
      return Response.json(
        {
          error:
            "Groq is not configured. Set GROQ_API_KEY and GROQ_CHAT_MODEL in .env.local, then restart the dev server.",
        },
        { status: 503 },
      );
    }

    if (error instanceof QdrantConfigurationError) {
      return Response.json(
        {
          error:
            "Qdrant is not configured. Set QDRANT_URL to a running Qdrant server in .env.local, then restart the dev server.",
        },
        { status: 503 },
      );
    }

    console.error("Store assistant request failed", error);
    return Response.json(
      { error: "The assistant is having trouble right now. Please try again in a moment." },
      { status: 502 },
    );
  }
}

function sanitizeHistory(input: unknown): ChatTurn[] {
  if (!Array.isArray(input)) return [];

  return input
    .filter(
      (turn): turn is { role: "user" | "assistant"; content: string } =>
        Boolean(turn) &&
        typeof turn === "object" &&
        ((turn as { role?: unknown }).role === "user" ||
          (turn as { role?: unknown }).role === "assistant") &&
        typeof (turn as { content?: unknown }).content === "string",
    )
    .slice(-MAX_HISTORY_TURNS)
    .map((turn) => ({ role: turn.role, content: turn.content.trim().slice(0, 600) }))
    .filter((turn) => turn.content.length > 0);
}
