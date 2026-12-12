export const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export const REL = ['friend', 'family member', 'client', 'colleague', 'boss', 'teacher'];
export const TONE = ['warm', 'professional', 'funny', 'short and simple'];
export const hasLink = (s) => /https?:\/\/|www\.|\.(com|net|org|io|pk)\b/i.test(s);
export const cap = (s) => s.replace(/(^|[\s'-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
export const tidy = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000b-\u001f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
