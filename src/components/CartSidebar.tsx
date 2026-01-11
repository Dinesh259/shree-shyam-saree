"use client";
import { useCart } from "@/context/CartContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";

export default function CartSidebar() {
  const { items, removeFromCart, toggleCart, isCartOpen, cartTotal } = useCart();
  const [loading, setLoading] = useState(false);

  if (!isCartOpen) return null;

  const handleWhatsAppCheckout = async () => {
    setLoading(true);
    
    // 1. Prepare Order Data
    const orderData = {
      items: items,
      total: cartTotal,
      createdAt: serverTimestamp(),
      status: "New",
      method: "WhatsApp"
    };

    try {
      // 2. Save to Admin Database FIRST
      const docRef = await addDoc(collection(db, "orders"), orderData);
      const orderId = docRef.id.slice(0, 6).toUpperCase(); // Short ID

      // 3. Create WhatsApp Message
      const itemList = items.map(i => `• ${i.name} (Qty: ${i.quantity})`).join("%0a");
      const message = `*Namaste Shree Shyam Saree!* %0aI would like to place an order:%0a%0a${itemList}%0a%0a*Total Amount: ₹${cartTotal}*%0aOrder ID: #${orderId}%0a%0aIs this available?`;
      
      // 4. Redirect to WhatsApp (Replace with YOUR number)
      // Example: 919876543210 (Country code + Number)
      const phoneNumber = "919924777600"; 
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");

      setLoading(false);
    } catch (error) {
      console.error(error);
      alert("Error processing order");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div onClick={toggleCart} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-xl font-serif font-bold text-gray-900">Your Cart</h2>
          <button onClick={toggleCart} className="text-gray-400 hover:text-black">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img src={item.imageUrl} alt={item.name} className="w-20 h-24 object-cover rounded-sm" />
                <div className="flex-1">
                  <h3 className="font-serif text-gray-900">{item.name}</h3>
                  <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-medium">₹{item.price * item.quantity}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-rose-900 text-xs font-bold uppercase">Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between mb-4 text-lg font-serif font-bold">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            
            <button
              onClick={handleWhatsAppCheckout}
              disabled={loading}
              className="w-full bg-green-600 text-white py-4 font-bold uppercase tracking-widest hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              {loading ? "Processing..." : (
                <>
                  <span>Order on WhatsApp</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326z"/>
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}