import { inngest } from "@/services/inngest/client";
import { clerkCreateOrganization, clerkCreateUser, clerkDeleteOrganization, clerkDeleteUser, clerkUpdateOrganization, clerkUpdateUser } from "@/services/inngest/functions/clerk";
import { serve } from "inngest/next";

export const { GET, POST, PUT } = serve({
  client: inngest,
  signingKey: process.env.INNGEST_SIGNING_KEY,
  functions: [
    clerkCreateUser, 
    clerkUpdateUser, 
    clerkDeleteUser, 
    clerkCreateOrganization,
    clerkUpdateOrganization,
    clerkDeleteOrganization,
    
  ],
});