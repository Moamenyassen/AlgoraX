import { ArrowUpRight, Store, CreditCard, PackageCheck, Boxes, Megaphone, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { whatsappLink } from '../data/contact';
import { MindoPanel } from '../components/Visuals';
import { SectionHead } from '../components/Section';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import MindoMark from '../components/MindoMark';
import WhatsAppIcon from '../components/WhatsAppIcon';
import CtaBand from '../components/CtaBand';

const RUN_ICONS = [Store, CreditCard, PackageCheck, Boxes, Megaphone, Users];

const Mindo = () => {
    const { t } = useLanguage();
    const m = t.mindo;
    return (
        <>
            <PageHero
                glow="mindo"
                eyebrow={<><MindoMark size={26} /><span>{m.eyebrow}</span></>}
                eyebrowClass="text-mindo"
                title={m.title}
                desc={m.desc}
                actions={<>
                    <a href={whatsappLink(t.contactChannels.prefill.mindo)} target="_blank" rel="noopener" className="btn bg-gradient-to-r from-mindo to-mindo-amber text-white shadow-[0_10px_40px_-10px_rgba(255,92,147,.8)] hover:-translate-y-0.5"><WhatsAppIcon size={18} />{m.primary}</a>
                    <a href="#story" className="btn-ghost">{m.secondary}</a>
                </>}
                visual={<MindoPanel />}
            />

            {/* The story: a timeline from the first shop to the platform. */}
            <section id="story" className="relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-[linear-gradient(170deg,#2a0b20,#07061a_65%)] py-24 sm:py-32">
                <div aria-hidden="true" className="orb absolute -start-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-mindo/15 blur-[140px]" />
                <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.5fr]">
                    <div className="grid content-start gap-10 lg:sticky lg:top-28 lg:self-start">
                        <SectionHead eyebrow={m.storyEyebrow} title={m.storyTitle} desc={m.storyDesc} tone="text-mindo" />
                        <dl className="grid grid-cols-3 gap-3">
                            {m.facts.map((f, i) => (
                                <Reveal key={f.label} delay={i * 100} className="grid content-start gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                                    <dt className="order-2 text-xs leading-snug text-dim">{f.label}</dt>
                                    <dd className="order-1 font-display text-xl font-bold text-white sm:text-2xl">{f.value}</dd>
                                </Reveal>
                            ))}
                        </dl>
                    </div>
                    <ol className="relative grid gap-12 ps-10">
                        <span aria-hidden="true" className="absolute bottom-2 start-[11px] top-2 w-px bg-gradient-to-b from-mindo via-mindo-amber/70 to-mindo/0" />
                        {m.story.map((s, i) => (
                            <Reveal as="li" key={s.title} delay={i * 120} className="relative grid gap-2">
                                <span aria-hidden="true" className="absolute -start-10 top-1 grid h-6 w-6 place-items-center rounded-full border border-mindo/60 bg-night shadow-[0_0_24px_rgba(255,92,147,.55)]">
                                    <span className={`h-2 w-2 rounded-full ${i === m.story.length - 1 ? 'animate-pulse bg-mindo-amber' : 'bg-mindo'}`} />
                                </span>
                                <span className="eyebrow text-mindo-amber">{s.when}</span>
                                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{s.title}</h3>
                                <p className="max-w-xl text-lg leading-relaxed text-fog">{s.desc}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="container-x grid gap-14 py-24 sm:py-32">
                <SectionHead eyebrow={m.learnsEyebrow} title={m.learnsTitle} tone="text-mindo" />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {m.learns.map((s, i) => (
                        <Reveal as="li" key={s.title} delay={i * 110} className="h-full">
                            <div className="group spot ring-glow relative grid h-full content-start gap-3 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-transform duration-300 hover:-translate-y-1">
                                <span className={`eyebrow ${i < 2 ? 'text-mindo' : 'text-mindo-amber'}`}>{s.tag}</span>
                                <h3 className="font-display text-2xl font-bold text-white">{s.title}</h3>
                                <p className="text-fog">{s.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </section>

            <section className="container-x grid gap-14 pb-24 sm:pb-32">
                <SectionHead eyebrow={m.runsEyebrow} title={m.runsTitle} tone="text-mindo-amber" />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {m.runs.map((s, i) => {
                        const Icon = RUN_ICONS[i];
                        return (
                            <Reveal as="li" key={s.title} delay={(i % 3) * 110} className="h-full">
                                <div className="group spot ring-glow relative grid h-full content-start gap-3 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-transform duration-300 hover:-translate-y-1">
                                    <span className="mb-1 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-mindo to-mindo-amber text-white shadow-[0_0_30px_rgba(255,92,147,.4)] transition-transform duration-300 group-hover:scale-110"><Icon size={22} aria-hidden="true" /></span>
                                    <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
                                    <p className="text-fog">{s.desc}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                </ul>
            </section>

            <section id="client" className="relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-[linear-gradient(160deg,#3a0d29,#07061a_75%)] py-24 sm:py-28">
                <div aria-hidden="true" className="orb absolute -end-24 -top-24 h-96 w-96 rounded-full bg-mindo/25 blur-[130px]" />
                <div className="container-x relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
                    <Reveal className="grid gap-4">
                        <span className="eyebrow text-mindo"><span className="h-px w-6 bg-current opacity-60" />{m.clientEyebrow}</span>
                        <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-none tracking-tight text-white" dir="ltr" style={{ textAlign: 'start' }}>{m.clientTitle}</h2>
                        <p className="text-lg leading-relaxed text-fog">{m.clientDesc}</p>
                    </Reveal>
                    <Reveal delay={150} className="grid justify-items-start md:justify-items-end">
                        <a href="https://www.glowy-shop.com" target="_blank" rel="noopener" className="btn-light">{m.clientCta} <ArrowUpRight size={16} aria-hidden="true" /></a>
                    </Reveal>
                </div>
            </section>

            <CtaBand title={m.ctaTitle} desc={m.ctaDesc} topic="mindo" />
        </>
    );
};

export default Mindo;
