export const LoadingState = ({ label = 'Loading...' }) => (
  <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-sm text-slate-500">
    {label}
  </div>
);
