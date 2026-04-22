import { useState } from 'react';

export default function ProductForm({ onAdd, categories }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !price || !categoryId) return;
    onAdd({ name: name.trim(), price: parseFloat(price), categoryId: parseInt(categoryId) });
    setName('');
    setPrice('');
    setCategoryId('');
  }

  const isValid = name.trim() && price && categoryId;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6">

      {/* Nom */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom du produit..."
        className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
      />

      {/* Prix */}
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Prix..."
        min="0"
        className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
      />

      {/* Catégorie */}
      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-purple-500"
      >
        <option value="">-- Choisir une catégorie --</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Bouton */}
      <button
        type="submit"
        disabled={!isValid}
        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded transition"
      >
        Ajouter
      </button>

    </form>
  );
}