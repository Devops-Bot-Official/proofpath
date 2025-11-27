import { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-border/50 py-4 text-center text-xs text-muted-foreground">
        Demo only – no real Bitcoin used.
      </footer>
    </div>
  );
};
