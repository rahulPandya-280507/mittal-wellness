import { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    goal: "",
    date: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Get existing bookings
    const existing = JSON.parse(localStorage.getItem("bookings")) || [];

    // Add new booking
    const updated = [...existing, formData];

    // Save to localStorage
    localStorage.setItem("bookings", JSON.stringify(updated));

    // Reset form fields 👇
    setFormData({
      name: "",
      age: "",
      goal: "",
      date: "",
    });

    // Show success message
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  }

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold text-center mb-6">
          Book Your Consultation
        </h2>

        {submitted ? (
          <p className="text-green-600 text-center font-semibold">
            ✅ Your booking request has been submitted!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="number"
              name="age"
              placeholder="Your Age"
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="text"
              name="goal"
              placeholder="Your Goal (e.g., lose 10kg)"
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="date"
              name="date"
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              Book Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Booking;
