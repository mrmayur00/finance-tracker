export const EmptyState = ({ title, message, action }) => (
  <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
    <h3 className="text-base font-semibold text-ink">{title}</h3>
    <p className="mt-2 text-sm text-slate-500">{message}</p>
    {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
  </div>
);
