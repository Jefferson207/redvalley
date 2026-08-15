"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import type { SiteSettings } from "@/lib/site-settings";

const input =
  "mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-amber-500";
const area = `${input} min-h-24`;

export function AdminPanel({
  initialSettings,
}: {
  initialSettings: SiteSettings;
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [section, setSection] = useState<"social" | "tours" | "images">(
    "social",
  );
  const [editing, setEditing] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState<string | null>(null);
  const tour = editing === null ? null : settings.tourPackages[editing];
  const categories = useMemo(
    () => [
      "Todas",
      ...Array.from(
        new Set(settings.tourPackages.map((item) => item.category)),
      ),
    ],
    [settings.tourPackages],
  );
  const filtered = settings.tourPackages.filter(
    (item) =>
      (category === "Todas" || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase()),
  );
  const perPage = 8,
    pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const updateTour = (
    key: keyof TourPackage,
    value: TourPackage[keyof TourPackage],
  ) =>
    setSettings((current) => ({
      ...current,
      tourPackages: current.tourPackages.map((item, index) =>
        index === editing ? ({ ...item, [key]: value } as TourPackage) : item,
      ),
    }));
  const updateSocial = (
    key: keyof SiteSettings["company"]["socialLinks"],
    value: string,
  ) =>
    setSettings((current) => ({
      ...current,
      company: {
        ...current.company,
        socialLinks: { ...current.company.socialLinks, [key]: value },
      },
    }));
  const lines = (value: string) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  const updateImages = (key: "galleryImages", value: string) =>
    setSettings((current) => ({ ...current, [key]: lines(value) }));
  const closeModal = () => setEditing(null);
  const deleteExperience = (index: number) => {
    const item = settings.tourPackages[index];
    if (!window.confirm(`¿Eliminar la experiencia “${item.name}”?`)) return;
    setSettings((current) => ({
      ...current,
      tourPackages: current.tourPackages.filter(
        (_, position) => position !== index,
      ),
    }));
    setMessage(
      "Experiencia eliminada. Guarda y publica para confirmar el cambio.",
    );
  };
  const newExperience = () => {
    const sample = settings.tourPackages[0];
    const fresh: TourPackage = {
      ...sample,
      slug: `nueva-experiencia-${Date.now()}`,
      name: "Nueva experiencia",
      tagline: "Describe esta experiencia.",
      shortDescription: "Agrega una descripción breve.",
      fullDescription: "Agrega una descripción completa.",
      price: undefined,
      promoPrice: undefined,
      heroImage: "",
      gallery: [],
    };
    setSettings((current) => ({
      ...current,
      tourPackages: [...current.tourPackages, fresh],
    }));
    setEditing(settings.tourPackages.length);
  };
  async function upload(file: File, target: "hero" | "gallery" | "marquee") {
    if ((target === "hero" || target === "gallery") && !tour) return;
    setUploading(target);
    const form = new FormData();
    form.set("file", file);
    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: form,
    });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!data.url) setMessage(data.error ?? "No se pudo cargar la imagen.");
    else if (target === "hero") updateTour("heroImage", data.url);
    else if (target === "gallery")
      updateTour("gallery", [...tour!.gallery, data.url]);
    else
      setSettings((current) => ({
        ...current,
        galleryImages: [...current.galleryImages, data.url!],
      }));
    setUploading(null);
  }
  const file =
    (target: "hero" | "gallery" | "marquee") =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const selected = event.target.files?.[0];
      if (selected) upload(selected, target);
      event.target.value = "";
    };
  async function save() {
    setMessage("Guardando…");
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setMessage(response.ok ? "Cambios publicados." : "No se pudo guardar.");
    return response.ok;
  }
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.assign("/admin/login");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-4 rounded-3xl bg-slate-950 p-6 text-white md:flex-row md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-amber-300">
              Explora Red Valley
            </p>
            <h1 className="mt-2 text-3xl font-black">
              Panel de administración
            </h1>
          </div>
          <button
            onClick={logout}
            className="rounded-xl border border-white/20 px-4 py-2 text-sm"
          >
            Cerrar sesión
          </button>
        </header>
        <nav className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ["social", "Redes sociales"],
              ["tours", "Experiencias"],
              ["images", "Galería en movimiento"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSection(key)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${section === key ? "bg-amber-400 text-black" : "bg-white"}`}
            >
              {label}
            </button>
          ))}
        </nav>
        <section className="mt-5 rounded-3xl bg-white p-5 shadow-sm md:p-7">
          {section === "social" && (
            <div className="grid gap-5 md:grid-cols-2">
              <h2 className="col-span-full text-2xl font-black">
                Redes y contacto
              </h2>
              {(
                [
                  ["whatsapp", "WhatsApp"],
                  ["facebook", "Facebook"],
                  ["instagram", "Instagram"],
                  ["tiktok", "TikTok"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="text-sm font-bold">
                  {label}
                  <input
                    value={settings.company.socialLinks[key]}
                    onChange={(event) => updateSocial(key, event.target.value)}
                    className={input}
                  />
                </label>
              ))}
              <label className="text-sm font-bold">
                Correo de reservas
                <input
                  value={settings.company.email}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      company: {
                        ...current.company,
                        email: event.target.value,
                      },
                    }))
                  }
                  className={input}
                />
              </label>
              <label className="text-sm font-bold">
                Teléfono
                <input
                  value={settings.company.phone}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      company: {
                        ...current.company,
                        phone: event.target.value,
                      },
                    }))
                  }
                  className={input}
                />
              </label>
            </div>
          )}
          {section === "tours" && (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-black">Experiencias</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Administra las experiencias que se muestran en la página
                    principal.
                  </p>
                </div>
                <button
                  onClick={newExperience}
                  className="rounded-xl bg-ember px-5 py-3 font-black text-white"
                >
                  + Crear experiencia
                </button>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px]">
                <input
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Buscar experiencia…"
                  className="rounded-xl border border-slate-200 p-3"
                />
                <select
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setPage(1);
                  }}
                  className="rounded-xl border border-slate-200 p-3"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-950 text-white">
                    <tr>
                      <th className="p-4">Experiencia</th>
                      <th className="p-4">Categoría</th>
                      <th className="p-4">Duración</th>
                      <th className="p-4">Precio</th>
                      <th className="p-4" />
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((item) => {
                      const index = settings.tourPackages.indexOf(item);
                      return (
                        <tr
                          key={item.slug}
                          className="border-t border-slate-100"
                        >
                          <td className="p-3 font-bold">
                            <div className="flex items-center gap-3">
                              {item.heroImage ? (
                                <img
                                  src={item.heroImage}
                                  alt=""
                                  className="h-10 w-12 rounded-lg object-cover"
                                />
                              ) : (
                                <span className="h-10 w-12 rounded-lg bg-slate-100" />
                              )}
                              {item.name}
                            </div>
                          </td>
                          <td className="p-3">{item.category}</td>
                          <td className="p-3">{item.duration}</td>
                          <td className="p-3">
                            {item.price
                              ? `S/ ${item.promoPrice ?? item.price}`
                              : "Consultar"}
                          </td>
                          <td className="p-3">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setEditing(index)}
                                aria-label={`Editar ${item.name}`}
                                title="Editar"
                                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 hover:border-amber-500 hover:text-amber-700"
                              >
                                <Pencil size={17} />
                              </button>
                              <button
                                onClick={() => deleteExperience(index)}
                                aria-label={`Eliminar ${item.name}`}
                                title="Eliminar"
                                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-red-600 hover:border-red-400 hover:bg-red-50"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span>{filtered.length} experiencias</span>
                <div className="flex gap-2">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((value) => value - 1)}
                    className="rounded-lg border px-3 py-2 disabled:opacity-40"
                  >
                    Anterior
                  </button>
                  <span className="px-3 py-2">
                    {page} / {pages}
                  </span>
                  <button
                    disabled={page === pages}
                    onClick={() => setPage((value) => value + 1)}
                    className="rounded-lg border px-3 py-2 disabled:opacity-40"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </>
          )}
          {section === "images" && (
            <div className="max-w-2xl">
              <ImageManager
                title="Galería en movimiento"
                description="Se muestra en la franja de fotos animada."
                values={settings.galleryImages}
                onChange={(values) =>
                  setSettings((current) => ({
                    ...current,
                    galleryImages: values,
                  }))
                }
                onUpload={file("marquee")}
                loading={uploading === "marquee"}
              />
            </div>
          )}
          {section !== "tours" && (
            <div className="mt-8 flex items-center gap-4 border-t pt-5">
              <button
                onClick={save}
                className="rounded-xl bg-ember px-5 py-3 font-black text-white"
              >
                Guardar y publicar
              </button>
              <span className="text-sm text-slate-500">{message}</span>
            </div>
          )}
        </section>
      </div>
      {tour && (
        <TourModal
          tour={tour}
          close={closeModal}
          update={updateTour}
          upload={file}
          uploading={uploading}
          save={async () => {
            if (await save()) closeModal();
          }}
        />
      )}
    </main>
  );
}

function TourModal({
  tour,
  close,
  update,
  upload,
  uploading,
  save,
}: {
  tour: TourPackage;
  close: () => void;
  update: (
    key: keyof TourPackage,
    value: TourPackage[keyof TourPackage],
  ) => void;
  upload: (
    target: "hero" | "gallery",
  ) => (event: React.ChangeEvent<HTMLInputElement>) => void;
  uploading: string | null;
  save: () => Promise<void>;
}) {
  return (
    <div
      className="fixed inset-0 z-[200] overflow-y-auto bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="mx-auto my-4 max-w-4xl rounded-3xl bg-white p-5 shadow-2xl md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
              Experiencia
            </p>
            <h2 className="mt-1 text-2xl font-black">{tour.name}</h2>
          </div>
          <button onClick={close} className="rounded-xl border px-3 py-2">
            Cerrar
          </button>
        </div>
        <section className="mt-6">
          <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
            Sección 1
          </p>
          <h3 className="mt-1 text-xl font-black">Encabezado principal</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Field
              label="Nombre"
              value={tour.name}
              onChange={(value) => update("name", value)}
            />
            <Field
              label="Categoría"
              value={tour.category}
              onChange={(value) => update("category", value)}
            />
            <Field
              label="Duración"
              value={tour.duration}
              onChange={(value) => update("duration", value)}
            />
            <Field
              label="Salida"
              value={tour.departureTime}
              onChange={(value) => update("departureTime", value)}
            />
            <label className="text-sm font-bold">
              Dificultad
              <select
                value={tour.difficulty}
                onChange={(event) => update("difficulty", event.target.value)}
                className={input}
              >
                <option>Suave</option>
                <option>Moderada</option>
                <option>Alta</option>
              </select>
            </label>
            <Field
              label="Precio regular (S/)"
              type="number"
              value={tour.price ?? ""}
              onChange={(value) =>
                update("price", value ? Number(value) : undefined)
              }
            />
            <Field
              label="Precio promocional (S/)"
              type="number"
              value={tour.promoPrice ?? ""}
              onChange={(value) =>
                update("promoPrice", value ? Number(value) : undefined)
              }
            />
            <Field
              label="Frase destacada"
              value={tour.tagline}
              onChange={(value) => update("tagline", value)}
              wide
            />
            <TextField
              label="Descripción breve"
              value={tour.shortDescription}
              onChange={(value) => update("shortDescription", value)}
            />
          </div>
        </section>
        <section className="mt-7 border-t pt-5">
          <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
            Sección 2
          </p>
          <h3 className="mt-1 text-xl font-black">
            Detalles para decidir rápido
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Esta información se muestra debajo del encabezado principal, en las
            tarjetas de detalles.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <TextField
              label="Descripción completa"
              value={tour.fullDescription}
              onChange={(value) => update("fullDescription", value)}
            />
            <Field
              label="Punto de encuentro"
              value={tour.meetingPoint}
              onChange={(value) => update("meetingPoint", value)}
            />
            <Field
              label="Edad recomendada"
              value={tour.recommendedAge}
              onChange={(value) => update("recommendedAge", value)}
            />
            <Field
              label="Mínimo de personas"
              type="number"
              value={tour.minPeople}
              onChange={(value) => update("minPeople", Number(value))}
            />
            <Field
              label="Máximo de personas"
              type="number"
              value={tour.maxPeople}
              onChange={(value) => update("maxPeople", Number(value))}
            />
            <Field
              label="Disponibilidad"
              value={tour.availability}
              onChange={(value) => update("availability", value)}
            />
            <Field
              label="Característica principal"
              value={tour.feature}
              onChange={(value) => update("feature", value)}
            />
            <TextField
              label="Política de reserva y cancelación"
              value={tour.cancellationPolicy}
              onChange={(value) => update("cancellationPolicy", value)}
            />
          </div>
        </section>
        <section className="mt-7 border-t pt-5">
          <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
            Sección 3 · Itinerario
          </p>
          <h3 className="mt-1 text-xl font-black">El camino por etapas</h3>
          <p className="mt-2 text-sm text-slate-500">
            Una etapa por línea: hora | título | descripción.
          </p>
          <ItineraryField
            values={tour.itinerary}
            onChange={(values) => update("itinerary", values)}
          />
        </section>
        <section className="mt-7 grid gap-5 border-t pt-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
              Sección 4 · Servicios
            </p>
            <h3 className="mt-1 text-xl font-black">Incluye y no incluye</h3>
          </div>
          <ListField
            title="Incluye"
            description="Un servicio por línea."
            values={tour.included}
            onChange={(values) => update("included", values)}
          />
          <ListField
            title="No incluye"
            description="Un servicio por línea."
            values={tour.notIncluded}
            onChange={(values) => update("notIncluded", values)}
          />
        </section>
        <section className="mt-7 border-t pt-5">
          <p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">
            Sección 5
          </p>
          <ListField
            title="Recomendaciones"
            description="Una recomendación por línea. Se mostrará al final de la página del tour."
            values={tour.recommendations}
            onChange={(values) => update("recommendations", values)}
          />
        </section>
        <div className="mt-7 border-t pt-5">
          <h3 className="font-black">Imagen principal</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {tour.heroImage && (
              <img
                src={tour.heroImage}
                alt="Vista previa"
                className="h-24 w-36 rounded-xl object-cover"
              />
            )}
            <label className="rounded-xl border border-dashed p-3 text-sm font-bold">
              {uploading === "hero" ? "Cargando…" : "Seleccionar imagen"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={upload("hero")}
              />
            </label>
          </div>
        </div>
        <div className="mt-6 border-t pt-5">
          <h3 className="font-black">Galería</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tour.gallery.map((image, index) => (
              <figure key={`${image}-${index}`} className="relative">
                <img
                  src={image}
                  alt=""
                  className="h-24 w-full rounded-xl object-cover"
                />
                <button
                  onClick={() =>
                    update(
                      "gallery",
                      tour.gallery.filter((_, position) => position !== index),
                    )
                  }
                  className="absolute right-1 top-1 rounded bg-black/75 px-2 py-1 text-xs text-white"
                >
                  Quitar
                </button>
              </figure>
            ))}
            <label className="flex h-24 items-center justify-center rounded-xl border-2 border-dashed p-3 text-center text-sm font-bold">
              {uploading === "gallery" ? "Cargando…" : "Agregar foto"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={upload("gallery")}
              />
            </label>
          </div>
        </div>
        <div className="mt-7 flex justify-end gap-3 border-t pt-5">
          <button
            onClick={close}
            className="rounded-xl border px-5 py-3 font-bold"
          >
            Cancelar
          </button>
          <button
            onClick={save}
            className="rounded-xl bg-ember px-5 py-3 font-black text-white"
          >
            Guardar y publicar
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  wide = false,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
  wide?: boolean;
}) {
  return (
    <label className={`text-sm font-bold ${wide ? "md:col-span-2" : ""}`}>
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={input}
      />
    </label>
  );
}
function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm font-bold md:col-span-2">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={area}
      />
    </label>
  );
}

function ListField({
  title,
  description,
  values,
  onChange,
}: {
  title: string;
  description: string;
  values: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <div>
      <h3 className="text-xl font-black">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      <textarea
        defaultValue={values.join("\n")}
        onBlur={(event) =>
          onChange(
            event.target.value
              .split("\n")
              .map((item) => item.trim())
              .filter(Boolean),
          )
        }
        className={area}
      />
    </div>
  );
}

function ItineraryField({
  values,
  onChange,
}: {
  values: TourPackage["itinerary"];
  onChange: (values: TourPackage["itinerary"]) => void;
}) {
  const stringify = (items: TourPackage["itinerary"]) =>
    items
      .map((stage) => `${stage.time} | ${stage.title} | ${stage.text}`)
      .join("\n");
  const save = (draft: string) =>
    onChange(
      draft
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => {
          const [time = "Por confirmar", title = "Itinerario", ...text] = line
            .split("|")
            .map((part) => part.trim());
          return { time, title, text: text.join(" | ") || "Por confirmar" };
        }),
    );
  return (
    <textarea
      defaultValue={stringify(values)}
      onBlur={(event) => save(event.target.value)}
      className={area}
    />
  );
}

function ImageManager({
  title,
  description,
  values,
  onChange,
  onUpload,
  loading,
}: {
  title: string;
  description: string;
  values: string[];
  onChange: (values: string[]) => void;
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  loading: boolean;
}) {
  const [url, setUrl] = useState("");
  const remove = (index: number) =>
    onChange(values.filter((_, position) => position !== index));
  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= values.length) return;
    const updated = [...values];
    [updated[index], updated[target]] = [updated[target], updated[index]];
    onChange(updated);
  };
  const addUrl = () => {
    const clean = url.trim();
    if (!clean) return;
    onChange([...values, clean]);
    setUrl("");
  };
  return (
    <div>
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {values.map((image, index) => (
          <figure
            key={`${image}-${index}`}
            className="relative overflow-hidden rounded-xl border border-slate-200"
          >
            <img
              src={image}
              alt={`Imagen ${index + 1}`}
              className="h-28 w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/70 p-1.5 text-white">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(index, -1)}
                aria-label="Mover antes"
                className="rounded p-1 hover:bg-white/15 disabled:opacity-30"
              >
                <ChevronLeft size={17} />
              </button>
              <span className="px-1 text-xs font-bold">{index + 1}</span>
              <div>
                <button
                  type="button"
                  disabled={index === values.length - 1}
                  onClick={() => move(index, 1)}
                  aria-label="Mover después"
                  className="rounded p-1 hover:bg-white/15 disabled:opacity-30"
                >
                  <ChevronRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label="Eliminar imagen"
                  className="rounded p-1 text-red-300 hover:bg-white/15"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </figure>
        ))}
      </div>
      <label className="mt-4 inline-flex cursor-pointer rounded-xl border border-dashed border-slate-300 p-3 text-sm font-bold hover:border-amber-500">
        {loading ? "Cargando…" : "Cargar imagen"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onUpload}
        />
      </label>
      <div className="mt-3 flex gap-2">
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Pega aquí la URL de una imagen"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 p-3 text-sm"
        />
        <button
          type="button"
          onClick={addUrl}
          className="rounded-xl bg-slate-950 px-4 text-sm font-bold text-white"
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
