import React from 'react';

const PreviousPurchases = () => {
    // This is a placeholder component.
    // In a real app, you would fetch this data from an '/orders' or '/purchases' endpoint.
    const mockPurchases = [
        { id: 101, title: "Vintage Leather Jacket", price: 75.00, date: "2024-08-15", image_url: "https://placehold.co/100x100/52525B/FFFFFF?text=Jacket" },
        { id: 102, title: "Classic Novel Set", price: 25.50, date: "2024-07-22", image_url: "https://placehold.co/100x100/52525B/FFFFFF?text=Books" },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Purchase History</h1>
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="space-y-4">
                    {mockPurchases.length > 0 ? (
                         mockPurchases.map(item => (
                            <div key={item.id} className="flex items-center justify-between p-4 border rounded-md">
                                <div className="flex items-center space-x-4">
                                    <img src={item.image_url} alt={item.title} className="w-16 h-16 object-cover rounded-md" />
                                    <div>
                                        <h3 className="font-semibold text-lg">{item.title}</h3>
                                        <p className="text-gray-600">Purchased on: {item.date}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="font-semibold text-lg">${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                         ))
                    ) : (
                        <p className="text-center text-gray-500">You have no past purchases.</p>
                    )}
                </div>
                 <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-700">
                    <p className="font-bold">Note:</p>
                    <p>This is a demonstration page. The purchase history is not yet connected to the backend.</p>
                </div>
            </div>
        </div>
    );
};

export default PreviousPurchases;