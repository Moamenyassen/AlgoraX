import logoIcon from '../assets/logo-icon.webp';

// AlgoraX logo: the ribbon mark plus the wordmark and the "by Moamen Yassen" byline, with a glowing animated X. The wordmark stays in Latin letters in both languages.
const Brand = ({ className = '' }) => (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
        {/* The file is 68x68: sharp at 34px on high-density screens, and about 5 KB. */}
        <img src={logoIcon} alt="" width="34" height="34" className="h-[34px] w-[34px] drop-shadow-[0_0_12px_rgba(124,92,255,.6)]" />
        <span className="grid leading-none">
            <span className="text-xl font-extrabold tracking-tight text-white" style={{ fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' }}>
                Algora<span className="brand-x" aria-hidden="true">X</span><span className="sr-only">X</span>
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-fog">by Moamen Yassen</span>
        </span>
    </span>
);

export default Brand;
