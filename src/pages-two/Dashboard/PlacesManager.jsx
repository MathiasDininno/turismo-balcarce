// src/pages-two/Dashboard/PlaceManager.jsx
import React, { useState, useEffect } from "react";

export default function PlaceManager() {
  const [places, setPlaces] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editIndex, setEditIndex] = useState(null);

  // Cargar los datos desde localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("places")) || [];
    setPlaces(stored);
  }, []);

  // Guardar cambios en localStorage
  const saveToLocalStorage = (updatedPlaces) => {
    localStorage.setItem("places", JSON.stringify(updatedPlaces));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.description) return;

    let updatedPlaces;
    if (editIndex !== null) {
      // Editar
      updatedPlaces = [...places];
      updatedPlaces[editIndex] = { ...form };
      setEditIndex(null);
    } else {
      // Agregar
      updatedPlaces = [...places, form];
    }

    setPlaces(updatedPlaces);
    saveToLocalStorage(updatedPlaces);
    setForm({ name: "", description: "" });
  };

  const handleEdit = (index) => {
    setForm(places[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedPlaces = places.filter((_, i) => i !== index);
    setPlaces(updatedPlaces);
    saveToLocalStorage(updatedPlaces);
  };

  return (
    <div className="place-manager">
      <h3>Administrar lugares</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre del lugar"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Descripción"
          value={form.description}
          onChange={handleChange}
          required
        />
        <button type="submit">{editIndex !== null ? "Guardar cambios" : "Agregar lugar"}</button>
      </form>

      <ul>
        {places.map((p, i) => (
          <li key={i}>
            <strong>{p.name}</strong> - {p.description}{" "}
            <button onClick={() => handleEdit(i)}>Editar</button>{" "}
            <button onClick={() => handleDelete(i)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
