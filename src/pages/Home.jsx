import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import ContactCard from "../components/ContactCard";

const SLUG = "mi-agenda-alirio";
const AGENDA_URL = `https://playground.4geeks.com/contact/agendas/${SLUG}`;
const CONTACTS_URL = `https://playground.4geeks.com/contact/agendas/${SLUG}/contacts`;

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        await fetch(AGENDA_URL, { method: "POST" }).catch(() => { });
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await fetch(CONTACTS_URL);
        const data = await res.json();
        dispatch({ type: "set_contacts", payload: data.contacts || [] });

      } catch (error) {
        console.error("Error al cargar contactos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-success" role="status" />
        <p className="mt-2 text-muted">Cargando agenda...</p>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container" style={{ maxWidth: "800px" }}>

        <div className="text-end mb-4">
          <button
            className="btn btn-success px-4"
            onClick={() => navigate("/add")}
          >
            Agregar nuevo contacto
          </button>
        </div>

        {(store.contacts || []).length === 0 ? (
          <p className="text-center text-muted">No hay contactos aún.</p>
        ) : (
          (store.contacts || []).map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))
        )}

      </div>
    </div>
  );
};