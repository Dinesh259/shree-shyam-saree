import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1: Brand */}
        <div>
          <h3 className="text-2xl font-serif text-white mb-6">Shree Shyam Saree</h3>
          <p className="text-sm leading-relaxed mb-6">
            Celebrating the timeless elegance of Indian heritage with handpicked weaves from Banaras and beyond.
          </p>
          <div className="flex gap-4">
            {/* Social Placeholders */}
            <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">IG</div>
            <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">FB</div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Shop</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">New Arrivals</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Banarasi Silk</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Wedding Collection</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Care */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Help</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Track Order</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Shipping Policy</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Returns & Exchange</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Visit Us</h4>
          <p className="text-sm leading-loose">
            123, Market Road,<br />
            Civil Lines, Roorkee,<br />
            Uttarakhand - 247667<br />
            <br />
            <span className="text-white block mt-2">+91 99999 99999</span>
            <span className="text-white">support@shreeshyam.com</span>
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-800 text-xs text-center">
        © 2024 Shree Shyam Saree. All rights reserved.
      </div>
    </footer>
  );
}