// Envio de e-mail via Resend (API REST, sem dependência extra).
// Sem RESEND_API_KEY, em desenvolvimento (ou com EMAIL_DEV_LOG=1), o link é escrito no console.
export async function enviarLinkDeAcesso(para: string, link: string): Promise<void> {
  const chave = process.env.RESEND_API_KEY;
  if (!chave) {
    if (process.env.NODE_ENV === "production" && process.env.EMAIL_DEV_LOG !== "1") throw new Error("RESEND_API_KEY ausente.");
    console.log(`[dev] link de acesso para ${para}: ${link}`);
    return;
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Jurídico Mastigado <acesso@exemplo.com.br>",
      to: [para],
      subject: "Seu link de acesso ao Jurídico Mastigado",
      html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#2a1216">
        <h2 style="color:#6B0F1E">Jurídico Mastigado</h2>
        <p>Clique no botão para entrar. O link vale por 15 minutos.</p>
        <p><a href="${link}" style="background:#6B0F1E;color:#fff;padding:14px 26px;border-radius:99px;text-decoration:none;font-weight:bold;display:inline-block">Entrar na plataforma</a></p>
        <p style="font-size:13px;color:#6f5a5d">Se você não pediu este e-mail, pode ignorá-lo.</p></div>`,
      text: `Entre no Jurídico Mastigado (o link vale por 15 minutos): ${link}`,
    }),
  });
  if (!r.ok) throw new Error(`Falha ao enviar e-mail: ${r.status}`);
}
