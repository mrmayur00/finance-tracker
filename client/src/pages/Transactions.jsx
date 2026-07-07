import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { categoryApi } from '../api/categoryApi';
import { transactionApi } from '../api/transactionApi';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { inputClass } from '../components/ui/FormField';
import { LoadingState } from '../components/ui/LoadingState';
import { Modal } from '../components/ui/Modal';
import { formatCurrency, formatDate, getErrorMessage } from '../utils/formatters';

export const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ type: '', category: '', search: '', startDate: '', endDate: '', page: 1, limit: 8 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalTransaction, setModalTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeParams = useMemo(() => {
    return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));
  }, [filters]);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const response = await transactionApi.list(activeParams);
      setTransactions(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await categoryApi.list({ limit: 100 });
      setCategories(response.data.items);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [activeParams]);

  const openCreate = () => {
    setModalTransaction(null);
    setIsModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (modalTransaction) {
        await transactionApi.update(modalTransaction._id, payload);
        toast.success('Transaction updated.');
      } else {
        await transactionApi.create(payload);
        toast.success('Transaction added.');
      }
      setIsModalOpen(false);
      await loadTransactions();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (transaction) => {
    if (!window.confirm(`Delete "${transaction.description || transaction.category}"?`)) return;
    try {
      await transactionApi.remove(transaction._id);
      toast.success('Transaction deleted.');
      await loadTransactions();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value, page: 1 }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-ink">Transactions</h1>
          <p className="text-sm text-slate-500">Track every income and expense entry.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={18} />
          Add Transaction
        </Button>
      </div>

      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-6">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={18} />
            <input className={`${inputClass} pl-10`} placeholder="Search description" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} />
          </div>
          <select className={inputClass} value={filters.type} onChange={(event) => updateFilter('type', event.target.value)}>
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select className={inputClass} value={filters.category} onChange={(event) => updateFilter('category', event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category.name}>{category.name}</option>
            ))}
          </select>
          <input className={inputClass} type="date" value={filters.startDate} onChange={(event) => updateFilter('startDate', event.target.value)} />
          <input className={inputClass} type="date" value={filters.endDate} onChange={(event) => updateFilter('endDate', event.target.value)} />
        </div>
      </Card>

      {loading ? (
        <LoadingState label="Loading transactions..." />
      ) : transactions.length ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((transaction) => (
                  <tr key={transaction._id} className="bg-white">
                    <td className="px-4 py-3 text-slate-600">{formatDate(transaction.date)}</td>
                    <td className="px-4 py-3 font-medium text-ink">{transaction.description || 'Untitled'}</td>
                    <td className="px-4 py-3 text-slate-600">{transaction.category}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${transaction.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${transaction.type === 'income' ? 'text-emerald-700' : 'text-orange-700'}`}>
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button variant="secondary" className="h-9 w-9 px-0" onClick={() => { setModalTransaction(transaction); setIsModalOpen(true); }} aria-label="Edit transaction">
                          <Edit2 size={16} />
                        </Button>
                        <Button variant="danger" className="h-9 w-9 px-0" onClick={() => handleDelete(transaction)} aria-label="Delete transaction">
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
            <span>{pagination.total} transactions</span>
            <div className="flex gap-2">
              <Button variant="secondary" disabled={pagination.page <= 1} onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}>Previous</Button>
              <Button variant="secondary" disabled={pagination.page >= pagination.pages} onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}>Next</Button>
            </div>
          </div>
        </Card>
      ) : (
        <EmptyState title="No transactions found" message="Add a transaction or adjust your filters." action={<Button onClick={openCreate}><Plus size={18} />Add Transaction</Button>} />
      )}

      {isModalOpen ? (
        <Modal title={modalTransaction ? 'Edit Transaction' : 'Add Transaction'} onClose={() => setIsModalOpen(false)}>
          <TransactionForm transaction={modalTransaction} categories={categories} onSubmit={handleSave} saving={saving} />
        </Modal>
      ) : null}
    </div>
  );
};
