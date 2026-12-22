/* Prachi's personal interactive apology note */
import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Info, Sparkles, Star } from "lucide-react";

const assets = {
  intro: "/assets/intro-neutral.png",
  avatar1: "/assets/avatar-1.png",
  avatar2: "/assets/avatar-2.png",
  floral: "/assets/background-floral.png",
  logo: "/assets/brand-mark.png",
  qr: "/assets/qr-neutral.png",
};

const notes = [
  { label: "Note One", text: "I'm sorry for the ways I may have hurt or disappointed you.", tone: "toneA" },
  { label: "Note Two", text: "I will listen more carefully and show change through my actions.", tone: "toneB" },
  { label: "Note Three", text: "You matter to me, Prachi, and I don't want to take that for granted.", tone: "toneC" },
];

function FloatingDecor({ neutral = false }: { neutral?: boolean }) {
  return (
    <div className={`decor-layer ${neutral ? "decor-layer--neutral" : ""}`} aria-hidden="true">
      <Star className="decor-star decor-star--one" />
      <Star className="decor-star decor-star--two" />
      <Sparkles className="decor-sparkle decor-sparkle--one" />
      <span className="decor-dot decor-dot--one" />
      <span className="decor-dot decor-dot--two" />
    </div>
  );
}

function BrandMark() {
  return <img className="brand-mark" src={assets.logo} alt="Brand mark" />;
}

function StoryFrame({ children, neutral = false, className = "" }: { children: React.ReactNode; neutral?: boolean; className?: string }) {
  return (
    <main className={`story-frame ${neutral ? "story-frame--neutral" : ""} ${className}`}>
      <FloatingDecor neutral={neutral} />
      <div className="story-inner">{children}</div>
    </main>
  );
}

function BackLink() {
  return (
    <div className="back-row">
      <Link href="/" className="tiny-back">
        <span aria-hidden="true">←</span> start
      </Link>
      <BrandMark />
    </div>
  );
}

export default function Home() {
  return (
    <StoryFrame neutral className="entry-screen">
      <div className="entry-topline"><span>message</span><span className="entry-dot" /></div>
      <div className="dm-header">
        <div className="avatar avatar--muted">•</div>
        <div>
          <p className="dm-name">Prachi</p>
          <p className="dm-status">sent recently</p>
        </div>
      </div>
      <div className="dm-thread">
        <p className="dm-date">today</p>
        <div className="dm-bubble dm-bubble--received">Hi Prachi — there's something I want to tell you.</div>
        <div className="qr-card" aria-label="Decorative scan card">
          <div className="qr-holly">✦　•　✦</div>
          <div className="qr-code">{Array.from({ length: 49 }).map((_, i) => <i key={i} className={i % 3 === 0 || i % 7 === 0 ? "is-dark" : ""} />)}</div>
          <span>SCAN</span>
        </div>
      </div>
      <Link href="/welcome" className="entry-cta">open the content <ArrowRight size={16} /></Link>
      <p className="entry-credit">made for Prachi</p>
    </StoryFrame>
  );
}

export function WelcomePage() {
  return (
    <StoryFrame className="paper-screen">
      <BackLink />
      <section className="scene-card scene-card--welcome paper-keepsake">
        <div className="chapter-tag"><Star size={13} /> chapter one</div>
        <img src={assets.avatar1} className="character character--one" alt="Illustration" />
        <div className="copy-block">
          <p className="eyebrow">a short note</p>
          <h1>For Prachi</h1>
          <p>Prachi, there are a few things I want to say. Take your time.</p>
        </div>
        <Link href="/acknowledgment" className="soft-button soft-button--primary">continue <ArrowRight size={17} /></Link>
      </section>
      <p className="page-count">01 <span>/ 05</span></p>
    </StoryFrame>
  );
}

export function AcknowledgmentPage() {
  return (
    <StoryFrame className="paper-screen paper-screen--muted">
      <BackLink />
      <section className="scene-card scene-card--ack paper-keepsake">
        <div className="chapter-tag chapter-tag--muted"><Info size={13} /> chapter two</div>
        <img src={assets.avatar2} className="character character--two" alt="Illustration" />
        <div className="copy-block">
          <p className="eyebrow">a clear statement</p>
          <h2>Something I want to acknowledge</h2>
          <p>Prachi, I know things haven't been perfect. I want to acknowledge that and make a genuine effort to do better.</p>
        </div>
        <Link href="/little-things" className="soft-button soft-button--secondary">next <ArrowRight size={17} /></Link>
      </section>
      <p className="page-count">02 <span>/ 05</span></p>
    </StoryFrame>
  );
}

export function LittleThingsPage() {
  const [opened, setOpened] = useState<number[]>([]);
  const toggle = (index: number) => setOpened((current) => (current.includes(index) ? current : [...current, index]));
  return (
    <StoryFrame className="paper-screen paper-screen--neutral">
      <BackLink />
      <section className="scene-card scene-card--points paper-keepsake">
        <div className="chapter-tag chapter-tag--neutral"><Sparkles size={13} /> chapter three</div>
        <div className="points-intro">
          <p className="eyebrow">highlights</p>
          <h2>Things I want you to know</h2>
          <p>Tap each item to expand.</p>
        </div>
        <div className="point-list">
          {notes.map((note, index) => {
            const isOpen = opened.includes(index);
            return (
              <button key={note.label} onClick={() => toggle(index)} className={`point-button point-button--${note.tone} ${isOpen ? "is-open" : ""}`} aria-expanded={isOpen}>
                <span className="point-index">0{index + 1}</span>
                <span className="point-copy">{isOpen ? note.text : note.label}</span>
                <Info size={18} />
              </button>
            );
          })}
        </div>
        <Link href="/from-heart" className={`soft-button soft-button--paper ${opened.length === 3 ? "is-ready" : ""}`}>read more <ArrowRight size={17} /></Link>
        {opened.length < 3 && <p className="hint">(three items total)</p>}
      </section>
      <p className="page-count">03 <span>/ 05</span></p>
    </StoryFrame>
  );
}

export function FromHeartPage() {
  return (
    <StoryFrame className="paper-screen paper-screen--soft">
      <BackLink />
      <section className="scene-card scene-card--heart paper-keepsake">
        <div className="chapter-tag chapter-tag--soft"><Info size={13} /> chapter four</div>
        <p className="eyebrow">a short message</p>
        <h2>From my heart, Prachi</h2>
        <div className="mini-gallery">
          <div className="mini-frame mini-frame--left"><img src={assets.avatar2} alt="Illustration" /></div>
          <div className="mini-frame mini-frame--right"><img src={assets.avatar1} alt="Illustration" /></div>
        </div>
        <p className="tap-prompt">↓ tap to continue ↓</p>
        <Link href="/letter" className="primary-button">continue <ArrowRight size={18} /></Link>
      </section>
      <p className="page-count">04 <span>/ 05</span></p>
    </StoryFrame>
  );
}

export function LetterPage() {
  const [expanded, setExpanded] = useState(false);
  return (
    <StoryFrame className="paper-screen paper-screen--letter">
      <BackLink />
      <section className={`letter-card ${expanded ? "is-expanded" : ""}`} style={{ backgroundImage: `url(${assets.floral})` }}>
        <div className="letter-wash">
          <p className="letter-kicker">a note for Prachi</p>
          <h1>Dear Prachi</h1>
          <div className="letter-rule"><span>•</span></div>
          {!expanded ? (
            <>
              <p className="letter-tease">A few words I've been meaning to say.</p>
              <button className="reveal-button" onClick={() => setExpanded(true)}>read full message <ArrowRight size={15} /></button>
            </>
          ) : (
            <p className="letter-body">Prachi, I'm truly sorry. I know an apology alone cannot undo what happened, but I want you to know that I understand I may have hurt you. I value you, and I'll do my best to learn from this, be more thoughtful, and show you through my actions that I mean it. I don't expect you to respond or forgive me before you're ready. I just wanted to say I'm sorry.</p>
          )}
          <div className="letter-signoff">sincerely,<br /><strong>Vishesh</strong></div>
        </div>
      </section>
      <div className="letter-actions">
        <Link href="/" className="start-over">start over ↗</Link>
        <a className="qr-download" href={assets.qr} download="prachi-note-qr.png">download QR</a>
      </div>
    </StoryFrame>
  );
}
