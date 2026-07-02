export const WHATSAPP_NUMBER = "923028825662";

export const WA_DEFAULT_MESSAGE =
  "Hi SmartAI Labs 👋\n\nI just visited your website and I'd love to know more about how you can help my project. Could we start a quick conversation?\n\nThanks!";

export function waLink(message: string = WA_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
