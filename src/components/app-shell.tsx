
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Briefcase,
  FileText,
  GraduationCap,
  Home,
  MessageSquare,
  School,
  Menu,
  LogOut,
  User,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';

const navItems = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/scholarships', label: 'Scholarships', icon: GraduationCap },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/chatbot', label: 'Lynx', icon: MessageSquare },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render the AppShell on the login or signup page
  if (pathname === '/' || pathname === '/signup') {
    return <main className="flex-1 p-4 sm:p-6">{children}</main>;
  }

  const handleLogout = () => {
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    router.push('/');
  };

  const handleMobileLogout = () => {
    setIsMobileMenuOpen(false);
    handleLogout();
  };

  if (!isMounted) {
    return null; 
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/home" className="flex items-center gap-2">
            <School className="size-7" />
            <span className="font-headline text-xl font-semibold">
              Unlock Pathways
            </span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary-foreground/80',
                    pathname.startsWith(item.href) && item.href !== '/home' || pathname === item.href
                      ? 'text-primary-foreground'
                      : 'text-primary-foreground/60'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
               <Link href="/profile" className="flex items-center gap-2">
                <Avatar className="size-8">
                  <AvatarFallback>
                    <User className="size-5" />
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">User</span>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="mr-2" /> Log Out
              </Button>
            </div>
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-primary text-primary-foreground flex flex-col">
              <nav className="grid gap-6 text-lg font-medium pt-8">
                <Link href="/home" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <School className="size-7" />
                  <span className="font-headline text-xl font-semibold">
                    Unlock Pathways
                  </span>
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-4 rounded-lg px-3 py-2 transition-colors hover:text-primary-foreground/80',
                      pathname.startsWith(item.href) && item.href !== '/home' || pathname === item.href ? 'text-primary-foreground bg-primary-foreground/10' : 'text-primary-foreground/60'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-4">
                <Separator className="bg-primary-foreground/20" />
                <Link href="/profile" className="flex items-center gap-3 px-3" onClick={() => setIsMobileMenuOpen(false)}>
                   <Avatar className="size-9">
                    <AvatarFallback>
                      <User className="size-5" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">User</span>
                </Link>
                <div
                  onClick={handleMobileLogout}
                  className={cn(
                    'flex items-center gap-4 rounded-lg px-3 py-2 transition-colors hover:text-primary-foreground/80 cursor-pointer',
                    'text-primary-foreground/60'
                  )}
                >
                  <LogOut className="h-5 w-5" />
                  Log Out
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
