"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [error, setError] = useState("");
  async function submit(form: FormData) {
    setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: form.get("username"), password: form.get("password") }) });
    if (!response.ok) return setError("Usuario o contraseña incorrectos.");
    window.location.assign("/admin");
  }
  return <main className="grid min-h-screen place-items-center bg-[#0b0907] p-5"><form action={submit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.06] p-7 text-white shadow-2xl"><p className="text-sm font-black uppercase tracking-[.2em] text-solar">Explora Red Valley</p><h1 className="mt-3 text-3xl font-black">Administración</h1><label className="mt-7 block text-sm">Usuario<input name="username" required className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 p-3" /></label><label className="mt-5 block text-sm">Contraseña<input name="password" type="password" required className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 p-3" /></label>{error && <p className="mt-4 text-sm text-red-400">{error}</p>}<button className="mt-7 w-full rounded-xl bg-ember p-3 font-black">Ingresar</button></form></main>;
}
