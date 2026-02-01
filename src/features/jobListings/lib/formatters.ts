import { WageInterval } from "@/drizzle/schema";

export function formatWageInterval(interval: WageInterval){
    switch(interval){
        case "hourly": return "Hour"
        case "yearly": return "Year"
        default: throw new Error(`Invalid Wage interval: ${interval satisfies never}`)
    }
}