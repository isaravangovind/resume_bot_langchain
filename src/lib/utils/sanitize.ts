import DOMPurify from 'dompurify';

export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, { SAFE_FOR_TEMPLATES: true });
}

export default { escapeHtml, sanitizeHtml };
