import { designGuide, usageSheet } from "@/content/worksheets";
import { getPost } from "@/lib/writing";

const sheets = new Map([
  ["ai-generated-website-design", designGuide],
  ["claude-code-token-usage", usageSheet],
]);

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sheet = sheets.get(slug);
  if (!sheet || !getPost(slug)) return new Response(null, { status: 404 });

  return new Response(sheet.text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${sheet.file}"`,
    },
  });
}
