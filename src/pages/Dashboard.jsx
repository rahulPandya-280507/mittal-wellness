import { useEffect, useState } from "react";

function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {bookings.length === 0 ? (
          <p className="text-gray-600">No bookings yet.</p>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-2">{booking.name}</h2>

                <p className="text-gray-600">Age: {booking.age}</p>

                <p className="text-gray-600">Goal: {booking.goal}</p>

                <p className="text-gray-600">Date: {booking.date}</p>
              </div>
            ))}
          </div>
        )}
        <button
          onClick={() => {
            localStorage.removeItem("isAdmin");
            window.location.href = "/";
          }}
          className="mb-6 mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </section>
  );
}

export default Dashboard;
