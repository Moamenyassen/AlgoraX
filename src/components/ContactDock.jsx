import { useLanguage } from '../hooks/useLanguage';
import { whatsappLink } from '../data/contact';
import WhatsAppIcon from './WhatsAppIcon';

// Floating WhatsApp button on every page: one tap opens the chat.
const ContactDock = ({ topic = 'general' }) => {
    const { t } = useLanguage();
    const c = t.contactChannels;
    return (
        <a
            href={whatsappLink(c.prefill[topic] ?? c.prefill.general)}
            target="_blank"
            rel="noopener"
            aria-label={c.dockLabel}
            className="fixed bottom-5 end-5 z-50 flex h-14 items-center gap-2 rounded-full bg-whatsapp px-5 font-medium text-night shadow-[0_10px_40px_-6px_rgba(37,211,102,.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
            <WhatsAppIcon size={22} />
            <span>{c.dock}</span>
        </a>
    );
};

export default ContactDock;
