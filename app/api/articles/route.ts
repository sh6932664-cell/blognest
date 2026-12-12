import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const articles = db.prepare(`
    SELECT
      articles.*,
      user.name AS author_name
    FROM articles
    JOIN user ON articles.author_id = user.id
    ORDER BY articles.id DESC
  `).all();

  return Response.json({
    success: true,
    articles,
  });
}



export async function POST(request: Request) {
  // 1. Verify the user's session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  // 2. Read the request body
  const data = await request.json();

  const { title, content, category } = data;

  // 3. Validate the article fields
  
    if ( typeof title !== "string" || !title.trim() ||
         typeof content !== "string" || !content.trim() ||
         typeof category !== "string" || !category.trim()
     ) {
    return Response.json(
      { success: false, message: "All fields are required" },
      { status: 400 }
    );
  }

  // 4. Insert the article
  const result = db.prepare(`
    INSERT INTO articles (title, content, category, author_id)
    VALUES (?, ?, ?, ?)
  `).run(
    title.trim(),
    content.trim(),
    category.trim(),
    session.user.id
  );

  // 5. Return success
  return Response.json({
    success: true,
    message: "Article published",
    articleId: Number(result.lastInsertRowid),
  }, { status: 201 });
}
