import { useEffect } from 'react';

// ↑ ↑ ↓ ↓ ← → ← → B A
const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

// Appelle onCode quand le Konami code est tapé au clavier
export default function useKonami(onCode) {
  useEffect(() => {
    let position = 0;

    function touche(e) {
      const cle = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (cle === CODE[position]) {
        position++;
        if (position === CODE.length) {
          position = 0;
          onCode();
        }
      } else {
        position = cle === CODE[0] ? 1 : 0;
      }
    }

    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [onCode]);
}
