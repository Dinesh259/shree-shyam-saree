"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const { addToCart, cartCount, toggleCart } = useCart();

  const categories = ["All", "Banarasi", "Silk", "Cotton", "Bridal"];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];
        setProducts(productsList);
        setFilteredProducts(productsList);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (filterCategory === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === filterCategory));
    }
  }, [filterCategory, products]);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      
      {/* Navbar - Glassmorphism */}
      <nav className="fixed top-0 w-full bg-stone-50/80 backdrop-blur-md border-b border-stone-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
          <h1 className="text-3xl font-serif italic font-bold tracking-tight text-stone-900">
            Shree Shyam Saree
          </h1>
          
          <div className="flex items-center gap-8">
            <Link href="/admin" className="text-xs font-bold tracking-[0.2em] uppercase hover:text-rose-900 transition-colors">
              Owner
            </Link>
            
            <button onClick={toggleCart} className="group relative p-2">
              <span className="text-sm font-medium tracking-widest uppercase group-hover:text-rose-900 transition-colors">
                Bag ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Editorial Style */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative pt-40 pb-20 px-4 text-center"
      >
        <p className="text-rose-900 text-xs font-bold tracking-[0.3em] uppercase mb-6">
          Est. 2024 • Roorkee
        </p>
        <h1 className="text-6xl md:text-8xl font-serif text-stone-900 mb-8 leading-tight">
          Timeless <br /> <span className="italic font-light">Tradition</span>
        </h1>
        <p className="text-lg text-stone-500 max-w-xl mx-auto font-light leading-relaxed">
          Curating the finest Banarasi and Silk drapes for the modern Indian woman.
        </p>
      </motion.div>

      {/* Filter Bar - Minimalist Pills */}
      <div className="sticky top-24 z-40 bg-stone-50/95 backdrop-blur py-6 mb-10">
        <div className="max-w-7xl mx-auto px-6 flex justify-center flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                filterCategory === cat 
                  ? "bg-stone-900 text-white border-stone-900" 
                  : "bg-transparent text-stone-500 border-stone-200 hover:border-stone-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid - Animated Stagger */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        {loading ? (
          <div className="h-60 flex items-center justify-center">
            <div className="animate-pulse text-stone-300 text-xl font-serif">Loading Collection...</div>
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
          >
            {filteredProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants} className="group cursor-pointer">
                <Link href={`/product/${product.id}`}>
                  {/* Image Container with Zoom Effect */}
                  <div className="aspect-[3/4] w-full overflow-hidden bg-stone-200 relative mb-5">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    {/* Add Button - Only visible on hover */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="w-full bg-white/90 backdrop-blur text-stone-900 py-3 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </Link>
                
                {/* Minimalist Details */}
                <div className="text-center space-y-2">
                  <p className="text-xs text-stone-500 uppercase tracking-widest">{product.category}</p>
                  <h3 className="text-lg font-serif text-stone-900 group-hover:underline underline-offset-4 decoration-stone-300">
                    {product.name}
                  </h3>
                  <p className="text-sm font-medium text-stone-900">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* --- NEW SECTION: CUSTOMER LOVE --- */}
      <section className="bg-stone-100 py-20 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-rose-900 text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl font-serif text-stone-900 mb-12">
            Loved by Women Across India
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4 text-rose-900">★★★★★</div>
              <p className="text-stone-600 italic mb-6 leading-relaxed">
                "The Banarasi silk is authentic and purely magical. I wore it for my brother's wedding and got so many compliments. Highly recommended!"
              </p>
              <h4 className="font-serif font-bold text-stone-900">— Anjali Sharma, Delhi</h4>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4 text-rose-900">★★★★★</div>
              <p className="text-stone-600 italic mb-6 leading-relaxed">
                "I was worried about ordering online, but the WhatsApp support was so helpful. The saree arrived in 3 days and the packaging was lovely."
              </p>
              <h4 className="font-serif font-bold text-stone-900">— Priya Reddy, Hyderabad</h4>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4 text-rose-900">★★★★★</div>
              <p className="text-stone-600 italic mb-6 leading-relaxed">
                "Beautiful collection at honest prices. The fabric quality exceeded my expectations. Will definitely buy my Diwali outfit from here."
              </p>
              <h4 className="font-serif font-bold text-stone-900">— Meera Joshi, Pune</h4>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}