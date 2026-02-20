import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RefreshCw, Award, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

export const LandingPage: React.FC = () => {
  const featured = PRODUCTS.slice(0, 3);
  const newArrivals = PRODUCTS.slice(3, 6);
  
  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
      <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-4 font-bold animate-pulse">Premium Quality</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            Elevate Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-600">Natural Beauty</span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-light">
            Discover our exclusive collection of 100% raw human hair. Silky, durable, and ethically sourced for the modern queen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="inline-block bg-yellow-600 text-black px-8 py-4 rounded-none font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
              Shop Collection
            </Link>
            <Link to="/shop" className="inline-block border border-white text-white px-8 py-4 rounded-none font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
              View Lookbook
            </Link>
          </div>
        </div>
      </div>

      {/* Trust Badges Section */}
      <div className="bg-gray-900 py-12 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center group">
              <Truck size={32} className="text-yellow-500 mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Free Shipping</h4>
              <p className="text-gray-500 text-xs">On orders over $200</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <Shield size={32} className="text-yellow-500 mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Secure Payment</h4>
              <p className="text-gray-500 text-xs">100% protected checkout</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <RefreshCw size={32} className="text-yellow-500 mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Easy Returns</h4>
              <p className="text-gray-500 text-xs">30-day return policy</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <Award size={32} className="text-yellow-500 mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Premium Quality</h4>
              <p className="text-gray-500 text-xs">100% human hair guarantee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <h3 className="text-3xl font-serif text-center mb-4">Shop by Category</h3>
        <p className="text-gray-500 text-center mb-16 max-w-2xl mx-auto">Explore our carefully curated collections designed to match every style and occasion</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Brazilian Hair', image: PRODUCTS[0].image, count: '12 Products' },
            { name: 'Peruvian Hair', image: PRODUCTS[1].image, count: '8 Products' },
            { name: 'Luxury Wigs', image: PRODUCTS[2].image, count: '15 Products' }
          ].map((cat, idx) => (
            <div key={idx} className="group relative h-[500px] overflow-hidden cursor-pointer">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:from-black/80 transition-all"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-yellow-500 text-xs uppercase tracking-widest mb-2">{cat.count}</p>
                <h4 className="text-3xl font-serif mb-2">{cat.name}</h4>
                <span className="text-gray-300 uppercase text-xs tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  Explore Collection <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="bg-gray-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-3xl font-serif mb-2">Featured Products</h3>
              <p className="text-gray-500">Our most popular picks this season</p>
            </div>
            <Link to="/shop" className="text-yellow-500 hover:text-white transition-colors text-sm uppercase tracking-widest flex items-center gap-2">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* New Arrivals Section */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000" 
              alt="New Arrivals" 
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <span className="text-yellow-500 uppercase tracking-widest text-sm font-bold">Just Dropped</span>
            <h3 className="text-4xl font-serif mt-4 mb-6">New Arrivals</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Be the first to discover our latest additions. From raw Indian temple hair to our new seamless clip-in collection, 
              these fresh drops are already becoming fast favorites.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {newArrivals.map(product => (
                <div key={product.id} className="flex gap-4 group cursor-pointer">
                  <img src={product.image} alt={product.name} className="w-20 h-20 object-cover" />
                  <div>
                    <h5 className="font-serif group-hover:text-yellow-500 transition-colors">{product.name}</h5>
                    <p className="text-yellow-500">${product.basePrice}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/shop" className="inline-block bg-yellow-600 text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Shop New Arrivals
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif mb-4">Why Choose Luxe Hair</h3>
            <p className="text-gray-500 max-w-2xl mx-auto">We're committed to providing the highest quality hair extensions with exceptional customer service</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Ethically Sourced', desc: 'All our hair is collected from willing donors and temples, ensuring fair practices' },
              { title: 'Double Drawn', desc: 'Thick from top to bottom with minimal shedding and tangling' },
              { title: 'Customizable', desc: 'Can be dyed, bleached, and styled to your preference' },
              { title: 'Long Lasting', desc: 'With proper care, our hair lasts 2-3 years of daily wear' }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-6 border border-gray-800 hover:border-yellow-500/50 transition-colors group">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500/20 transition-colors">
                  <span className="text-yellow-500 font-bold text-xl">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="font-serif text-lg mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <h3 className="text-3xl font-serif text-center mb-16">What Our Clients Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              name: 'Sarah J.', 
              location: 'New York, NY',
              text: 'The quality is unmatched. I\'ve been wearing Luxe Hair for 3 years and it still looks brand new after washes.',
              rating: 5
            },
            { 
              name: 'Michelle K.', 
              location: 'Los Angeles, CA',
              text: 'Finally found hair that matches my natural texture perfectly. The customer service helped me choose the right bundles.',
              rating: 5
            },
            { 
              name: 'Tiffany R.', 
              location: 'Atlanta, GA',
              text: 'I\'ve tried many brands but Luxe Hair is the only one that doesn\'t tangle. Worth every penny!',
              rating: 5
            }
          ].map((review, idx) => (
            <div key={idx} className="bg-gray-900 p-8 border border-gray-800 relative">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div>
                <p className="font-bold text-white">{review.name}</p>
                <p className="text-gray-500 text-sm">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram Feed Section */}
      <div className="bg-gray-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif mb-4">Follow Us @LuxeHair</h3>
            <p className="text-gray-500">Join our community and share your looks</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PRODUCTS.map((product, idx) => (
              <div key={idx} className="aspect-square overflow-hidden group cursor-pointer relative">
                <img 
                  src={product.image} 
                  alt={`Instagram ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram size={24} className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Mail size={48} className="text-yellow-500 mx-auto mb-6" />
          <h3 className="text-3xl font-serif mb-4">Join the Luxe List</h3>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Subscribe for exclusive offers, early access to new arrivals, and hair care tips from our experts.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 bg-gray-900 border border-gray-700 px-6 py-4 text-white focus:border-yellow-500 outline-none transition-colors"
            />
            <button className="bg-yellow-600 text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-gray-600 text-xs mt-4">By subscribing, you agree to our Privacy Policy and consent to receive updates.</p>
        </div>
      </div>

      {/* Contact Info Bar */}
      <div className="bg-gray-900 py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <MapPin size={24} className="text-yellow-500 mb-3" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Visit Us</h4>
              <p className="text-gray-500 text-sm">123 Beauty Blvd, Suite 100<br/>New York, NY 10001</p>
            </div>
            <div className="flex flex-col items-center">
              <Phone size={24} className="text-yellow-500 mb-3" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Call Us</h4>
              <p className="text-gray-500 text-sm">Mon-Fri 9am-6pm EST<br/>(555) 123-4567</p>
            </div>
            <div className="flex flex-col items-center">
              <Mail size={24} className="text-yellow-500 mb-3" />
              <h4 className="font-bold uppercase text-sm tracking-widest mb-1">Email Us</h4>
              <p className="text-gray-500 text-sm">support@luxehair.com<br/>24/7 Response</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};