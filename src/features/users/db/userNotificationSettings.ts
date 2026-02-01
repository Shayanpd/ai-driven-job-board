import { db } from "@/drizzle/db";
import { UserNotificationSettingsTable } from "@/drizzle/schema";
import { revalidateUserNotificationSetttingsCache } from "./cache/userNotificationSettings";
export async function insertUserNotificationSettings(
    settings: typeof UserNotificationSettingsTable.$inferInsert
){
    await db
    .insert(UserNotificationSettingsTable)
    .values(settings)
    .onConflictDoNothing()

    revalidateUserNotificationSetttingsCache(settings.userId)
}