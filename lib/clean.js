export const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export const REL = ['friend', 'family member', 'client', 'colleague', 'boss', 'teacher'];
export const TONE = ['warm', 'professional', 'funny', 'short and simple'];
export const hasLink = (s) => /https?:\/\/|www\.|\.(com|net|org|io|pk)\b/i.test(s);
