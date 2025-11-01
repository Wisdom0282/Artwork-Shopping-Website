import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

type Page = 'home' | 'explore' | 'inspirations';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ cartItemCount, onCartClick, currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => handleNavigate('home')} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
                <span>C</span>
              </div>
              <span className="tracking-tight">CreativeSpace</span>
            </button>
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => handleNavigate('home')}
                className={`text-sm transition-colors ${
                  currentPage === 'home' ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigate('explore')}
                className={`text-sm transition-colors ${
                  currentPage === 'explore' ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
              >
                Shop
              </button>
              <button 
                onClick={() => handleNavigate('inspirations')}
                className={`text-sm transition-colors ${
                  currentPage === 'inspirations' ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
              >
                Inspirations
              </button>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white text-xs">
                  {cartItemCount}
                </span>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <button 
                onClick={() => handleNavigate('home')}
                className={`text-left text-sm transition-colors ${
                  currentPage === 'home' ? 'text-black' : 'text-gray-600'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigate('explore')}
                className={`text-left text-sm transition-colors ${
                  currentPage === 'explore' ? 'text-black' : 'text-gray-600'
                }`}
              >
                Shop
              </button>
              <button 
                onClick={() => handleNavigate('inspirations')}
                className={`text-left text-sm transition-colors ${
                  currentPage === 'inspirations' ? 'text-black' : 'text-gray-600'
                }`}
              >
                Inspirations
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
