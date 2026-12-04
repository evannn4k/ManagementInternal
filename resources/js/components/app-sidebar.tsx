import { Link, router, usePage } from "@inertiajs/react";
import {
    BookOpen,
    ClipboardCheck,
    FolderGit2,
    FolderOpen,
    LayoutGrid,
    UsersRound,
    ShieldCheck,
    Settings,
    Activity,
    FileText,
    X,
} from "lucide-react";
import AppLogo from "@/components/app-logo";
import { NavFooter } from "@/components/nav-footer";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import type { NavItem } from "@/types";
import { index as userIndex } from "@/routes/user";
import { index as roleIndex } from "@/routes/role";
import { index as projectIndex } from "@/routes/project";
import { index as taskIndex } from "@/routes/task";
import { index as activityIndex } from "@/routes/activity";
import { index as documentIndex } from "@/routes/document";
import ConnectTelegram from "@/actions/App/Http/Controllers/Telegram/ConnectTelegramController";
import {
    Alert,
    AlertAction,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert";
import { FaTelegramPlane } from "react-icons/fa";
import { Button } from "./ui/button";
import { useState } from "react";

const navigationNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Proyek",
        href: projectIndex(),
        icon: FolderOpen,
        permission: ["project.view.all", "project.view.all"],
    },
    {
        title: "Tugas",
        href: taskIndex(),
        icon: ClipboardCheck,
        permission: ["task.view.own", "task.view.all"],
    },
    {
        title: "Dokumen",
        href: documentIndex(),
        icon: FileText,
        permission: ["document.view.own", "document.view.all"],
    },
];

const administrationNavItems: NavItem[] = [
    {
        title: "User Manajemen",
        href: userIndex(),
        icon: UsersRound,
        permission: "user.view",
    },
    {
        title: "Peran & Perizinan",
        href: roleIndex(),
        icon: ShieldCheck,
        permission: "role.manage",
    },
    {
        title: "Aktivitas",
        href: activityIndex(),
        icon: Activity,
        permission: "activity.view",
    },
    {
        title: "Setelan",
        href: "/settings/profile",
        icon: Settings,
    },
];

const handleTelegramConnect = () => {
    router.post(ConnectTelegram().url);
};

export function AppSidebar() {
    const { auth } = usePage().props;

    const [isEnableAlert, setIsEnableAlert] = useState<boolean>(
        Boolean(!auth.user.telegram_chat_id) ?? true,
    );
    return (
        <Sidebar collapsible="icon">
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
                <NavMain label="Navigation" items={navigationNavItems} />
                <NavMain
                    label="Administration"
                    items={administrationNavItems}
                />
            </SidebarContent>

            <SidebarFooter>
                {isEnableAlert && (
                    <Alert
                        className="cursor-pointer"
                        onClick={handleTelegramConnect}
                    >
                        <FaTelegramPlane className="!text-blue-700" />
                        <AlertTitle>Notifikasi Telegram</AlertTitle>
                        <AlertDescription className="text-xs">
                            Dapatkan notifikasi Telegram saat Anda menerima
                            tugas atau proyek baru.
                        </AlertDescription>
                        <AlertAction>
                            <Button
                                size="icon-xs"
                                variant="ghost"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsEnableAlert(false);
                                }}
                            >
                                <X />
                            </Button>
                        </AlertAction>
                    </Alert>
                )}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
