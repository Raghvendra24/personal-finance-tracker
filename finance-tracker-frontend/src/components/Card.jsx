export default function Card({ title, children, color = "white" }) {
  const colorClasses = {
    white: "bg-white",
    green: "bg-green-100",
    red: "bg-red-100",
    blue: "bg-blue-100",
    purple: "bg-purple-100",
  };

  return (
    <div
      className={`${colorClasses[color]} p-6 rounded-2xl shadow-md border border-gray-200`}
    >
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
}
