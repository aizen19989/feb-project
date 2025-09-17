"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Home,
  MessagesSquare,
  Tractor,
  Users,
  Wheat,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';

const navItems = [
  { href: '/', label: 'Home', icon: <Home /> },
  { href: '/articles', label: 'Educational Content', icon: <BookOpen /> },
  { href: '/ask-an-expert', label: 'Expert Q&A', icon: <MessagesSquare /> },
  { href: '/initiatives', label: 'Farming Initiatives', icon: <Tractor /> },
  { href: '/connections', label: 'Sector Connections', icon: <Users /> },
  { href: '/forum', label: 'Community Forum', icon: <Wheat /> },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar variant="inset" collapsible="icon">
          <SidebarHeader>
            <div className="flex items-center gap-3 p-2">
              <Logo className="w-8 h-8" />
              <h1 className="text-xl font-headline font-semibold text-foreground">
                AgriConnect
              </h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={{
                        children: item.label,
                      }}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Separator className="my-2" />
             <div className="flex items-center gap-3 p-2">
                <Avatar className='h-10 w-10'>
                    <AvatarImage src='https://picsum.photos/seed/user/100/100' alt='User' />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className='overflow-hidden'>
                    <p className='font-semibold truncate'>Guest User</p>
                    <p className='text-xs text-muted-foreground truncate'>guest@example.com</p>
                </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:h-20 md:px-8">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
              <h2 className="text-2xl font-headline font-semibold text-foreground">
                {navItems.find((item) => item.href === pathname)?.label ?? 'Dashboard'}
              </h2>
            </div>
            <Button variant="outline">Get Started</Button>
          </header>
          <main className="flex-1 p-4 md:p-8 lg:p-12"><div className='max-w-7xl mx-auto'>{children}</div></main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
