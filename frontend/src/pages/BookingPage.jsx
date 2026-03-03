import { useState, useEffect } from "react";
import API from "../api/axios";
import { toast } from "react-toastify"; 
import { useNavigate } from "react-router-dom"; // useNavigate import

function BookingPage() {
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    vehicleNumber: "",
    serviceType: "",
    date: "",
    time: "",
  });

  const [services, setServices] = useState([
    { _id: "default1", name: "Full Service" },
    { _id: "default2", name: "Body Wash" },
    { _id: "default3", name: "Oil Change" },
    { _id: "default4", name: "Engine Tune-up" }
  ]);

  const navigate = useNavigate(); // navigate function 

  useEffect(() => {
    API.get("/services")
      .then((res) => {
        if (res.data.length > 0) {
          setServices(res.data);
        }
      })
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Submitting Form:", form);
      
      await API.post("/bookings", form);
      
     
      toast.success("Booking Submitted Successfully!");

      // ✅ Customer Dashboard 
      navigate("/customer-dashboard"); 
      
      
      setForm({
        customerName: "",
        phone: "",
        vehicleNumber: "",
        serviceType: "",
        date: "",
        time: "",
      });
    } catch (error) {
      console.error("Booking Error:", error.response?.data);
      
      toast.error(error.response?.data?.message || "Booking failed! Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Book Vehicle Service
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={form.customerName}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Vehicle Number"
            value={form.vehicleNumber}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })}
            required
          />

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            required
          >
            <option value="">Select Service</option>
            {services.map((s) => (
              <option key={s._id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              value={form.date}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
            <input
              type="time"
              value={form.time}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md active:scale-95"
          >
            Submit Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingPage;