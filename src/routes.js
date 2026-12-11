// Every page of the site, in both languages. The prerender script writes one HTML file per entry.
export const PAGES = ['home', 'reach', 'mindo', 'solutions', 'about', 'contact', 'privacy'];
export const LANGS = ['en', 'ar'];

// Short links to share in other places, so the analytics show where each visitor came from.
// algorax.org/go/instagram opens the home page, and Cloudflare Web Analytics lists the visit under the path /go/instagram.
// Add a name here to get a new link (the Arabic version is /ar/go/<name>).
export const SOURCES = ['glowy', 'instagram', 'whatsapp', 'tiktok', 'linkedin', 'x', 'snapchat', 'qr'];
export const sourcePath = (lang, source) => `${lang === 'ar' ? '/ar' : ''}/go/${source}/`;

export const pathFor = (lang, page) => {
    const prefix = lang === 'ar' ? '/ar' : '';
    return page === 'home' ? `${prefix}/` : `${prefix}/${page}/`;
};

export const parsePath = (pathname) => {
    const parts = pathname.split('/').filter(Boolean);
    const lang = parts[0] === 'ar' ? 'ar' : 'en';
    if (lang === 'ar') parts.shift();
    if (parts.length === 0) return { lang, page: 'home' };
    if (parts.length === 2 && parts[0] === 'go' && SOURCES.includes(parts[1])) return { lang, page: 'home' };
    if (parts.length === 1 && PAGES.includes(parts[0])) return { lang, page: parts[0] };
    return { lang, page: 'notFound' };
};
