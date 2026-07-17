/**
 * components/Footer.jsx
 * ---------------------------------------------------------------
 * Pied de page affiché sur toutes les pages : crédits et contacts
 * du développeur, conformément au cahier des charges.
 * ---------------------------------------------------------------
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div>© {year} Plateforme de Gestion des Projets — Réalisé par <strong>@Dataedu0tech</strong></div>
      <div className="footer-links">
        <a href="mailto:robertmbogni@dataedu.tech">✉️ robertmbogni@dataedu.tech</a>
        <a href="https://www.linkedin.com/in/robert-mbogni-b935a6385/" target="_blank" rel="noreferrer">
          💼 LinkedIn
        </a>
        <a href="https://www.facebook.com/robert.mbogni" target="_blank" rel="noreferrer">
          📘 Facebook
        </a>
        <a href="https://wa.me/237659147599" target="_blank" rel="noreferrer">
          💬 WhatsApp +237 659 147 599
        </a>
      </div>
    </footer>
  );
}
