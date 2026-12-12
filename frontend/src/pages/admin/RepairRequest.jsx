function RepairRequest() {
    return (
        <div className="min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-teal-900">Repair Requests</h1>
                <p className="text-gray-500 mt-2">
                    View and manage customer repair requests.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    All Repair Requests
                </h2>
                <p className="text-gray-500 text-sm">
                    Customer repair request details will be displayed here.
                </p>
            </div>
        </div>
    );
}

export default RepairRequest;