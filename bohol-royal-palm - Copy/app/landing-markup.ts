import { readFile } from "node:fs/promises";
import path from "node:path";

export async function getLandingMarkup() {
  const html = await readFile(path.join(process.cwd(), "index.html"), "utf8");
  const style = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
  const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? "";
  return `<style>${style}</style>${body}`;
}
