import { useEffect, useState } from 'react';

const DUREE_OFFRE = 5;

// La page du bouton "-90%" : pas de réduction, mais l'avertissement "site de démo"
export default function PageReduction({ onRetour, notifier }) {
  const [secondes, setSecondes] = useState(DUREE_OFFRE);
  const [prolongations, setProlongations] = useState(0);

  // Compte à rebours qui ne se termine jamais vraiment
  useEffect(() => {
    const timer = setInterval(() => setSecondes((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Arrivé à 0 : l'offre est "prolongée"
  useEffect(() => {
    if (secondes <= 0) {
      setSecondes(DUREE_OFFRE);
      setProlongations((p) => p + 1);
    }
  }, [secondes]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  async function copierCode() {
    try {
      await navigator.clipboard.writeText('NICETRY');
      notifier('Code copié. Il ne marche pas, mais il est bien copié.');
    } catch {
      notifier('Même le copier-coller refuse de participer.');
    }
  }

  return (
    <section className="section reduction" aria-labelledby="reduction-titre">
      <p className="texte-doux">Offre exceptionnelle</p>
      <h1 id="reduction-titre" className="reduction-titre">
        Raté, pas de réduction.
      </h1>
      <p className="reduction-sous-titre">Mais tant que tu es là, il faut qu'on parle.</p>

      <div className="avertissement">
        <h2>Ce site est une démo</h2>
        <ul>
          <li>
            abibas est un projet étudiant (ING4 — « Ta petite entreprise »), réalisé pour apprendre React,
            Express et Supabase.
          </li>
          <li>La marque n'existe pas et n'est affiliée à aucune entreprise réelle.</li>
          <li>Rien n'est vendu : aucun paiement, aucune commande, aucune livraison. Ton panier est imaginaire.</li>
          <li>
            Les photos viennent d'API de démonstration (DummyJSON, Fake Store API, Platzi Fake Store).
          </li>
          <li>
            <strong>Ne pas reproduire</strong> : ni le site, ni le logo, ni la charte ne doivent être réutilisés
            en dehors de ce cours.
          </li>
        </ul>
      </div>

      <div className="faux-code">
        <div>
          <p className="texte-doux">Ton code promo</p>
          <p className="code">NICETRY</p>
        </div>
        <button type="button" className="bouton bouton-noir" onClick={copierCode}>
          Copier le code
        </button>
      </div>

      <p className="compte-rebours" aria-live="off">
        Cette offre expire dans <strong>00:00:0{secondes}</strong>
        {prolongations > 0 && <span className="texte-doux"> · prolongée {prolongations} fois, quelle chance</span>}
      </p>

      <button type="button" className="bouton bouton-gris-fonce" onClick={onRetour}>
        Retour à la boutique
      </button>
    </section>
  );
}
