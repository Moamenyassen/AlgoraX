import { useId } from 'react';
import logoMark from '../assets/logo-mark.svg';

// The X of the wordmark, drawn as the same hollow ribbon as the logo mark: "/" passes over "\" with a small gap.
const RibbonX = () => {
    const id = useId().replace(/:/g, '');
    const box = { maskUnits: 'userSpaceOnUse', x: -20, y: -20, width: 140, height: 140 };
    const line = { fill: 'none', strokeLinecap: 'round' };
    return (
        <svg viewBox="0 0 100 100" className="brand-xm" aria-hidden="true">
            <defs>
                <linearGradient id={`${id}g`} x1="10" y1="90" x2="90" y2="10" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#5b21b6" /><stop offset=".5" stopColor="#8b5cf6" /><stop offset=".78" stopColor="#60a5fa" /><stop offset="1" stopColor="#5eead4" />
                </linearGradient>
                <mask id={`${id}a`} {...box}>
                    <rect x="-20" y="-20" width="140" height="140" fill="#fff" />
                    <path d="M14 12 L86 88" {...line} stroke="#000" strokeWidth="4.6" />
                    <path d="M66 34 L34 66" {...line} stroke="#000" strokeWidth="24" />
                </mask>
                <mask id={`${id}b`} {...box}>
                    <rect x="-20" y="-20" width="140" height="140" fill="#fff" />
                    <path d="M86 12 L14 88" {...line} stroke="#000" strokeWidth="4.6" />
                </mask>
            </defs>
            <path d="M14 12 L86 88" {...line} stroke={`url(#${id}g)`} strokeWidth="19" mask={`url(#${id}a)`} />
            <path d="M86 12 L14 88" {...line} stroke={`url(#${id}g)`} strokeWidth="19" mask={`url(#${id}b)`} />
        </svg>
    );
};

// AlgoraX logo: the ribbon mark, the "AlgoraX" wordmark (Urbanist, silver, with the ribbon X that flashes) and the
// "by Moamen Yassen" byline. The wordmark stays in Latin letters in both languages.
const Brand = ({ className = '' }) => (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
        <img src={logoMark} alt="" width="38" height="38" className="h-[38px] w-[38px] drop-shadow-[0_0_12px_rgba(124,92,255,.55)]" />
        <span className="grid leading-none">
            <span className="brand-word inline-flex items-center text-[22px]">
                Algora<RibbonX /><span className="sr-only">X</span>
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-fog">by Moamen Yassen</span>
        </span>
    </span>
);

export default Brand;
