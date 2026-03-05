import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const SLUG = "mi-agenda-alirio";
const BASE_URL = `https://playground.4geeks.com/contact/agendas/${SLUG}/contacts`;

const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (id) {
      const existing = store.contacts.find((c) => c.id === parseInt(id));
      if (existing) setForm(existing);
    }
  }, [id, store.contacts]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      dispatch({ type: "update_contact", payload: data });
    } else {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      dispatch({ type: "add_contact", payload: data });
    }
    navigate("/");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 text-center">{id ? "Editar Contacto" : "Agregar Contacto"}</h2>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <div>
          <label className="form-label">Nombre</label>
          <input className="form-control" name="name" placeholder="Ej: Juan Pérez" value={form.name}
          onChange={handleChange} required />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input className="form-control" name="email" placeholder="Ej: juan@gmail.com" value={form.email}
          onChange={handleChange} required />
        </div>
        <div>
          <label className="form-label">Teléfono</label>
          <input className="form-control" name="phone" placeholder="Ej: 04121234567" value={form.phone}
          onChange={handleChange} required />
        </div>
        <div>
          <label className="form-label">Dirección</label>
          <input className="form-control" name="address" placeholder="Ej: Caracas, Venezuela" value={form.address}
          onChange={handleChange} required />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          {id ? "Guardar cambios" : "Guardar"}
        </button>

        <a onClick={() => navigate("/")} style={{ cursor: "pointer", color: "#0d6efd", textDecoration: "underline" }}>
          o volver a los contactos
        </a>
      </form>
    </div>
  );
};

export default AddContact;
