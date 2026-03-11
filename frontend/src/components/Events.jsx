import React, { useEffect, useState } from "react";
import api from "../api";

function Events() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    user_id: ""
  });
  const [editingId, setEditingId] = useState(null);

  const loadEvents = async () => {
    try {
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (error) {
      console.error("Hiba az események betöltésekor:", error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const dataToSend = {
        ...form,
        user_id: Number(form.user_id)
      };

      if (editingId) {
        await api.put(`/events/${editingId}`, dataToSend);
      } else {
        await api.post("/events", dataToSend);
      }

      setForm({
        title: "",
        description: "",
        date: "",
        user_id: ""
      });
      setEditingId(null);
      loadEvents();
    } catch (error) {
      console.error("Hiba mentés közben:", error);
    }
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title,
      description: event.description,
      date: event.date?.slice(0, 16) || "",
      user_id: event.user_id
    });
    setEditingId(event.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/events/${id}`);
      loadEvents();
    } catch (error) {
      console.error("Hiba törlés közben:", error);
    }
  };

  return (
    <div>
      <h2>Események</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Cím"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Leírás"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="user_id"
          placeholder="Felhasználó azonosító"
          value={form.user_id}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {editingId ? "Módosítás" : "Hozzáadás"}
        </button>
      </form>

      <ul>
        {events.map((event) => (
          <li key={event.id}>
            {event.title} - {event.description} - {event.date} - user: {event.user_id}
            <button onClick={() => handleEdit(event)}>Szerkesztés</button>
            <button onClick={() => handleDelete(event.id)}>Törlés</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Events;