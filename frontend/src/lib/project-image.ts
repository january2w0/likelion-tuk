// Exact Notion file paths, not project IDs: replacing an image in Notion must
// use the new upload immediately instead of pinning an outdated local cover.
const localImages: Record<string, string> = {
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/66861b58-f472-41af-bc66-5086639fa0bc/borderless-01.webp": "borderless-ai-proxy/01",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/776c9aa9-f9a3-4651-9d44-3d61b4f4b4f4/borderless-02.webp": "borderless-ai-proxy/02",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/8cce7d66-cbf0-47ea-8f51-73b862034665/borderless-03.webp": "borderless-ai-proxy/03",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/36e24d93-3345-43c4-aa1f-953ea23d8032/borderless-04.webp": "borderless-ai-proxy/04",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/a2769274-e3e3-4aae-8499-d231ca6d3e81/borderless-05.webp": "borderless-ai-proxy/05",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/50ab82ce-a032-4b0d-94eb-a196c20a7ac4/timezone-relay-01.webp": "timezone-relay/01",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/f87bc669-77f0-4979-b034-a2c926a4d8b7/timezone-relay-02.webp": "timezone-relay/02",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/b4b3040e-019d-4ebc-af16-b591214c080f/timezone-relay-03.webp": "timezone-relay/03",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/e1e4ecb8-a714-4210-a466-0a987512205c/timezone-relay-04.webp": "timezone-relay/04",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/fd4871db-a086-45fb-9dac-b7d1ceea9e4c/timezone-relay-05.webp": "timezone-relay/05",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/89c01ccb-b496-45a3-a4d3-86513ddcf8e1/PRODUCT_CARE-0.png": "product-care/cover",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/7e3b38d8-e57e-46a2-8522-e1b79f5719e0/night-watch-cover.webp": "bulchimbeon/cover",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/61d55175-6660-41d4-b6c6-f896e67b4929/night-watch-01.webp": "bulchimbeon/01",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/613124a7-6f0e-454d-8ee9-64228f0a2d96/night-watch-02.webp": "bulchimbeon/02",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/db8e3582-73f4-495e-84fc-dd23a10c9b4a/night-watch-03.webp": "bulchimbeon/03",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/f04dbe31-4160-4978-acfd-565dc0a9dbea/night-watch-04.webp": "bulchimbeon/04",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/429c4893-12b8-4a76-80ea-13f506e55437/lyricfit-01.webp": "lyricfit/01",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/851334d8-2eff-44ca-9256-2ec51d8f7798/lyricfit-02.webp": "lyricfit/02",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/1449a0a2-466a-4873-8922-b10a95091898/lyricfit-03.webp": "lyricfit/03",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/fa716a26-03d5-4dcd-9107-5a1df3f25f4d/lyricfit-04.webp": "lyricfit/04",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/ca7a4a89-c493-4ce8-aec7-a9fcea8454b5/lyricfit-05.webp": "lyricfit/05",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/827003ff-d98b-49f4-a77b-90e898b1c03b/jimlog-01.webp": "jimlog/01",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/304ebc13-8f57-4d76-a629-710cd652ccc7/jimlog-02.webp": "jimlog/02",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/fd4a4557-b4e9-4f73-9b16-a7edc351f881/jimlog-03.webp": "jimlog/03",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/249db508-66d8-4d48-8649-296e5898ca9e/jimlog-04.webp": "jimlog/04",
  "/33bf6a73-e1d2-81bb-852a-0003cf52cc8c/d31b8a39-2f35-4cac-873e-a04c135ef82b/jimlog-05.webp": "jimlog/05",
};

export function getProjectImage(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.hostname !== "prod-files-secure.s3.us-west-2.amazonaws.com") return url;
    const image = localImages[parsed.pathname];
    // ponytail: only submitted 2026 assets are local; new uploads keep working
    // through next/image. Add a local copy only if another cold image matters.
    return image ? `/images/hackathon-2026/${image}.webp` : url;
  } catch {
    return url;
  }
}
