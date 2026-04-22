import { useState } from "react";
import ProductForm from "../components/products/ProductForm";
import ProductList from "../components/products/ProductList";

export default function ProductsPage({ categories }) {
  const [products, setProducts] = useState([
    { id: 1, name: "iPhone 15", price: 9999, categoryId: 1 },
    { id: 2, name: "T-shirt", price: 199, categoryId: 2 },
  ]);

  // Ajouter
  function handleAdd(product) {
    const newProduct = { id: Date.now(), ...product };
    setProducts([...products, newProduct]);
  }

  // Modifier
  function handleEdit(id, updatedProduct) {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)),
    );
  }

  // Supprimer
  function handleDelete(id) {
    setProducts(products.filter((p) => p.id !== id));
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-purple-400 mb-6">Produits</h1>
      <ProductForm onAdd={handleAdd} categories={categories} />
      <ProductList
        products={products}
        categories={categories}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
