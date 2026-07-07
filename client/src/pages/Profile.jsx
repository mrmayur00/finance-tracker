import { Mail, UserCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/formatters';

export const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Profile</h1>
        <p className="text-sm text-slate-500">Your FinTrack account details.</p>
      </div>

      <Card className="max-w-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-md bg-blue-50 text-brand">
            <UserCircle size={34} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">{user?.name}</h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
              <Mail size={16} />
              {user?.email}
            </div>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Account created</dt>
            <dd className="mt-1 font-semibold text-ink">{formatDate(user?.createdAt) || 'Available after next login'}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Auth method</dt>
            <dd className="mt-1 font-semibold text-ink">JWT secured session</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
};
