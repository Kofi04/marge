import type { Metadata } from "next";
import { CornerRightDown } from "lucide-react";
import { DEMO_ARTICLE, LandingNav, PrimaryCta, SecondaryCta } from "@/components/landing/LandingNav";
import { ProofDemo } from "@/components/landing/ProofDemo";
import { DiffCompare } from "@/components/landing/DiffCompare";
import { ReaderPlayground } from "@/components/landing/ReaderPlayground";
import { Reveal } from "@/components/landing/Reveal";
import {
  Attribution,
  Bullet,
  Caret,
  AuthorTools,
  Control,
  Eyebrow,
  Faq,
  FinalCta,
  H2,
  Ink,
  LandingFooter,
  Marquee,
  Problem,
} from "@/components/landing/Sections";

export const metadata: Metadata = {
  title: "Marge — vos lecteurs relisent, vous décidez",
  description:
    "Plateforme de blog où les lecteurs proposent des modifications bloc par bloc, dans la marge. Vous acceptez ou vous refusez : comme une épreuve d'imprimerie, pas comme Git.",
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink selection:bg-pencil selection:text-paper">
      <LandingNav />

      {/* Hero */}
      <header
        id="demo"
        className="relative scroll-mt-14 overflow-hidden px-5 pb-24 pt-20 sm:px-6 sm:pt-24"
        style={{
          backgroundImage: "radial-gradient(var(--rule) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-paper"
        />
        <div className="relative mx-auto max-w-[880px] text-center">
          <Reveal>
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-rule bg-paper py-1 pl-1.5 pr-3.5 text-[13px] text-ink-soft">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-pencil-soft text-pencil">
                <Caret className="h-[8px] w-[11px]" />
              </span>
              Le blog qui se relit à plusieurs
            </span>
            <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[1] tracking-[-.035em]">
              Le meilleur relecteur est déjà en train de vous <Ink>lire.</Ink>
            </h1>
            <p className="mx-auto mt-7 max-w-[600px] text-[18px] leading-[1.6] text-ink-soft">
              Marge est une plateforme de blog où vos lecteurs proposent des modifications directement dans la marge,
              bloc par bloc. Vous acceptez ou vous refusez&nbsp;: comme une épreuve d&apos;imprimerie, pas comme Git.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-2.5">
              <PrimaryCta />
              <SecondaryCta href={DEMO_ARTICLE}>Voir un article vivant</SecondaryCta>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative mx-auto mt-16 max-w-[1080px]">
          <p className="mb-3 flex items-center justify-center gap-2 text-center font-serif text-[16px] italic text-pencil sm:justify-start sm:pl-2">
            C&apos;est vous l&apos;auteur. Acceptez la proposition de Selim, puis regardez celle de Kwame.
            <CornerRightDown size={16} className="hidden shrink-0 sm:block" />
          </p>
          <ProofDemo />
        </Reveal>
      </header>

      <Marquee />
      <Problem />

      {/* The block */}
      <section id="bloc" className="border-t border-rule">
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-28 sm:px-6 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <Eyebrow>Le bloc, pas la ligne</Eyebrow>
            <H2>
              On ne corrige pas la ligne 42. <Ink>On propose une phrase meilleure.</Ink>
            </H2>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.65] text-ink-soft">
              Un article Marge est une suite de blocs (titre, chapô, paragraphe, citation, code, image) qui gardent
              chacun un identifiant stable d&apos;une révision à l&apos;autre. Chaque proposition s&apos;y accroche,
              avec le texte exact du moment.
            </p>
            <ul className="mt-7 max-w-[540px]">
              <Bullet>Le diff redevient lisible : mot à mot, pas ligne à ligne</Bullet>
              <Bullet>Les conflits de fusion n&apos;existent plus</Bullet>
              <Bullet>
                Une proposition dépassée se détecte toute seule : le bloc a changé, elle passe « périmée »
              </Bullet>
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <DiffCompare />
          </Reveal>
        </div>
      </section>

      {/* The reader */}
      <section id="lecteur" className="border-t border-rule bg-panel">
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-28 sm:px-6 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal className="order-2 lg:order-1">
            <ReaderPlayground />
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <Eyebrow>Côté lecteur</Eyebrow>
            <H2>
              Proposer prend dix secondes. <Ink>Le compte, après.</Ink>
            </H2>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.65] text-ink-soft">
              Survolez un bloc, cliquez sur le crayon, réécrivez. Pas de formulaire avant d&apos;avoir écrit : le compte
              se crée au moment d&apos;envoyer, et le brouillon vous attend au retour.
            </p>
            <ul className="mt-7 max-w-[540px]">
              <Bullet>
                <b className="font-semibold">Correction</b> : moins de 25 caractères changés, acceptée en un clic, sans
                notification bruyante
              </Bullet>
              <Bullet>
                <b className="font-semibold">Réécriture</b> : au-delà, un motif est demandé et une discussion
                s&apos;ouvre avec l&apos;auteur
              </Bullet>
              <Bullet>Connexion par lien magique, GitHub ou Google</Bullet>
            </ul>
          </Reveal>
        </div>
      </section>

      <Attribution />
      <AuthorTools />
      <Control />
      <Faq />
      <FinalCta />
      <LandingFooter />
    </div>
  );
}
