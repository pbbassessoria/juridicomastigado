import type { Metadata } from "next";
import Resolver from "../../../components/Resolver";

export const metadata: Metadata = { title: "Questões | Jurídico Mastigado", robots: { index: false } };

export default function Page() {
  return <Resolver />;
}
