import CategoryForm from '../components/categories/CategoryForm';
import CategoryList from '../components/categories/CategoryList';

export default function CategoriesPage({ categories, setCategories }) {

  function handleAdd(name) {
    const newCategory = { id: Date.now(), name };
    setCategories([...categories, newCategory]);
  }

  function handleEdit(id, newName) {
    setCategories(categories.map(cat =>
      cat.id === id ? { ...cat, name: newName } : cat
    ));
  }

  function handleDelete(id) {
    setCategories(categories.filter(cat => cat.id !== id));
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-purple-400 mb-6">Catégories</h1>
      <CategoryForm onAdd={handleAdd} />
      <CategoryList
        categories={categories}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}