import { siteConfig, whatsappLink } from './site';

/**
 * Form delivery.
 * - If NEXT_PUBLIC_FORM_ENDPOINT is set at build time (e.g. a Formspree or Web3Forms URL),
 *   the form is POSTed there as multipart/form-data, including file uploads.
 * - Otherwise nothing is sent: the site composes a WhatsApp message and an email
 *   that the visitor sends themselves.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '';

export type Fields = [label: string, value: string][];

export function composeText(heading: string, fields: Fields) {
  const lines = fields.filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v}`);
  return `${heading}\n\n${lines.join('\n')}`;
}

export function handoffLinks(subject: string, text: string) {
  return {
    whatsapp: whatsappLink(text),
    mailto: `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
  };
}

export async function postToEndpoint(form: HTMLFormElement, subject: string): Promise<boolean> {
  if (!FORM_ENDPOINT) return false;
  const data = new FormData(form);
  data.append('_subject', subject);
  data.append('subject', subject);
  const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
  return true;
}
