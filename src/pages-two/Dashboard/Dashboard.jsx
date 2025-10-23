// src/pages-two/Dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import {
  getAtractivos, addAtractivo, updateAtractivo, deleteAtractivo,
  getAlojamientos, addAlojamiento, updateAlojamiento, deleteAlojamiento,
  getGastronomia, addGastronomia, updateGastronomia, deleteGastronomia,
  getExcursiones, addExcursion, updateExcursion, deleteExcursion,
  getPostres, addPostre, updatePostre, deletePostre
} from "../../Api/Api.js";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [currentSection, setCurrentSection] = useState("atractivos");
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ nombre: "", descripcion: "" });

  const navigate = useNavigate();

  // Verificar usuario
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!loggedUser || loggedUser.role !== "admin") {
      navigate("/login");
    } else {
      setUser(loggedUser);
    }
  }, [navigate]);

  // Traer items de la sección actual
  useEffect(() => {
    const fetchItems = async () => {
      let data = [];
      switch (currentSection) {
        case "atractivos": data = await getAtractivos(); break;
        case "alojamientos": data = await getAlojamientos(); break;
        case "gastronomia": data = await getGastronomia(); break;
        case "excursiones": data = await getExcursiones(); break;
        case "postres": data = await getPostres(); break;
        default: data = []; break;
      }
      setItems(data);
    };
    fetchItems();
  }, [currentSection]);

  const handleAdd = async () => {
    if (!newItem.nombre || !newItem.descripcion) return;

    switch (currentSection) {
      case "atractivos": await addAtractivo(newItem); break;
      case "alojamientos": await addAlojamiento(newItem); break;
      case "gastronomia": await addGastronomia(newItem); break;
      case "excursiones": await addExcursion(newItem); break;
      case "postres": await addPostre(newItem); break;
      default: break;
    }

    setNewItem({ nombre: "", descripcion: "" });

    // Recargar lista desde "API"
    let data = [];
    switch (currentSection) {
      case "atractivos": data = await getAtractivos(); break;
      case "alojamientos": data = await getAlojamientos(); break;
      case "gastronomia": data = await getGastronomia(); break;
      case "excursiones": data = await getExcursiones(); break;
      case "postres": data = await getPostres(); break;
      default: data = []; break;
    }
    setItems(data);
  };

  const handleUpdate = async (id) => {
    const updated = prompt("Ingrese nuevo nombre y descripción separados por coma", "");
    if (!updated) return;
    const [nombre, descripcion] = updated.split(",");

    switch (currentSection) {
      case "atractivos": await updateAtractivo(id, { nombre, descripcion }); break;
      case "alojamientos": await updateAlojamiento(id, { nombre, descripcion }); break;
      case "gastronomia": await updateGastronomia(id, { nombre, descripcion }); break;
      case "excursiones": await updateExcursion(id, { nombre, descripcion }); break;
      case "postres": await updatePostre(id, { nombre, descripcion }); break;
      default: break;
    }

    // Recargar lista
    let data = [];
    switch (currentSection) {
      case "atractivos": data = await getAtractivos(); break;
      case "alojamientos": data = await getAlojamientos(); break;
      case "gastronomia": data = await getGastronomia(); break;
      case "excursiones": data = await getExcursiones(); break;
      case "postres": data = await getPostres(); break;
      default: data = []; break;
    }
    setItems(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este item?")) return;

    switch (currentSection) {
      case "atractivos": await deleteAtractivo(id); break;
      case "alojamientos": await deleteAlojamiento(id); break;
      case "gastronomia": await deleteGastronomia(id); break;
      case "excursiones": await deleteExcursion(id); break;
      case "postres": await deletePostre(id); break;
      default: break;
    }

    // Recargar lista
    let data = [];
    switch (currentSection) {
      case "atractivos": data = await getAtractivos(); break;
      case "alojamientos": data = await getAlojamientos(); break;
      case "gastronomia": data = await getGastronomia(); break;
      case "excursiones": data = await getExcursiones(); break;
      case "postres": data = await getPostres(); break;
      default: data = []; break;
    }
    setItems(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <h2>Bienvenido al Dashboard, {user.name}</h2>

      <div className="dashboard-sections">
        <button onClick={() => setCurrentSection("atractivos")}>Atractivos</button>
        <button onClick={() => setCurrentSection("alojamientos")}>Alojamientos</button>
        <button onClick={() => setCurrentSection("gastronomia")}>Gastronomía</button>
        <button onClick={() => setCurrentSection("excursiones")}>Excursiones</button>
        <button onClick={() => setCurrentSection("postres")}>Postres</button>
      </div>

      <div className="dashboard-add">
        <input
          type="text"
          placeholder="Nombre"
          value={newItem.nombre}
          onChange={(e) => setNewItem({ ...newItem, nombre: e.target.value })}
        />
        <input
          type="text"
          placeholder="Descripción"
          value={newItem.descripcion}
          onChange={(e) => setNewItem({ ...newItem, descripcion: e.target.value })}
        />
        <button onClick={handleAdd}>Agregar</button>
      </div>

      <ul className="items-list">
        {items.map(item => (
          <li key={item.id}>
            <strong>{item.nombre}</strong>: {item.descripcion}
            <button onClick={() => handleUpdate(item.id)}>Editar</button>
            <button onClick={() => handleDelete(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>

      <button className="logout-btn" onClick={handleLogout}>Cerrar sesión</button>
    </div>
  );
}
