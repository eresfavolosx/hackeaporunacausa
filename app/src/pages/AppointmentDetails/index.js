import React from 'react';
import { Link } from 'react-router';
import './styles.scss';

const AppointmentDetails = ({ appState, params }) => {
  const { appointment = [], loading, error } = appState;
  const index = Number(params.id);
  const item = Number.isSafeInteger(index) && index >= 0 && String(index) === params.id
    ? appointment[index] : null;
  return (
    <div className="details-wrapper">
      <Link to="/appointments">Volver a citas</Link>
      {item ? (
        <div>
          <h1>Cita {index + 1}</h1>
          <p>{item.date}</p>
        </div>
      ) : (
        <p role="status">{loading ? 'Cargando cita…' : error ? 'No se pudo cargar la cita.' : 'Cita no disponible.'}</p>
      )}
    </div>
  );
};

export default AppointmentDetails;
