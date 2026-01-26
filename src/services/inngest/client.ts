import { DeletedObjectJSON,UserJSON } from "@clerk/nextjs/server";
import { EventSchemas, Inngest } from "inngest";

type ClerkWebhookData<T> = {
    data: {
        data: T
        raw: string
        headers: Record<string, string>
    }
}

type Events = {
    "clerk/user.created": ClerkWebhookData<UserJSON>
    "clerk/user.updated": ClerkWebhookData<UserJSON>
    "clerk/user.deleted": ClerkWebhookData<DeletedObjectJSON>
}

export const inngest = new Inngest({ id: "job-board-spd",schemas: new EventSchemas().fromRecord<Events>(), eventKey: process.env.INNGEST_EVENT_KEY});

