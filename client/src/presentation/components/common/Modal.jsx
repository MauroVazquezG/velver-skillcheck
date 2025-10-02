import React, { useEffect } from "react";
import PropTypes from "prop-types";

/**
 * Modal accesible usando solo clases de Bootstrap.
 * Renderiza backdrop y bloquea el scroll mientras está abierto.
 */
export default function Modal({ open, title, onClose, children }) {
  useEffect(() => {
    if (open) {
      document.body.classList.add("modal-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  // Cierra al hacer click fuera del diálogo
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        onClick={handleBackdropClick}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            {title ? (
              <div className="modal-header">
                <h5 className="modal-title">{title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Cerrar"
                  onClick={onClose}
                />
              </div>
            ) : null}
            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
      {/* Backdrop manual (Bootstrap normalmente lo inserta con JS) */}
      <div className="modal-backdrop fade show" />
    </>
  );
}

Modal.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.node,
  onClose: PropTypes.func,
  children: PropTypes.node,
};
