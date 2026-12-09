import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { ContactLink, LegalIntro, Section, SeeAlso, Toc } from "@/components/legal/LegalDoc";
import { PROVIDERS, PUBLISHER_ALIAS, SITE_URL, SOURCE_URL } from "@/lib/legal";

export const metadata = {
  title: "Mentions légales et conditions d'utilisation — Marge",
  description: "Éditeur, hébergement et règles d'utilisation de Marge.",
};

const TOC: [string, string][] = [
  ["mentions", "Mentions légales"],
  ["service", "Le service"],
  ["compte", "Compte et accès"],
  ["contributions", "Fonctionnement des contributions"],
  ["droits", "Vos textes et vos droits"],
  ["conduite", "Règles de conduite"],
  ["moderation", "Signalement et modération"],
  ["responsabilite", "Responsabilité et disponibilité"],
  ["fin", "Suppression du compte"],
  ["evolutions", "Évolution des conditions et litiges"],
];

const vercel = PROVIDERS.find((p) => p.name === "Vercel")!;
const supabase = PROVIDERS.find((p) => p.name === "Supabase")!;

export default function LegalPage() {
  return (
    <StaticPage title="Mentions légales et conditions d'utilisation">
      <LegalIntro>
        <p>
          Cette page présente qui édite Marge, qui l&apos;héberge, et les règles qui s&apos;appliquent quand vous
          l&apos;utilisez. En créant un compte ou en publiant sur Marge, vous acceptez ces conditions. Le traitement de
          vos données personnelles est décrit séparément dans la{" "}
          <Link href="/privacy" className="text-pencil underline underline-offset-2">
            politique de confidentialité
          </Link>
          .
        </p>
      </LegalIntro>

      <Toc items={TOC} />

      <Section id="mentions" title="1. Mentions légales">
        <p>
          <b>Site :</b> Marge, accessible à l&apos;adresse <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a>.
        </p>
        <p>
          <b>Éditeur :</b> Marge est un projet personnel et non commercial, édité par une personne physique agissant à
          titre non professionnel, sous le pseudonyme <b>{PUBLISHER_ALIAS}</b>. Conformément à la loi n° 2004-575 du 21
          juin 2004 pour la confiance dans l&apos;économie numérique, son identité n&apos;est pas publiée ; elle a été
          communiquée à l&apos;hébergeur.
        </p>
        <p>
          <b>Contact :</b> <ContactLink />. Cette adresse est aussi celle du responsable de la publication et des
          demandes relatives à vos données personnelles.
        </p>
        <p>
          <b>Hébergement du site :</b> {vercel.entity}, {vercel.address}. {vercel.location}.
        </p>
        <p>
          <b>Hébergement des données :</b> {supabase.entity}, {supabase.address}. {supabase.location}.
        </p>
        <p>
          <b>Code source :</b> <a href={SOURCE_URL}>{SOURCE_URL.replace("https://", "")}</a>.
        </p>
      </Section>

      <Section id="service" title="2. Le service">
        <p>
          Marge est une plateforme de blog où les lecteurs proposent des modifications aux articles, bloc par bloc, dans
          la marge. L&apos;auteur de l&apos;article accepte ou refuse chaque proposition. Le service est gratuit et ne
          comporte aucune publicité.
        </p>
        <p>
          Lire les articles publiés ne demande aucun compte. Publier, proposer une modification, commenter, suivre un
          auteur ou signaler un contenu demande un compte.
        </p>
      </Section>

      <Section id="compte" title="3. Compte et accès">
        <ul>
          <li>
            On se connecte par lien magique envoyé par e-mail, ou via un compte GitHub ou Google. Marge ne stocke aucun
            mot de passe.
          </li>
          <li>
            À la première connexion, vous choisissez un identifiant public (« handle », par exemple @yao) qui forme
            l&apos;adresse de votre profil. Il doit être unique et ne doit pas usurper l&apos;identité d&apos;une autre
            personne ou d&apos;une marque.
          </li>
          <li>Vous devez avoir au moins 15 ans, ou disposer de l&apos;accord d&apos;un parent ou tuteur.</li>
          <li>
            Vous êtes responsable de l&apos;accès à votre boîte e-mail et à vos comptes GitHub ou Google, qui permettent
            de se connecter à votre compte Marge.
          </li>
        </ul>
      </Section>

      <Section id="contributions" title="4. Fonctionnement des contributions">
        <ul>
          <li>
            <b>Proposer n&apos;est pas publier.</b> Une proposition ne modifie jamais un article. Le texte publié ne
            change que si son auteur accepte la proposition ; une nouvelle révision de l&apos;article est alors créée.
          </li>
          <li>
            <b>Les propositions sont publiques.</b> Sur un article publié, vos propositions, leur motif et les
            discussions qui les accompagnent sont visibles par tous les lecteurs.
          </li>
          <li>
            <b>L&apos;auteur décide seul.</b> Il peut accepter, refuser ou ignorer une proposition, sans avoir à se
            justifier. Vous pouvez retirer votre proposition tant qu&apos;elle n&apos;a pas été traitée.
          </li>
          <li>
            <b>Propositions périmées.</b> Si l&apos;auteur modifie un paragraphe après votre proposition, celle-ci est
            marquée « périmée » et ne peut plus être acceptée.
          </li>
          <li>
            <b>Attribution.</b> Une proposition acceptée est créditée publiquement à son auteur, sous l&apos;article,
            sur son profil et dans l&apos;historique des révisions.
          </li>
        </ul>
      </Section>

      <Section id="droits" title="5. Vos textes et vos droits">
        <p>
          <b>Vous restez propriétaire de ce que vous écrivez.</b> Pour faire fonctionner le service, vous accordez
          seulement les autorisations suivantes, gratuites et pour le monde entier :
        </p>
        <ul>
          <li>
            <b>À Marge</b>, le droit d&apos;héberger, de reproduire et d&apos;afficher vos articles, propositions et
            commentaires sur le site et dans ses flux RSS, aussi longtemps qu&apos;ils y sont publiés.
          </li>
          <li>
            <b>À l&apos;auteur d&apos;un article</b>, lorsque vous lui proposez une modification : le droit
            d&apos;intégrer votre texte à son article s&apos;il l&apos;accepte, de le modifier ensuite et de
            l&apos;exploiter comme partie de son article, y compris après export (par exemple en Markdown) ou
            republication ailleurs. Cette autorisation est définitive une fois la proposition acceptée, car votre texte
            fait alors partie de l&apos;œuvre de l&apos;auteur. Votre crédit reste affiché sur Marge.
          </li>
        </ul>
        <p>
          Vous garantissez que vous avez le droit de publier ce que vous écrivez : pas de copie d&apos;un texte protégé
          sans autorisation, pas d&apos;image utilisée sans droit. Les images insérées dans un article sont des liens
          vers des fichiers hébergés ailleurs ; Marge ne les stocke pas.
        </p>
        <p>Vous pouvez à tout moment exporter vos articles en Markdown depuis leur menu de partage.</p>
      </Section>

      <Section id="conduite" title="6. Règles de conduite">
        <p>Il est interdit de publier ou de proposer :</p>
        <ul>
          <li>un contenu illégal, notamment diffamatoire, haineux, discriminatoire ou incitant à la violence ;</li>
          <li>du harcèlement, des menaces ou la divulgation d&apos;informations privées sur une personne ;</li>
          <li>du spam, de la publicité non sollicitée ou des liens malveillants ;</li>
          <li>un contenu qui porte atteinte aux droits d&apos;autrui (droit d&apos;auteur, marques, vie privée).</li>
        </ul>
        <p>
          Pour limiter les abus, un compte peut envoyer au plus 10 propositions par heure, et un compte de plus de 24
          heures est exigé pour proposer sur un article très sollicité.
        </p>
      </Section>

      <Section id="moderation" title="7. Signalement et modération">
        <ul>
          <li>
            Chaque auteur modère ses propres articles : il peut refuser une proposition et bloquer un contributeur, qui
            ne pourra plus rien lui proposer.
          </li>
          <li>
            Tout utilisateur connecté peut signaler une proposition ou un commentaire. Le signalement est visible par
            son auteur et par l&apos;auteur de l&apos;article concerné.
          </li>
          <li>
            Pour signaler un contenu manifestement illicite, écrivez à <ContactLink /> en indiquant l&apos;adresse de la
            page, le contenu en cause et la raison pour laquelle il vous paraît illicite.
          </li>
          <li>
            L&apos;éditeur peut retirer un contenu contraire à ces conditions ou à la loi, et suspendre ou supprimer un
            compte qui les enfreint de manière grave ou répétée.
          </li>
        </ul>
      </Section>

      <Section id="responsabilite" title="8. Responsabilité et disponibilité">
        <p>
          Chacun est responsable de ce qu&apos;il publie : l&apos;auteur de ses articles, le contributeur de ses
          propositions et commentaires. Marge héberge ces contenus mais ne les vérifie pas avant publication.
        </p>
        <p>
          Marge est un projet personnel fourni gratuitement, « en l&apos;état ». Le service peut être interrompu,
          modifié ou arrêté à tout moment, notamment pour maintenance, et aucune disponibilité n&apos;est garantie.
          Pensez à exporter régulièrement vos articles en Markdown si vous y tenez.
        </p>
      </Section>

      <Section id="fin" title="9. Suppression du compte">
        <p>
          Vous pouvez supprimer votre compte à tout moment, depuis la « Zone de danger » de la page Réglages. La
          suppression est immédiate et définitive : elle efface votre profil, vos articles et leurs révisions, vos
          propositions, vos commentaires, vos abonnements, vos blocages et vos signalements. Si vous ne pouvez plus vous
          connecter, écrivez à <ContactLink /> depuis l&apos;adresse e-mail associée au compte : la suppression sera
          faite dans un délai d&apos;un mois.
        </p>
        <p>
          Exception : un texte que vous avez proposé et qu&apos;un auteur a accepté fait partie de son article (voir
          section 5) ; il y reste, mais sans votre nom.
        </p>
      </Section>

      <Section id="evolutions" title="10. Évolution des conditions et litiges">
        <p>
          Ces conditions peuvent évoluer avec le service. La date de mise à jour figure en haut de cette page ; en cas
          de changement important, les utilisateurs inscrits en seront informés.
        </p>
        <p>
          En cas de désaccord, écrivez d&apos;abord à <ContactLink /> pour trouver une solution amiable. À défaut, le
          litige relève des juridictions compétentes selon les règles applicables, sans préjudice des dispositions
          protectrices du droit de votre pays de résidence.
        </p>
      </Section>

      <SeeAlso href="/privacy">Politique de confidentialité</SeeAlso>
    </StaticPage>
  );
}
