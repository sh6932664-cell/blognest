import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function POST(request : Request) {
   const data = await request.json();
  
   const result = await db.select().from(users)
     .where(eq(users.email, data.email));

   if(result.length === 0) {
     return Response.json({
       success : false,
       message : "Invalid email or password"
     },
     { status : 401 });
   }

  return Response.json({
    success : true,
    message : "User found thanks for login"
  },
    { status : 200});
}