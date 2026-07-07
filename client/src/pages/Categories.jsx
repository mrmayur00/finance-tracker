import { Edit2, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { categoryApi } from '../api/categoryApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { FormField, inputClass } from '../components/ui/FormField';
import { LoadingState } from '../components/ui/LoadingState';
import { Modal } from '../components/ui/Modal';
import { getErrorMessage } from '../utils/formatters';

const emptyForm = { name: '', type: 'expense', icon: 'circle', color: '#2563eb' };

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const response = await categoryApi.list({ limit: 100 });
      setCategories(response.data.items);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const openModal = (category = null) => {
    setEditing(category);
    setForm(category ? { name: category.name, type: category.type, icon: category.icon, color: category.color } : emptyForm);
    setIsModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await categoryApi.update(editing._id, form);
        toast.success('Category updated.');
      } else {
        await categoryApi.create(form);
        toast.success('Category created.');
      }
      setIsModalOpen(false);
      await loadCategories();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete "${category.name}"?`)) return;
    try {
      await categoryApi.remove(category._id);
      toast.success('Category deleted.');
      await loadCategories();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-ink">Categories</h1>
          <p className="text-sm text-slate-500">Default categories are available to everyone; custom categories are yours to manage.</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus size={18} />
          Add Category
        </Button>
      </div>

      {loading ? (
        <LoadingState label="Loading categories..." />
      ) : categories.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Card key={category._id} className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="h-10 w-10 shrink-0 rounded-md" style={{ backgroundColor: category.color }} />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{category.name}</p>
                    <p className="text-sm capitalize text-slate-500">{category.type} {category.isDefault ? 'default' : 'custom'}</p>
                  </div>
                </div>
                {!category.isDefault ? (
                  <div className="flex gap-2">
                    <Button variant="secondary" className="h-9 w-9 px-0" onClick={() => openModal(category)} aria-label="Edit category">
                      <Edit2 size={16} />
                    </Button>
                    <Button variant="danger" className="h-9 w-9 px-0" onClick={() => handleDelete(category)} aria-label="Delete category">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState title="No categories yet" message="Create your first custom category." action={<Button onClick={() => openModal()}><Plus size={18} />Add Category</Button>} />
      )}

      {isModalOpen ? (
        <Modal title={editing ? 'Edit Category' : 'Add Category'} onClose={() => setIsModalOpen(false)}>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <FormField label="Name">
              <input className={inputClass} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label="Type">
                <select className={inputClass} value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </FormField>
              <FormField label="Icon">
                <input className={inputClass} value={form.icon} onChange={(event) => setForm((current) => ({ ...current, icon: event.target.value }))} />
              </FormField>
              <FormField label="Color">
                <input className={`${inputClass} h-10 p-1`} type="color" value={form.color} onChange={(event) => setForm((current) => ({ ...current, color: event.target.value }))} />
              </FormField>
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={saving}>
                <Save size={17} />
                {saving ? 'Saving...' : 'Save category'}
              </Button>
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  );
};
