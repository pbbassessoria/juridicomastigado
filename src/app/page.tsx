import type { Metadata } from "next";
import { fontClasses } from "../components/landing/fonts";
import LandingBody from "../components/landing/LandingBody";
import Effects from "../components/landing/Effects";
import "./landing.css";

export const metadata: Metadata = {
  title: "Jurídico Mastigado | Questões da OAB com cada alternativa explicada",
  description:
    "Questões da 1ª fase da OAB com cada alternativa explicada, artigo de lei e revisão dos seus erros. Pagamento único.",
};

export default function Page() {
  return (
    <div className={`${fontClasses} lp-root`}>
      <LandingBody />
      <Effects />
    </div>
  );
}
