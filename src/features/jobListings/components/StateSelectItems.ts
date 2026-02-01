import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {states} from "@/data/states.json"

export function StateSelectItems() {
    return Object.entries(states).map(([abbreviation, name]) => (
        <SelectItem key={abbreviation} value={abbreviation}>{name}
        </SelectItem>
    ))
}