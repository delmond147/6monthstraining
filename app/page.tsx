"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronUp,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Infinity as InfinityIcon,
  LineChart,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "237680749528";
const EMAIL = "bongha.info@gmail.com";
const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const curriculum = [
  {
    number: "01",
    title: "Forex Fundamentals",
    description: "Understand how the Forex market works, currency pairs, pips, lots, spreads, leverage and the foundations of risk-aware trading.",
    tag: "Build your foundation",
    outcomes: ["Identify currency pairs and understand pips and lot sizes.", "Explain spreads, leverage and their effect on risk."],
  },
  {
    number: "02",
    title: "Basic Market Structure",
    description: "Read price movement, identify trends, swings, break of structure and changes in market behaviour.",
    tag: "Read price with context",
    outcomes: ["Identify swing highs, swing lows and trends.", "Recognise breaks of structure and changes in market behaviour."],
  },
  {
    number: "03",
    title: "Demand & Supply",
    description: "Learn to recognise important price zones and understand how to plan around areas where price may react.",
    tag: "Find meaningful zones",
    outcomes: ["Identify potential demand and supply areas on a chart.", "Consider how price reacts when it revisits a zone."],
  },
  {
    number: "04",
    title: "ICT / SMC Concepts",
    description: "Explore concepts such as liquidity, displacement, fair value gaps and institutional-style market analysis.",
    tag: "Deepen your analysis",
    outcomes: ["Recognise liquidity and displacement in price movement.", "Identify fair value gaps within market context."],
  },
  {
    number: "05",
    title: "Technical Analysis",
    description: "Bring your knowledge together to build a structured chart-reading process and clearer trade plans.",
    tag: "Build a repeatable process",
    outcomes: ["Combine market structure and key zones in chart analysis.", "Develop a clearer process for planning and reviewing trades."],
  },
];

const faqs = [
  {
    question: "Do I need previous trading experience?",
    answer: "No. The program covers Forex fundamentals, so beginners can build their understanding from the ground up. Traders with some experience can also strengthen their market analysis and process.",
  },
  {
    question: "How long does the training last?",
    answer: "The structured training period is six months. The program is designed to give you time to learn, practise and develop your understanding progressively.",
  },
  {
    question: "What does lifetime mentorship mean?",
    answer: "After the six-month training period, you retain continued mentorship access. The exact support channels, response arrangements and community access will be explained during registration.",
  },
  {
    question: "How do I pay and secure my place?",
    answer: "Start by contacting BonghaFx on WhatsApp. You will receive the current payment instructions and registration steps directly. Payment confirmation is handled manually.",
  },
  {
    question: "Will I be guaranteed to become profitable?",
    answer: "No. Forex trading involves significant risk, and no course can guarantee profits. This program is educational: it helps you understand the market and develop your own trading skills. Results depend on practice, discipline and many factors outside the course.",
  },
];

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="BonghaFx home">
      <span className="brand-logo"><Image src="/images/bonghafx-mark.webp" alt="" width={72} height={36} /></span>
      <span className="brand-word">Bongha<span>Fx</span></span>
    </a>
  );
}

function ChartVisual() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const smoothImageY = useSpring(imageY, { stiffness: 90, damping: 24, mass: 0.5 });
  return (
    <div ref={sceneRef} className="monitor-scene" aria-label="Bitcoin versus US Dollar trading chart displayed on a desktop monitor">
      <motion.div className="monitor-motion" style={{ y: reduceMotion ? 0 : smoothImageY }} initial={reduceMotion ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .2, ease: [0.22, 1, 0.36, 1] }}>
      <div className="monitor-aura" />
      <div className="monitor-arm" />
      <div className="monitor-stand" />
      <div className="monitor-shell">
        <div className="monitor-screen">
          <Image
            src="/images/btc-chart-hero.webp"
            alt="BTCUSD four-hour candlestick chart showing a marked support area and an upside price projection"
            fill
            priority
            sizes="(max-width: 900px) 95vw, 55vw"
            className="real-chart-image"
          />
          <div className="screen-glass" />
          <div className="screen-reflection" />
        </div>
        <div className="monitor-chin"><span className="monitor-brand-dot" /> BONGHAFX MARKET LAB <i /></div>
      </div>
      <div className="monitor-shadow" />
      </motion.div>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 500);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      className="back-to-top"
      aria-label="Back to top"
      title="Back to top"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </motion.button>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const navItems = ["Program", "Curriculum", "Mentorship", "FAQs"];
  const navHref = ["#program", "#curriculum", "#mentorship", "#faqs"];
  const message = "Hello BonghaFx, I'm interested in joining the $100 Forex Mentorship program. Please share the registration and payment details.";

  return (
    <MotionConfig reducedMotion="user">
    <main>
      <motion.div className="announcement" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}><Sparkles size={14} /> Six months of structured training. Lifetime continued mentorship. <a href="#investment">Explore the program <ArrowUpRight size={13} /></a></motion.div>
      <motion.header className="site-header" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6, delay: .08 }}>
        <div className="container nav-wrap">
          <BrandMark />
          <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {navItems.map((item, i) => <a key={item} href={navHref[i]} onClick={() => setMenuOpen(false)}>{item}</a>)}
            <a className="nav-mobile-cta" href={whatsappLink(message)}>Enquire on WhatsApp <ArrowUpRight size={15} /></a>
          </nav>
          <a className="button button-small nav-cta" href={whatsappLink(message)} target="_blank" rel="noreferrer">Enquire now <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </motion.header>

      <section className="hero" id="home">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="container hero-layout">
          <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, x: -34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
            <div className="eyebrow"><span className="eyebrow-line" /> BONGHAFX FOREX MENTORSHIP</div>
            <h1>Stop guessing.<br /><em>Start understanding</em><br />the market.</h1>
            <p className="hero-lead">Build the knowledge, structure and confidence to approach Forex with a clearer plan — with six months of training and lifetime continued mentorship.</p>
            <div className="hero-actions">
              <a className="button" href={whatsappLink(message)} target="_blank" rel="noreferrer">Start your journey <ArrowRight size={17} /></a>
              <a className="text-link" href="#curriculum">Explore the curriculum <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={17} /></div><span>Education-first learning</span><i /> <span>One transparent package</span></div>
          </motion.div>
          <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, x: 38, scale: .96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1, delay: .12, ease: [0.22, 1, 0.36, 1] }}><div className="art-label"><span>LEARN</span><b>•</b><span>TRADE</span><b>•</b><span>GROW</span></div><ChartVisual /></motion.div>
        </div>
        <div className="hero-bottom container"><span>BUILT FOR THE TRADER YOU WANT TO BECOME</span><span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span></div>
      </section>

      <section className="value-strip" id="program">
        <Reveal className="container value-grid">
          <div className="value-intro"><span className="section-kicker">ONE PROGRAM. LONG-TERM SUPPORT.</span><h2>A more structured way to learn Forex.</h2></div>
          <div className="value-item"><span className="value-icon"><GraduationCap /></span><div><b>6 months</b><small>Structured training</small></div></div>
          <div className="value-item"><span className="value-icon"><InfinityIcon /></span><div><b>Lifetime</b><small>Continued mentorship</small></div></div>
          <div className="value-item"><span className="value-icon"><Clock3 /></span><div><b>One payment</b><small>No confusing tiers</small></div></div>
        </Reveal>
      </section>

      <section className="section why-section">
        <Reveal className="container why-layout">
          <div><span className="section-kicker">THE RIGHT FOUNDATION MATTERS</span><h2>Trading is a skill.<br /><em>Build it deliberately.</em></h2></div>
          <div className="why-copy"><p>Random entries, scattered strategies and emotional decisions can make the market feel impossible to understand. A stronger process starts with learning how price moves, why key areas matter and how to manage risk.</p><p>BonghaFx brings essential trading concepts into one guided learning journey, with continued mentorship beyond the initial training period.</p><a className="inline-link" href="#curriculum">See what you will learn <ArrowRight size={16} /></a></div>
        </Reveal>
      </section>

      <section className="section curriculum-section" id="curriculum">
        <Reveal className="container">
          <div className="section-heading"><div><span className="section-kicker">THE LEARNING PATH</span><h2>Learn the market.<br /><em>One concept at a time.</em></h2></div><p>Build from the fundamentals, develop your chart-reading skills and connect the concepts into a more structured approach to trading.</p></div>
          <div className="curriculum-grid">
            {curriculum.map((item) => {
              const isExpanded = expandedModule === item.number;
              const detailId = `module-details-${item.number}`;
              return (
                <motion.article className="curriculum-card" key={item.number} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: Number(item.number) * .07 }}>
                  <div className="card-top"><span>{item.number}</span><LineChart size={18} /></div>
                  <div><small>{item.tag}</small><h3>{item.title}</h3><p>{item.description}</p></div>
                  <div id={detailId} className="module-details" hidden={!isExpanded}>
                    <h4>Learning outcomes</h4>
                    <ul>{item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
                  </div>
                  <button className="module-toggle" type="button" aria-expanded={isExpanded} aria-controls={detailId} onClick={() => setExpandedModule(isExpanded ? null : item.number)}>
                    <span>{isExpanded ? "Hide details" : "Learning details"}</span>{isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </motion.article>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="mentorship-section" id="mentorship">
        <Reveal className="container mentorship-layout">
          <div className="mentorship-copy"><span className="section-kicker light-kicker">BEYOND THE CLASSROOM</span><h2>Six months to learn.<br /><em>A lifetime to keep growing.</em></h2><p>The learning journey does not have to end when the structured training period is over. Your registration includes lifetime continued mentorship, giving you a longer-term connection to guidance as you keep developing your skills.</p><div className="mentorship-points"><div><CheckCircle2 /><span><b>Guided learning</b><small>Build your understanding step by step.</small></span></div><div><CheckCircle2 /><span><b>Continued mentorship</b><small>Keep learning beyond the six-month program.</small></span></div><div><CheckCircle2 /><span><b>Practical market knowledge</b><small>Focus on concepts you can apply to chart analysis.</small></span></div></div></div>
          <div className="mentorship-visual"><div className="infinity-mark"><InfinityIcon size={112} strokeWidth={1.15} /></div><div className="mentorship-stat"><strong>06</strong><span>MONTHS<br />TRAINING</span></div><div className="mentorship-divider" /><div className="mentorship-stat lifetime"><strong>∞</strong><span>LIFETIME<br />MENTORSHIP</span></div><div className="visual-caption">LEARN · PRACTISE · EVOLVE</div></div>
        </Reveal>
      </section>

      <section className="section investment-section" id="investment">
        <Reveal className="container investment-layout">
          <div className="investment-copy"><span className="section-kicker">STRAIGHTFORWARD REGISTRATION</span><h2>One investment.<br /><em>A longer learning journey.</em></h2><p>Everything is clear from the beginning. One package gives you the six-month structured training program and lifetime continued mentorship.</p><div className="included-list"><span><CheckCircle2 /> Six months of structured training</span><span><CheckCircle2 /> Lifetime continued mentorship</span><span><CheckCircle2 /> Five core learning areas</span></div></div>
          <div className="price-card"><div className="price-card-top"><span>BONGHAFX MENTORSHIP</span><span className="price-pill">ONE PACKAGE</span></div><div className="price-amount"><span>$</span>100<small>USD</small></div><p className="price-caption">One-time registration</p><div className="price-rule" /><div className="price-feature"><span><GraduationCap /> Training period</span><b>6 months</b></div><div className="price-feature"><span><InfinityIcon /> Mentorship</span><b>Lifetime</b></div><div className="price-feature"><span><LineChart /> Curriculum</span><b>5 core topics</b></div><a className="button button-gold button-full" href={whatsappLink(message)} target="_blank" rel="noreferrer">Register via WhatsApp <ArrowUpRight size={17} /></a><small className="manual-note"><ShieldCheck size={13} /> Payment instructions shared directly. Confirmation is handled manually.</small></div>
        </Reveal>
      </section>

      <section className="section faq-section" id="faqs">
        <Reveal className="container faq-layout"><div><span className="section-kicker">GOOD TO KNOW</span><h2>Questions before<br /><em>you get started?</em></h2><p>Here are a few details about the BonghaFx mentorship program.</p><a className="inline-link" href={whatsappLink("Hello BonghaFx, I have a question about the Forex Mentorship program.")} target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowUpRight size={15} /></a></div><div className="faq-list">{faqs.map((faq, index) => <motion.div className={`faq-item ${activeFaq === index ? "active" : ""}`} key={faq.question} initial={reduceMotion ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .06 }}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq.question}</span><ChevronDown size={19} /></button>{activeFaq === index && <p>{faq.answer}</p>}</motion.div>)}</div></Reveal>
      </section>

      <section className="final-cta"><Reveal className="container final-cta-inner"><div className="final-spark"><Sparkles size={20} /></div><span className="section-kicker light-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Learn with purpose.<br /><em>Trade with understanding.</em></h2><p>Make a commitment to your trading education with BonghaFx.</p><a className="button button-gold" href={whatsappLink(message)} target="_blank" rel="noreferrer">Talk to BonghaFx <MessageCircle size={17} /></a><small>One-time registration · $100 · 6 months training · Lifetime mentorship</small></Reveal></section>

      <motion.footer className="site-footer" initial={reduceMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: .7 }}><div className="container footer-main"><div><BrandMark /><p>Learn. Trade. Grow.<br />Forex education built around knowledge, structure and continued mentorship.</p></div><div className="footer-links"><span>EXPLORE</span><a href="#program">The program</a><a href="#curriculum">Curriculum</a><a href="#mentorship">Mentorship</a><a href="#faqs">FAQs</a></div><div className="footer-links"><span>GET IN TOUCH</span><a href={whatsappLink("Hello BonghaFx, I would like to know more about the mentorship.")} target="_blank" rel="noreferrer">+237 680 749 528</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} BonghaFx. All rights reserved.</span><span>Forex trading involves risk. Education does not guarantee trading profits.</span></div></motion.footer>
      <BackToTop />
    </main>
    </MotionConfig>
  );
}
