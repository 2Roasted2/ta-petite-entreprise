// Une carte pour un plat. "children" permet d'ajouter des boutons (page gérant).
export default function CartePlat({ plat, children }) {
  return (
    <article className={plat.dispo ? 'carte' : 'carte indispo'}>
      {plat.image_url && <img src={plat.image_url} alt={plat.nom} />}
      <div className="carte-corps">
        <h3>{plat.nom}</h3>
        {plat.categorie && <span className="categorie">{plat.categorie}</span>}
        <p className="prix">{Number(plat.prix).toFixed(2)} €</p>
        {!plat.dispo && <p className="badge">Indisponible</p>}
        {children}
      </div>
    </article>
  );
}
