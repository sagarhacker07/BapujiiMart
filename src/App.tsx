import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PRODUCTS, 
  CATEGORIES, 
  ICONS, 
  Product 
} from './constants';

// --- Types ---
type Screen = 'home' | 'shop' | 'product-detail' | 'cart' | 'checkout' | 'admin-dashboard' | 'admin-orders';

interface CartItem extends Product {
  quantity: number;
}

const LazyImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
  <img {...props} loading="lazy" referrerPolicy="no-referrer" />
);

// --- Components ---

const Navbar = ({ 
  currentScreen, 
  setCurrentScreen, 
  cartCount 
}: { 
  currentScreen: Screen; 
  setCurrentScreen: (s: Screen) => void;
  cartCount: number;
}) => {
  const isCustomer = !currentScreen.startsWith('admin');

  if (!isCustomer) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-surface-container-high">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setCurrentScreen('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <ICONS.Leaf size={24} />
          </div>
          <span className="font-headline font-bold text-xl text-primary hidden sm:block">
            Bapu Ji Ka Super Bazar
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Market', 'Offers', 'About'].map((item) => (
            <button 
              key={item}
              onClick={() => {
                if (item === 'Home') setCurrentScreen('home');
                else if (item === 'Market') setCurrentScreen('shop');
              }}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                (item === 'Home' && currentScreen === 'home') || (item === 'Market' && currentScreen === 'shop')
                  ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <input 
              type="text" 
              placeholder="Search fresh produce..." 
              className="pl-10 pr-4 py-2 bg-surface-container-low rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
            />
            <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          </div>
          
          <button 
            className="p-2 hover:bg-surface-container-high rounded-full relative"
            onClick={() => setCurrentScreen('cart')}
          >
            <ICONS.ShoppingCart size={22} className="text-on-surface" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-secondary-fixed text-on-secondary-container text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="p-2 hover:bg-surface-container-high rounded-full"
            onClick={() => setCurrentScreen('admin-dashboard')}
          >
            <ICONS.User size={22} className="text-on-surface" />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ currentScreen }: { currentScreen: Screen }) => {
  if (currentScreen.startsWith('admin')) return null;

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary">
              <ICONS.Leaf size={24} />
            </div>
            <span className="font-headline font-bold text-xl">Bapu Ji Ka Super Bazar</span>
          </div>
          <p className="text-primary-container/80 text-sm leading-relaxed">
            Bringing the freshest organic produce from local farms directly to your kitchen. 
            Healthy living made simple and accessible.
          </p>
          <div className="flex gap-4">
            <ICONS.Facebook size={20} className="cursor-pointer hover:text-secondary-fixed transition-colors" />
            <ICONS.Instagram size={20} className="cursor-pointer hover:text-secondary-fixed transition-colors" />
            <ICONS.Twitter size={20} className="cursor-pointer hover:text-secondary-fixed transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-primary-container/70">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Farmers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Bulk Orders</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-primary-container/70">
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Newsletter</h4>
          <p className="text-sm text-primary-container/70 mb-4">Subscribe to get special offers and fresh updates.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-primary-dim border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-secondary-fixed outline-none"
            />
            <button className="bg-secondary-fixed text-on-secondary-container px-4 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-xs text-primary-container/50">
        © 2026 Bapu Ji Ka Super Bazar. All rights reserved. Designed for The Digital Greenhouse.
      </div>
    </footer>
  );
};

// --- Screens ---

const HomeScreen = ({ 
  onProductClick, 
  onShopClick 
}: { 
  onProductClick: (p: Product) => void;
  onShopClick: () => void;
}) => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden bg-primary-dim">
        <LazyImage 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1920" 
          alt="Fresh vegetables" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1 bg-secondary-fixed text-on-secondary-container rounded-full text-xs font-bold mb-6 tracking-wider uppercase">
              Fresh from the farm
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Organic Goodness <br />
              <span className="text-secondary-fixed">Delivered Daily.</span>
            </h1>
            <p className="text-lg text-primary-container/90 mb-10 leading-relaxed">
              Experience the true taste of nature with our handpicked selection of 
              100% organic fruits, vegetables, and dairy products.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onShopClick}
                className="px-8 py-4 bg-secondary-fixed text-on-secondary-container rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2"
              >
                Shop Now <ICONS.ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white py-12 border-b border-surface-container-high">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: ICONS.Truck, title: 'Free Delivery', desc: 'On orders over ₹500' },
            { icon: ICONS.ShieldCheck, title: '100% Organic', desc: 'Certified farm fresh' },
            { icon: ICONS.RotateCcw, title: 'Easy Returns', desc: 'No questions asked' },
            { icon: ICONS.Bell, title: 'Daily Deals', desc: 'Up to 40% off' }
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-container/30 rounded-2xl flex items-center justify-center text-primary">
                <feature.icon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm">{feature.title}</h4>
                <p className="text-xs text-on-surface-variant">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-primary mb-2">Shop by Category</h2>
              <p className="text-on-surface-variant">Explore our wide range of fresh categories</p>
            </div>
            <button 
              onClick={onShopClick}
              className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All <ICONS.ChevronRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CATEGORIES.map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                onClick={onShopClick}
                className="bg-white p-8 rounded-3xl shadow-ambient flex flex-col items-center text-center cursor-pointer group"
              >
                <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <cat.icon size={32} />
                </div>
                <h3 className="font-bold text-sm">{cat.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-primary mb-4">Today's Fresh Picks</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">
              Handpicked organic goodness arriving fresh from our partner farms this morning.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / App Promo */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-primary rounded-[40px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-fixed/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="relative z-10 flex-1">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Freshness at your <br />
                <span className="text-secondary-fixed">fingerprints.</span>
              </h2>
              <p className="text-primary-container/80 mb-10 text-lg">
                Download our mobile app for exclusive deals, personalized 
                recommendations, and lightning-fast delivery.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  App Store
                </button>
                <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  Google Play
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <LazyImage 
                src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=600" 
                alt="App preview" 
                className="rounded-3xl shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductCard = ({ product, onClick }: { product: Product; onClick: () => void; key?: React.Key }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl overflow-hidden shadow-ambient group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-64 overflow-hidden bg-surface">
        <LazyImage 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.tag && (
          <span className="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.tag}
          </span>
        )}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
          <ICONS.Plus size={20} />
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          <ICONS.Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold">{product.rating}</span>
          <span className="text-xs text-on-surface-variant">({product.reviews})</span>
        </div>
        <h3 className="font-headline font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="text-xs text-on-surface-variant mb-4">{product.unit}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-primary">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-on-surface-variant line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <button className="text-primary font-bold text-sm flex items-center gap-1">
            Add <ICONS.ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ShopScreen = ({ onProductClick }: { onProductClick: (p: Product) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(1000);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      (selectedCategory === 'All' || p.category === selectedCategory) && 
      p.price <= priceRange
    );
  }, [selectedCategory, priceRange]);

  return (
    <div className="pt-24 pb-24 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-10">
          <div>
            <h3 className="font-headline font-bold text-lg mb-6">Categories</h3>
            <div className="space-y-3">
              {['All', ...CATEGORIES.map(c => c.name)].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'hover:bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline font-bold text-lg mb-6">Price Range</h3>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between mt-4 text-sm font-bold text-primary">
              <span>₹0</span>
              <span>₹{priceRange}</span>
            </div>
          </div>

          <div className="bg-primary-container/20 p-6 rounded-3xl">
            <h4 className="font-bold text-primary mb-2">Special Offer!</h4>
            <p className="text-xs text-on-primary-container mb-4">Get 20% off on your first order of organic vegetables.</p>
            <button className="w-full py-2 bg-primary text-white rounded-xl text-xs font-bold">Claim Now</button>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-extrabold text-primary">
              {selectedCategory} <span className="text-on-surface-variant font-normal text-sm ml-2">({filteredProducts.length} items)</span>
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-on-surface-variant hidden sm:block">Sort by:</span>
              <select className="bg-white border-none rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none">
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-6 text-on-surface-variant">
                <ICONS.Search size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-on-surface-variant">Try adjusting your filters to find what you're looking for.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const ProductDetailScreen = ({ 
  product, 
  onAddToCart, 
  onBack 
}: { 
  product: Product; 
  onAddToCart: (p: Product, q: number) => void;
  onBack: () => void;
}) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="pt-24 pb-24 max-w-7xl mx-auto px-4">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary mb-8 font-bold transition-colors"
      >
        <ICONS.ArrowLeft size={20} /> Back to Market
      </button>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Gallery */}
        <div className="flex-1 space-y-6">
          <div className="aspect-square bg-white rounded-[40px] overflow-hidden shadow-ambient">
            <LazyImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-white rounded-2xl overflow-hidden cursor-pointer hover:ring-2 ring-primary transition-all">
                <LazyImage src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-primary-container/30 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <ICONS.Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold">{product.rating}</span>
              <span className="text-sm text-on-surface-variant">({product.reviews} reviews)</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">{product.name}</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-baseline gap-4 mb-10">
            <span className="text-4xl font-extrabold text-primary">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-on-surface-variant line-through">₹{product.originalPrice}</span>
            )}
            <span className="text-sm font-bold text-on-surface-variant">/ {product.unit}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mb-12">
            <div className="flex items-center bg-surface-container-high rounded-2xl p-1">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-colors"
              >
                <ICONS.Minus size={20} />
              </button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-colors"
              >
                <ICONS.Plus size={20} />
              </button>
            </div>
            <button 
              onClick={() => onAddToCart(product, quantity)}
              className="flex-1 bg-primary text-white rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 py-4 shadow-lg shadow-primary/20"
            >
              <ICONS.ShoppingCart size={24} /> Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-10 border-t border-surface-container-high">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center text-primary">
                <ICONS.Truck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Fast Delivery</h4>
                <p className="text-xs text-on-surface-variant">Within 24 hours</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center text-primary">
                <ICONS.ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Quality Assured</h4>
                <p className="text-xs text-on-surface-variant">100% Organic</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartScreen = ({ 
  cart, 
  onUpdateQuantity, 
  onRemove, 
  onCheckout 
}: { 
  cart: CartItem[]; 
  onUpdateQuantity: (id: string, q: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-32 text-center">
        <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-8 text-on-surface-variant">
          <ICONS.ShoppingCart size={40} />
        </div>
        <h2 className="text-3xl font-extrabold text-primary mb-4">Your cart is empty</h2>
        <p className="text-on-surface-variant mb-10 max-w-sm mx-auto">
          Looks like you haven't added any fresh goodness to your cart yet.
        </p>
        <button 
          onClick={() => window.location.reload()} // Simple way to go back to shop in this demo
          className="bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-extrabold text-primary mb-12">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-3xl shadow-ambient flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface">
                <LazyImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-headline font-bold text-lg">{item.name}</h3>
                <p className="text-xs text-on-surface-variant mb-2">{item.unit}</p>
                <span className="text-primary font-extrabold">₹{item.price}</span>
              </div>
              <div className="flex items-center bg-surface-container-high rounded-xl p-1">
                <button 
                  onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                >
                  <ICONS.Minus size={16} />
                </button>
                <span className="w-8 text-center font-bold">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                >
                  <ICONS.Plus size={16} />
                </button>
              </div>
              <div className="text-right min-w-[100px]">
                <p className="font-extrabold text-primary">₹{item.price * item.quantity}</p>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="text-error text-xs font-bold hover:underline mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[40px] shadow-ambient sticky top-24">
            <h3 className="font-headline font-bold text-xl mb-8">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-bold text-on-surface">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Delivery Fee</span>
                <span className="font-bold text-on-surface">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="pt-4 border-t border-surface-container-high flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="text-2xl font-extrabold text-primary">₹{total}</span>
              </div>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
            >
              Checkout Now
            </button>
            <p className="text-center text-[10px] text-on-surface-variant mt-6 uppercase tracking-widest">
              Secure Checkout Powered by Bapu Ji
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

const CheckoutScreen = ({ cart, onComplete }: { cart: CartItem[]; onComplete: () => void }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (subtotal > 500 ? 0 : 40);

  return (
    <div className="pt-24 pb-24 max-w-7xl mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-8">
          <section className="bg-white p-8 rounded-[40px] shadow-ambient">
            <h2 className="text-2xl font-extrabold text-primary mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm">1</span>
              Delivery Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Full Name</label>
                <input type="text" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Phone Number</label>
                <input type="text" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none" placeholder="+91 98765 43210" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Address</label>
                <textarea className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none h-24" placeholder="House No, Street, Area..."></textarea>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[40px] shadow-ambient">
            <h2 className="text-2xl font-extrabold text-primary mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm">2</span>
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['UPI', 'Card', 'Cash'].map(method => (
                <button key={method} className={`p-6 rounded-2xl border-2 transition-all text-center ${method === 'UPI' ? 'border-primary bg-primary/5 text-primary' : 'border-surface-container-high hover:border-primary/50'}`}>
                  <span className="font-bold">{method}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[40px] shadow-ambient sticky top-24">
            <h3 className="font-headline font-bold text-xl mb-8">Your Order</h3>
            <div className="space-y-4 mb-8 max-h-64 overflow-y-auto no-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface">
                    <LazyImage src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-on-surface-variant">{item.quantity} x ₹{item.price}</p>
                  </div>
                  <span className="text-sm font-bold">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-surface-container-high space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total Amount</span>
                <span className="text-2xl font-extrabold text-primary">₹{total}</span>
              </div>
            </div>
            <button 
              onClick={onComplete}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
            >
              Place Order
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

// --- Admin Screens ---

const AdminSidebar = ({ currentScreen, setCurrentScreen }: { currentScreen: Screen; setCurrentScreen: (s: Screen) => void }) => {
  const menuItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: ICONS.LayoutDashboard },
    { id: 'admin-orders', label: 'Orders', icon: ICONS.Package },
    { id: 'shop', label: 'Inventory', icon: ICONS.ShoppingBasket },
    { id: 'home', label: 'Customers', icon: ICONS.Users },
  ];

  return (
    <aside className="w-64 bg-white border-r border-surface-container-high h-screen fixed left-0 top-0 p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-12">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
          <ICONS.Leaf size={24} />
        </div>
        <span className="font-headline font-bold text-lg text-primary">Admin Console</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map(item => (
          <button 
            key={item.id}
            onClick={() => setCurrentScreen(item.id as Screen)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              currentScreen === item.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-surface-container-high">
        <button 
          onClick={() => setCurrentScreen('home')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-all"
        >
          <ICONS.ArrowLeft size={20} />
          Exit Admin
        </button>
      </div>
    </aside>
  );
};

const AdminDashboard = () => {
  return (
    <div className="pl-64 min-h-screen bg-surface">
      <header className="h-20 bg-white border-b border-surface-container-high px-8 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-xl font-extrabold text-primary">Overview</h1>
        <div className="flex items-center gap-6">
          <button className="p-2 text-on-surface-variant hover:bg-surface rounded-full relative">
            <ICONS.Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
          </button>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Super Admin</p>
            </div>
            <div className="w-10 h-10 bg-primary-container rounded-full overflow-hidden">
              <LazyImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="" />
            </div>
          </div>
        </div>
      </header>

      <main className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: '₹1,24,500', trend: '+12.5%', icon: ICONS.TrendingUp, color: 'bg-primary' },
            { label: 'Active Orders', value: '42', trend: '+5.2%', icon: ICONS.Package, color: 'bg-secondary' },
            { label: 'New Customers', value: '128', trend: '+18.4%', icon: ICONS.Users, color: 'bg-blue-600' },
            { label: 'Out of Stock', value: '12', trend: '-2.1%', icon: ICONS.AlertTriangle, color: 'bg-error' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-ambient">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 ${stat.color} text-white rounded-2xl flex items-center justify-center`}>
                  <stat.icon size={24} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-2xl font-extrabold text-on-surface">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Charts & Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-ambient">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-extrabold text-primary">Recent Orders</h3>
              <button className="text-primary text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-on-surface-variant uppercase tracking-widest border-b border-surface-container-high">
                    <th className="pb-4 font-bold">Order ID</th>
                    <th className="pb-4 font-bold">Customer</th>
                    <th className="pb-4 font-bold">Status</th>
                    <th className="pb-4 font-bold">Total</th>
                    <th className="pb-4 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { id: '#ORD-7241', customer: 'Rahul Sharma', status: 'Delivered', total: '₹840' },
                    { id: '#ORD-7242', customer: 'Priya Patel', status: 'Processing', total: '₹1,250' },
                    { id: '#ORD-7243', customer: 'Amit Kumar', status: 'Shipped', total: '₹450' },
                    { id: '#ORD-7244', customer: 'Sneha Gupta', status: 'Pending', total: '₹2,100' }
                  ].map((order, i) => (
                    <tr key={i} className="border-b border-surface-container-low last:border-0">
                      <td className="py-4 font-bold">{order.id}</td>
                      <td className="py-4 text-on-surface-variant">{order.customer}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                          order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 font-bold text-primary">{order.total}</td>
                      <td className="py-4">
                        <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant">
                          <ICONS.Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] shadow-ambient space-y-8">
            <h3 className="text-lg font-extrabold text-primary">Inventory Alerts</h3>
            <div className="space-y-6">
              {[
                { name: 'Cherry Tomatoes', stock: '5 units left', level: 'Critical' },
                { name: 'A2 Cow Milk', stock: '12 units left', level: 'Low' },
                { name: 'Organic Bananas', stock: '8 units left', level: 'Low' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-surface rounded-2xl">
                  <div className={`w-2 h-12 rounded-full ${item.level === 'Critical' ? 'bg-error' : 'bg-yellow-500'}`} />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{item.name}</h4>
                    <p className="text-xs text-on-surface-variant">{item.stock}</p>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">Restock</button>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-surface-container-high">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold">Daily Growth</span>
                <span className="text-xs text-green-600 font-bold">+15%</span>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className="w-[75%] h-full bg-primary rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const AdminOrders = () => {
  return (
    <div className="pl-64 min-h-screen bg-surface">
      <header className="h-20 bg-white border-b border-surface-container-high px-8 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-xl font-extrabold text-primary">Order Management</h1>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-surface-container-high text-on-surface font-bold text-sm rounded-xl flex items-center gap-2">
            <ICONS.Printer size={18} /> Export
          </button>
          <button className="px-4 py-2 bg-primary text-white font-bold text-sm rounded-xl flex items-center gap-2">
            <ICONS.Plus size={18} /> Create Order
          </button>
        </div>
      </header>

      <main className="p-8">
        <div className="bg-white rounded-[40px] shadow-ambient overflow-hidden">
          <div className="p-8 border-b border-surface-container-low flex flex-wrap gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <input 
                type="text" 
                placeholder="Search orders by ID or customer..." 
                className="w-full pl-10 pr-4 py-3 bg-surface rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            </div>
            <div className="flex gap-4">
              <select className="bg-surface border-none rounded-xl px-4 py-3 text-sm font-bold outline-none">
                <option>All Status</option>
                <option>Pending</option>
                <option>Processing</option>
                <option>Delivered</option>
              </select>
              <select className="bg-surface border-none rounded-xl px-4 py-3 text-sm font-bold outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-on-surface-variant uppercase tracking-widest border-b border-surface-container-high bg-surface/50">
                  <th className="px-8 py-4 font-bold">Order ID</th>
                  <th className="px-8 py-4 font-bold">Date</th>
                  <th className="px-8 py-4 font-bold">Customer</th>
                  <th className="px-8 py-4 font-bold">Payment</th>
                  <th className="px-8 py-4 font-bold">Status</th>
                  <th className="px-8 py-4 font-bold">Total</th>
                  <th className="px-8 py-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { id: '#ORD-7241', date: '26 Mar, 2026', customer: 'Rahul Sharma', payment: 'UPI', status: 'Delivered', total: '₹840' },
                  { id: '#ORD-7242', date: '26 Mar, 2026', customer: 'Priya Patel', payment: 'Cash', status: 'Processing', total: '₹1,250' },
                  { id: '#ORD-7243', date: '25 Mar, 2026', customer: 'Amit Kumar', payment: 'Card', status: 'Shipped', total: '₹450' },
                  { id: '#ORD-7244', date: '25 Mar, 2026', customer: 'Sneha Gupta', payment: 'UPI', status: 'Pending', total: '₹2,100' },
                  { id: '#ORD-7245', date: '24 Mar, 2026', customer: 'Vikram Singh', payment: 'Cash', status: 'Delivered', total: '₹670' },
                  { id: '#ORD-7246', date: '24 Mar, 2026', customer: 'Anjali Das', payment: 'UPI', status: 'Cancelled', total: '₹1,120' }
                ].map((order, i) => (
                  <tr key={i} className="border-b border-surface-container-low hover:bg-surface/30 transition-colors">
                    <td className="px-8 py-5 font-bold">{order.id}</td>
                    <td className="px-8 py-5 text-on-surface-variant">{order.date}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-surface-container-high rounded-full flex items-center justify-center text-[10px] font-bold">
                          {order.customer.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium">{order.customer}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-on-surface-variant">{order.payment}</td>
                    <td className="px-8 py-5">
                      <select className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border-none outline-none ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-700' :
                        order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        <option>{order.status}</option>
                        <option>Pending</option>
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                    <td className="px-8 py-5 font-extrabold text-primary">{order.total}</td>
                    <td className="px-8 py-5">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant"><ICONS.Eye size={16} /></button>
                        <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant"><ICONS.MessageSquare size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-surface-container-low flex items-center justify-between">
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Showing 6 of 124 orders</p>
            <div className="flex gap-2">
              <button className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all">
                <ICONS.ChevronLeft size={20} />
              </button>
              <button className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold">1</button>
              <button className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center font-bold hover:bg-surface-container-high">2</button>
              <button className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center font-bold hover:bg-surface-container-high">3</button>
              <button className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all">
                <ICONS.ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top on screen change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setScreen('cart');
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setScreen('product-detail');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScreen onProductClick={handleProductClick} onShopClick={() => setScreen('shop')} />;
      case 'shop':
        return <ShopScreen onProductClick={handleProductClick} />;
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetailScreen 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            onBack={() => setScreen('shop')} 
          />
        ) : <ShopScreen onProductClick={handleProductClick} />;
      case 'cart':
        return (
          <CartScreen 
            cart={cart} 
            onUpdateQuantity={updateQuantity} 
            onRemove={removeFromCart} 
            onCheckout={() => setScreen('checkout')} 
          />
        );
      case 'checkout':
        return <CheckoutScreen cart={cart} onComplete={() => {
          alert('Order placed successfully!');
          setCart([]);
          setScreen('home');
        }} />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'admin-orders':
        return <AdminOrders />;
      default:
        return <HomeScreen onProductClick={handleProductClick} onShopClick={() => setScreen('shop')} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        currentScreen={screen} 
        setCurrentScreen={setScreen} 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
      />
      
      {screen.startsWith('admin') && (
        <AdminSidebar currentScreen={screen} setCurrentScreen={setScreen} />
      )}

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer currentScreen={screen} />
    </div>
  );
}
