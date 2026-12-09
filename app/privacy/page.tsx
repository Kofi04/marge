import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { ContactLink, LegalIntro, Section, SeeAlso, Table, Toc } from "@/components/legal/LegalDoc";
import { PROVIDERS, PUBLISHER_ALIAS } from "@/lib/legal";

export const metadata = {
  title: "Politique de confidentialité — Marge",
  description: "Quelles données Marge collecte, pourquoi, qui y a accès et comment exercer vos droits.",
};

const TOC: [string, string][] = [
  ["responsable", "Responsable du traitement"],
  ["donnees", "Données collectées"],
  ["public", "Ce qui est public"],
  ["finalites", "Finalités et bases légales"],
  ["prestataires", "Prestataires et transferts"],
  ["duree", "Durée de conservation"],
  ["stockage", "Cookies et stockage local"],
  ["droits", "Vos droits"],
  ["securite", "Sécurité"],
  ["modifications", "Modifications"],
];

export default function PrivacyPage() {
  return (
    <StaticPage title="Politique de confidentialité">
      <LegalIntro>
        <p>
          Marge collecte le minimum nécessaire pour faire fonctionner une plateforme de blog collaborative. Pas de
          publicité, pas d&apos;outil de mesure d&apos;audience, pas de revente de données. Cette page détaille ce qui
          est collecté, pourquoi, et comment exercer vos droits.
        </p>
      </LegalIntro>

      <Toc items={TOC} />

      <Section id="responsable" title="1. Responsable du traitement">
        <p>
          Le responsable du traitement est l&apos;éditeur de Marge, une personne physique agissant à titre non
          professionnel sous le pseudonyme <b>{PUBLISHER_ALIAS}</b> (voir les{" "}
          <Link href="/legal#mentions">mentions légales</Link>). Pour toute question sur vos données : <ContactLink />.
        </p>
        <p>
          Ce traitement respecte le Règlement général sur la protection des données (RGPD, règlement (UE) 2016/679) et
          la loi n° 2017-20 du 20 avril 2018 portant code du numérique en République du Bénin.
        </p>
      </Section>

      <Section id="donnees" title="2. Données collectées">
        <Table
          head={["Catégorie", "Données", "Origine"]}
          rows={[
            [
              "Compte",
              "Adresse e-mail, date de création et de dernière connexion",
              "Votre connexion (lien magique, GitHub ou Google)",
            ],
            [
              "Profil",
              "Identifiant public (handle), nom affiché, photo de profil, biographie",
              "Vous ; le nom et la photo sont repris de GitHub ou Google si vous les utilisez",
            ],
            [
              "Contenus",
              "Articles et leurs révisions, tags, propositions de modification et leur motif, commentaires, @mentions",
              "Vous",
            ],
            [
              "Activité",
              "Abonnements à des auteurs, contributeurs bloqués, signalements envoyés, notifications reçues",
              "Vous et l'activité des autres utilisateurs vous concernant",
            ],
            ["Préférences", "Activation des notifications par e-mail", "Vous (page Réglages)"],
            [
              "Technique",
              "Adresse IP, navigateur et date des requêtes, dans les journaux des prestataires",
              "Votre navigateur, automatiquement",
            ],
          ]}
        />
        <p>
          Le nombre de vues d&apos;un article est un simple compteur : il n&apos;enregistre ni votre identité, ni votre
          adresse IP. Les limites anti-abus (nombre de propositions par heure) sont calculées à partir de vos
          propositions, sans collecte supplémentaire.
        </p>
      </Section>

      <Section id="public" title="3. Ce qui est public">
        <p>Marge est une plateforme de publication : une partie de vos données est visible par tous, sans compte.</p>
        <ul>
          <li>
            <b>Public :</b> votre profil (handle, nom, photo, biographie), vos articles publiés et leur historique de
            révisions, vos propositions et commentaires sur les articles publiés, vos crédits de contribution, et les
            auteurs que vous suivez.
          </li>
          <li>
            <b>Visible par vous seul :</b> votre adresse e-mail, vos brouillons, vos notifications, vos préférences et
            la liste des contributeurs que vous avez bloqués.
          </li>
          <li>
            <b>Visible par l&apos;auteur concerné :</b> les signalements visant ses articles, ainsi que les propositions
            faites sur ses articles non publiés.
          </li>
        </ul>
        <p>Les contenus publics peuvent être repris par des moteurs de recherche et par les abonnés aux flux RSS.</p>
      </Section>

      <Section id="finalites" title="4. Finalités et bases légales">
        <Table
          head={["Pourquoi", "Base légale"]}
          rows={[
            [
              "Créer votre compte, vous connecter, publier, proposer, commenter, créditer les contributions",
              "Exécution des conditions d'utilisation que vous acceptez",
            ],
            [
              "Vous notifier (dans l'application et par e-mail) d'une proposition reçue, acceptée, refusée ou commentée",
              "Exécution des conditions d'utilisation ; l'e-mail est désactivable dans les Réglages",
            ],
            [
              "Prévenir les abus : limites d'envoi, blocage, signalements, journaux techniques",
              "Intérêt légitime à assurer la sécurité du service et de ses utilisateurs",
            ],
            ["Répondre à une demande d'une autorité habilitée", "Obligation légale"],
          ]}
        />
        <p>Vos données ne servent ni à de la publicité, ni à du profilage, ni à une prise de décision automatisée.</p>
      </Section>

      <Section id="prestataires" title="5. Prestataires et transferts hors de l'Union européenne">
        <p>
          Marge s&apos;appuie sur des prestataires techniques qui traitent vos données pour son compte, uniquement pour
          fournir le service :
        </p>
        <Table
          head={["Prestataire", "Rôle", "Localisation et garanties"]}
          rows={PROVIDERS.map((p) => [
            <a key={p.name} href={p.url}>
              {p.name}
            </a>,
            p.role,
            `${p.location}. Société : ${p.entity} Transferts encadrés par : ${p.transfers}.`,
          ])}
        />
        <p>
          Les données sont stockées en Allemagne. Comme ces prestataires sont établis aux États-Unis ou à Singapour,
          certaines données peuvent y être accessibles ; ces transferts sont encadrés par les garanties indiquées
          ci-dessus.
        </p>
        <p>
          Si vous vous connectez avec <b>GitHub</b> ou <b>Google</b>, ce service vous authentifie et transmet à Marge
          votre adresse e-mail, votre nom et votre photo de profil. Il applique sa propre politique de confidentialité.
        </p>
        <p>Aucune donnée n&apos;est vendue ni cédée à des tiers à des fins commerciales.</p>
      </Section>

      <Section id="duree" title="6. Durée de conservation">
        <ul>
          <li>
            <b>Compte, profil, contenus et activité :</b> tant que votre compte existe. Ils sont supprimés lors de la
            suppression du compte (voir section 8).
          </li>
          <li>
            <b>Contenus supprimés par vous :</b> un article supprimé est effacé avec ses révisions, ses propositions et
            ses discussions.
          </li>
          <li>
            <b>Journaux techniques :</b> conservés par nos prestataires pour une durée limitée, selon leurs propres
            règles, à des fins de sécurité et de diagnostic.
          </li>
        </ul>
      </Section>

      <Section id="stockage" title="7. Cookies et stockage local">
        <p>
          Marge n&apos;utilise <b>aucun cookie publicitaire ni de mesure d&apos;audience</b>. Seuls des éléments
          strictement nécessaires au fonctionnement sont déposés ; ils ne demandent donc pas votre consentement.
        </p>
        <Table
          head={["Élément", "Usage", "Durée"]}
          rows={[
            [
              "Cookies de session Supabase",
              "Vous garder connecté",
              "Jusqu'à la déconnexion ou l'expiration de la session",
            ],
            [
              "marge-theme (stockage local)",
              "Retenir votre choix de thème clair ou sombre",
              "Jusqu'à ce que vous le supprimiez",
            ],
            [
              "Brouillon de proposition (stockage de session)",
              "Conserver la proposition écrite avant connexion, puis l'envoyer au retour",
              "Fermeture de l'onglet",
            ],
            [
              "marge:viewed:… (stockage de session)",
              "Ne compter qu'une vue par article et par session",
              "Fermeture de l'onglet",
            ],
          ]}
        />
      </Section>

      <Section id="droits" title="8. Vos droits">
        <p>Vous disposez à tout moment des droits suivants sur vos données :</p>
        <ul>
          <li>
            <b>Accès</b> à vos données et <b>portabilité</b> : vos articles s&apos;exportent en Markdown, et vous pouvez
            demander une copie de l&apos;ensemble de vos données.
          </li>
          <li>
            <b>Rectification</b> : votre handle, votre nom, votre biographie et vos préférences se modifient dans les
            Réglages ; vos contenus, depuis l&apos;application. Pour changer de photo de profil, modifiez-la sur GitHub
            ou Google, ou écrivez-nous pour la retirer.
          </li>
          <li>
            <b>Effacement</b> : vous pouvez supprimer vos articles vous-même, et supprimer votre compte entier depuis la
            page Réglages (« Zone de danger »). La suppression est immédiate.
          </li>
          <li>
            <b>Opposition</b> et <b>limitation</b> du traitement, dans les conditions prévues par la loi.
          </li>
        </ul>
        <p>
          Pour exercer un droit qui ne se fait pas directement dans l&apos;application, écrivez à <ContactLink /> depuis
          l&apos;adresse e-mail de votre compte. Une réponse vous sera apportée dans un délai d&apos;un mois.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l&apos;autorité de protection des
          données compétente : la <a href="https://www.cnil.fr/fr/plaintes">CNIL</a> en France, l&apos;
          <a href="https://apdp.bj">Autorité de protection des données personnelles (APDP)</a> au Bénin, ou
          l&apos;autorité de votre pays de résidence.
        </p>
      </Section>

      <Section id="securite" title="9. Sécurité">
        <ul>
          <li>Toutes les communications sont chiffrées (HTTPS).</li>
          <li>Aucun mot de passe n&apos;est stocké : la connexion se fait par lien magique ou via GitHub ou Google.</li>
          <li>
            Des règles d&apos;accès appliquées par la base de données elle-même (Row Level Security) garantissent
            qu&apos;un utilisateur ne peut lire ou modifier que ce qui lui est autorisé.
          </li>
        </ul>
        <p>
          En cas de violation de données susceptible de présenter un risque pour vous, vous en serez informé, ainsi que
          l&apos;autorité compétente, dans les conditions prévues par la loi.
        </p>
      </Section>

      <Section id="modifications" title="10. Modifications">
        <p>
          Cette politique peut évoluer avec le service. La date de mise à jour figure en haut de la page ; en cas de
          changement important, les utilisateurs inscrits en seront informés.
        </p>
      </Section>

      <SeeAlso href="/legal">Mentions légales et conditions d&apos;utilisation</SeeAlso>
    </StaticPage>
  );
}
