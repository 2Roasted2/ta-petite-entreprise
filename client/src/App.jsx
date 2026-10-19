import { useState } from 'react';
import PageClient from './pages/PageClient.jsx';
import PageGerant from './pages/PageGerant.jsx';
import { IconePanier } from './components/Icones.jsx';
import logo from './assets/logo-abibas.png';

export default function App() {
  const [page, setPage] = useState('client');
  const [panier, setPanier] = useState(0);

  return (
    <div className="app">
      <header className="entete">
        <div className="entete-contenu">
          <img className="logo" src={logo} alt="abibas" />

          <nav className="vues" aria-label="Changer de vue">
            <button
              type="button"
              aria-pressed={page === 'client'}
              className={page === 'client' ? 'actif' : ''}
              onClick={() => setPage('client')}
            >
              Vue Client
            </button>
            <button
              type="button"
              aria-pressed={page === 'gerant'}
              className={page === 'gerant' ? 'actif' : ''}
              onClick={() => setPage('gerant')}
            >
              Vue Manager
            </button>
          </nav>

          <span className="panier" role="img" aria-label={`Panier : ${panier} article(s)`}>
            <IconePanier />
            {panier > 0 && <span className="panier-compteur">{panier}</span>}
          </span>
        </div>
      </header>

      <main>
        {page === 'client' ? (
          <PageClient onAjouterPanier={() => setPanier(panier + 1)} />
        ) : (
          <PageGerant />
        )}
      </main>
    </div>
  );
}
