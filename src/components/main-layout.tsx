"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Home,
  MessagesSquare,
  Tractor,
  Users,
  Menu,
  Mail,
  Grape,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { href: '/articles', label: 'Educational Content', icon: <BookOpen className="w-5 h-5" /> },
  { href: '/ask-an-expert', label: 'Expert Q&A', icon: <MessagesSquare className="w-5 h-5" /> },
  { href: '/initiatives', label: 'Farming Initiatives', icon: <Tractor className="w-5 h-5" /> },
  { href: '/connections', label: 'Sector Connections', icon: <Users className="w-5 h-5" /> },
  { href: '/forum', label: 'Community Forum', icon: <Grape className="w-5 h-5" /> },
  { href: '/contact', label: 'Contact Us', icon: <Mail className="w-5 h-5" /> },
];

const footerLinks = {
  quickLinks: [
    { href: '/', label: 'Home'},
    { href: '/articles', label: 'Educational Content'},
    { href: '/ask-an-expert', label: 'Expert Q&A'},
    { href: '/initiatives', label: 'Farming Initiatives'},
    { href: '/connections', label: 'Sector Connections'},
    { href: '/forum', label: 'Community Forum'},
  ],
  legal: [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'About Us' },
  ]
};

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLoggedIn = false; // Update later when you add auth

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-lg">
        <div className="container flex h-20 items-center">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="w-9 h-9" />
            <span className="text-2xl font-headline font-bold text-foreground">
              AgriConnect
            </span>
          </Link>
          
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md',
                  pathname === item.href
                    ? 'text-primary'
                    : 'text-muted-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-2 ml-auto">
            {/* Desktop login/signup */}
            {!isLoggedIn && (
              <div className='hidden md:flex gap-2'>
                <Link href="/login">
                  <Button variant="ghost">Login</Button>
                </Link>

                <Link href="/register">
                  <Button>Sign Up</Button>
                </Link>
              </div>
            )}

            {/* Profile menu (for future auth) */}
            {isLoggedIn && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className='h-10 w-10 cursor-pointer border-2 border-transparent hover:border-primary transition-colors'>
                    <AvatarImage src='https://picsum.photos/seed/user-avatar/100/100' alt='User' />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent side="left">
                <div className="border-b pb-4 mb-4">
                  <Link href="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
                    <Logo className="w-9 h-9" />
                    <span className="text-2xl font-headline font-bold text-foreground">
                      AgriConnect
                    </span>
                  </Link>
                </div>

                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 text-lg font-medium transition-colors hover:text-primary p-2 rounded-md',
                        pathname === item.href ? 'text-primary bg-muted' : 'text-muted-foreground'
                      )}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </nav>

                {/* Mobile login / signup */}
                {!isLoggedIn && (
                  <div className='flex flex-col gap-2 mt-6 border-t pt-4'>
                    <Link href="/login">
                      <Button variant="outline" className='w-full'>Login</Button>
                    </Link>

                    <Link href="/register">
                      <Button className='w-full'>Sign Up</Button>
                    </Link>
                  </div>
                )}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <div className='container max-w-screen-2xl mx-auto py-12 md:py-16'>{children}</div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className='col-span-1'>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Logo className="w-9 h-9" />
              <span className="text-xl font-headline font-bold text-foreground">
                AgriConnect
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering farmers through knowledge and connections.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-headline font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:mannataraknath450@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  mannataraknath450@gmail.com
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                Response time: Within 24 hours
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-headline font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map(link => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container border-t py-6">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} AgriConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
