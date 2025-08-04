import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Link, useLocation } from "react-router-dom"
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Calendar, 
  CreditCard, 
  Settings,
  Scale,
  BarChart3,
  LogOut,
  User
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    url: "/",
  },
  {
    title: "Clientes",
    icon: Users,
    url: "/clientes",
  },
  {
    title: "Processos",
    icon: FileText,
    url: "/processos",
  },
  {
    title: "Prazos & Audiências", 
    icon: Calendar,
    url: "/prazos",
  },
  {
    title: "Financeiro",
    icon: CreditCard,
    url: "/financeiro",
  },
  {
    title: "Relatórios",
    icon: BarChart3,
    url: "/relatorios",
  },
]

export function AppSidebar() {
  const location = useLocation()
  
  // Mock user data - will come from multi-tenant lawyers table
  const userData = {
    name: "Dr. João Silva",
    oab: "SP 123.456"
  }
  
  return (
    <Sidebar className="fixed left-0 top-0 h-screen">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-4">
          <Scale className="h-6 w-6 text-sidebar-primary" />
          <h1 className="text-lg font-semibold text-sidebar-primary">LPMS</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <User className="h-4 w-4 text-sidebar-foreground flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{userData.name}</p>
              <p className="text-xs text-sidebar-foreground/70 truncate">{userData.oab}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 flex-shrink-0">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/configuracoes">
                <Settings className="h-4 w-4" />
              </Link>
            </Button>
            
            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}