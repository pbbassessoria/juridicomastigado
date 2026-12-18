import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { assinaturaValida } from "./assinatura.ts";

const corpo = '{"order_id":"abc","webhook_event_type":"order_approved"}';
const sig = createHmac("sha1", "segredo").update(corpo).digest("hex");

test("assinatura correta é aceita, inclusive em maiúsculas", () => {
  assert.equal(assinaturaValida(corpo, sig, "segredo"), true);
  assert.equal(assinaturaValida(corpo, sig.toUpperCase(), "segredo"), true);
});

test("assinatura errada, ausente, corpo alterado ou segredo vazio são recusados", () => {
  assert.equal(assinaturaValida(corpo, "0".repeat(40), "segredo"), false);
  assert.equal(assinaturaValida(corpo, null, "segredo"), false);
  assert.equal(assinaturaValida(corpo + " ", sig, "segredo"), false);
  assert.equal(assinaturaValida(corpo, sig, ""), false);
  assert.equal(assinaturaValida(corpo, sig, "outro"), false);
});
