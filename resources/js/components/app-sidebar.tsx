import { Link } from '@inertiajs/react';
import {
    BookOpen,
    LayoutGrid,
    Map,
    CalendarDays,
    ClipboardCheck,
    ChartNoAxesCombined,
    FolderKanban,
    Sparkles,
    Settings,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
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
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'My Roadmap', href: '/roadmap', icon: Map },
    { title: 'Lessons', href: '/lessons', icon: BookOpen },
    { title: 'Study Planner', href: '/study-planner', icon: CalendarDays },
    { title: 'Assessments', href: '/assessments', icon: ClipboardCheck },
    { title: 'Skills', href: '/skills', icon: ChartNoAxesCombined },
    { title: 'Projects', href: '/projects', icon: FolderKanban },
    { title: 'AI Mentor', href: '/ai-mentor', icon: Sparkles },
    { title: 'Settings', href: '/settings/profile', icon: Settings },
];

const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
