import { useState } from "react";
import CategoriesPage from "./pages/CategoriesPage";
import ProductsPage from "./pages/ProductsPage";

export default function App() {
  const [page, setPage] = useState("categories");

  // Categories hna f App.jsx baash ProductsPage tqdr twصل ليها
  const [categories, setCategories] = useState([
    { id: 1, name: "Électronique" },
    { id: 2, name: "Vêtements" },
  ]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="bg-gray-900 px-6 py-4 flex gap-6 border-b border-gray-800">
        <button
          onClick={() => setPage("categories")}
          className={
            page === "categories"
              ? "text-purple-400 font-bold"
              : "text-gray-400 hover:text-white"
          }
        >
          Catégories
        </button>
        <button
          onClick={() => setPage("products")}
          className={
            page === "products"
              ? "text-purple-400 font-bold"
              : "text-gray-400 hover:text-white"
          }
        >
          Produits
        </button>
      </nav>

      <main className="p-6">
        {page === "categories" && (
          <CategoriesPage
            categories={categories}
            setCategories={setCategories}
          />
        )}
        {page === "products" && <ProductsPage categories={categories} />}
      </main>
    </div>
  );
}
