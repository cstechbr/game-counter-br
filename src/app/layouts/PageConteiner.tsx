
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Home } from 'lucide-react';
import { LanguageSelector } from '@/components/language-selector';

interface PageContainerProps {
  children: React.ReactNode;
  title?: string;
  showHomeButton?: boolean;
  showLanguageSelector?: boolean;
}

export function PageContainer({ 
  children, 
  title, 
  showHomeButton = true,
  showLanguageSelector = true 
}: PageContainerProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary pb-8">
      <header className="bg-background/90 backdrop-blur-sm border-b border-border/40 sticky top-0 z-10">
        <div className="container mx-auto py-3 px-4 flex items-center justify-between">
          {showHomeButton ? (
            <Button asChild variant="ghost" size="sm">
              <Link to="/" className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                <span className="hidden sm:inline">GameCounter BR</span>
              </Link>
            </Button>
          ) : <div></div>}
          
          {title && (
            <h1 className="text-xl font-bold">{title}</h1>
          )}
          
          {showLanguageSelector && (
            <div>
              <LanguageSelector />
            </div>
          )}
        </div>
      </header>
      
      <div className="container mx-auto px-4 pt-6">
        {children}
      </div>
    </div>
  );
}
