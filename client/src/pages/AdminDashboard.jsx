// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const initialForm = {
  title: "",
  description: "",
  date: "",
  location: "",
  totalSeats: 50,
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [events, setEvents] = useState([]);
  const [msg, setMsg] = useState(null);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState(null);

  // load events
  async function loadEvents() {
    try {
      const res = await api.get("/api/events/all");
      setEvents(res.data || []);
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "Failed to load events" });
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "totalSeats" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!form.title.trim()) return setMsg({ type: "error", text: "Title is required" });
    if (!form.date) return setMsg({ type: "error", text: "Date is required" });
    if (!form.location.trim()) return setMsg({ type: "error", text: "Location is required" });

    const payload = {
      title: form.title,
      description: form.description,
      date: form.date,
      location: form.location,
      totalSeats: form.totalSeats,
      availableSeats: form.totalSeats,
    };

    try {
      setSaving(true);

      if (editingId) {
        // update event
        await api.put(`/api/events/${editingId}`, payload);
        setMsg({ type: "success", text: "Event updated successfully" });
      } else {
        // create new event
        await api.post("/api/events/create", payload);
        setMsg({ type: "success", text: "Event created successfully" });
      }

      setForm(initialForm);
      setEditingId(null);
      loadEvents();
    } catch (err) {
      console.error(err);
      const server = err?.response?.data;
      const text =
        (typeof server === "string" && server) ||
        (server && server.message) ||
        err.message ||
        "Failed to save event";
      setMsg({ type: "error", text });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (ev) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      description: ev.description,
      date: ev.date,
      location: ev.location,
      totalSeats: ev.totalSeats,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await api.delete(`/api/events/${id}`);
      setEvents((prev) => prev.filter((e) => e.id !== id));
      setMsg({ type: "success", text: "Event deleted successfully" });
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "Failed to delete event" });
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Admin — {editingId ? "Edit Event" : "Create Event"}
      </h2>

      {msg && (
        <div
          className={`mb-4 p-3 rounded text-sm ${
            msg.type === "error"
              ? "bg-red-50 text-red-700"
              : "bg-green-50 text-green-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Create / Edit Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Event title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium">Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Total seats</label>
            <input
              name="totalSeats"
              type="number"
              value={form.totalSeats}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : editingId
              ? "Update Event"
              : "Create Event"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate("/events")}
            className="px-4 py-2 border rounded"
          >
            Back to events
          </button>
        </div>
      </form>

      {/* Events list */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold mb-3">Existing Events</h3>
        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          <ul className="space-y-3">
            {events.map((ev) => (
              <li
                key={ev.id}
                className="p-4 border rounded flex justify-between items-center"
              >
                <div>
                  <h4 className="font-bold">{ev.title}</h4>
                  <p className="text-sm text-gray-600">
                    {ev.location} • {ev.date}
                  </p>
                  <p className="text-xs text-gray-500">
                    Seats: {ev.availableSeats}/{ev.totalSeats}
                  </p>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(ev)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ev.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
