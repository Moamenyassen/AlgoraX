import { useLanguage } from '../hooks/useLanguage';
import PageHero from '../components/PageHero';
import WhatsAppPanel from '../components/WhatsAppPanel';

const Contact = () => {
    const { t } = useLanguage();
    const c = t.contactPage;
    return (
        <>
            <PageHero eyebrow={c.eyebrow} title={c.title} desc={c.desc} />
            <section className="container-x pb-24 sm:pb-32">
                <WhatsAppPanel />
            </section>
        </>
    );
};

export default Contact;
