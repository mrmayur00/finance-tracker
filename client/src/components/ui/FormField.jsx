export const FormField = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
    {children}
  </label>
);

export const inputClass =
  'focus-ring h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-ink placeholder:text-slate-400';
