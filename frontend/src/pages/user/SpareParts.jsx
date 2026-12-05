import { useState } from "react";

function SpareParts() {
  const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");

const spareParts = [
    { id: 1, name: "Mobile Display", category: "Mobile", price: 2500, stock: "Available" },
    { id: 2, name: "Mobile Battery", category: "Mobile", price: 1200, stock: "Available" },
    { id: 3, name: "Laptop Keyboard", category: "Laptop", price: 1800, stock: "Available" },
    { id: 4, name: "Laptop RAM 8GB", category: "Laptop", price: 2200, stock: "Available" },
    { id: 5, name: "SSD 256GB", category: "Computer", price: 2800, stock: "Available" },
    { id: 6, name: "Charging Port", category: "Mobile", price: 600, stock: "Out of Stock" }
];

const filteredParts = spareParts.filter((part) => {
    return part.name.toLowerCase().includes(search.toLowerCase()) && (category === "All" || part.category === category);
});

  return (
    <div className="min-h-screen">
        <h1 className="text-3xl font-bold text-teal-900">Spare Parts</h1>
        <p className="mt-2 mb-6 text-gray-500">Find replacement parts for your electronic devices.</p>

        <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm md:flex-row">
            <input type="text" placeholder="Search spare parts..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600">
                <option value="All">All Categories</option>
                <option value="Mobile">Mobile</option>
                <option value="Laptop">Laptop</option>
                <option value="Computer">Computer</option>
            </select>
        </div>

        <h2 className="mt-7 mb-4 text-xl font-semibold text-gray-800">Available Components ({filteredParts.length})</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredParts.length > 0 ? filteredParts.map((part) => (
                <div key={part.id} className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
                    <div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-teal-50 text-4xl">🔧</div>
                    <p className="text-sm font-medium text-teal-700">{part.category}</p>
                    <h3 className="mt-2 text-lg font-bold text-gray-800">{part.name}</h3>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-xl font-bold text-teal-800">₹{part.price}</span>
                        <span className={`text-sm font-medium ${part.stock === "Available" ? "text-green-600" : "text-red-500"}`}>{part.stock}</span>
                    </div>
                    <button disabled={part.stock !== "Available"} className="mt-5 w-full rounded-lg bg-teal-700 py-2.5 text-white hover:bg-teal-800 disabled:bg-gray-300">View Details</button>
                </div>
            )) : (
                <p className="col-span-full rounded-lg bg-white p-8 text-center text-gray-500">No spare parts found.</p>
            )}
        </div>
        </div>
  );
}

export default SpareParts;
