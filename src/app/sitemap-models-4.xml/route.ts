import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

export function GET() {
  const xml = fs.readFileSync(path.join(process.cwd(), "src/data/sitemap-models-4.xml"), "utf8");
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
