// Local bundled photography (public/images) — see README for credits.
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
