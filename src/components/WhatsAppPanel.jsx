import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { contact, whatsappLink } from '../data/contact';
import WhatsAppIcon from './WhatsAppIcon';
import Reveal from './Reveal';
import qr from '../assets/whatsapp-qr.svg';

// The one way to reach AlgoraX: a WhatsApp chat. On wide screens a QR code lets desktop visitors
// continue on their phone. `topic` picks the pre-filled message (general, reach, mindo, solutions).
const WhatsAppPanel = ({ topic = 'general' }) => {
    const { t } = useLanguage();
    const c = t.contactChannels;
    const wa = whatsappLink(c.prefill[topic] ?? c.prefill.general);
    return (
        <Reveal className="mx-auto w-full max-w-4xl">
            <div className="spot ring-glow relative grid items-center gap-8 overflow-hidden rounded-[2rem] border border-whatsapp/25 bg-[linear-gradient(150deg,rgba(37,211,102,.14),rgba(7,6,26,.6)_60%)] p-7 backdrop-blur sm:p-10 md:grid-cols-[1fr_auto]">
                <div aria-hidden="true" className="orb pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-whatsapp/20 blur-[110px]" />
                <div className="relative grid justify-items-start gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-whatsapp text-white shadow-[0_0_40px_rgba(37,211,102,.55)]"><WhatsAppIcon size={28} /></span>
                    <h3 className="font-display text-3xl font-bold text-white">{c.title}</h3>
                    <p className="max-w-md text-lg text-fog">{c.desc}</p>
                    <span dir="ltr" className="font-mono text-xl text-whatsapp">{contact.display}</span>
                    <a href={wa} target="_blank" rel="noopener" className="btn mt-2 bg-whatsapp text-night shadow-[0_10px_40px_-8px_rgba(37,211,102,.8)] hover:-translate-y-0.5">
                        <WhatsAppIcon size={20} />{c.button}<ArrowUpRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
                    </a>
                </div>
                <figure className="relative hidden justify-items-center gap-3 md:grid">
                    <span className="rounded-3xl bg-white p-4 shadow-[0_20px_60px_-20px_rgba(37,211,102,.6)]">
                        <img src={qr} alt={c.qrAlt} width="168" height="168" className="h-[168px] w-[168px]" />
                    </span>
                    <figcaption className="text-sm text-dim">{c.scan}</figcaption>
                </figure>
            </div>
        </Reveal>
    );
};

export default WhatsAppPanel;
