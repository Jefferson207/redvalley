import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isValidSession, sessionCookieName } from "@/lib/admin-auth";
import { revalidatePath, revalidateTag } from "next/cache";
import { readSiteSettings, saveSiteSettings, SITE_SETTINGS_TAG, type SiteSettings } from "@/lib/site-settings";

async function authorized() {
  return isValidSession((await cookies()).get(sessionCookieName())?.value);
}

export async function GET() {
  if (!(await authorized())) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  return NextResponse.json(await readSiteSettings());
}

export async function PUT(request: Request) {
  if (!(await authorized())) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  const settings = await request.json() as SiteSettings;
  if (!settings?.company || !settings.branding || !settings.home || !settings.about || !settings.faq || !settings.legalPages || !Array.isArray(settings.tourPackages) || !Array.isArray(settings.categories) || !Array.isArray(settings.carouselImages) || !Array.isArray(settings.galleryImages)) {
    return NextResponse.json({ error: "La configuración no es válida." }, { status: 400 });
  }
  await saveSiteSettings(settings);
  // La web pública muestra el cambio al instante.
  revalidateTag(SITE_SETTINGS_TAG);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
