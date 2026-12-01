import React from 'react';
import { SITE_LOGOS } from '../assets/images';

export default function VeneziaLogo({ variant = 'dark', height, className = '' }) {
  const isNavbar = variant === 'dark' || variant === 'navbar';
  const logoSrc = isNavbar ? SITE_LOGOS.navbar : SITE_LOGOS.footer;
  const defaultHeight = isNavbar ? 50 : 58;
  const currentHeight = height || defaultHeight;

  return (
    <div
      className={`venezia-logo-container ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}
    >
      <img
        src={logoSrc}
        alt="Venezia Pizza Service Plauen"
        style={{
          height: `${currentHeight}px`,
          width: 'auto',
          maxHeight: '100%',
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </div>
  );
}
