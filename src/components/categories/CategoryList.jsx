import { useState } from 'react';

export default function CategoryList({ categories, onDelete, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  function startEdit(cat) {
    setEditId(cat.id);
    setEditName(cat.name);
  }

  function confirmEdit(id) {
    if (!editName.trim()) return;
    onEdit(id, editName.trim());
    setEditId(null);
  }

  // Empty state
  if (categories.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Aucune catégorie pour l'instant.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {categories.map(cat => (
        <li
          key={cat.id}
          className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded px-4 py-3"
        >
          {editId === cat.id ? (
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="flex-1 bg-gray-700 rounded px-2 py-1 text-white focus:outline-none mr-2"
              autoFocus
            />
          ) : (
            <span className="text-white">{cat.name}</span>
          )}

          <div className="flex gap-2">
            {editId === cat.id ? (
              <button
                onClick={() => confirmEdit(cat.id)}
                className="text-green-400 hover:text-green-300 text-sm"
              >
                ✓ Sauver
              </button>
            ) : (
              <button
                onClick={() => startEdit(cat)}
                className="text-yellow-400 hover:text-yellow-300 text-sm"
              >
                ✏️ Edit
              </button>
            )}
            <button
              onClick={() => onDelete(cat.id)}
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