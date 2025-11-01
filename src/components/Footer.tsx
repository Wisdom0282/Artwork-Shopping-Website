import { Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Artwork</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Frames</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Interior Design</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">New Arrivals</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Help</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Shipping</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Returns</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Press</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Sustainability</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Newsletter</h4>
            <p className="text-sm text-gray-600 mb-4">Get updates on new products and exclusive offers.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              />
              <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 text-sm whitespace-nowrap">
                Sign Up
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
              <span>C</span>
            </div>
            <span className="tracking-tight">CreativeSpace</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
          
          <p className="text-sm text-gray-600">© 2025 CreativeSpace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
