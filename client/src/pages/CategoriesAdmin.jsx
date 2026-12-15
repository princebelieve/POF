import { useState } from 'react';
import { API } from '../data/catalog';

export default function CategoriesAdmin({ token, categories, setCategories, setProducts, notify }) {
  const [newName, setNewName] = useState('');
  const [edits, setEdits] = useState({});
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  async function createCategory(event) {
    event.preventDefault();
    setBusy('create'); setError('');
    try {
      const response = await fetch(`${API}/api/categories`, { method: 'POST', headers, body: JSON.stringify({ name: newName }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not create this category.');
      setCategories((current) => [...current, data.name].sort((a, b) => a.localeCompare(b)));
      setNewName(''); notify('Category added');
    } catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }

  async function renameCategory(previousName) {
    const name = String(edits[previousName] ?? previousName).trim();
    if (!name || name === previousName) return;
    setBusy(previousName); setError('');
    try {
      const response = await fetch(`${API}/api/categories/${encodeURIComponent(previousName)}`, { method: 'PUT', headers, body: JSON.stringify({ name }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not rename this category.');
      setCategories((current) => current.map((category) => category === previousName ? data.name : category).sort((a, b) => a.localeCompare(b)));
      setProducts((current) => current.map((product) => product.category === previousName ? { ...product, category: data.name } : product));
      setEdits((current) => { const next = { ...current }; delete next[previousName]; return next; });
      notify('Category renamed');
    } catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }

  async function deleteCategory(name) {
    if (!window.confirm(`Remove “${name}”? Products using it must be moved first.`)) return;
    setBusy(name); setError('');
    try {
      const response = await fetch(`${API}/api/categories/${encodeURIComponent(name)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not remove this category.');
      setCategories((current) => current.filter((category) => category !== name));
      notify('Category removed');
    } catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }

  return <section className="category-management">
    <p>Organise the shop menu. Renaming a category also updates its products.</p>
    <form className="admin-form" onSubmit={createCategory}>
      <h2>Add a category</h2>
      <label>Category name<input required maxLength="80" value={newName} onChange={(event) => setNewName(event.target.value)} /></label>
      <button className="shop-now" disabled={busy === 'create'}>{busy === 'create' ? 'ADDING...' : 'ADD CATEGORY'}</button>
    </form>
    <h2>Shop categories ({categories.length})</h2>
    <div className="admin-products">{categories.map((category) => <div key={category}>
      <input aria-label={`Edit ${category}`} maxLength="80" value={edits[category] ?? category} onChange={(event) => setEdits((current) => ({ ...current, [category]: event.target.value }))} />
      <button type="button" disabled={busy === category || !String(edits[category] ?? category).trim() || (edits[category] ?? category) === category} onClick={() => renameCategory(category)}>Rename</button>
      <button type="button" disabled={busy === category} onClick={() => deleteCategory(category)}>Remove</button>
    </div>)}</div>
    {error && <p className="error" role="alert">{error}</p>}
  </section>;
}
