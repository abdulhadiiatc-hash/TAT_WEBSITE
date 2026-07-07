// Central site branding & contact info.
export const SITE_NAME = "Travels Air Touch";
export const SITE_TAGLINE = "Tours · Umrah · Tickets";

export const EMAIL = "info@airtouchpk.com";
export const PHONE_DISPLAY = "+92 300 4305188";
export const PHONE_TEL = "+923004305188";
export const WHATSAPP = "923004305188"; // wa.me format, no +
export const WHATSAPP_DEFAULT_MSG =
  "Hello Travels Air Touch, I'd like to inquire about your services.";

export const ADDRESS = "UGF-4/B, Empress Tower, 46 Empress Road, Lahore";
// Google Maps place URL (Air Touch Corp on Empress Road, Lahore)
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Empress+Tower+46+Empress+Road+Lahore";
// Embed URL for iframe
export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Empress+Tower,+46+Empress+Road,+Lahore&output=embed";

export function whatsappLink(msg: string = WHATSAPP_DEFAULT_MSG) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
