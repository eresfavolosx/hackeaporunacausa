import React from 'react';
import { Link } from 'react-router';
import './styles.scss';

const FooterLink = ({ to, icon, children }) => (
  <Link to={to} className="footer-btn footer-link" activeClassName="current">
    <i className={`fa fa-${icon}`} aria-hidden="true" />
    <span>{children}</span>
  </Link>
);

const Footer = () => {
  return (
    <nav className="app-footer" aria-label="Navegación principal">
      <FooterLink to="/institutions" icon="institution">Instituciones</FooterLink>
      <FooterLink to="/appointments" icon="calendar">Citas</FooterLink>
      <FooterLink to="/profile" icon="user">Perfil</FooterLink>
    </nav>
  )
};

export default Footer;
