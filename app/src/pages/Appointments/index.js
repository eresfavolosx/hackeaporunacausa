import React from 'react';
import { Link } from 'react-router';
import './styles.scss';

const Appointments = ({ appState }) => {
  const { appointment = [], loading, error } = appState;
  if (loading || error || !appointment.length) {
    const message = loading ? 'Cargando citas…' : error ? 'No se pudo cargar el calendario.' : 'No hay citas.';
    return <p className="page-status" role="status">{message}</p>;
  }

  return (
    <div className="appointment-section">
      <h1>Citas</h1>
      {appointment.map((item, index) => (
        <Link key={index} to={'/appointment-details/' + index} className="appointment">
          Cita {index + 1} · {item.date}
        </Link>
      ))}
    </div>
  );
};

export default Appointments;
