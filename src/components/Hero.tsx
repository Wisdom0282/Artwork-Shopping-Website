import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Page = 'home' | 'explore' | 'inspirations';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-20">
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl tracking-tight">
                Elevate Your Creative Workspace
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Discover curated artwork, premium frames, and interior design essentials crafted for creative professionals.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-black hover:bg-gray-800"
                onClick={() => {
                  onNavigate('explore');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Shop Collection
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => {
                  onNavigate('inspirations');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                View Inspiration
              </Button>
            </div>
          </div>
          
          <div className="relative h-[400px] lg:h-[500px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1519217651866-847339e674d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjIwMTAxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Creative workspace"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
