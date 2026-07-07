import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { statsApi } from '../api/statsApi';
import { Card } from '../components/ui/Card';
import { LoadingState } from '../components/ui/LoadingState';
import { formatCurrency, getErrorMessage } from '../utils/formatters';

const colors = ['#2563eb', '#0f766e', '#f97316', '#7c3aed', '#dc2626', '#0891b2', '#ca8a04'];

const SummaryCard = ({ title, value, icon: Icon, accent }) => (
  <Card className="p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-2xl font-bold text-ink">{formatCurrency(value)}</p>
      </div>
      <div className={`grid h-11 w-11 place-items-center rounded-md ${accent}`}>
        <Icon size={23} />
      </div>
    </div>
  </Card>
);

export const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [trend, setTrend] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [summaryResponse, categoryResponse, trendResponse] = await Promise.all([
          statsApi.summary(),
          statsApi.byCategory(),
          statsApi.trend({ year: new Date().getFullYear() })
        ]);
        setSummary(summaryResponse.data);
        setCategoryData(categoryResponse.data);
        setTrend(trendResponse.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <LoadingState label="Loading dashboard..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
        <p className="text-sm text-slate-500">Your income, spending, and balance at a glance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard title="Net Balance" value={summary?.netBalance || 0} icon={Wallet} accent="bg-blue-50 text-brand" />
        <SummaryCard title="Total Income" value={summary?.totalIncome || 0} icon={ArrowUpCircle} accent="bg-emerald-50 text-emerald-700" />
        <SummaryCard title="Total Expense" value={summary?.totalExpense || 0} icon={ArrowDownCircle} accent="bg-orange-50 text-coral" />
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <Card className="p-5 xl:col-span-2">
          <h2 className="text-lg font-semibold text-ink">Expense Breakdown</h2>
          <div className="mt-4 h-80">
            {categoryData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="total" nameKey="category" outerRadius={105} label>
                    {categoryData.map((entry, index) => (
                      <Cell key={entry.category} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="grid h-full place-items-center text-sm text-slate-500">No expenses yet.</div>
            )}
          </div>
        </Card>

        <Card className="p-5 xl:col-span-3">
          <h2 className="text-lg font-semibold text-ink">Income vs Expense</h2>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#0f766e" strokeWidth={3} />
                <Line type="monotone" dataKey="expense" stroke="#f97316" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-semibold text-ink">Monthly Cash Flow</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="income" fill="#0f766e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
