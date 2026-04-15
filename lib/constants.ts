export const WAITLIST_EMAIL = "hola@lanaai.mx";
export const WHATSAPP_NUMBER = "5215555555555"; // E.164 without leading +
export const LINKEDIN_URL = "https://linkedin.com/company/lanaai";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, me interesa LanaAI."
)}`;

export function buildWaitlistMailto(userEmail?: string) {
  const subject = encodeURIComponent("Acceso anticipado LanaAI");
  const body = encodeURIComponent(
    `Hola, me interesa el acceso anticipado a LanaAI.${
      userEmail ? `\n\nMi correo: ${userEmail}` : ""
    }`
  );
  return `mailto:${WAITLIST_EMAIL}?subject=${subject}&body=${body}`;
}
