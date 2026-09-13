import { revalidatePath, revalidateTag } from "next/cache";

import { isValidNotionWebhookSignature } from "@/lib/notion-webhook";

const notionRoutes = [
  "/",
  "/docs",
  "/docs/[slug]",
  "/archive",
  "/archive/[id]",
  "/wiki",
  "/wiki/[slug]",
  "/projects",
  "/projects/[id]",
] as const;

type NotionWebhookPayload = {
  id?: unknown;
  type?: unknown;
  verification_token?: unknown;
};

export async function POST(request: Request) {
  const body = await request.text();
  let parsed: unknown;

  try {
    parsed = JSON.parse(body);
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return Response.json({ error: "Invalid event" }, { status: 400 });
  }
  const payload = parsed as NotionWebhookPayload;

  const verificationToken = process.env.NOTION_WEBHOOK_VERIFICATION_TOKEN;

  if (typeof payload.verification_token === "string" && !verificationToken) {
    console.info("[notion/webhook] verification token:", payload.verification_token);
    return Response.json({ verificationToken: payload.verification_token });
  }

  if (!verificationToken) {
    return Response.json({ error: "Webhook verification is not configured" }, { status: 503 });
  }

  if (!isValidNotionWebhookSignature(
    body,
    request.headers.get("x-notion-signature"),
    verificationToken,
  )) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  if (typeof payload.type !== "string") {
    return Response.json({ error: "Invalid event" }, { status: 400 });
  }

  revalidateTag("notion-docs", { expire: 0 });
  revalidateTag("notion-sessions", { expire: 0 });
  revalidateTag("notion-activities", { expire: 0 });
  revalidateTag("notion-projects", { expire: 0 });
  revalidateTag("notion-members", { expire: 0 });
  for (const path of notionRoutes) revalidatePath(path, "page");

  return Response.json({ revalidated: true, eventId: payload.id ?? null });
}
