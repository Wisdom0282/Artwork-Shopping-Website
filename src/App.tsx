import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { ProductCard, Product } from './components/ProductCard';
import { Cart, CartItem } from './components/Cart';
import { Checkout } from './components/Checkout';
import { ExplorePage } from './components/ExplorePage';
import { InspirationsPage } from './components/InspirationsPage';
import { Footer } from './components/Footer';
import { ToasterProvider } from './components/ToasterProvider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { toast } from 'sonner@2.0.3';

type Page = 'home' | 'explore' | 'inspirations';

const products: Product[] = [
  {
    id: '1',
    name: 'Abstract Harmony',
    price: 48500,
    category: 'Artwork',
    image: 'https://images.unsplash.com/photo-1699465301322-362016624dd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHdhbGwlMjBhcnR8ZW58MXx8fHwxNzYxOTEwNDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: '2',
    name: 'Minimalist Lines',
    price: 38900,
    category: 'Artwork',
    image: 'https://images.unsplash.com/photo-1630587628070-7293c227808f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcG9zdGVyfGVufDF8fHx8MTc2MTk5NzE5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: '3',
    name: 'Oak Wood Frame',
    price: 22500,
    category: 'Frames',
    image: 'https://images.unsplash.com/photo-1634252701103-fca57c571a9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBwaWN0dXJlJTIwZnJhbWV8ZW58MXx8fHwxNzYyMDIwMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: '4',
    name: 'Modern Desk Lamp',
    price: 35000,
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZXNrJTIwbGFtcHxlbnwxfHx8fDE3NjE5OTkxMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: '5',
    name: 'Geometric Dreams',
    price: 52000,
    category: 'Artwork',
    image: 'https://images.unsplash.com/photo-1669975654023-ab2ca92bf98d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhcnQlMjBwcmludHxlbnwxfHx8fDE3NjIwMjAzODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: '6',
    name: 'Gold Metal Frame',
    price: 28000,
    category: 'Frames',
    image: 'https://images.unsplash.com/photo-1560828343-a0b3d8864d1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcGljdHVyZSUyMGZyYW1lfGVufDF8fHx8MTc2MjAyMDM4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: '7',
    name: 'Ceramic Planter Set',
    price: 18500,
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1666068467131-2c8a03ca84cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBwbGFudCUyMGRlY29yfGVufDF8fHx8MTc2MjAyMDM4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: '8',
    name: 'Floating Shelf System',
    price: 42000,
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1753103337633-20133e6f80f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaGVsZnxlbnwxfHx8fDE3NjIwMjAzODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: '9',
    name: 'Botanical Study',
    price: 36500,
    category: 'Artwork',
    image: 'https://images.unsplash.com/photo-1579167728798-a1cf3d595960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBwcmludHxlbnwxfHx8fDE3NjIwMjAzODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        toast.success(`Added another ${product.name} to cart`);
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`${product.name} added to cart`);
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <ToasterProvider />
      <div className="min-h-screen bg-white">
        <Header 
          cartItemCount={cartItemCount} 
          onCartClick={() => setIsCartOpen(true)}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />
      
      <main>
        {currentPage === 'home' && (
          <>
            <Hero onNavigate={setCurrentPage} />
            
            <CategorySection />
            
            <section className="py-16 lg:py-24 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h2 className="text-3xl lg:text-4xl tracking-tight mb-2">Featured Products</h2>
                    <p className="text-gray-600">Handpicked items for creative professionals</p>
                  </div>
                  
                  <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="Artwork">Artwork</TabsTrigger>
                      <TabsTrigger value="Frames">Frames</TabsTrigger>
                      <TabsTrigger value="Interior Design">Interior</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            </section>
            
            <section className="py-16 lg:py-24 bg-gray-50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl lg:text-4xl tracking-tight mb-4">
                  Join Our Creative Community
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                  Get exclusive access to new collections, workspace inspiration, and special offers for creative professionals.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm"
                  />
                  <button className="h-12 px-8 bg-black text-white rounded-md hover:bg-gray-800 whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'explore' && (
          <ExplorePage products={products} onAddToCart={handleAddToCart} />
        )}

        {currentPage === 'inspirations' && (
          <InspirationsPage />
        )}
      </main>
      
      <Footer />
      
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderComplete={handleOrderComplete}
      />
      </div>
    </>
  );
}
