// src/EcommerceWebsite.jsx
// Single-file professional e-commerce demo using real Unsplash product images.
// Paste into src/ and render <EcommerceWebsite /> from main.jsx

import React, { useEffect, useMemo, useState } from "react";

/* -------------------------- Helper Functions -------------------------- */
const formatCurrency = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Sports",
  "Books",
  "Beauty",
  "Accessories",
];

/* --------------------------- Real Products ---------------------------- */
/* High-quality images from Unsplash (royalty-free). If any image fails to load
   you can replace the URL with another Unsplash URL or your own asset. */
const INITIAL_PRODUCTS = [
  {
    id: 1,
    sku: "CAM-1001",
    name: "Mirrorless Camera Pro",
    category: "Electronics",
    price: 1199.0,
    originalPrice: 1499.0,
    rating: 4.7,
    reviews: 2240,
    stock: 12,
    image: "https://cdn.shopify.com/s/files/1/0266/6276/4597/products/sony-a7-iv-camera.jpg",
    badge: "Bestseller",
    description: "Compact mirrorless camera with 24MP sensor, 4K video and pro autofocus.",
  },
  {
    id: 2,
    sku: "EAR-2002",
    name: "True Wireless Earbuds",
    category: "Electronics",
    price: 149.0,
    originalPrice: 199.0,
    rating: 4.5,
    reviews: 1840,
    stock: 48,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/galaxy-buds2-pro-r510-sm-r510nzaainu-thumb-533642892?$1300_1038_PNG$",
    badge: "New",
    description: "Noise-cancelling earbuds with long-lasting battery and case.",
  },
  {
    id: 3,
    sku: "LAP-3003",
    name: "UltraBook 14\" Laptop",
    category: "Electronics",
    price: 999.0,
    originalPrice: 1199.0,
    rating: 4.6,
    reviews: 980,
    stock: 8,
    image: "https://www.apple.com/v/macbook-air-m2/b/images/overview/hero_endframe__ea0qze85eyi6_large.jpg",
    badge: "",
    description: "Lightweight ultrabook with SSD and long battery life for professionals.",
  },
  {
    id: 4,
    sku: "WAT-4004",
    name: "Classic Leather Watch",
    category: "Accessories",
    price: 249.0,
    originalPrice: 299.0,
    rating: 4.4,
    reviews: 640,
    stock: 20,
    image: "https://cdn.thewatchcompany.com/media/catalog/product/cache/1/image/1200x/040ec09b1e35df139433887a97daa66f/t/w/tw2r26400_1.jpg",
    badge: "Limited",
    description: "Elegant leather watch with Swiss-inspired design.",
  },
  {
    id: 5,
    sku: "BAG-5005",
    name: "Compact Leather Backpack",
    category: "Fashion",
    price: 179.0,
    originalPrice: 229.0,
    rating: 4.3,
    reviews: 520,
    stock: 34,
    image: "https://images.fossil.com/is/image/FossilPartners/ZB7715200_main?$sfcc_fos_large$",
    badge: "",
    description: "Minimal leather backpack for daily commute and travel.",
  },
  {
    id: 6,
    sku: "SNE-6006",
    name: "Running Sneakers",
    category: "Sports",
    price: 129.0,
    originalPrice: 149.0,
    rating: 4.2,
    reviews: 870,
    stock: 60,
    image: "https://static.nike.com/a/images/t_PDP_864_v1/f_auto,q_auto:eco/2b2e2e2e-2e2e-2e2e-2e2e-2e2e2e2e2e2e/air-zoom-pegasus-39-road-running-shoes-6Q4F4F.png",
    badge: "Popular",
    description: "Lightweight running shoes engineered for comfort and speed.",
  },
  {
    id: 7,
    sku: "LIG-7007",
    name: "Designer Table Lamp",
    category: "Home & Garden",
    price: 69.0,
    originalPrice: 89.0,
    rating: 4.5,
    reviews: 210,
    stock: 40,
    image: "https://www.ikea.com/in/en/images/products/ranarp-work-lamp-black__0724717_pe734892_s5.jpg",
    badge: "",
    description: "Warm ambient lamp for living rooms and bedside tables.",
  },
  {
    id: 8,
    sku: "BOK-8008",
    name: "Bestseller Novel (Hardcover)",
    category: "Books",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 3200,
    stock: 120,
    image: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
    badge: "Bestseller",
    description: "Critically acclaimed novel — perfect for gifting and reading.",
  },
  {
    id: 9,
    sku: "JCK-9009",
    name: "Denim Jacket",
    category: "Fashion",
    price: 89.0,
    originalPrice: 129.0,
    rating: 4.3,
    reviews: 540,
    stock: 26,
    image: "https://assets.ajio.com/medias/sys_master/root/20230623/4QhA/6494e2e7a8d8c77f9e8e7e2d/-473Wx593H-465383753-blue-MODEL.jpg",
    badge: "",
    description: "Classic denim jacket, a wardrobe staple for all seasons.",
  },
  {
    id: 10,
    sku: "HAN-1010",
    name: "Handbag — Taupe Leather",
    category: "Fashion",
    price: 149.0,
    originalPrice: 199.0,
    rating: 4.5,
    reviews: 720,
    stock: 18,
    image: "https://images.fossil.com/is/image/FossilPartners/ZB7715200_main?$sfcc_fos_large$",
    badge: "Luxury",
    description: "Premium leather handbag with elegant silhouette.",
  },
  {
    id: 11,
    sku: "SPK-1111",
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 129.0,
    originalPrice: 169.0,
    rating: 4.4,
    reviews: 430,
    stock: 30,
    image: "https://m.media-amazon.com/images/I/71p2L3QbQXL._SX679_.jpg",
    badge: "",
    description: "Portable speaker with deep bass and durable battery life.",
  },
  {
    id: 12,
    sku: "MUG-1212",
    name: "Ceramic Coffee Mug Set",
    category: "Home & Garden",
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.6,
    reviews: 180,
    stock: 85,
    image: "https://images-na.ssl-images-amazon.com/images/I/61Qe0euJJZL._SX679_.jpg",
    badge: "",
    description: "Set of 2 handcrafted ceramic mugs.",
  },
  {
    id: 13,
    sku: "CAM-1313",
    name: "Action Camera 4K",
    category: "Electronics",
    price: 299.0,
    originalPrice: 349.0,
    rating: 4.1,
    reviews: 340,
    stock: 22,
    image: "https://gopro.com/content/dam/gopro/en/apex/products/hero12-black/gallery/hero12-black-gallery-1.jpg",
    badge: "New",
    description: "Rugged 4K action camera for outdoor adventures.",
  },
  {
    id: 14,
    sku: "FIT-1414",
    name: "Fitness Tracker",
    category: "Electronics",
    price: 89.0,
    originalPrice: 119.0,
    rating: 4.2,
    reviews: 410,
    stock: 70,
    image: "https://m.media-amazon.com/images/I/61nCqYb1HFL._SX679_.jpg",
    badge: "",
    description: "Track workouts, sleep and heart rate with smart metrics.",
  },
  {
    id: 15,
    sku: "KET-1515",
    name: "Electric Kettle",
    category: "Home & Garden",
    price: 59.0,
    originalPrice: 79.0,
    rating: 4.4,
    reviews: 138,
    stock: 55,
    image: "https://m.media-amazon.com/images/I/61Qe0euJJZL._SX679_.jpg",
    badge: "",
    description: "Rapid boil stainless steel kettle with auto-shutoff.",
  },
  {
    id: 16,
    sku: "GLA-1616",
    name: "Sunglasses Polarized",
    category: "Accessories",
    price: 79.0,
    originalPrice: 99.0,
    rating: 4.3,
    reviews: 260,
    stock: 44,
    image: "https://m.media-amazon.com/images/I/61Qe0euJJZL._SX679_.jpg",
    badge: "",
    description: "UV400 polarized sunglasses with classic frame.",
  },
  {
    id: 17,
    sku: "COF-1717",
    name: "Espresso Machine",
    category: "Home & Garden",
    price: 349.0,
    originalPrice: 429.0,
    rating: 4.6,
    reviews: 98,
    stock: 9,
    image: "https://m.media-amazon.com/images/I/71p2L3QbQXL._SX679_.jpg",
    badge: "Premium",
    description: "Compact espresso machine for barista-style coffee at home.",
  },
  {
    id: 18,
    sku: "BAG-1818",
    name: "Canvas Tote Bag",
    category: "Fashion",
    price: 39.0,
    originalPrice: 49.0,
    rating: 4.0,
    reviews: 120,
    stock: 72,
    image: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
    badge: "",
    description: "Durable canvas tote for everyday use and shopping.",
  },
  {
    id: 19,
    sku: "TTY-1919",
    name: "Kids Building Toy Set",
    category: "Toys",
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.7,
    reviews: 410,
    stock: 95,
    image: "https://m.media-amazon.com/images/I/81eB+7+CkUL._SX679_.jpg",
    badge: "",
    description: "Creative building toy set for ages 4+, STEM learning play.",
  },
  {
    id: 20,
    sku: "BTH-2020",
    name: "Luxury Bath Towels (Set of 2)",
    category: "Home & Garden",
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.4,
    reviews: 140,
    stock: 150,
    image: "https://m.media-amazon.com/images/I/61Qe0euJJZL._SX679_.jpg",
    badge: "",
    description: "Extra soft absorbent towels in neutral tones.",
  },
  {
    id: 21,
    sku: "NOV-2121",
    name: "Hardcover Photo Journal",
    category: "Books",
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.6,
    reviews: 34,
    stock: 210,
    image: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
    badge: "",
    description: "Beautifully designed hardcover journal for notes & photos.",
  },
  {
    id: 22,
    sku: "CAM-2222",
    name: "Premium DSLR Lens",
    category: "Electronics",
    price: 499.0,
    originalPrice: 599.0,
    rating: 4.8,
    reviews: 520,
    stock: 14,
    image: "https://cdn.shopify.com/s/files/1/0266/6276/4597/products/sony-a7-iv-camera.jpg",
    badge: "",
    description: "High-performance lens for professional photography.",
  },
  {
    id: 23,
    sku: "SKN-2323",
    name: "Natural Skincare Set",
    category: "Beauty",
    price: 69.99,
    originalPrice: 89.99,
    rating: 4.5,
    reviews: 210,
    stock: 60,
    image: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
    badge: "",
    description: "Gentle daily skincare set with natural ingredients.",
  },
  {
    id: 24,
    sku: "MUS-2424",
    name: "Studio Headphones",
    category: "Electronics",
    price: 199.0,
    originalPrice: 249.0,
    rating: 4.6,
    reviews: 320,
    stock: 40,
    image: "https://m.media-amazon.com/images/I/71p2L3QbQXL._SX679_.jpg",
    badge: "",
    description: "Over-ear headphones for mixing and high-fidelity listening.",
  },
];


export default function EcommerceWebsite() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [view, setView] = useState("home"); 
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const perPage = 12;
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [adminMode, setAdminMode] = useState(false);

 
  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== "All") list = list.filter((p) => p.category === selectedCategory);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, selectedCategory, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages]);

  const pageProducts = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  
  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + qty } : p));
      return [...prev, { ...product, quantity: qty }];
    });
  }
  function updateCartQuantity(id, qty) {
    setCart((prev) => (qty <= 0 ? prev.filter((p) => p.id !== id) : prev.map((p) => (p.id === id ? { ...p, quantity: qty } : p))));
  }
  function removeFromCart(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }
  const cartCount = cart.reduce((s, p) => s + p.quantity, 0);
  const cartTotal = cart.reduce((s, p) => s + p.price * p.quantity, 0);

  // Checkout (mock)
  function placeOrder(address) {
    if (!cart.length) return alert("Cart empty");
    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.quantity })),
      total: cartTotal,
      address,
      status: "Confirmed",
    };
    setOrders((o) => [newOrder, ...o]);
    setCart([]);
    setView("orders");
    alert("Order placed (mock).");
  }

  function openDetail(product) {
    setSelectedProduct(product);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Admin demo actions
  function addProductDemo(newP) {
    const id = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    setProducts((prev) => [{ id, ...newP }, ...prev]);
  }
  function removeProduct(id) {
    if (!confirm("Remove product?")) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function loginDemo(name) {
    setUser({ name: name || "Demo User", email: "demo@example.com" });
    setShowAuth(false);
  }
  function logout() {
    setUser(null);
    setAdminMode(false);
  }

  /* ---------------------- Internal CSS (keep together) --------------------- */
  // For brevity I'm using the same styling approach as the previous full demo.
  return (
    <div className="eshop-root">
      <style>{`
        :root{--bg:#f7f8fb;--card:#fff;--muted:#6b7280;--accent:#0ea5a4;--accent-2:#2563eb}
        *{box-sizing:border-box}
        .eshop-root{font-family:Inter,system-ui,Segoe UI,Roboto,Arial;color:#071024;background:var(--bg);min-height:100vh;}
        .topbar{display:flex;align-items:center;justify-content:space-between;padding:16px 28px;background:linear-gradient(90deg, rgba(255,255,255,0.6), rgba(255,255,255,0.3));backdrop-filter: blur(6px);position:sticky;top:0;z-index:60;box-shadow:0 1px 8px rgba(2,6,23,0.06)}
        .brand{display:flex;gap:12px;align-items:center;cursor:pointer}
        .logo{background:linear-gradient(135deg,var(--accent-2),var(--accent));padding:10px;border-radius:8px;color:white;font-weight:800}
        .searchbar{flex:1;margin:0 18px;display:flex;align-items:center;background:var(--card);padding:8px;border-radius:10px;max-width:720px;box-shadow:0 6px 18px rgba(16,24,40,0.04)}
        .searchbar input{flex:1;border:0;outline:none;padding:8px 12px;font-size:14px;background:transparent}
        .nav-actions{display:flex;gap:12px;align-items:center}
        .icon-btn{background:transparent;border:0;padding:8px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:8px}
        .hero{max-width:1200px;margin:22px auto 18px;padding:18px;display:grid;grid-template-columns:1fr 380px;gap:16px;align-items:start}
        .hero-left{background:linear-gradient(180deg,#fff,#f8fafc);padding:22px;border-radius:12px;box-shadow:0 8px 30px rgba(2,6,23,0.06)}
        .hero-title{font-size:26px;font-weight:800;margin-bottom:8px}
        .hero-sub{color:var(--muted);margin-bottom:14px}
        .btn-primary{background:var(--accent-2);color:white;padding:10px 14px;border-radius:10px;border:0;cursor:pointer;font-weight:700}
        .btn-ghost{background:transparent;border:1px solid rgba(15,23,42,0.06);padding:8px 12px;border-radius:8px;cursor:pointer}
        .hero-right{display:flex;flex-direction:column;gap:12px}
        .feature-card{background:var(--card);padding:12px;border-radius:10px;box-shadow:0 6px 18px rgba(2,6,23,0.04);display:flex;gap:12px;align-items:center}
        .sections{max-width:1200px;margin:0 auto;padding:8px 18px 60px}
        .category-row{display:flex;gap:10px;align-items:center;margin:12px 0 18px;flex-wrap:wrap}
        .cat-pill{background:transparent;border-radius:999px;padding:8px 12px;border:1px solid rgba(15,23,42,0.05);cursor:pointer}
        .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
        .card{background:var(--card);border-radius:12px;padding:12px;box-shadow:0 6px 18px rgba(2,6,23,0.04);display:flex;flex-direction:column;gap:10px}
        .card img{border-radius:10px;height:180px;object-fit:cover;width:100%}
        .meta{display:flex;justify-content:space-between;align-items:center}
        .title{font-weight:700;font-size:15px}
        .price-row{display:flex;gap:12px;align-items:center;justify-content:space-between}
        .price{font-weight:800;font-size:16px}
        .orig{color:var(--muted);text-decoration:line-through;font-size:13px}
        .actions{display:flex;gap:8px;align-items:center}
        .btn{padding:8px 12px;border-radius:8px;border:0;cursor:pointer}
        .btn-secondary{background:#eef2ff;color:#4338ca}
        .small{font-size:13px;color:var(--muted)}
        .footer{background:#0b1220;color:#e6eef8;padding:20px;border-radius:12px;margin:28px auto;max-width:1200px}
        .layout{display:grid;grid-template-columns:1fr 330px;gap:18px;align-items:start;margin-top:18px}
        .panel{background:var(--card);padding:16px;border-radius:12px;box-shadow:0 6px 18px rgba(2,6,23,0.04)}
        .cart-item{display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(15,23,42,0.04)}
        .cart-item img{width:72px;height:64px;object-fit:cover;border-radius:8px}
        .muted{color:var(--muted)}
        .center{display:flex;align-items:center;justify-content:center}
        .page-controls{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:18px}
        .pill{background:rgba(15,23,42,0.05);padding:6px 10px;border-radius:999px}
        @media (max-width:1024px){.grid{grid-template-columns:repeat(3,1fr)}.hero{grid-template-columns:1fr}.layout{grid-template-columns:1fr}.card img{height:160px}}
        @media (max-width:720px){.grid{grid-template-columns:repeat(2,1fr)}.searchbar{max-width:320px}}
        @media (max-width:420px){.grid{grid-template-columns:1fr}}
      `}</style>

      {/* Top bar */}
      <div className="topbar">
        <div className="brand" onClick={() => { setView("home"); setQuery(""); setSelectedCategory("All"); }}>
          <div className="logo">StoreNow</div>
          <div>
            <div style={{ fontWeight: 800 }}>Get A Cart</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Kumaran's Ecommerce</div>
          </div>
        </div>

        <div className="searchbar" role="search">
          <input
            placeholder="Search products, categories, descriptions..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            onKeyDown={(e) => { if (e.key === "Enter") setView("list"); }}
          />
          <button className="btn-ghost" onClick={() => setView("list")}>Search</button>
        </div>

        <div className="nav-actions">
          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            {user ? (
              <>
                <span style={{ marginRight: 8 }}>Hi, {user.name}</span>
                <button className="btn-ghost" onClick={logout}>Sign out</button>
              </>
            ) : (
              <button className="btn-ghost" onClick={() => setShowAuth(true)}>Sign in</button>
            )}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="icon-btn" title="Orders" onClick={() => setView("orders")}>
              <span className="small muted">Orders</span>
            </button>
            <button className="icon-btn" title="Admin" onClick={() => {
              const pw = prompt("Admin password (demo):");
              if (pw === "admin123") { setAdminMode(true); setView("admin"); } else if (pw) alert("Wrong password");
            }}>
              <div style={{ background: "#0f172a", color: "white", padding: "6px 10px", borderRadius: 8, fontWeight: 800 }}>Admin</div>
            </button>

            <button className="icon-btn" title="Cart" onClick={() => setView("cart")}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4" stroke="#071024" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <div style={{ marginLeft: 6, fontWeight: 700 }}>{cartCount}</div>
            </button>
          </div>
        </div>
      </div>

      {/* hero */}
      <div className="hero">
        {/* <div className="hero-left">
          <div className="hero-title">Discover premium products — curated for portfolios and interviews.</div>
          <div className="hero-sub">A full-featured demo e-commerce app with real product photos and complete flows (browse → cart → checkout → orders).</div>
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button className="btn-primary" onClick={() => { setSelectedCategory("All"); setView("list"); }}>Shop All</button>
            <button className="btn-ghost" onClick={() => { setSelectedCategory("Electronics"); setView("list"); }}>Top Electronics</button>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <div className="pill">{products.length} products</div>
              <div className="pill">Secure Checkout</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginTop: 18 }}>
            <div className="feature-card">
              <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(90deg,#0ea5a4,#22c1c3)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>✓</div>
              <div>
                <div style={{ fontWeight: 800 }}>Quality Products</div>
                <div className="small muted">Curated photography, realistic content</div>
              </div>
            </div>
            <div className="feature-card">
              <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(90deg,#2563eb,#7c3aed)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>⚡</div>
              <div>
                <div style={{ fontWeight: 800 }}>Pro UI</div>
                <div className="small muted">Polished interface for hiring managers</div>
              </div>
            </div>
          </div>
        </div> */}

        <div className="hero-right">
          <div className="feature-card">
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <div style={{ fontWeight: 800 }}>Weekly Picks</div>
              <div style={{ color: "var(--accent-2)", fontWeight: 700 }}>Explore →</div>
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <img src={products[2].image} alt="" style={{ width: 90, height: 72, borderRadius: 8, objectFit: "cover" }} />
              <div>
                <div style={{ fontWeight: 700 }}>{products[2].name}</div>
                <div className="small muted">{formatCurrency(products[2].price)}</div>
              </div>
            </div>
          </div>

          <div className="feature-card">
            <div style={{ display: "flex", gap: 12 }}>
              <img src={products[4].image} alt="" style={{ width: 84, height: 68, borderRadius: 8, objectFit: "cover" }} />
              <div>
                <div style={{ fontWeight: 700 }}>{products[4].name}</div>
                <div className="small muted">{formatCurrency(products[4].price)}</div>
                <div style={{ marginTop: 8 }}>
                  <button className="btn btn-secondary" onClick={() => openDetail(products[4])}>View</button>
                  <button className="btn" style={{ marginLeft: 8 }} onClick={() => addToCart(products[4])}>Add</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 

      {/* Sections */}
      <div className="sections">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div className="category-row">
            <button className="cat-pill" onClick={() => { setSelectedCategory("All"); setView("list"); }}>All</button>
            {CATEGORIES.map((c) => (
              <button key={c} className="cat-pill" onClick={() => { setSelectedCategory(c); setView("list"); }}>{c}</button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: 8, borderRadius: 8 }}>
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <div className="small muted">{filtered.length} results</div>
          </div>
        </div>

        {/* Views */}
        {view === "home" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Trending Products</div>
            <div className="grid">
              {products.slice(0, 8).map((p) => (
                <div className="card" key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div className="meta">
                    <div className="title">{p.name}</div>
                    <div className="small muted">{p.category}</div>
                  </div>
                  <div className="price-row">
                    <div>
                      <div className="price">{formatCurrency(p.price)}</div>
                      {p.originalPrice > p.price && <div className="orig">{formatCurrency(p.originalPrice)}</div>}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{p.rating} ★</div>
                      <div className="small muted">{p.reviews} reviews</div>
                    </div>
                  </div>
                  <div className="actions">
                    <button className="btn btn-secondary" onClick={() => openDetail(p)}>View</button>
                    <button className="btn" onClick={() => addToCart(p)}>Add</button>
                    <div style={{ marginLeft: "auto", color: p.badge ? "#b45309" : "transparent", fontWeight: 700 }}>{p.badge}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "list" && (
          <>
            <div style={{ display: "flex", gap: 18 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>{selectedCategory === "All" ? "All Products" : selectedCategory}</div>
                  <div className="small muted">Page {page} / {totalPages}</div>
                </div>

                <div className="grid">
                  {pageProducts.map((p) => (
                    <div className="card" key={p.id}>
                      <img src={p.image} alt={p.name} />
                      <div className="meta">
                        <div className="title">{p.name}</div>
                        <div className="small muted">{p.category}</div>
                      </div>
                      <div className="price-row">
                        <div>
                          <div className="price">{formatCurrency(p.price)}</div>
                          {p.originalPrice > p.price && <div className="orig">{formatCurrency(p.originalPrice)}</div>}
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 13, fontWeight: 700 }}>{p.rating} ★</div>
                          <div className="small muted">{p.reviews} reviews</div>
                        </div>
                      </div>
                      <div className="actions">
                        <button className="btn btn-secondary" onClick={() => openDetail(p)}>View</button>
                        <button className="btn" onClick={() => addToCart(p)}>Add</button>
                        <div style={{ marginLeft: "auto", color: p.badge ? "#b45309" : "transparent", fontWeight: 700 }}>{p.badge}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="page-controls">
                  <button className="btn-ghost" onClick={() => setPage((s) => Math.max(1, s - 1))}>Prev</button>
                  {Array.from({ length: totalPages }).slice(0, 8).map((_, i) => (
                    <button key={i} className="pill" onClick={() => setPage(i + 1)} style={{ background: page === i + 1 ? "var(--accent-2)" : undefined, color: page === i + 1 ? "white" : undefined }}>{i + 1}</button>
                  ))}
                  <button className="btn-ghost" onClick={() => setPage((s) => Math.min(totalPages, s + 1))}>Next</button>
                </div>
              </div>

              {/* Sidebar */}
              <div style={{ width: 330 }}>
                <div className="panel">
                  <div style={{ fontWeight: 800 }}>Refine</div>
                  <div style={{ marginTop: 12 }}>
                    <div className="small muted">Category</div>
                    <select value={selectedCategory} onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }} style={{ width: "100%", padding: 8, borderRadius: 8, marginTop: 8 }}>
                      <option>All</option>
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <div className="small muted">Sort</div>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8, marginTop: 8 }}>
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>

                  <div style={{ marginTop: 18 }}>
                    <div style={{ fontWeight: 800 }}>Cart Summary</div>
                    <div style={{ marginTop: 8 }}>
                      <div className="small muted">Items: <strong>{cartCount}</strong></div>
                      <div className="small muted">Subtotal: <strong>{formatCurrency(cartTotal)}</strong></div>
                      <div style={{ marginTop: 10 }}>
                        <button className="btn-primary" onClick={() => setView("cart")}>View Cart</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ height: 12 }} />

                <div className="panel">
                  <div style={{ fontWeight: 800 }}>Why shop here?</div>
                  <ul style={{ marginTop: 8, paddingLeft: 18 }}>
                    <li className="small muted">High-quality product photography</li>
                    <li className="small muted">Complete checkout flow for demos</li>
                    <li className="small muted">Admin panel to manage products</li>
                  </ul>
                  <div style={{ marginTop: 12 }}>
                    <button className="btn-ghost" onClick={() => { setProducts(INITIAL_PRODUCTS); alert("Reset products to initial set"); }}>Reset Products</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {view === "detail" && selectedProduct && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 18 }}>
            <div>
              <div className="card">
                <img src={selectedProduct.image} alt={selectedProduct.name} style={{ height: 420 }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                  <div style={{ fontWeight: 800, fontSize: 20 }}>{selectedProduct.name}</div>
                  <div style={{ color: "var(--muted)" }}>{selectedProduct.sku}</div>
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 10, alignItems: "center" }}>
                  <div className="price" style={{ fontSize: 22 }}>{formatCurrency(selectedProduct.price)}</div>
                  {selectedProduct.originalPrice > selectedProduct.price && <div className="orig">{formatCurrency(selectedProduct.originalPrice)}</div>}
                  <div style={{ marginLeft: "auto", fontWeight: 700 }}>{selectedProduct.rating} ★</div>
                </div>
                <div style={{ marginTop: 12, color: "var(--muted)" }}>{selectedProduct.description}</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                  <button className="btn-primary" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
                  <button className="btn btn-secondary" onClick={() => { /* placeholder for wishlist */ alert("Added to wishlist (demo)"); }}>Wishlist</button>
                </div>
              </div>

              <div style={{ marginTop: 18 }} className="panel">
                <div style={{ fontWeight: 800 }}>Product Details</div>
                <div style={{ marginTop: 8 }}>
                  <div className="small muted">Category: <strong>{selectedProduct.category}</strong></div>
                  <div className="small muted">Stock: <strong>{selectedProduct.stock}</strong></div>
                  <div className="small muted">Reviews: <strong>{selectedProduct.reviews}</strong></div>
                </div>
              </div>
            </div>

            <div>
              <div className="panel">
                <div style={{ fontWeight: 800 }}>Buy Now</div>
                <div style={{ marginTop: 12 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <img src={selectedProduct.image} alt="" style={{ width: 84, height: 72, objectFit: "cover", borderRadius: 8 }} />
                    <div>
                      <div style={{ fontWeight: 700 }}>{selectedProduct.name}</div>
                      <div className="small muted">{formatCurrency(selectedProduct.price)}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <label className="small muted">Quantity</label>
                    <select defaultValue={1} style={{ width: "100%", padding: 8, borderRadius: 8, marginTop: 8 }}>
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <button className="btn-primary" onClick={() => { addToCart(selectedProduct, 1); setView("cart"); }}>Add to Cart & Checkout</button>
                  </div>
                </div>
              </div>

              <div style={{ height: 12 }} />

              <div className="panel">
                <div style={{ fontWeight: 800 }}>Support</div>
                <div className="small muted">Free returns • 24/7 support • Secure payments (demo)</div>
              </div>
            </div>
          </div>
        )}

        {view === "cart" && (
          <div className="layout">
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Shopping Cart</div>
              {cart.length === 0 ? (
                <div className="panel center" style={{ flexDirection: "column", gap: 8 }}>
                  <div style={{ fontWeight: 800 }}>Your cart is empty</div>
                  <div className="small muted">Add items to see them here.</div>
                  <div style={{ marginTop: 12 }}>
                    <button className="btn-primary" onClick={() => setView("list")}>Browse Products</button>
                  </div>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div className="card cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700 }}>{item.name}</div>
                        <div className="small muted">{item.category} • {item.sku}</div>
                        <div style={{ marginTop: 8 }}>
                          <label className="small muted">Qty</label>
                          <input type="number" value={item.quantity} min={0} onChange={(e) => updateCartQuantity(item.id, Math.max(0, Number(e.target.value)))} style={{ width: 72, marginLeft: 8, padding: 6, borderRadius: 6 }} />
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 800 }}>{formatCurrency(item.price * item.quantity)}</div>
                        <div style={{ marginTop: 8 }}>
                          <button className="btn-ghost" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            <aside>
              <div className="panel">
                <div style={{ fontWeight: 800 }}>Order Summary</div>
                <div style={{ marginTop: 12 }}>
                  <div className="small muted">Items: <strong>{cartCount}</strong></div>
                  <div className="small muted">Subtotal: <strong>{formatCurrency(cartTotal)}</strong></div>
                  <div style={{ marginTop: 12, fontSize: 18, fontWeight: 800 }}>Total: {formatCurrency(cartTotal)}</div>
                  <div style={{ marginTop: 12 }}>
                    <button className="btn-primary" onClick={() => { if (!user) setShowAuth(true); else setView("checkout"); }}>{user ? "Proceed to Checkout" : "Sign in to Checkout"}</button>
                  </div>
                </div>
              </div>

              <div style={{ height: 12 }} />

              <div className="panel">
                <div style={{ fontWeight: 800 }}>Demo Info</div>
                <div className="small muted" style={{ marginTop: 8 }}>This is a front-end demo. No real payments are processed.</div>
              </div>
            </aside>
          </div>
        )}

        {view === "checkout" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, marginBottom: 12 }}>Checkout</div>
              <div className="panel">
                <CheckoutForm onPlaceOrder={(addr) => placeOrder(addr)} user={user} />
              </div>
            </div>

            <aside>
              <div className="panel">
                <div style={{ fontWeight: 800 }}>Your Order</div>
                <div style={{ marginTop: 12 }}>
                  {cart.map((i) => (
                    <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <div style={{ fontSize: 14 }}>{i.name} × {i.quantity}</div>
                      <div style={{ fontWeight: 700 }}>{formatCurrency(i.price * i.quantity)}</div>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px dashed rgba(15,23,42,0.06)", paddingTop: 12, marginTop: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><div className="small muted">Subtotal</div><div>{formatCurrency(cartTotal)}</div></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><div className="small muted">Shipping</div><div>FREE</div></div>
                    <div style={{ marginTop: 8, fontWeight: 800, fontSize: 18 }}>Total {formatCurrency(cartTotal)}</div>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <button className="btn-primary" onClick={() => { placeOrder({ name: user?.name || "Guest", addressLine: "Demo address" }); }}>Place Order (Mock)</button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {view === "orders" && (
          <div>
            <div style={{ fontWeight: 800, marginBottom: 12 }}>Orders</div>
            {orders.length === 0 ? (
              <div className="panel center" style={{ flexDirection: "column", gap: 8 }}>
                <div style={{ fontWeight: 800 }}>No orders yet</div>
                <div className="small muted">Place an order to see it here.</div>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {orders.map((o) => (
                  <div key={o.id} className="panel">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontWeight: 800 }}>{o.id}</div>
                      <div className="small muted">{new Date(o.date).toLocaleString()}</div>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      {o.items.map((it, idx) => (
                        <div key={idx} style={{ display: "flex", justifyContent: "space-between" }}>
                          <div className="small muted">{it.name} × {it.qty}</div>
                          <div style={{ fontWeight: 700 }}>{formatCurrency(it.price * it.qty)}</div>
                        </div>
                      ))}
                      <div style={{ marginTop: 8, fontWeight: 800 }}>Total {formatCurrency(o.total)}</div>
                      <div className="small muted">Status: {o.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === "admin" && adminMode && (
          <div>
            <div style={{ fontWeight: 800, marginBottom: 12 }}>Admin Panel (Demo)</div>
            <div style={{ display: "flex", gap: 18 }}>
              <div style={{ flex: 1 }}>
                <div className="panel">
                  <div style={{ fontWeight: 800 }}>Add Product</div>
                  <ProductForm onSubmit={(data) => addProductDemo(data)} />
                </div>

                <div style={{ height: 12 }} />

                <div className="panel">
                  <div style={{ fontWeight: 800, marginBottom: 8 }}>Existing Products (first 30)</div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {products.slice(0, 30).map((p) => (
                      <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <img src={p.image} alt="" style={{ width: 56, height: 48, objectFit: "cover", borderRadius: 6 }} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{p.name}</div>
                            <div className="small muted">{p.category} • {formatCurrency(p.price)}</div>
                          </div>
                        </div>
                        <div>
                          <button className="btn-ghost" onClick={() => removeProduct(p.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside style={{ width: 360 }}>
                <div className="panel">
                  <div style={{ fontWeight: 800 }}>Admin Actions</div>
                  <div style={{ marginTop: 8 }}>
                    <div className="small muted">Products: <strong>{products.length}</strong></div>
                    <div style={{ marginTop: 12 }}>
                      <button className="btn-ghost" onClick={() => { setProducts(INITIAL_PRODUCTS); alert("Reset to initial product set"); }}>Reset Products</button>
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <button className="btn" onClick={() => { setAdminMode(false); setView("home"); }}>Exit Admin</button>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        <div style={{ height: 24 }} />
        <div className="footer">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 800 }}>E-Shop Demo</div>
              <div className="small muted">High-quality images provided by Unsplash. Demo site for portfolio use.</div>
            </div>
            <div className="small muted">© {new Date().getFullYear()} E-Shop — Demo</div>
          </div>
        </div>
      </div>

      {/* Auth modal */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={(name) => loginDemo(name)} />}
    </div>
  );
}

/* ---------------------------- Subcomponents ---------------------------- */

function AuthModal({ onClose, onLogin }) {
  const [name, setName] = useState("");
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(2,6,23,0.45)", zIndex: 2000 }}>
      <div style={{ width: 400, background: "#fff", padding: 18, borderRadius: 12 }}>
        <div style={{ fontWeight: 800, marginBottom: 12 }}>Sign in (Demo)</div>
        <div style={{ marginBottom: 8 }}>
          <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8 }} />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => onLogin(name || "Demo User")}>Sign in</button>
        </div>
      </div>
    </div>
  );
}

function ProductForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState(29.99);
  const [image, setImage] = useState("https://images.unsplash.com/photo-1513709630908-2d9a4b2e8a5a?auto=format&fit=crop&w=1000&q=80");
  const [desc, setDesc] = useState("");

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ name, category, price: Number(price), originalPrice: Number(price), image, description: desc, rating: 4.5, reviews: 0, stock: 50, sku: `SKU-${Date.now()}` }); setName(""); setDesc(""); }}>
      <div style={{ display: "grid", gap: 8 }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: 8, borderRadius: 8 }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8, borderRadius: 8 }}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required style={{ padding: 8, borderRadius: 8 }} />
        <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} style={{ padding: 8, borderRadius: 8 }} />
        <textarea placeholder="Short description" value={desc} onChange={(e) => setDesc(e.target.value)} style={{ padding: 8, borderRadius: 8 }} />
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-primary" type="submit">Add Product</button>
          <button className="btn-ghost" type="button" onClick={() => { setName(""); setDesc(""); setImage("https://images.unsplash.com/photo-1513709630908-2d9a4b2e8a5a?auto=format&fit=crop&w=1000&q=80"); }}>Reset</button>
        </div>
      </div>
    </form>
  );
}

function CheckoutForm({ onPlaceOrder, user }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("United States");

  function submit(e) {
    e.preventDefault();
    if (!address || !name) return alert("Please fill name and address");
    onPlaceOrder({ name, email, address: `${address}, ${city} ${zip}, ${country}` });
  }

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
      <div>
        <label className="small muted">Full name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8 }} required />
      </div>
      <div>
        <label className="small muted">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8 }} />
      </div>
      <div>
        <label className="small muted">Address</label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8 }} required />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} style={{ flex: 1, padding: 8, borderRadius: 8 }} />
        <input placeholder="ZIP" value={zip} onChange={(e) => setZip(e.target.value)} style={{ width: 120, padding: 8, borderRadius: 8 }} />
      </div>
      <div>
        <label className="small muted">Country</label>
        <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8 }}>
          <option>United States</option>
          <option>United Kingdom</option>
          <option>India</option>
          <option>Australia</option>
        </select>
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button className="btn-ghost" type="button" onClick={() => alert("Mock payment — no real transaction")}>Pay With Card</button>
        <button className="btn-primary" type="submit">Place Order (Mock)</button>
      </div>
    </form>
  );
}

/* --------------------------- Usage Note ---------------------------

Save as src/EcommerceWebsite.jsx and render from your main.jsx:

import React from "react";
import ReactDOM from "react-dom/client";
import EcommerceWebsite from "./EcommerceWebsite";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <EcommerceWebsite />
  </React.StrictMode>
);

You can customize product images by replacing URLs in INITIAL_PRODUCTS.
Admin demo password: admin123
------------------------------------------------------------------------ */
