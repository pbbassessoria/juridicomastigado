"use client";

import { useState } from "react";

export default function FormEntrar() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [envio, setEnvio] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setEnvio(true); setMsg(null);
    try {
      const r = await fetch("/api/auth/solicitar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const j = (await r.json()) as { ok: boolean; mensagem: string };
      setMsg({ ok: j.ok, t: j.mensagem });
    } catch {
      setMsg({ ok: false, t: "Sem conexão. Tente novamente." });
    } finally {
      setEnvio(false);
    }
  }

  return (
    <form className="pg-form" onSubmit={enviar} noValidate>
      <input type="email" autoComplete="email" placeholder="E-mail usado na compra" aria-label="E-mail usado na compra" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button className="pg-btn" type="submit" disabled={envio}>{envio ? "Enviando..." : "Receber link de acesso"}</button>
      {msg && <div className={`pg-msg ${msg.ok ? "ok" : "err"}`} role="status">{msg.t}</div>}
    </form>
  );
}
