export type Company = {
  name: string;
  legalName: string;
  ruc: string;
  serviceType: string;
  address: string;
  location: string;
  phone: string;
  whatsapp: string;
  email: string;
  schedule: string;
  googleMapsUrl: string;
  socialLinks: { whatsapp: string; facebook: string; instagram: string; tiktok: string };
};

export const company: Company = {
  name: "Explora Red Valley",
  legalName: "RAZON SOCIAL PENDIENTE DE CONFIRMACION",
  ruc: "RUC PENDIENTE DE CONFIRMACION",
  serviceType: "Operador turistico de aventura - dato provisional",
  address: "Dirección provisional en Cusco - pendiente de confirmación",
  location: "Cusco, Peru",
  phone: "+51 906 415 908",
  whatsapp: "51906415908",
  email: "reservas@exploraredvalley.com",
  schedule: "Horario provisional: lunes a domingo, 08:00 - 20:00",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cusco%20Peru",
  socialLinks: {
    whatsapp: "https://wa.me/51906415908",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/"
  }
};
