import { useState } from "react";
function BookRepair() {
  const [formData, setFormData] = useState({ device: "", model: "", issue: "", description: "", date: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking form completed. Backend integration will be added later.");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-slate-800">Book a Repair</h1>
        <p className="mt-2 text-slate-500">Enter your device details to request a repair.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Device Type</label>
          <select name="device" value={formData.device} onChange={handleChange} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600">
            <option value="">Select Device</option>
            <option value="Mobile">Mobile</option>
            <option value="Laptop">Laptop</option>
            <option value="Television">Television</option>
            <option value="Desktop">Desktop</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Brand / Model</label>
          <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="Enter brand and model" required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Repair Issue</label>
          <select name="issue" value={formData.issue} onChange={handleChange} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600">
            <option value="">Select Issue</option>
            <option value="Display Problem">Display Problem</option>
            <option value="Battery Problem">Battery Problem</option>
            <option value="Charging Problem">Charging Problem</option>
            <option value="Software Problem">Software Problem</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Problem Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe the problem with your device" rows="4" required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Preferred Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split("T")[0]} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />
        </div>
        <button type="submit" className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white transition hover:bg-teal-800">Submit Request</button>
      </form>
    </div>
  );
}

export default BookRepair;
