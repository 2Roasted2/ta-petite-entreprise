// Icônes SVG en trait. Elles prennent la couleur du texte (currentColor).

function Trait({ taille = 24, epaisseur = 1.75, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={taille}
      height={taille}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" role="img" aria-label="abibas">
      <path d="M20 4 A16 16 0 1 0 36 20 L20 20 Z" fill="currentColor" />
      <circle cx="30" cy="10" r="5" fill="currentColor" />
    </svg>
  );
}

// Icône affichée à la place de l'image quand un produit n'en a pas
export function IconeCategorie({ categorie, taille = 96, epaisseur = 0.9 }) {
  const props = { taille, epaisseur };
  if (categorie === 'Leggings') {
    return (
      <Trait {...props}>
        <path d="M7 3h10l1 18h-4.5L12 10l-1.5 11H6L7 3z" />
        <path d="M7 6h10" />
      </Trait>
    );
  }
  if (categorie === 'Outerwear') {
    return (
      <Trait {...props}>
        <path d="M9 3l3 3 3-3 5 3-1 6-2-1v10H7V11l-2 1-1-6 5-3z" />
        <path d="M12 6v15" />
      </Trait>
    );
  }
  if (categorie === 'Accessoires') {
    return (
      <Trait {...props}>
        <path d="M10 2h4v3h-4z" />
        <path d="M9 5h6l1 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l1-3z" />
        <path d="M8 11h8" />
      </Trait>
    );
  }
  return (
    <Trait {...props}>
      <path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" />
    </Trait>
  );
}

export const IconePanier = () => (
  <Trait>
    <path d="M5 8h14l-1 13H6L5 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </Trait>
);

export const IconeCheck = ({ taille = 14 }) => (
  <Trait taille={taille} epaisseur={2.5}>
    <path d="M5 12l5 5 9-10" />
  </Trait>
);

export const IconeCroix = ({ taille = 14 }) => (
  <Trait taille={taille} epaisseur={2.5}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Trait>
);

export const IconePlus = () => (
  <Trait taille={20}>
    <path d="M12 5v14M5 12h14" />
  </Trait>
);

export const IconePoubelle = () => (
  <Trait taille={20}>
    <path d="M4 7h16" />
    <path d="M10 11v6M14 11v6" />
    <path d="M6 7l1 13h10l1-13" />
    <path d="M9 7V4h6v3" />
  </Trait>
);

export const IconeAlerte = () => (
  <Trait taille={18}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.5v.01" />
  </Trait>
);
