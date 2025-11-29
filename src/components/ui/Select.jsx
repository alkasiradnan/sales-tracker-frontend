export default function Select({ label, children, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <select
        {...props}
        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary"
      >
        {children}
      </select>
    </div>
  );
}
