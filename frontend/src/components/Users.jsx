import React, { useEffect, useState } from "react";
import api from "../api";

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    created_at: ""
  });
  const [editingId, setEditingId] = useState(null);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Hiba a felhasználók betöltésekor:", error);
    }
  };

  useEffect(() => {
    loadUsers();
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
      if (editingId) {
        await api.put(`/users/${editingId}`, form);
      } else {
        await api.post("/users", form);
      }

      setForm({ name: "", email: "", created_at: "" });
      setEditingId(null);
      loadUsers();
    } catch (error) {
      console.error("Hiba mentés közben:", error);
    }
  };

  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      created_at: user.created_at?.slice(0, 16) || ""
    });
    setEditingId(user.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      loadUsers();
    } catch (error) {
      console.error("Hiba törlés közben:", error);
    }
  };

  return (
    <div>
      <h2>Felhasználók</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Név"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="created_at"
          value={form.created_at}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {editingId ? "Módosítás" : "Hozzáadás"}
        </button>
      </form>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email} - {user.created_at}
            <button onClick={() => handleEdit(user)}>Szerkesztés</button>
            <button onClick={() => handleDelete(user.id)}>Törlés</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;