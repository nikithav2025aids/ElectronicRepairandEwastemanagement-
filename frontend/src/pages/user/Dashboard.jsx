import { Link } from "react-router-dom";

function Dashboard() {
  const username = sessionStorage.getItem("username") || "User";

  const features = [
    { title: "Repair Services", description: "Explore electronics repair services.", icon: "🔧", path: "/repairservice" },
    { title: "Book a Repair", description: "Schedule a repair for your device.", icon: "📅", path: "/bookrepair" },
    { title: "Spare Parts", description: "Explore available electronic spare parts.", icon: "⚙️", path: "/spareparts" }
  ];

  return (
    <div className="min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Welcome, {username}!</h1>
        <p className="mt-2 text-slate-500">Welcome to ReTechLoop. Repair First. Reuse More. Recycle Responsibly.</p>
      </div>
      <h2 className="mb-5 text-xl font-semibold text-slate-800">Explore Our Services</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {features.map((item) => (
          <Link key={item.title} to={item.path} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-500 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-2xl">{item.icon}</div>
            <h3 className="text-lg font-semibold text-slate-800">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{item.description}</p>
            <p className="mt-5 text-sm font-semibold text-teal-700">Explore <span>→</span></p>
          </Link>
        ))}
      </div>
      <div className="mt-9 rounded-xl bg-teal-50 p-6">
        <h2 className="text-lg font-semibold text-teal-900">How ReTechLoop Works</h2>
        <p className="mt-2 text-sm leading-6 text-teal-800">Choose a repair service, book your device repair and give your electronics a longer life through responsible reuse and recycling.</p>
      </div>
    </div>
  );
}

export default Dashboard;
