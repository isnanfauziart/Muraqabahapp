'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  useEffect(() => {
    if (!isLandingPage) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLandingPage]);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-700 ease-out ${
      scrolled || !isLandingPage ? 'bg-[#FAFAF8]/70 backdrop-blur-xl border-b border-border/50 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto flex items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-serif text-2xl md:text-3xl font-bold text-text-primary tracking-tight">Muraqabah</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/about" className="text-text-muted hover:text-text-primary transition-colors hidden md:block">
            Tentang
          </Link>
          <Link href="/pricing" className="text-text-muted hover:text-text-primary transition-colors hidden md:block">
            Pricing
          </Link>
          <div className="hidden md:block h-4 w-px bg-border/50" />
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" className="text-text-primary hover:bg-black/5 rounded-full px-5">Masuk</Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-accent-sage text-white hover:bg-accent-sage/90 rounded-full px-7 shadow-sm transition-transform hover:scale-[1.02]">
              Mulai Jurnal
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
