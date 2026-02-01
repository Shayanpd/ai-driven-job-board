import { ReactNode, Suspense } from "react";
import { SignedIn, SignedOut } from "@/services/clerk/components/SignInStatus";
import { AppSidebarClient } from "@/components/sidebar/_AppSidebarClient";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "../ui/sidebar";

export function AppSideBar({
    children,
    content, 
    footerButton,
}: {
    children: ReactNode
    content: ReactNode
    footerButton: ReactNode
}){
    return (
    <SidebarProvider className="overflow-y-hidden"> 
    <AppSidebarClient>
      <Sidebar collapsible="icon" className="overflow-hidden">
        <SidebarHeader className="flex-row">
          <SidebarTrigger />
          <span className="text-xl text-nowrap">SPD Jobs</span>
        </SidebarHeader>
        <SidebarContent>{content}</SidebarContent>
        <SignedIn>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              {footerButton}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        </SignedIn>
      </Sidebar>
      <main className="flex-1">{children}</main>
    </AppSidebarClient>
  </SidebarProvider>
    )
}