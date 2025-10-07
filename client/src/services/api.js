import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // change if your backend port differs
  headers: {
    "Content-Type": "application/json"
  }
});
export default api;


export async function bookEvent(userId, eventId) {
  const res = await api.post(`/api/bookings/book?userId=${userId}&eventId=${eventId}`);
  return res.data;
}
export async function getUserBookings(userId) {
  const res = await api.get(`/api/bookings/user/${userId}`);
  return res.data;
}
export async function cancelBooking(bookingId) {
  const res = await api.delete(`/api/bookings/cancel/${bookingId}`);
  return res.data;
}


