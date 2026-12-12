import { db } from "@/lib/db";
import { articles } from "@/lib/schema";
import { eq } from "drizzle-orm";


export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const result = db.prepare(`
    SELECT
    articles.*,
    user.name AS author_name
    FROM articles
    JOIN user ON articles.author_id = user.id
    WHERE articles.id = ?
  `).get(Number(id));

  if (!result) {
    return Response.json(
      { success: false, articles: null },
      { status: 404 }
    );
  }

  return Response.json(
    { success: true, articles : result },
    { status: 200 }
  );
}