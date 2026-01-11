"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, toggleCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      const docRef = doc(db, "products", id as string);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Simple Back Nav */}
      <div className="p-6 max-w-7xl mx-auto">
        <Link href="/" className="text-sm font-medium text-gray-500 hover:text-black">← Back to Collection</Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 pb-20">
        {/* Left: Image */}
        <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden relative">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col justify-center">
          <p className="text-gray-500 uppercase tracking-widest text-sm mb-2">{product.category}</p>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">{product.name}</h1>
          <p className="text-2xl font-medium text-gray-900 mb-8">₹{product.price.toLocaleString('en-IN')}</p>
          
          <p className="text-gray-600 leading-relaxed mb-10">
            Handcrafted with precision. This {product.category} piece embodies the tradition 
            of Indian craftsmanship. Perfect for weddings, festivities, and making a statement.
          </p>

          <button 
            onClick={() => { addToCart(product); toggleCart(); }}
            className="w-full bg-gray-900 text-white py-4 font-bold uppercase tracking-widest hover:bg-black transition-all shadow-xl"
          >
            Add to Cart
          </button>

          <div className="mt-8 border-t border-gray-100 pt-8 space-y-4 text-sm text-gray-500">
            <p>• Authentic Quality Guaranteed</p>
            <p>• Free Shipping across India</p>
            <p>• 7-Day Return Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}