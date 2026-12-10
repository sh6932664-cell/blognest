import { db } from "@/lib/db";
import { articles } from "@/lib/schema";
import { eq } from "drizzle-orm";


export async function GET(request:Request, {params}: {params : Promise<{id:string}>}) {
    const {id} = await params;
    const result = await db.select().from(articles).where(eq(articles.id, Number(id)));

    if(result.length === 0) {
      return Response.json(
        {success : false, articles : [],},
        {status : 404,},
      );
    }

   return Response.json(
     {success : true, articles : result[0],},
     {status : 200,},
   );
}