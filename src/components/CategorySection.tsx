import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

interface Category {
  name: string;
  image: string;
  description: string;
}

const categories: Category[] = [
  {
    name: 'Artwork',
    image: 'https://images.unsplash.com/photo-1699465301322-362016624dd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHdhbGwlMjBhcnR8ZW58MXx8fHwxNzYxOTEwNDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Curated prints & originals',
  },
  {
    name: 'Frames',
    image: 'https://images.unsplash.com/photo-1559719958-9589af4d18e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGZyYW1lJTIwd2FsbHxlbnwxfHx8fDE3NjIwMjAzODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Premium quality frames',
  },
  {
    name: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1666068467131-2c8a03ca84cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBwbGFudCUyMGRlY29yfGVufDF8fHx8MTc2MjAyMDM4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Workspace essentials',
  },
];

export function CategorySection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl lg:text-4xl tracking-tight mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600">Find everything you need to transform your creative space</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="group relative overflow-hidden rounded-lg">
              <div className="aspect-[4/5] relative">
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="text-2xl mb-2">{category.name}</h3>
                  <p className="text-sm text-white/90 mb-4">{category.description}</p>
                  <Button variant="secondary" size="sm">
                    Explore
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
