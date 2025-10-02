// src/components/users/UserForm.jsx

// TODO: Importa React y los hooks necesarios

// TODO: Crea un componente UserForm que reciba una prop onCreate
// - Debe tener estados locales para name, email y city
// - city puede iniciar con un valor por defecto (ejemplo: "Monterrey")

// TODO: Implementa una función submit
// - Prevenir el comportamiento por defecto del formulario
// - Llamar a onCreate pasando los valores de los estados
// - Limpiar los campos después de crear

// Reset “limpio” (mantén el default de city)

// TODO: Retorna un formulario con:
// - Input para nombre (requerido)
// - Input para email (requerido, tipo email)
// - Input para ciudad
// - Botón de submit
import React, { useState } from "react";
import PropTypes from "prop-types";

export default function UserForm({ onCreate, isSubmitting = false }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Monterrey");

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      email: email.trim(),
      city: city.trim(),
    };
    if (!payload.name || !payload.email) return;
    onCreate?.(payload);
    setName("");
    setEmail("");
    setCity("Monterrey");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-3 border-0 shadow-sm"
      style={{ maxWidth: 520 }}
    >
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Nombre
        </label>
        <input
          id="name"
          className="form-control"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="form-control"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="city" className="form-label">
          Ciudad
        </label>
        <input
          id="city"
          className="form-control"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Monterrey"
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting || !name || !email}
      >
        {isSubmitting ? "Guardando..." : "Crear"}
      </button>
    </form>
  );
}

UserForm.propTypes = {
  onCreate: PropTypes.func,
  isSubmitting: PropTypes.bool,
};
