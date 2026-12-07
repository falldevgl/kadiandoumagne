import { useEffect } from "react";
import { Link } from "react-router-dom";
import { businessContactDetails } from "../data/site";
import { useSiteContent } from "../data/SiteContentContext";
import useClientPageReveal from "../hooks/useClientPageReveal";

export type LegalDocument =
  | "mentions"
  | "confidentialite"
  | "cookies"
  | "conditions";

const legalDocuments: Record<
  LegalDocument,
  { title: string; description: string }
> = {
  mentions: {
    title: "Mentions légales",
    description: "Éditeur, coordonnées et services utilisés par le site.",
  },
  confidentialite: {
    title: "Politique de confidentialité",
    description: "Données recueillies par les formulaires et leur traitement.",
  },
  cookies: {
    title: "Politique relative aux cookies",
    description: "Stockage de la session d’administration et services tiers.",
  },
  conditions: {
    title: "Conditions d’utilisation",
    description: "Règles des demandes de réservation et commandes en ligne.",
  },
};

const policyLinks = [
  { document: "mentions", label: "Mentions légales", to: "/mentions-legales" },
  {
    document: "confidentialite",
    label: "Confidentialité",
    to: "/politique-confidentialite",
  },
  { document: "cookies", label: "Cookies", to: "/politique-cookies" },
  {
    document: "conditions",
    label: "Conditions d’utilisation",
    to: "/conditions-utilisation",
  },
] as const;

export default function LegalPage({ document }: { document: LegalDocument }) {
  useClientPageReveal(".legal-page");
  const { content } = useSiteContent();
  const { title, description } = legalDocuments[document];
  const email = content.site.email.trim() || businessContactDetails.email;
  const siteName = content.site.name || "Hôtel Kadiandoumagne";
  const siteSubtitle = content.site.subtitle || "Hôtel 3 étoiles";

  useEffect(() => {
    window.document.title = `${title} — ${siteName}`;
    const metaDescription = window.document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    metaDescription?.setAttribute("content", description);
  }, [description, document, siteName, title]);

  return (
    <main className="legal-page client-page" id="contenu">
      <header className="legal-page-header" data-client-reveal="heading">
        <span className="eyebrow">
          {siteName} · {content.site.location}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <article className="legal-content" data-client-reveal="card">
        {document === "mentions" && (
          <>
            <section data-client-reveal="card">
              <h2>Statut de cette maquette</h2>
              <p>
                Cette maquette indépendante présente une proposition de site
                pour {siteName} ({siteSubtitle}). L’établissement ne l’a ni
                commandée, ni validée, ni approuvée. Les informations de contact
                publiques affichées sur cette démonstration sont données à
                titre indicatif et doivent être confirmées directement auprès
                de l’hôtel avant tout usage.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Fonctionnalités de démonstration</h2>
              <p>
                Les formulaires, les réservations et les commandes ne sont pas
                connectés et ne transmettent pas les informations saisies.
                Certaines images sont des illustrations génériques, pas des
                photographies de l’établissement. La carte intégrée est fournie
                par Google Maps.
              </p>
            </section>
          </>
        )}

        {document === "confidentialite" && (
          <>
            <section data-client-reveal="card">
              <h2>Données recueillies</h2>
              <p>
                <strong>Contact :</strong> nom, téléphone, adresse e-mail
                facultative et message.
              </p>
              <p>
                <strong>Réservation :</strong> prénom, nom, téléphone, chambre,
                dates du séjour, heure d’arrivée estimée et nombre d’adultes et
                d’enfants. Aucun reçu de paiement n’est demandé dans ce
                formulaire actuellement.
              </p>
              <p>
                <strong>Commande au restaurant :</strong> aucune commande n’est
                transmise par cette maquette.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Utilisation et accès</h2>
              <p>
                Les champs de formulaire ne sont pas envoyés ni enregistrés par
                cette démonstration. Ne saisissez pas d’informations
                personnelles ou de paiement.
              </p>
              <p>
                Le site ne recueille pas de numéro de carte bancaire. Le
                paiement est effectué séparément auprès de l’opérateur choisi.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Durée de conservation</h2>
              <p>
                Aucun traitement de données personnelles n’est mis en place
                dans cette maquette.
              </p>
            </section>
          </>
        )}

        {document === "cookies" && (
          <>
            <section data-client-reveal="card">
              <h2>Mesure d’audience et publicité</h2>
              <p>
                Aucun outil de mesure d’audience ni pixel publicitaire n’est
                configuré dans le site.
              </p>
              <p>
                La connexion à l’espace d’administration utilise Supabase Auth.
                Le service peut conserver la session d’administration dans le
                stockage local du navigateur ; il ne s’agit pas d’un cookie.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Google Maps</h2>
              <p>
                Si une carte est affichée sur la page Contact, le navigateur
                charge du contenu fourni par Google Maps. Google peut alors
                recevoir des données techniques, comme l’adresse IP. Consultez
                la{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  politique de confidentialité de Google
                </a>
                .
              </p>
            </section>
          </>
        )}

        {document === "conditions" && (
          <>
            <section data-client-reveal="card">
              <h2>Informations publiées</h2>
              <p>
                Les chambres réservables sont celles publiées avec un tarif.
                Les prix sont calculés par nuit et les disponibilités sont
                vérifiées lors de la demande.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Réservations</h2>
              <p>
                L’envoi du formulaire constitue une demande, pas une
                confirmation de séjour. L’arrivée est prévue à partir de
                14 h 00 et le départ avant 12 h 00 le lendemain de la dernière
                nuit. Toute exception nécessite l’accord de l’établissement.
                Une demande en attente bloque temporairement la chambre pendant
                30 minutes.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Commandes au restaurant</h2>
              <p>
                L’envoi d’une commande ne vaut pas confirmation. Le formulaire
                exige un reçu de paiement. La livraison, si elle est choisie,
                entraîne des frais de 500 FCFA et nécessite une adresse précise.
                Le site ne traite pas directement les paiements par carte.
              </p>
            </section>
            <section data-client-reveal="card">
              <h2>Contact</h2>
              <p>
                Pour toute question au sujet du site, d’une réservation ou
                d’une commande, écrivez à{" "}
                <a href={`mailto:${email}`}>{email}</a>.
              </p>
            </section>
          </>
        )}

        <nav
          className="legal-document-nav"
          aria-label="Autres informations légales"
          data-client-reveal="card"
        >
          <h2>Autres informations</h2>
          {policyLinks
            .filter((item) => item.document !== document)
            .map((item) => (
              <Link key={item.document} to={item.to}>
                {item.label}
              </Link>
            ))}
        </nav>
      </article>
    </main>
  );
}
