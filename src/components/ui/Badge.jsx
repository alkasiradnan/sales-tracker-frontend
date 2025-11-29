export default function Badge({ children, type = "default" }) {
  const colors = {
    connected: "bg-green-100 text-green-700",
    follow: "bg-yellow-100 text-yellow-700",
    danger: "bg-red-100 text-red-700",
    default: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs ${colors[type] || colors.default}`}>
      {children}
    </span>
  );
}
