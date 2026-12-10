import { useState } from "react"

function SpareParts() {
    const [search,setSearch] = useState("")
    const [category,setCategory] = useState("All")
    const [selectedPart,setSelectedPart] = useState(null)

    const parts = [
        {id:1,name:"Mobile Display",category:"Mobile",price:2500,stock:10,description:"High-quality replacement display for smartphones. Provides clear visuals and smooth touch response."},
        {id:2,name:"Mobile Battery",category:"Mobile",price:1200,stock:15,description:"Replacement smartphone battery with reliable backup and performance."},
        {id:3,name:"Laptop Keyboard",category:"Laptop",price:1800,stock:8,description:"Compatible replacement keyboard for laptops with comfortable typing experience."},
        {id:4,name:"Laptop RAM 8GB",category:"Laptop",price:2200,stock:12,description:"8GB RAM module to improve laptop performance and multitasking."},
        {id:5,name:"SSD 256GB",category:"Computer",price:2800,stock:6,description:"256GB SSD for faster boot time, file transfer and system performance."},
        {id:6,name:"Charging Port",category:"Mobile",price:600,stock:0,description:"Replacement charging port for smartphones. Suitable for repairing charging connection issues."}
    ]

    const filteredParts = parts.filter(part =>
        part.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || part.category === category)
    )

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Spare Parts</h2>

            <div className="flex gap-4 mb-8">
                <input type="text" placeholder="Search spare parts..." value={search} onChange={(e)=>setSearch(e.target.value)} className="border rounded-lg px-4 py-2 w-full max-w-md outline-none focus:ring-2 focus:ring-teal-500"/>
                <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border rounded-lg px-4 py-2 outline-none">
                    <option value="All">All Categories</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Computer">Computer</option>
                </select>
            </div>

            <h3 className="text-xl font-semibold mb-5">Available Components ({filteredParts.length})</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredParts.map(part => (
                    <div key={part.id} className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition">
                        <p className="text-sm text-teal-700 mb-3">{part.category}</p>
                        <h3 className="text-xl font-semibold text-gray-800 mb-5">{part.name}</h3>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-teal-800">₹{part.price}</h3>
                            <span className={part.stock > 0 ? "text-green-600" : "text-red-500"}>
                                {part.stock > 0 ? "Available" : "Out of Stock"}
                            </span>
                        </div>
                        <button onClick={()=>setSelectedPart(part)} className="w-full bg-teal-700 text-white py-3 rounded-lg hover:bg-teal-800 transition">
                            View Details
                        </button>
                    </div>
                ))}
            </div>

            {filteredParts.length === 0 && (
                <p className="text-center text-gray-500 mt-10">No spare parts found.</p>
            )}

            {selectedPart && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl p-7 w-full max-w-md shadow-xl">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-2xl font-bold text-gray-800">Part Details</h2>
                            <button onClick={()=>setSelectedPart(null)} className="text-gray-500 text-2xl hover:text-red-500">&times;</button>
                        </div>

                        <p className="text-sm text-teal-700 mb-2">{selectedPart.category}</p>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">{selectedPart.name}</h3>
                        <p className="text-gray-600 mb-5">{selectedPart.description}</p>

                        <div className="border-t pt-4 space-y-3">
                            <p className="flex justify-between"><span className="text-gray-600">Price</span><span className="font-semibold text-teal-800">₹{selectedPart.price}</span></p>
                            <p className="flex justify-between"><span className="text-gray-600">Stock</span><span className="font-semibold">{selectedPart.stock} units</span></p>
                            <p className="flex justify-between"><span className="text-gray-600">Availability</span><span className={selectedPart.stock > 0 ? "text-green-600" : "text-red-500"}>{selectedPart.stock > 0 ? "Available" : "Out of Stock"}</span></p>
                        </div>

                        <button onClick={()=>setSelectedPart(null)} className="w-full bg-teal-700 text-white py-3 rounded-lg mt-6 hover:bg-teal-800">
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SpareParts