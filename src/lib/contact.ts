export const PHONE_PRIMARY = "8010033593";
export const PHONE_SECONDARY = "8605355679";
export const WHATSAPP_NUMBER = "918010033593"; // intl format
export const INSTAGRAM_URL = "https://www.instagram.com/shreejan_study_centre/";
export const ADDRESS = "Mauli Tower, Jagdamba Square, Shegaon, Maharashtra";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=Jagdamba+Square+Shegaon&output=embed";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
