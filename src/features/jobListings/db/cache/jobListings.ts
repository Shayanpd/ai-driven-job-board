import { getGlobalTag, getIdTag, getOrganizationTag } from "@/lib/dataCache";
import { revalidateTag } from "next/cache";

export function getJobListingGlobalTag() {
  return getGlobalTag("users");
}

export function getJobListingOrganizationTag(organizationId: string) {
  return getOrganizationTag("jobListings", organizationId);
}

export function getJobListingIdTag(id: string) {
  return getIdTag("jobListings", id);
}

export function revalidateJobListingsCache({id, organizationId}:{id: string, organizationId: string}) {
  revalidateTag(getJobListingGlobalTag() , "default");
  revalidateTag(getJobListingIdTag(id), "default");
  revalidateTag(getJobListingOrganizationTag(organizationId), "default")
}
