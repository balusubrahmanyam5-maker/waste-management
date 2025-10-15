
'use client'

import React from 'react';
import { usePathname } from 'next/navigation';
import { DashboardShell } from '@/components/dashboard-shell';
import { Award, FileText, LayoutDashboard, Trash2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    {
      href: '/citizen/dashboard',
      label: t('dashboard.nav.dashboard'),
      icon: <LayoutDashboard className="h-4 w-4" />,
      active: pathname === '/citizen/dashboard',
    },
    {
      href: '/citizen/report-waste',
      label: t('dashboard.nav.reportWaste'),
      icon: <Trash2 className="h-4 w-4" />,
      active: pathname === '/citizen/report-waste',
    },
    {
      href: '/citizen/my-reports',
      label: t('dashboard.nav.myReports'),
      icon: <FileText className="h-4 w-4" />,
      active: pathname === '/citizen/my-reports',
    },
    {
      href: '/citizen/profile',
      label: t('dashboard.nav.profileAndRewards'),
      icon: <Award className="h-4 w-4" />,
      active: pathname === '/citizen/profile',
    },
  ];

  return (
    <DashboardShell navItems={navItems} userName="Jane Doe" userRole={t('roles.citizen')}>
      {children}
    </DashboardShell>
  );
}
