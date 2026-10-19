import { useCallback, useRef, useState } from 'react';
import PageClient from './pages/PageClient.jsx';
import PageGerant from './pages/PageGerant.jsx';
import PageReduction from './pages/PageReduction.jsx';
import Toast from './components/Toast.jsx';
import { IconePanier } from './components/Icones.jsx';
import useKonami from './hooks/useKonami.js';
import logo from './assets/logo-abibas.png';

// Messages troll quand le panier atteint certains paliers
const PALIERS_PANIER = {
  5: '5 articles ? Rappel amical : rien ne sera jamais livré.',
  10: '10 articles. Ton banquier te remercie : ce site est une démo.',
  20: '20 articles. On a prévenu ta mère.',
};

export default function App() {
  const [page, setPage] = useState('client');
  const [panier, setPanier] = useState(0);
  const [toast, setToast] = useState('');
  const [legende, setLegende] = useState(false);
  const [logoTourne, setLogoTourne] = useState(false);
  const clicsLogo = useRef([]);

  const fermerToast = useCallback(() => setToast(''), []);

  // Easter egg : ↑ ↑ ↓ ↓ ← → ← → B A
  useKonami(
    useCallback(() => {
      setLegende((l) => !l);
      setToast('Code Konami accepté. Mode légende basculé.');
    }, [])
  );

  function ajouterPanier() {
    const total = panier + 1;
    setPanier(total);
    if (PALIERS_PANIER[total]) setToast(PALIERS_PANIER[total]);
  }

  // Easter egg : 5 clics rapides sur le logo
  function cliquerLogo() {
    const maintenant = Date.now();
    clicsLogo.current = [...clicsLogo.current.filter((t) => maintenant - t < 2000), maintenant];
    if (clicsLogo.current.length >= 5) {
      clicsLogo.current = [];
      setLogoTourne(true);
      setToast('Ce logo ne fait rien. Enfin… presque.');
    }
  }

  return (
    <div className={legende ? 'app mode-legende' : 'app'}>
      <header className="entete">
        <div className="entete-contenu">
          <button type="button" className="logo-bouton" onClick={cliquerLogo} aria-label="abibas">
            <img
              className={logoTourne ? 'logo tourne' : 'logo'}
              src={logo}
              alt=""
              onAnimationEnd={() => setLogoTourne(false)}
            />
          </button>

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
        {page === 'client' && (
          <PageClient onAjouterPanier={ajouterPanier} onVoirReduction={() => setPage('reduction')} />
        )}
        {page === 'gerant' && <PageGerant />}
        {page === 'reduction' && <PageReduction onRetour={() => setPage('client')} notifier={setToast} />}
      </main>

      <Toast message={toast} onFin={fermerToast} />
    </div>
  );
}
