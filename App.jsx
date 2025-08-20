import React from "react";
import { Search, ShoppingCart, User, ChevronLeft, ChevronRight, Star, ShieldCheck, MessageCircle, Smartphone, Mail } from "lucide-react";

// Single-file React + Tailwind implementation of the store page in your screenshot.
// Drop this component into a Vite/CRA project and render <AmrutamStorePage />.

const categories = [
  { label: "All" },
  { label: "Hair" },
  { label: "Skin" },
  { label: "Digestion" },
  { label: "Bones" },
  { label: "Immunity" },
  { label: "More" }
];

const products = [
  {
    id: 1,
    title: "Amrutam Kuntal Care Hair Spa | Do-It-Yourself Hair Treatment",
    price: 760,
    mrp: 800,
    size: "200 ml",
    rating: 4.8,
    reviews: 28,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural & Dynamic Hair",
    price: 760,
    mrp: 800,
    size: "200 ml",
    rating: 4.7,
    reviews: 52,
    image: "https://images.unsplash.com/photo-1608256246200-c0c66b6eeaf2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Amrutam Nari Sondarya Malt | Complete Care for Women's Health",
    price: 760,
    mrp: 800,
    size: "250 ml",
    rating: 4.9,
    reviews: 32,
    image: "https://images.unsplash.com/photo-1542990253-0d0bb9738713?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Amrutam Kuntal Care Hair Spa | Do-It-Yourself Hair Treatment",
    price: 760,
    mrp: 800,
    size: "200 ml",
    rating: 4.8,
    reviews: 28,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural & Dynamic Hair",
    price: 760,
    mrp: 800,
    size: "200 ml",
    rating: 4.7,
    reviews: 51,
    image: "https://images.unsplash.com/photo-1608256246200-c0c66b6eeaf2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Amrutam Nari Sondarya Malt | Complete Care for Women's Health",
    price: 760,
    mrp: 800,
    size: "250 ml",
    rating: 4.9,
    reviews: 30,
    image: "https://images.unsplash.com/photo-1542990253-0d0bb9738713?q=80&w=1200&auto=format&fit=crop",
  },
];

function TopBar() {
  return (
    <div className="w-full bg-emerald-900 text-emerald-50 text-xs"> 
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
        <span>Your first 5 minutes instant call is free.</span>
        <button className="bg-emerald-600 hover:bg-emerald-500 transition rounded-full px-3 py-1 text-[11px] font-medium">Try Instant Free Call Now</button>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <header className="w-full bg-[#f2f6ea] border-b border-emerald-100"> 
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-emerald-700 text-xs">+91 9829635321</span>
        </div>
        <h1 className="text-2xl tracking-[0.35em] text-emerald-800 font-semibold">AMRUTAM</h1>
        <div className="flex items-center gap-4 text-emerald-800">
          <User className="w-5 h-5" />
          <ShoppingCart className="w-5 h-5" />
        </div>
      </div>
      <nav className="max-w-6xl mx-auto px-4 pb-4">
        <ul className="flex flex-wrap items-center gap-6 text-sm text-emerald-800/80">
          <li className="hover:text-emerald-900 cursor-pointer">Home</li>
          <li className="hover:text-emerald-900 cursor-pointer">Find Doctors</li>
          <li className="hover:text-emerald-900 cursor-pointer">Lab Tests</li>
          <li className="hover:text-emerald-900 cursor-pointer font-medium">Shop</li>
          <li className="hover:text-emerald-900 cursor-pointer">Forum</li>
          <li className="hover:text-emerald-900 cursor-pointer">About Us</li>
        </ul>
      </nav>
    </header>
  );
}

function SearchBar() {
  return (
    <div className="max-w-xl mx-auto flex items-center gap-2 bg-white rounded-full shadow-sm border border-emerald-100 px-4 py-2">
      <Search className="w-4 h-4 text-emerald-700" />
      <input placeholder="Search for Kuntal Care" className="w-full outline-none text-sm placeholder:text-emerald-700/50" />
    </div>
  );
}

function CategoryPills() {
  return (
    <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
      <button className="rounded-full px-4 py-2 text-sm bg-white border border-emerald-100 shadow-sm hover:shadow">All</button>
      {categories.slice(1).map((c) => (
        <button key={c.label} className="rounded-full px-4 py-2 text-sm bg-white border border-emerald-100 hover:border-emerald-300">
          {c.label}
        </button>
      ))}
      <div className="flex items-center gap-1 ml-2">
        <button aria-label="prev" className="p-2 rounded-full bg-white border border-emerald-100 hover:shadow"><ChevronLeft className="w-4 h-4"/></button>
        <button aria-label="next" className="p-2 rounded-full bg-white border border-emerald-100 hover:shadow"><ChevronRight className="w-4 h-4"/></button>
      </div>
    </div>
  );
}

function Rating({ value }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < full ? "fill-current" : ""}`} />
      ))}
    </div>
  );
}

function ProductCard({ p }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden hover:shadow-md transition">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-emerald-900 line-clamp-2 min-h-[3.5rem]">{p.title}</h3>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-emerald-900 font-semibold">₹{p.price}
            <span className="text-emerald-900/50 line-through text-xs ml-2">₹{p.mrp}</span>
            <span className="text-[10px] ml-2 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">{Math.round(((p.mrp-p.price)/p.mrp)*100)}% off</span>
          </div>
          <button className="text-[12px] px-3 py-1 rounded-full border border-emerald-200 hover:bg-emerald-50">Add</button>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-emerald-700/70">
          <span>{p.size}</span>
          <div className="flex items-center gap-2">
            <Rating value={p.rating} />
            <span>({p.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DownloadApp() {
  return (
    <section className="bg-[#f7f4e9] py-12">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-emerald-900">Download Amrutam Ayurveda App Now</h2>
          <p className="mt-3 text-sm text-emerald-900/70 max-w-prose">The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mirroring the website, the app has added benefits.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <Feature icon={<ShieldCheck className="w-4 h-4"/>} title="Access to Prescriptions" />
            <Feature icon={<ShieldCheck className="w-4 h-4"/>} title="Track Health Efficiently" />
            <Feature icon={<MessageCircle className="w-4 h-4"/>} title="Chat With Doctors" />
            <Feature icon={<Smartphone className="w-4 h-4"/>} title="In‑App Reminders" />
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a className="px-4 py-2 rounded-xl bg-black text-white text-sm">Get it on Google Play</a>
            <a className="px-4 py-2 rounded-xl bg-black text-white text-sm">Download on the App Store</a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-6 left-8 bg-white rounded-xl shadow p-3 text-xs">Engagement Time<br/><span className="font-semibold">6m 33s</span></div>
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=900&auto=format&fit=crop" alt="App" className="rounded-2xl shadow-lg border border-emerald-100"/>
          <div className="absolute -bottom-4 right-4 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2 text-xs">10K+ Downloads</div>
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white p-3 text-sm">
      <span className="text-emerald-700">{icon}</span>
      <span className="text-emerald-900">{title}</span>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#e7efe2] border-t border-emerald-100">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm text-emerald-900/80">
        <div>
          <h4 className="font-semibold text-emerald-900">Get in touch</h4>
          <p className="mt-2">support@amrutam.global</p>
          <p className="mt-2">Amrutam Pharmaceuticals Pvt. Ltd.<br/>Gwalior · 474010</p>
          <p className="mt-2">+91 11 2345 6789</p>
        </div>
        <div>
          <h4 className="font-semibold text-emerald-900">Information</h4>
          <ul className="mt-2 space-y-1">
            <li>About Us</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Shipping, return & cancellation</li>
            <li>For Businesses, Hotels & Resorts</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-emerald-900">Newsletter</h4>
          <p className="mt-2">Subscribe to join Amrutam family today!</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-2 bg-white border border-emerald-200 rounded-full px-3 py-2 w-full">
              <Mail className="w-4 h-4 text-emerald-700"/>
              <input placeholder="Your email address" className="w-full outline-none text-sm"/>
            </div>
            <button className="px-4 py-2 rounded-full bg-emerald-700 text-white text-sm">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-emerald-900/60 pb-6">© {new Date().getFullYear()} Amrutam</div>
    </footer>
  );
}

export default function AmrutamStorePage() {
  return (
    <div className="min-h-screen bg-[#fbf7ee] text-emerald-900">
      <TopBar />
      <Navbar />

      {/* Hero/Search */}
      <div className="bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center">
        <div className="backdrop-brightness-100/90 bg-[#f4f0e6]/70">
          <div className="max-w-6xl mx-auto px-4 py-10">
            <h2 className="text-center text-xl font-semibold mb-4">Store</h2>
            <SearchBar />
            <CategoryPills />
          </div>
        </div>
      </div>

      {/* Products */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h3 className="text-sm uppercase tracking-wide text-emerald-900/70 mb-4">Summer Collection</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0,3).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>

        <h3 className="text-sm uppercase tracking-wide text-emerald-900/70 mt-10 mb-4">Summer Collection</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(3).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <DownloadApp />
      <Footer />
    </div>
  );
}
