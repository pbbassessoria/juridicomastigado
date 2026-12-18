import { diasAte, formatarData } from "../lib/data";

export default function Contagem({ data }: { data?: string }) {
  if (!data) return null;
  const d = diasAte(data);
  if (d < 0) {
    return <p className="hub-contagem passou">A data da prova ({formatarData(data)}) já passou. Atualize quando souber a próxima.</p>;
  }
  return (
    <p className="hub-contagem">
      <b>{d === 0 ? "É hoje" : d}</b>
      <span>{d === 0 ? "boa prova!" : d === 1 ? "dia para a prova" : "dias para a prova"} · {formatarData(data)}</span>
    </p>
  );
}
