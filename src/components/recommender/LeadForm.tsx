"use client";

import { useState } from "react";
import { Button, Card, Input, Label } from "./ui";
import type { Filters, Weights } from "@/lib/recommend/types";

export function LeadForm({
  filters,
  weights,
}: {
  filters: Filters;
  weights: Weights;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, filters, weights }),
    });

    setStatus(res.ok ? "ok" : "error");
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>Dejar datos (Lead)</div>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
        <div>
          <Label>Nombre</Label>
          <Input name="name" required placeholder="Tu nombre" />
        </div>
        <div>
          <Label>Teléfono</Label>
          <Input name="phone" required placeholder="WhatsApp" />
        </div>
        <div>
          <Label>Email</Label>
          <Input name="email" type="email" required placeholder="correo@dominio.com" />
        </div>
        <div>
          <Label>Notas</Label>
          <Input name="notes" placeholder="Qué buscas (opcional)" />
        </div>

        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Enviar"}
        </Button>

        {status === "ok" && <div style={{ fontSize: 12, color: "rgb(135,255,191)" }}>✅ Registrado.</div>}
        {status === "error" && <div style={{ fontSize: 12, color: "rgb(255,150,150)" }}>❌ Error.</div>}
      </form>

      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
        Este formulario inserta en <code>public.leads</code> y guarda snapshot en <code>public.lead_recommendations</code>.
      </div>
    </Card>
  );
}
