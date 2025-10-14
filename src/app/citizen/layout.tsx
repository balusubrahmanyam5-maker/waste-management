'use client'

import React from 'react';
import { usePathname } from 'next/navigation';
import { DashboardShell } from '@/components/dashboard-shell';
import { Award, FileText, LayoutDashboard, Trash2 } from 'lucide-react';

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/citizen/dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-4 w-4" />,
      active: pathname === '/citizen/dashboard',
    },
    {
      href: '/citizen/report-waste',
      label: 'Report Waste',
      icon: <Trash2 className="h-4 w-4" />,
      active: pathname === '/citizen/report-waste',
    },
    {
      href: '/citizen/my-reports',
      label: 'My Reports',
      icon: <FileText className="h-4 w-4" />,
      active: pathname === '/citizen/my-reports',
    },
    {
      href: '/citizen/profile',
      label: 'Profile & Rewards',
      icon: <Award className="h-4 w-4" />,
      active: pathname === '/citizen/profile',
    },
  ];

  return (
    <DashboardShell navItems={navItems} userName="Jane Doe" userRole="Citizen">
      {children}
    </DashboardShell>
  );
}
