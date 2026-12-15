import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "./Home.css";

/* Sample products (frontend only). Later this list will come from the backend,
   and only products with stage "accepted" will be returned. */
const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Earbuds", category: "Electronics", price: 1499, emoji: "🎧" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 2999, emoji: "⌚" },
  { id: 3, name: "Cotton T-Shirt", category: "Fashion", price: 499, emoji: "👕" },
  { id: 4, name: "Running Shoes", category: "Sports", price: 1999, emoji: "👟" },
  { id: 5, name: "Non-stick Pan", category: "Home & Kitchen", price: 899, emoji: "🍳" },
  { id: 6, name: "Face Wash", category: "Beauty", price: 249, emoji: "🧴" },
  { id: 7, name: "Story Book", category: "Books", price: 299, emoji: "📚" },
  { id: 8, name: "Toy Car", category: "Toys", price: 399, emoji: "🚗" },
];

const CATEGORIES = ["All", ...new Set(SAMPLE_PRODUCTS.map((p) => p.category))];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  let allowed = false;
  try {
    allowed = sessionStorage.getItem("userLoggedIn") === "1";
  } catch {
    allowed = false;
  }

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SAMPLE_PRODUCTS.filter(
      (p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(q)
    );
  }, [search, category]);

  if (!allowed) return <Navigate to="/login" replace />;

  function logout() {
    try {
      sessionStorage.removeItem("userLoggedIn");
    } catch {
      /* ignore */
    }
    navigate("/login", { replace: true });
  }

  return (
    <div className="uh-page">
      <header className="uh-header">
        <h1>Shop</h1>
        <button type="button" className="uh-logout" onClick={logout}>
          Log out
        </button>
      </header>

      <p className="uh-note">
        Sample products for now. Once the backend is ready, only products accepted by the admin will show here.
      </p>

      <div className="uh-tools">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="uh-empty">No products found.</p>
      ) : (
        <div className="uh-grid">
          {shown.map((p) => (
            <article key={p.id} className="uh-card">
              <div className="uh-img" aria-hidden="true">
                {p.emoji}
              </div>
              <h3>{p.name}</h3>
              <span className="uh-cat">{p.category}</span>
              <strong>₹{p.price.toLocaleString("en-IN")}</strong>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
