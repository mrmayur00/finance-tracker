import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { FormField, inputClass } from '../ui/FormField';
import { toInputDate } from '../../utils/formatters';

const emptyForm = {
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: toInputDate()
};

export const TransactionForm = ({ transaction, categories, onSubmit, saving }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (transaction) {
      setForm({
        type: transaction.type,
        amount: transaction.amount,
        category: transaction.category,
        description: transaction.description || '',
        date: toInputDate(transaction.date)
      });
    } else {
      setForm(emptyForm);
    }
  }, [transaction]);

  const visibleCategories = categories.filter((category) => category.type === form.type);

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Type">
          <select className={inputClass} value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value, category: '' }))}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </FormField>
        <FormField label="Amount">
          <input className={inputClass} type="number" min="0.01" step="0.01" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} required />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Category">
          <select className={inputClass} value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} required>
            <option value="">Select category</option>
            {visibleCategories.map((category) => (
              <option key={category._id} value={category.name}>{category.name}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Date">
          <input className={inputClass} type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} required />
        </FormField>
      </div>

      <FormField label="Description">
        <input className={inputClass} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} placeholder="Optional note" />
      </FormField>

      <div className="flex justify-end">
        <Button type="submit" disabled={saving}>
          <Save size={17} />
          {saving ? 'Saving...' : 'Save transaction'}
        </Button>
      </div>
    </form>
  );
};
