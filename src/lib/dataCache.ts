type CasheTag = 
| "users" 
| "organizations"
| "jobListings"
| "userResumes"
| "userNotificationSettings"
| "jobListingApplications"
| "organizationUserSettings"

export function getGlobalTag(tag: CasheTag) {
    return `global:${tag}` as const
}

export function getOrganizationTag(tag: CasheTag, organizationId: string) {
    return `organization:${organizationId}-${tag}` as const
}

export function getIdTag(tag: CasheTag, id: string) {
    return `id:${id}-${tag}` as const
}

