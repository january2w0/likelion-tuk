import { createHmac, timingSafeEqual } from "node:crypto";

export function isValidNotionWebhookSignature(
  body: string,
  signature: string | null,
  verificationToken: string,
) {
  if (!signature?.startsWith("sha256=")) return false;

  const expected = `sha256=${createHmac("sha256", verificationToken).update(body).digest("hex")}`;
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  return actualBuffer.length === expectedBuffer.length
    && timingSafeEqual(actualBuffer, expectedBuffer);
}
