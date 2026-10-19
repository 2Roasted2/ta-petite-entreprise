import { useEffect, useState } from 'react';
import { getPlats } from '../api.js';
import CartePlat from '../components/CartePlat.jsx';

export default function PageClient() {
  const [plats, setPlats] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    getPlats()
      .then(setPlats)
      .catch((e) => setErreur(e.message));
  }, []);

  return (
    <section>
      <h2>La carte</h2>
      {erreur && <p className="erreur">{erreur}</p>}
      <div className="grille">
        {plats.map((plat) => (
          <CartePlat key={plat.id} plat={plat} />
        ))}
      </div>
    </section>
  );
}
