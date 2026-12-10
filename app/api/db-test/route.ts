import { db } from "@/lib/db";
import { persons } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {

const data = await request.json();
const result = await db.insert(persons).values(
  {
    name : data.name,
    age : data.age,
  }
)
.returning();

return Response.json(
  {
    success : true,
    message : result[0],
  }
 )
}

export async function GET() {

  const res = await db.select().from(persons);
  return Response.json(
    {
      success : true,
      message : "Data Retrieved",
      people : res[0],
    }
  )
}

/*export async function GET() {
  try {
    // UPDATE the test user
    await db
      .update(users)
      .set({ name: "Updated Test User" })
      .where(eq(users.email, "test@blognest.com"));

    const updatedUser = await db
      .select()
      .from(users)
      .where(eq(users.email, "test@blognest.com"));

    // DELETE the test user
    await db
      .delete(users)
      .where(eq(users.email, "test@blognest.com"));

    const remainingUsers = await db.select().from(users);

    return Response.json({
      success: true,
      updatedUser,
      remainingUsers,
      message: "UPDATE and DELETE successful!",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
*/