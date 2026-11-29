import { useState } from "react";

function TrackRepair() {
  const [bookingId, setBookingId] = useState("");
  const [showStatus, setShowStatus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowStatus(bookingId.trim().toUpperCase() === "RT1024");
  };

  const statuses = ["Booking Confirmed", "Repair Accepted", "Repair In Progress", "Repair Completed"];

  return (
    <div className="min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Track Your Repair</h1>
        <p className="mt-2 text-slate-500">Check the progress of your electronics repair.</p>
      </div>
      <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit}>
          <label className="mb-2 block text-sm font-medium text-slate-700">Repair Booking ID</label>
          <input type="text" value={bookingId} onChange={(e) => setBookingId(e.target.value)} placeholder="Enter your booking ID" required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />
          <button type="submit" className="mt-4 w-full rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800">Track Repair</button>
        </form>
        {showStatus && (
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="text-xl font-semibold text-slate-800">Repair Progress</h2>
            <p className="mt-2 text-sm text-slate-500">Booking ID: RT1024 (Demo record)</p>
            <div className="mt-6 space-y-5">
              {statuses.map((status, index) => (
                <div key={status} className="flex items-center gap-4">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${index === 0 ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-400"}`}>
                    {index + 1}
                  </div>
                  <p className={`font-medium ${index === 0 ? "text-teal-700" : "text-slate-400"}`}>{status}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {bookingId.trim() && !showStatus && (
          <p className="mt-4 text-sm text-red-600">No demo booking found. Try RT1024.</p>
        )}
      </div>
    </div>
  );
}

export default TrackRepair;