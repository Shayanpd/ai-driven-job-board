import { AppSideBar } from "@/components/sidebar/AppSidebar"
import { SidebarNavMenuGroup } from "@/components/sidebar/SidebarNavMenuGroup"
import { SidebarUserButton } from "@/features/users/components/SideBarUserButton"
import { BrainCircuitIcon, ClipboardListIcon, LayoutDashboard, LogInIcon } from "lucide-react"
import {ReactNode} from "react"
 
export default function JobSeekerLayout({children}: {children: ReactNode}){
  return (
  <AppSideBar content={
    <SidebarNavMenuGroup className="mt-auto" items={[
        {href: "/", icon: <ClipboardListIcon />, label: "Job Board" },
        {href: "/ai-search", icon: <BrainCircuitIcon />, label: "AI Search" },
        {href: "/employer", icon: <LayoutDashboard />, label: "Employer Dashboard", authStatus: "signedIn" },
        {href: "/sign-in", icon: <LogInIcon />, label: "Sign In", authStatus: "signedOut" },
    ]}></SidebarNavMenuGroup>
    } 
    footerButton={<SidebarUserButton />}
    > 
    {children}
  </AppSideBar>
  )
}