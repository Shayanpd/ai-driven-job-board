import { getGlobalTag, getIdTag } from "@/lib/dataCache";
import { revalidateTag } from "next/cache";

export function getUserNotificationSettingsGlobalTag() {
  return getGlobalTag("users");
}

export function getUserNotificationSettingsIdTag(userId: string) {
  return getIdTag("users", userId);
}

export function revalidateUserNotificationSetttingsCache(id: string) {
  revalidateTag(getUserNotificationSettingsGlobalTag() , "default");
  revalidateTag(getUserNotificationSettingsIdTag(id), "default");
}
