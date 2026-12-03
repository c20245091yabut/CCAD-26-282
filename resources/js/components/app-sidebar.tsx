import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import {
    LayoutDashboard,
    Package,
    Boxes,
    Truck,
    Warehouse,
    ClipboardCheck,
    ShieldCheck,
} from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Ingredients',
        url: '/ingredients',
        icon: Package,
    },
    {
        title: 'Inventory Batches',
        url: '/inventory-batches',
        icon: Boxes,
    },
    {
        title: 'Suppliers',
        url: '/suppliers',
        icon: Truck,
    },
    {
        title: 'Warehouses',
        url: '/warehouses',
        icon: Warehouse,
    },
    {
        title: 'Quality Inspections',
        url: '/quality-inspections',
        icon: ClipboardCheck,
    },
    {
        title: 'Inspectors',
        url: '/inspectors',
        icon: ShieldCheck,
    },
];

export function AppSidebar() {
    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="
                [--sidebar:#573923]
                [--sidebar-foreground:#f8f1e7]
                [--sidebar-primary:#dfbd81]
                [--sidebar-primary-foreground:#573923]
                [--sidebar-accent:#755238]
                [--sidebar-accent-foreground:#fff8ed]
                [--sidebar-border:#755238]
                [--sidebar-ring:#dfbd81]
            "
        >
            {/* SIDEBAR HEADER */}
            <SidebarHeader className="border-b border-[#755238] px-3 py-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="h-16 min-w-0 px-2 text-[#f8f1e7] hover:bg-[#755238] hover:text-white data-[state=open]:bg-[#755238]"
                        >
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* MAIN NAVIGATION */}
            <SidebarContent className="px-2 py-4">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            {/* SIDEBAR FOOTER */}
            <SidebarFooter className="border-t border-[#755238] p-3">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
