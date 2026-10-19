import { useState } from 'react';
import PageClient from './pages/PageClient.jsx';
import PageGerant from './pages/PageGerant.jsx';

export default function App() {
  const [page, setPage] = useState('client');

  return (
    <>
      <header className="entete">
        <h1>🍔 Food Truck</h1>
        <nav>
          <button
            className={page === 'client' ? 'actif' : ''}
            onClick={() => setPage('client')}
          >
            👀 La carte
          </button>
          <button
            className={page === 'gerant' ? 'actif' : ''}
            onClick={() => setPage('gerant')}
          >
            🍳 Gérant
          </button>
        </nav>
      </header>

      <main>{page === 'client' ? <PageClient /> : <PageGerant />}</main>
    </>
  );
}
