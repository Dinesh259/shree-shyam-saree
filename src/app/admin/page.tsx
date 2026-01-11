"use client";
import Link from "next/link";
import { useState } from "react";
import { db, storage } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Sarees"); // Updated default to Sarees
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !name || !price) return alert("Please fill all fields");

    setLoading(true);

    try {
      const storageRef = ref(storage, `products/${image.name}-${Date.now()}`);
      await uploadBytes(storageRef, image);
      const imageUrl = await getDownloadURL(storageRef);

      await addDoc(collection(db, "products"), {
        name,
        price: Number(price),
        category,
        imageUrl,
        createdAt: new Date(),
      });

      alert("Product added successfully!");
      setName("");
      setPrice("");
      setImage(null);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error uploading product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Container: Removed hard borders/shadows, added soft luxury shadow */}
      <div className="max-w-lg w-full bg-white rounded-xl shadow-2xl p-8 md:p-10">
        
        {/* Step 3 Update: New Title with Serif Font */}
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2 text-center">
          Shree Shyam Saree
        </h1>
        <p className="text-center text-gray-500 text-sm mb-8 tracking-widest uppercase">
          Admin Dashboard
        </p>

        {/* Chat Link - Styled elegantly */}
        <Link href="/admin/chat" className="mb-8 block w-full text-center bg-gray-100 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            View Customer Messages →
        </Link>
        <Link href="/admin/orders" className="mb-4 block w-full text-center bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-black transition-colors">
           View All Orders →
        </Link>
        
        <form onSubmit={handleUpload} className="space-y-6">
          
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              // Clean, soft border with elegant focus ring
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="e.g. Banarasi Silk Saree"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Price (₹)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="e.g. 4500"
            />
          </div>

          {/* Category - Updated options for Saree Shop */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white transition-all"
            >
              <option value="Banarasi">Banarasi</option>
              <option value="Cotton">Cotton</option>
              <option value="Silk">Silk</option>
              <option value="Bridal">Bridal</option>
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files) setImage(e.target.files[0]);
              }}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-700 cursor-pointer transition-colors"
            />
          </div>

          {/* Submit Button - Solid luxury style */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white font-bold py-4 rounded-lg text-lg hover:bg-black transition-all shadow-lg disabled:opacity-50 disabled:shadow-none"
          >
            {loading ? "Uploading..." : "Add to Collection"}
          </button>
        </form>
      </div>
    </div>
  );
}