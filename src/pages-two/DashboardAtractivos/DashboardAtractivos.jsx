// src/pages-two/DashboardAtractivos/DashboardAtractivos.jsx
import React, { useEffect, useState } from "react";
import "./DashboardAtractivos.css";

export default function DashboardAtractivos() {
  const [atractivos, setAtractivos] = useState([]);
  const [form, setForm] = useState({ id: null, nombre: "", descripcion: "" });
  const [editing, setEditing] = useState(false);

  // Cargar atractivos desde LocalStorage al iniciar
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("atractivos")) || [];
    setAtractivos(saved);
  }, []);

  // Guardar cambios en LocalStorage
  const saveToStorage = (data) => {
    localStorage.setItem("atractivos", JSON.stringify(data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      const updated = atractivos.map((a) =>
        a.id === form.id ? { ...form } : a
      );
      setAtractivos(updated);
      saveToStorage(updated);
      setEditing(false);
    } else {
      const newAtractivo = { ...form, id: Date.now() };
      const updated = [...atractivos, newAtractivo];
      setAtractivos(updated);
      saveToStorage(updated);
    }
    setForm({ id: null, nombre: "", descripcion: "" });
  };

  const handleEdit = (atractivo) => {
    setForm(atractivo);
    setEditing(true);
  };

  const handleDelete = (id) => {
    const updated = atractivos.filter((a) => a.id !== id);
    setAtractivos(updated);
    saveToStorage(updated);
  };

  return (
    <div className="dashboard-atractivos">
      <h2>Administrar Atractivos</h2>
      
      <form onSubmit={handleSubmit} className="atractivo-form">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre del atractivo"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
          required
        />
        <button type="submit">{editing ? "Guardar cambios" : "Agregar atractivo"}</button>
      </form>

      <h3>Lista de Atractivos</h3>
      <ul className="atractivo-list">
        {atractivos.map((a) => (
          <li key={a.id}>
            <strong>{a.nombre}</strong>: {a.descripcion}
            <div className="acciones">
              <button onClick={() => handleEdit(a)}>Editar</button>
              <button onClick={() => handleDelete(a.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
