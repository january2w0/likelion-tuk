import fs from "node:fs";
import path from "node:path";
import { Client } from "@notionhq/client";
import projectFolders from "./generated-project-image-manifest.json" with { type: "json" };

process.loadEnvFile(path.join(import.meta.dirname, "..", ".env.local"));

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_PROJECTS_DATABASE_ID;
const imageRoot = path.join(import.meta.dirname, "..", "public", "generated-project-images-v2");

function plainText(items) {
  return (items || []).map((item) => item.plain_text).join("");
}

function getTitle(page) {
  for (const property of Object.values(page.properties || {})) {
    if (property.type === "title") return plainText(property.title);
  }
  return "";
}

async function queryAllProjects(dataSourceId) {
  const pages = [];
  let startCursor;
  do {
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      page_size: 100,
      start_cursor: startCursor,
    });
    pages.push(...response.results);
    startCursor = response.has_more ? response.next_cursor : undefined;
  } while (startCursor);
  return pages;
}

async function uploadImage(filePath) {
  const filename = path.basename(filePath);
  const upload = await notion.fileUploads.create({
    mode: "single_part",
    filename,
    content_type: "image/png",
  });
  const data = new Blob([fs.readFileSync(filePath)], { type: "image/png" });
  const result = await notion.fileUploads.send({
    file_upload_id: upload.id,
    file: { filename, data },
  });
  if (result.status !== "uploaded") {
    throw new Error(`${filename}: upload ended with status ${result.status}`);
  }
  return { type: "file_upload", name: filename, file_upload: { id: upload.id } };
}

async function main() {
  if (!databaseId) throw new Error("NOTION_PROJECTS_DATABASE_ID is missing");
  const database = await notion.databases.retrieve({ database_id: databaseId });
  const dataSourceId = database.data_sources?.[0]?.id;
  if (!dataSourceId) throw new Error("The projects database has no data source");

  const pages = await queryAllProjects(dataSourceId);
  const targets = pages.filter((page) => {
    const title = getTitle(page);
    const files = page.properties?.["대표 이미지"];
    return projectFolders[title] && files?.type === "files" && files.files.length > 0;
  });

  for (const page of targets) {
    const title = getTitle(page);
    const folder = path.join(imageRoot, projectFolders[title]);
    const files = fs.readdirSync(folder)
      .filter((name) => /^\d{2}-.*\.png$/i.test(name))
      .sort()
      .map((name) => path.join(folder, name));
    if (files.length < 4 || files.length > 6) {
      throw new Error(`${title}: expected 4-6 images, found ${files.length}`);
    }

    const uploaded = [];
    for (const file of files) uploaded.push(await uploadImage(file));
    await notion.pages.update({
      page_id: page.id,
      properties: { "대표 이미지": { type: "files", files: uploaded } },
    });
    console.log(`${title}: ${uploaded.map((file) => file.name).join(", ")}`);
  }

  console.log(`Updated ${targets.length} image-bearing projects.`);
}

main().catch((error) => {
  console.error(error.body || error.message || error);
  process.exitCode = 1;
});
