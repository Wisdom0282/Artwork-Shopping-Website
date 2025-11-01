import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Share2, Bookmark } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Inspiration {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  likes: number;
}

const inspirations: Inspiration[] = [
  {
    id: '1',
    title: 'Modern Minimalist Office',
    description: 'Clean lines and neutral tones create a focused workspace',
    image: 'https://images.unsplash.com/photo-1745910020846-3d4d0088d24d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwaG9tZSUyMG9mZmljZXxlbnwxfHx8fDE3NjIwMjA5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Minimalist',
    likes: 342
  },
  {
    id: '2',
    title: 'Gallery Wall Excellence',
    description: 'Curated artwork creates visual impact and personality',
    image: 'https://images.unsplash.com/photo-1758366278768-0afef0775383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWxsZXJ5JTIwd2FsbCUyMGluc3BpcmF0aW9ufGVufDF8fHx8MTc2MjAyMDk5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Gallery Wall',
    likes: 589
  },
  {
    id: '3',
    title: 'Scandinavian Workspace',
    description: 'Light wood and simple design for a calm environment',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYyMDEwNzA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Scandinavian',
    likes: 421
  },
  {
    id: '4',
    title: 'Creative Studio Setup',
    description: 'Organized chaos that sparks creativity and innovation',
    image: 'https://images.unsplash.com/photo-1738676524296-364cf18900a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRpbyUyMHNldHVwfGVufDF8fHx8MTc2MjAxNzIyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Creative',
    likes: 678
  },
  {
    id: '5',
    title: 'Contemporary Office Decor',
    description: 'Bold accents meet functional design',
    image: 'https://images.unsplash.com/photo-1761818645928-47e5dad8ec76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZWNvcnxlbnwxfHx8fDE3NjIwMjA5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Contemporary',
    likes: 512
  },
  {
    id: '6',
    title: 'Elegant Interior Design',
    description: 'Sophisticated styling for professional spaces',
    image: 'https://images.unsplash.com/photo-1622020886177-239ee6e69b39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMGluc3BpcmF0aW9ufGVufDF8fHx8MTc2MjAyMDk5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Elegant',
    likes: 445
  }
];

export function InspirationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const [savedItems, setSavedItems] = useState<Set<string>>(new Set());

  const categories = ['all', ...Array.from(new Set(inspirations.map(i => i.category)))];

  const filteredInspirations = selectedCategory === 'all'
    ? inspirations
    : inspirations.filter(i => i.category === selectedCategory);

  const toggleLike = (id: string) => {
    setLikedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const toggleSave = (id: string) => {
    setSavedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl lg:text-5xl tracking-tight mb-4">Workspace Inspirations</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover beautifully designed creative spaces to inspire your next workspace transformation
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category} className="capitalize">
                  {category === 'all' ? 'All Inspirations' : category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInspirations.map((inspiration, index) => (
            <div
              key={inspiration.id}
              className={`group relative overflow-hidden rounded-lg ${
                index % 7 === 0 || index % 7 === 4 ? 'md:row-span-2' : ''
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={inspiration.image}
                  alt={inspiration.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    {/* Top Actions */}
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => toggleSave(inspiration.id)}
                        className="h-10 w-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Bookmark
                          className={`h-5 w-5 ${
                            savedItems.has(inspiration.id)
                              ? 'fill-black text-black'
                              : 'text-gray-700'
                          }`}
                        />
                      </button>
                      <button className="h-10 w-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors">
                        <Share2 className="h-5 w-5 text-gray-700" />
                      </button>
                    </div>

                    {/* Bottom Info */}
                    <div className="text-white">
                      <h3 className="text-xl mb-2">{inspiration.title}</h3>
                      <p className="text-sm text-white/90 mb-4">{inspiration.description}</p>
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => toggleLike(inspiration.id)}
                          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                        >
                          <Heart
                            className={`h-5 w-5 ${
                              likedItems.has(inspiration.id)
                                ? 'fill-red-500 text-red-500'
                                : 'text-white'
                            }`}
                          />
                          <span className="text-sm">
                            {inspiration.likes + (likedItems.has(inspiration.id) ? 1 : 0)}
                          </span>
                        </button>
                        <span className="text-xs px-3 py-1 bg-white/20 backdrop-blur rounded-full">
                          {inspiration.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center p-12 bg-gray-50 rounded-lg">
          <h2 className="text-3xl mb-4">Need Help Planning Your Space?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our design consultants can help you create the perfect creative workspace tailored to your needs
          </p>
          <Button size="lg" className="bg-black hover:bg-gray-800">
            Book a Consultation
          </Button>
        </div>
      </div>
    </div>
  );
}
