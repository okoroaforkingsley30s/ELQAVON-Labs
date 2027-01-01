import { COMPANY } from '@/config/company';

export const EMAIL_DESTINATIONS = {
  general: COMPANY.email,
  project: COMPANY.email,
  sales: 'sales@elqavon.space',
  information: 'info@elqavon.space',
  support: 'support@elqavon.space',
  careers: 'careers@elqavon.space',
  administration: 'admin@elqavon.space',
};

export const MAILTO_PRACTICAL_LIMIT = 1800;

export function makeMailto(recipient, subject, body) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isPracticalMailto(mailto) {
  return mailto.length <= MAILTO_PRACTICAL_LIMIT;
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Copy was not available in this browser.');
}
