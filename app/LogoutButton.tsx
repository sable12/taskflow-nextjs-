'use client';

import { logoutAction } from './actions/auth';

export default function LogoutButton() {
  return (
    <form action={logoutAction} style={{ display: 'inline' }}>
      <button
        type="submit"
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          textDecoration: 'underline'
        }}
      >
        Déconnexion
      </button>
    </form>
  );
}