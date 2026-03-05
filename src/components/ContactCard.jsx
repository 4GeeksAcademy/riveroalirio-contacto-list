import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrash, faLocationDot, faPhoneFlip, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const SLUG = "mi-agenda-alirio";
const BASE_URL = `https://playground.4geeks.com/contact/agendas/${SLUG}/contacts`;

const ContactCard = ({ contact }) => {
  const { dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleDelete = async () => {
    await fetch(`${BASE_URL}/${contact.id}`, { method: "DELETE" });
    dispatch({ type: "delete_contact", payload: contact.id });
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex align-items-center border rounded p-3 mb-3 bg-white">

        {/* Foto */}
        <img
          src="https://i.pravatar.cc/100"
          alt="avatar"
          className="rounded-circle me-4"
          width="100"
          height="100"
        />

        {/* Datos */}
        <div className="flex-grow-1">
          <h5 className="mb-2">{contact.name}</h5>
          <p className="mb-1 text-muted">
            <FontAwesomeIcon icon={faLocationDot} className="me-2" />
            {contact.address}
          </p>
          <p className="mb-1 text-muted">
            <FontAwesomeIcon icon={faPhoneFlip} className="me-2" />
            {contact.phone}
          </p>
          <p className="mb-1 text-muted">
            <FontAwesomeIcon icon={faEnvelope} className="me-2" />
            {contact.email}
          </p>
        </div>

        <div className="d-flex flex-row gap-3 align-self-start">
          <button
            className="btn btn-light btn-sm"
            onClick={() => navigate(`/edit/${contact.id}`)}
          >
            <FontAwesomeIcon icon={faPencil} />
          </button>
          <button
            className="btn btn-light btn-sm"
            onClick={() => setShowModal(true)}
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>

      </div>


      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">¿Eliminar contacto?</h5>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <div className="modal-body">
                <p>¿Estás seguro que deseas eliminar a <strong>{contact.name}</strong>? Esta acción no se puede deshacer.</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Sí, eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactCard;
