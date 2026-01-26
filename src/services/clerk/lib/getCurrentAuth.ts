import { db } from "@/drizzle/db";
import { auth } from "@clerk/nextjs/server";
import { UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export async function getCurrentUser({ allData = false } = {}) {
  const { userId } = await auth()

  return {
    userId,
    user: allData && userId != null ? await getUser(userId) : undefined,
  }
}
async function getUser(id: string){
    "use cache"
   return db.query.UserTable.findFirst({where: eq(UserTable.id, id),}) 
}