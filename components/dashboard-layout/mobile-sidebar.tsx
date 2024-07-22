'use client';
import { DashboardNav } from '@/components/dashboard-nav';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

import { Database, LogOut, MenuIcon, Share } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

// import { Playlist } from "../data/playlists";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  // playlists: Playlist[];
}

const navItems: any = [
  {
    title: 'Schemas',
    href: '/dashboard',
    icon: 'dashboard',
    label: 'Dashboard',
    LucideIcon: <Database height={16} />
  },

  {
    title: 'Shared schemas',
    href: '/dashboard/shared-schemas',
    icon: 'employee',
    label: 'Shared schemas',
    LucideIcon: <Share height={16} />
  },

  {
    title: 'Logout',
    href: '/',
    icon: 'login',
    label: 'logout',
    LucideIcon: <LogOut height={16} />
  }
];

export function MobileSidebar({ className }: SidebarProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <MenuIcon />
        </SheetTrigger>
        <SheetContent side="left" className="!px-0">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <Link href="/">
                <span className="mb-2 px-4 text-lg font-semibold tracking-tight">Tabioo</span>
              </Link>
              <div className="space-y-1">
                <DashboardNav items={navItems} isMobileNav={true} setOpen={setOpen} />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
