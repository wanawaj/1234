import { readFile } from "node:fs/promises";
import path from "node:path";
import ToursExperience from "../ToursExperience";

export const dynamic = "force-dynamic";

export default async function ToursPage() {
  const html = await readFile(path.join(process.cwd(), "tours.html"), "utf8");
  const style = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
  const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? "";
  return <ToursExperience markup={`<style>${style}</style>${body}`} />;
}
