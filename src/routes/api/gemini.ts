import { createFileRoute } from "@tanstack/react-router";
import { MODELS, type ModelKey } from "@/config";

const GEMINI_API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

type ProxyRequest = {
  model: ModelKey;
  stream?: boolean;
  contents: Array<{
    role: "user" | "model";
    parts: Array<{ text: string }>;
  }>;
  systemInstruction?: {
    parts: Array<{ text: string }>;
  };
};

function json(body: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function isValidModel(model: unknown): model is ModelKey {
  return typeof model === "string" && model in MODELS;
}

function isValidContents(contents: unknown): contents is ProxyRequest["contents"] {
  if (!Array.isArray(contents) || contents.length === 0) return false;

  return contents.every((item) => {
    if (!item || typeof item !== "object") return false;
    const value = item as { role?: unknown; parts?: unknown };
    if (value.role !== "user" && value.role !== "model") return false;
    if (!Array.isArray(value.parts) || value.parts.length === 0) return false;

    return value.parts.every(
      (part) =>
        !!part &&
        typeof part === "object" &&
        typeof (part as { text?: unknown }).text === "string",
    );
  });
}

function upstreamErrorMessage(status: number, body: string): string {
  try {
    const parsed = JSON.parse(body) as {
      error?: { message?: string; status?: string };
    };
    const message = parsed.error?.message;
    if (message) return message;
  } catch {
    // Fall through to a friendly status-based message.
  }

  if (status === 400) return "Gemini rejected the request. Please check the model and request.";
  if (status === 401 || status === 403) return "Gemini authentication failed. Please check your API key.";
  if (status === 429) return "Gemini API quota or rate limit reached. Please try again later.";
  return `Gemini API request failed with HTTP ${status}.`;
}

async function handlePost(request: Request): Promise<Response> {
  const apiKey = request.headers.get("x-gemini-api-key")?.trim();

  if (!apiKey) {
    return json(
      { error: "Missing Gemini API key. Click Connect and add your API key." },
      401,
    );
  }

  let payload: ProxyRequest;
  try {
    payload = (await request.json()) as ProxyRequest;
  } catch {
    return json({ error: "Invalid JSON request." }, 400);
  }

  if (!isValidModel(payload.model)) {
    return json({ error: "Invalid Gemini model." }, 400);
  }

  if (!isValidContents(payload.contents)) {
    return json({ error: "Invalid chat contents." }, 400);
  }

  const stream = payload.stream === true;
  const method = stream ? "streamGenerateContent" : "generateContent";
  const url = new URL(`${GEMINI_API_BASE_URL}/models/${MODELS[payload.model]}:${method}`);
  if (stream) url.searchParams.set("alt", "sse");

  const upstreamBody: Record<string, unknown> = {
    contents: payload.contents,
  };

  if (payload.systemInstruction) {
    upstreamBody.systemInstruction = payload.systemInstruction;
  }

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(upstreamBody),
    });
  } catch {
    return json(
      { error: "Unable to reach the Gemini API. Please check the server network." },
      502,
    );
  }

  if (!upstream.ok) {
    const body = await upstream.text();
    return json(
      { error: upstreamErrorMessage(upstream.status, body) },
      upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502,
    );
  }

  if (stream) {
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        "content-type": "text/event-stream; charset=utf-8",
        "cache-control": "no-cache, no-transform",
        "x-accel-buffering": "no",
      },
    });
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export const Route = createFileRoute("/api/gemini")({
  server: {
    handlers: {
      POST: ({ request }) => handlePost(request),
    },
  },
});
