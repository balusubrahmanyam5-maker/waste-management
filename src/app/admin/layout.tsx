
'use client'

import React from 'react';
import { usePathname } from 'next/navigation';
import { DashboardShell } from '@/components/dashboard-shell';
import { BarChart, LayoutDashboard, Map, Trash2, Users } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/admin/dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-4 w-4" />,
      active: pathname === '/admin/dashboard',
    },
    {
      href: '/admin/waste-management',
      label: 'Waste Management',
      icon: <Trash2 className="h-4 w-4" />,
      active: pathname === '/admin/waste-management',
    },
    {
      href: '/admin/analytics',
      label: 'AI-Powered Waste Analytics',
      icon: <BarChart className="h-4 w-4" />,
      active: pathname === '/admin/analytics',
    },
    {
      href: '/admin/worker-performance',
      label: 'Worker Performance',
      icon: <Users className="h-4 w-4" />,
      active: pathname === '/admin/worker-performance',
    },
    {
      href: '/admin/map-view',
      label: 'Map View',
      icon: <Map className="h-4 w-4" />,
      active: pathname === '/admin/map-view',
    },
  ];

  return (
    <DashboardShell navItems={navItems} userName="Admin User" userRole="Administrator">
      {children}
    </DashboardShell>
  );
}
