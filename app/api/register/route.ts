import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { scryptSync, randomBytes } from "node:crypto";

export async function POST(request: Request) {
  const data = await request.json();

  const salt = randomBytes(16).toString("hex");

  const passwordHash = scryptSync(
    data.password,
    salt,
    64
  ).toString("hex");

  const result = await db
    .insert(users)
    .values({
      name: data.name,
      email: data.email,
      passwordHash: `${salt}:${passwordHash}`,
    })
    .returning({
      id: users.id,
      name: users.name,
      email: users.email,
    });

  return Response.json({
    success: true,
    message: "Registration successful!",
    user: result[0],
  });
}