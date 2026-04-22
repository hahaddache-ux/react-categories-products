import { useState } from 'react';

export default function ProductList({ products, categories, onDelete, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: '', price: '', categoryId: '' });

  function startEdit(product) {
    setEditId(product.id);
    setEditData({
      name: product.name,
      price: product.price,
      categoryId: product.categoryId,
    });
  }

  function confirmEdit(id) {
    if (!editData.name.trim() || !editData.price || !editData.categoryId) return;
    onEdit(id, {
      name: editData.name.trim(),
      price: parseFloat(editData.price),
      categoryId: parseInt(editData.categoryId),
    });
    setEditId(null);
  }

  // Helper — جيب اسم catégorie من categoryId
  function getCategoryName(categoryId) {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : 'Inconnue';
  }

  // Empty state
  if (products.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Aucun produit pour l'instant.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {products.map(product => (
        <li
          key={product.id}
          className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded px-4 py-3"
        >
          {editId === product.id ? (
            // Mode édition
            <div className="flex flex-col gap-2 flex-1 mr-2">
              <input
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="bg-gray-700 rounded px-2 py-1 text-white focus:outline-none"
                autoFocus
              />
              <input
                type="number"
                value={editData.price}
                onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                className="bg-gray-700 rounded px-2 py-1 text-white focus:outline-none"
              />
              <select
                value={editData.categoryId}
                onChange={(e) => setEditData({ ...editData, categoryId: e.target.value })}
                className="bg-gray-700 rounded px-2 py-1 text-white focus:outline-none"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            // Mode affichage
            <div className="flex flex-col">
              <span className="text-white font-medium">{product.name}</span>
              <span className="text-gray-400 text-sm">
                {product.price} MAD — {getCategoryName(product.categoryId)}
              </span>
            </div>
          )}

          <div className="flex gap-2">
            {editId === product.id ? (
              <button
                onClick={() => confirmEdit(product.id)}
                className="text-green-400 hover:text-green-300 text-sm"
              >
                ✓ Sauver
              </button>
            ) : (
              <button
                onClick={() => startEdit(product)}
                className="text-yellow-400 hover:text-yellow-300 text-sm"
              >
                ✏️ Edit
              </button>
            )}
            <button
              onClick={() => onDelete(product.id)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              🗑️ Suppr
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}