import React, { useEffect, useState } from "react";
import { getUser } from "../utils/auth";
import api, { cancelBooking } from "../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  async function loadBookings() {
    setLoading(true);
    const user = getUser();
    if (!user) {
      setBookings([]);
      setLoading(false);
      return;
    }
    try {
      const res = await api.get(`/api/bookings/user/${user.id}`);
      setBookings(res.data || []);
    } catch (err) {
      console.error(err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }
   useEffect(() => {
    loadBookings();
  }, []);

  async function handleCancel(bookingId) {
  if (!window.confirm("Cancel this booking?")) return;
  setCancellingId(bookingId);

  try {
    const user = getUser();  // get logged-in user
    await api.delete(`/api/bookings/cancel/${bookingId}`, {
      params: { userId: user.id },   // <-- important
    });

    setBookings(prev => prev.filter(b => b.id !== bookingId));
    alert("Booking cancelled");
  } catch (err) {
    console.error("Cancel failed", err);
    const srv = err?.response?.data;
    alert((typeof srv === "string" && srv) || err.message || "Cancel failed");
  } finally {
    setCancellingId(null);
  }
}

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul className="space-y-3">
          {bookings.map(b => (
            <li key={b.id} className="p-4 border rounded shadow flex justify-between items-start">
               <div>
                <h3 className="font-bold">{b.event?.title || "Event"}</h3>
                <p className="text-sm text-gray-600">
                  {b.event?.location} • {b.event?.date}
                </p>
                <p className="text-xs text-gray-500">
                  Booked on {b.bookingDate ? new Date(b.bookingDate).toLocaleString() : "N/A"}
                </p>
              </div>

              <div className="ml-4">
                <button
                  onClick={() => handleCancel(b.id)}
                  disabled={cancellingId === b.id}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  {cancellingId === b.id ? "Cancelling..." : "Cancel"}
                </button>
              </div>
               </li>
          ))}
        </ul>
      )}
    </div>
  );
}
