
'use client'

import React from 'react';
import { usePathname } from 'next/navigation';
import { DashboardShell } from '@/components/dashboard-shell';
import { BarChart, LayoutDashboard, Map, Trash2, Users } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    {
      href: '/admin/dashboard',
      label: t('dashboard.nav.dashboard'),
      icon: <LayoutDashboard className="h-4 w-4" />,
      active: pathname === '/admin/dashboard',
    },
    {
      href: '/admin/waste-management',
      label: t('dashboard.nav.wasteManagement'),
      icon: <Trash2 className="h-4 w-4" />,
      active: pathname === '/admin/waste-management',
    },
    {
      href: '/admin/analytics',
      label: t('dashboard.nav.analytics'),
      icon: <BarChart className="h-4 w-4" />,
      active: pathname === '/admin/analytics',
    },
    {
      href: '/admin/worker-performance',
      label: t('dashboard.nav.workerPerformance'),
      icon: <Users className="h-4 w-4" />,
      active: pathname === '/admin/worker-performance',
    },
    {
      href: '/admin/map-view',
      label: t('dashboard.nav.mapView'),
      icon: <Map className="h-4 w-4" />,
      active: pathname === '/admin/map-view',
    },
  ];

  return (
    <DashboardShell navItems={navItems} userName="Admin User" userRole={t('roles.administrator')}>
      {children}
    </DashboardShell>
  );
}
