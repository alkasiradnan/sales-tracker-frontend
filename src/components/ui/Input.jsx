export default function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <input
        {...props}
        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary"
      />
    </div>
  );
}
