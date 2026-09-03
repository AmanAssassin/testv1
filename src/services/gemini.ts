import { MODELS, SYSTEM_INSTRUCTION, type ModelKey } from "@/config";
import { getApiKey, hasApiKey } from "@/lib/api-key";
import type { ChatMessage, MailTone } from "@/types/chat";

export class GeminiError extends Error {}

const MESSAGES = {
  missingKey: "Connect your Gemini API key using the Connect button in the top bar.",
  auth: "Authentication failed. Please check your Gemini API key.",
  quota: "API limit reached. Please try again later.",
  network: "Unable to connect to the Gemini service. Please check your internet connection.",
  generic: "Something went wrong while contacting Gemini. Please try again.",
};

function toContents(messages: ChatMessage[]) {
  return messages
    .filter((m) => !m.error && m.content.trim().length > 0)
    .map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));
}

function errorForStatus(status: number, serverMessage?: string): GeminiError {
  if (serverMessage?.trim()) {
    if (status === 401 || status === 403) return new GeminiError(MESSAGES.auth);
    if (status === 429) return new GeminiError(MESSAGES.quota);
    return new GeminiError(serverMessage.trim());
  }

  if (status === 401 || status === 403) return new GeminiError(MESSAGES.auth);
  if (status === 429) return new GeminiError(MESSAGES.quota);
  if (status === 400) return new GeminiError("Gemini rejected the request. Please check your API key and model.");
  return new GeminiError(MESSAGES.generic);
}

async function readProxyError(res: Response): Promise<string | undefined> {
  try {
    const payload = (await res.json()) as { error?: unknown };
    return typeof payload.error === "string" ? payload.error : undefined;
  } catch {
    return undefined;
  }
}

async function callProxy(options: {
  model: ModelKey;
  messages: ChatMessage[];
  systemInstruction?: string;
  stream: boolean;
  signal?: AbortSignal;
}): Promise<Response> {
  if (!hasApiKey()) throw new GeminiError(MESSAGES.missingKey);

  try {
    return await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-gemini-api-key": getApiKey(),
      },
      ...(options.signal ? { signal: options.signal } : {}),
      body: JSON.stringify({
        model: options.model,
        stream: options.stream,
        contents: toContents(options.messages),
        ...(options.systemInstruction
          ? { systemInstruction: { parts: [{ text: options.systemInstruction }] } }
          : {}),
      }),
    });
  } catch (err) {
    if ((err as Error)?.name === "AbortError") throw err;
    throw new GeminiError(MESSAGES.network);
  }
}

interface StreamOptions {
  model: ModelKey;
  messages: ChatMessage[];
  systemInstruction?: string;
  signal?: AbortSignal | undefined;
  onDelta: (chunk: string) => void;
}

/**
 * Streams a chat completion through our same-origin server proxy.
 *
 * The browser never calls Google directly, so Gemini's CORS policy cannot
 * block the frontend. The API key is sent only to our server endpoint,
 * which forwards it to Google using the x-goog-api-key header.
 */
export async function streamResponse({
  model,
  messages,
  systemInstruction = SYSTEM_INSTRUCTION,
  signal,
  onDelta,
}: StreamOptions): Promise<string> {
  const res = await callProxy({
    model,
    messages,
    systemInstruction,
    stream: true,
    signal,
  });

  if (!res.ok || !res.body) {
    throw errorForStatus(res.status, await readProxyError(res));
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";

  const processLine = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) return;

    const payload = trimmed.slice(5).trim();
    if (!payload || payload === "[DONE]") return;

    try {
      const json = JSON.parse(payload) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const parts = json.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (typeof part.text === "string" && part.text) {
          full += part.text;
          onDelta(part.text);
        }
      }
    } catch {
      // Ignore malformed/incomplete SSE frames.
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";

    for (const line of lines) processLine(line);
  }

  buffer += decoder.decode();
  if (buffer.trim()) {
    for (const line of buffer.split(/\r?\n/)) processLine(line);
  }

  if (!full.trim()) throw new GeminiError(MESSAGES.generic);
  return full;
}

/** Single-shot generation used by Draft Mail. */
export async function generateResponse(options: {
  model: ModelKey;
  prompt: string;
  systemInstruction?: string;
  signal?: AbortSignal | undefined;
}): Promise<string> {
  if (!hasApiKey()) throw new GeminiError(MESSAGES.missingKey);

  let res: Response;
  try {
    res = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-gemini-api-key": getApiKey(),
      },
      ...(options.signal ? { signal: options.signal } : {}),
      body: JSON.stringify({
        model: options.model,
        stream: false,
        contents: [{ role: "user", parts: [{ text: options.prompt }] }],
        ...(options.systemInstruction
          ? { systemInstruction: { parts: [{ text: options.systemInstruction }] } }
          : {}),
      }),
    });
  } catch (err) {
    if ((err as Error)?.name === "AbortError") throw err;
    throw new GeminiError(MESSAGES.network);
  }

  if (!res.ok) throw errorForStatus(res.status, await readProxyError(res));

  let json: {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  try {
    json = (await res.json()) as typeof json;
  } catch {
    throw new GeminiError(MESSAGES.generic);
  }

  const text = (json.candidates?.[0]?.content?.parts ?? [])
    .map((p) => p.text ?? "")
    .join("");

  if (!text.trim()) throw new GeminiError(MESSAGES.generic);
  return text;
}

export const MAIL_TONES: Array<{
  value: MailTone;
  label: string;
  description: string;
  instruction: string;
}> = [
  {
    value: "professional",
    label: "Professional",
    description: "Formal workplace communication",
    instruction: "Write in a clear, professional workplace tone.",
  },
  {
    value: "friendly",
    label: "Friendly",
    description: "Professional but warm",
    instruction: "Write in a professional but warm, approachable tone.",
  },
  {
    value: "casual",
    label: "Casual",
    description: "Relaxed and conversational",
    instruction: "Write in a relaxed, conversational tone.",
  },
  {
    value: "formal",
    label: "Formal",
    description: "Highly polished and formal",
    instruction: "Write in a highly polished, very formal tone.",
  },
  {
    value: "concise",
    label: "Concise",
    description: "Short, direct and to the point",
    instruction: "Write a very short, direct email. Keep it under 80 words with no filler.",
  },
];

export function buildMailPrompt(input: {
  recipient: string;
  subject: string;
  tone: MailTone;
  instructions: string;
}): string {
  const tone = MAIL_TONES.find((t) => t.value === input.tone) ?? MAIL_TONES[0]!;

  return `You are an expert professional email writer.

Write an email based on the user's instructions.

Tone: ${tone.label} — ${tone.instruction}

Recipient: ${input.recipient || "(unspecified)"}
Subject: ${input.subject || "(unspecified)"}

User request:
${input.instructions}

Requirements:
- Follow the requested tone.
- Keep the email natural.
- Do not add unnecessary explanations.
- Return only the email body.
- Do not wrap the email in markdown unless required.`;
}

export async function generateMail(input: {
  model: ModelKey;
  recipient: string;
  subject: string;
  tone: MailTone;
  instructions: string;
  signal?: AbortSignal | undefined;
}): Promise<string> {
  const text = await generateResponse({
    model: input.model,
    prompt: buildMailPrompt(input),
    ...(input.signal ? { signal: input.signal } : {}),
  });

  return text.replace(/^```[a-z]*\n?/i, "").replace(/```$/, "").trim();
}

export { MODELS };
