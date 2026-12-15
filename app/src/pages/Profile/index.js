import React from 'react';
import './styles.scss';

const Profile = ({ appState }) => {
  const { mentor_name, mentor_last_name, loading, error } = appState;
  const name = [mentor_name, mentor_last_name].filter(Boolean).join(' ');
  if (loading || error || !name) {
    const message = loading ? 'Cargando perfil…' : error ? 'No se pudo cargar el perfil.' : 'Perfil no disponible.';
    return <p className="page-status" role="status">{message}</p>;
  }
  return (
    <div className="mentor-profile">
      <h1>Perfil</h1>
      <p>{name}</p>
    </div>
  );
};

export default Profile;
