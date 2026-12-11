import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import './App.css';

const REGISTRATION_URL = 'https://script.google.com/macros/s/AKfycbx3zO5sWYuCrEC7cMywHj3QG8q6o4f83GHSBMSaOv-Ph-2FTbDusKqW3_h3pLGUM5DvCw/exec';

/* Entrance styles are scoped; keep your existing App.css. */
const GATE_IMAGE = '/iiest-gate.png';
const gateStyles = `
  .iciss-gate-journey { position:relative; isolation:isolate; overflow:clip; }
  .iciss-gate-stage { position:sticky; top:0; }
  .iciss-gate-content { min-height:100svh; transform-origin:50% 35%; }
  .iciss-gate-content[inert] { pointer-events:none; }
  .iciss-gate-scene { position:absolute; inset:0 0 auto; height:100svh; height:var(--gate-height,100svh); overflow:hidden; z-index:20; color:#fff; background:transparent; font-family:inherit; }
  .iciss-gate-photo { position:absolute; max-width:none; display:block; transform-origin:56.8% 72%; will-change:transform,opacity; }
  .iciss-gate-shade { position:absolute; inset:0; background:linear-gradient(180deg,rgba(4,12,25,.78),rgba(4,12,25,.08) 42%,rgba(4,12,25,.20) 62%,rgba(4,12,25,.88)),linear-gradient(100deg,rgba(29,111,232,.12),transparent 60%,rgba(201,168,76,.13)); pointer-events:none; }
  .iciss-gate-top { position:absolute; top:max(28px,env(safe-area-inset-top)); left:clamp(22px,5vw,80px); right:clamp(22px,5vw,80px); display:flex; align-items:center; justify-content:space-between; gap:20px; }
  .iciss-gate-brand { display:flex; flex-direction:column; gap:7px; }
  .iciss-gate-brand strong { font-size:20px; letter-spacing:.16em; color:#f0c958; }
  .iciss-gate-brand span { font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#fff; }
  .iciss-gate-skip { appearance:none; border:1px solid #ffffff66; border-radius:999px; background:#06122666; color:#fff; padding:12px 20px; cursor:pointer; font:inherit; font-size:12px; }
  .iciss-gate-skip:hover { background:#16345c; border-color:#c9a84c; }
  .iciss-gate-copy { position:absolute; left:clamp(22px,5vw,80px); top:clamp(115px,20vh,210px); max-width:min(700px,85vw); pointer-events:none; }
  .iciss-gate-kicker { display:flex; align-items:center; gap:12px; color:#f0c958; font-size:11px; letter-spacing:.23em; text-transform:uppercase; }
  .iciss-gate-kicker::before { content:''; width:32px; height:1px; background:currentColor; }
  .iciss-gate-copy h2 { font-size:clamp(38px,6.6vw,96px); line-height:1.02; font-weight:500; letter-spacing:-.055em; margin:22px 0 18px; color:#fff; text-shadow:0 3px 32px #0008; }
  .iciss-gate-copy h2 em { font-style:normal; color:#f0c958; }
  .iciss-gate-copy p { font-size:clamp(13px,1.15vw,16px); line-height:1.7; max-width:380px; color:#fff; }
  .iciss-gate-bottom { position:absolute; left:clamp(22px,5vw,80px); right:clamp(22px,5vw,80px); bottom:max(30px,env(safe-area-inset-bottom)); display:flex; align-items:flex-end; justify-content:space-between; gap:24px; }
  .iciss-gate-enter { appearance:none; display:flex; align-items:center; gap:18px; border:0; padding:0; background:none; color:#fff; cursor:pointer; text-align:left; font:inherit; }
  .iciss-gate-enter svg { width:48px; height:48px; padding:14px; box-sizing:border-box; border:1px solid #c9a84c; border-radius:50%; color:#f0c958; }
  .iciss-gate-enter strong { display:block; font-size:14px; font-weight:500; }
  .iciss-gate-enter small { display:block; font-size:10px; letter-spacing:.12em; text-transform:uppercase; margin-top:7px; color:#fff; }
  .iciss-gate-location { text-align:right; font-size:10px; letter-spacing:.12em; line-height:1.9; text-transform:uppercase; color:#fff; }
  .iciss-gate-progress { position:absolute; bottom:0; left:0; height:2px; width:100%; transform:scaleX(0); transform-origin:left; background:linear-gradient(90deg,#1d6fe8,#c9a84c); }
  .iciss-gate-scene button:focus-visible { outline:3px solid #f0c958; outline-offset:6px; }
  body[data-iciss-gate='active'] .navbar-header { visibility:hidden; pointer-events:none; }
  @media(max-width:600px) { .iciss-gate-copy { top:21%; } .iciss-gate-copy h2 { font-size:clamp(40px,11vw,62px); } .iciss-gate-location { display:none; } .iciss-gate-brand strong { font-size:16px; } .iciss-gate-skip { padding:10px 14px; } }
  @media(max-height:500px) and (orientation:landscape) { .iciss-gate-copy { top:90px; } .iciss-gate-copy h2 { font-size:38px; margin:12px 0; } .iciss-gate-copy p { display:none; } .iciss-gate-bottom { bottom:18px; } }
  @media(prefers-reduced-motion:reduce) { .iciss-gate-content { transform:none!important; } }
`;

const GateEntrance = ({ children }) => {
  const { hash } = useLocation();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const contentRef = useRef(null);
  const sceneRef = useRef(null);
  const photoRef = useRef(null);
  const chromeRef = useRef(null);
  const progressRef = useRef(null);
  const travelRef = useRef(0);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const bypass = reduced || failed || Boolean(hash);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (bypass || !root || !content) {
      delete document.body.dataset.icissGate;
      return;
    }
    const photo = photoRef.current;
    const scene = sceneRef.current;
    const chrome = chromeRef.current;
    let frame = 0;
    let viewportHeight = window.innerHeight;
    let imageWidth = 0, imageHeight = 0, imageLeft = 0, imageTop = 0;
    let activeBefore = null;
    const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
    const smooth = (a, b, value) => {
      const t = clamp((value - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const paint = () => {
      frame = 0;
      const p = clamp(-root.getBoundingClientRect().top / travelRef.current);
      const zoom = smooth(0, .94, p);
      const scale = 1 + 5.5 * zoom;
      const dx = (root.clientWidth / 2 - (imageLeft + imageWidth * .568)) * zoom;
      const dy = (viewportHeight * .5 - (imageTop + imageHeight * .72)) * zoom;
      photo.style.transform = `translate3d(${dx}px,${dy}px,0) scale(${scale})`;
      photo.style.opacity = String(1 - smooth(.73, .99, p));
      // Expand a soft opening from the real gate passage, in image coordinates.
      const radius = smooth(.30, .88, p) * Math.max(imageWidth, imageHeight) * .55;
      const feather = Math.max(8, radius * .2);
      const mask = p <= .30 ? 'none' : `radial-gradient(circle at 56.8% 72%, transparent ${Math.max(0, radius - feather)}px, #000 ${radius + feather}px)`;
      photo.style.maskImage = mask;
      photo.style.webkitMaskImage = mask;
      chrome.style.opacity = String(1 - smooth(.03, .32, p));
      chrome.style.transform = `translate3d(0,${-40 * smooth(0, .4, p)}px,0)`;
      chrome.style.pointerEvents = p < .28 ? 'auto' : 'none';
      chrome.inert = p >= .28;
      content.style.transform = `scale(${1.06 - .06 * smooth(.25, 1, p)})`;
      progressRef.current.style.transform = `scaleX(${p})`;
      const active = p < .995;
      if (active !== activeBefore) {
        activeBefore = active;
        content.inert = active;
        if (active) content.setAttribute('aria-hidden', 'true');
        else content.removeAttribute('aria-hidden');
        scene.style.visibility = active ? 'visible' : 'hidden';
        scene.style.pointerEvents = active ? 'auto' : 'none';
        if (active) document.body.dataset.icissGate = 'active';
        else delete document.body.dataset.icissGate;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => {
      viewportHeight = window.innerHeight;
      const width = root.clientWidth;
      travelRef.current = viewportHeight * 2;
      root.style.height = `${content.offsetHeight + travelRef.current}px`;
      root.style.setProperty('--gate-height', `${viewportHeight}px`);
      // Cover the viewport while keeping the passage in view on portrait screens.
      const cover = Math.max(width / 1184, viewportHeight / 864);
      imageWidth = 1184 * cover;
      imageHeight = 864 * cover;
      imageLeft = clamp(width * .5 - imageWidth * .568, width - imageWidth, 0);
      imageTop = clamp(viewportHeight * .67 - imageHeight * .72, viewportHeight - imageHeight, 0);
      Object.assign(photo.style, { width: `${imageWidth}px`, height: `${imageHeight}px`, left: `${imageLeft}px`, top: `${imageTop}px` });
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(stageRef.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    cancelAnimationFrame(frame);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      delete document.body.dataset.icissGate;
      content.inert = false;
      content.removeAttribute('aria-hidden');
      content.style.transform = '';
      root.style.height = '';
    };
  }, [bypass]);

  const enter = (instant = false) => {
    const root = rootRef.current;
    if (!root) return;
    // Native scrolling supports touch, wheel, keyboard and interruption.
    const top = window.scrollY + root.getBoundingClientRect().top + travelRef.current;
    if (instant) {
      window.scrollTo({ top, behavior: 'instant' });
      contentRef.current.inert = false;
      const title = contentRef.current.querySelector('h1');
      if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
    } else window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      <style>{gateStyles}</style>
      <section ref={rootRef} className="iciss-gate-journey" aria-label="Welcome to ICISS 2027">
        <div ref={stageRef} className="iciss-gate-stage" style={bypass ? { position: 'relative' } : undefined}>
          <div ref={contentRef} className="iciss-gate-content">{children}</div>
          {!bypass && (
            <div ref={sceneRef} className="iciss-gate-scene">
              <img ref={photoRef} className="iciss-gate-photo" src={GATE_IMAGE}
                alt="Entrance gate of IIEST Shibpur" width="1184" height="864"
                loading="eager" decoding="async" onError={() => setFailed(true)} />
              <div ref={chromeRef} style={{ position: 'absolute', inset: 0 }}>
                <div className="iciss-gate-shade" />
                <div className="iciss-gate-top">
                  <div className="iciss-gate-brand"><strong>ICISS 2027</strong><span>IIEST Shibpur · India</span></div>
                  <button type="button" className="iciss-gate-skip" onClick={() => enter(true)}>Skip intro ↗</button>
                </div>
                <div className="iciss-gate-copy">
                  <div className="iciss-gate-kicker">An invitation to discovery</div>
                  <h2>Step inside.<br /><em>Think beyond.</em></h2>
                  <p>Through these gates, ideas meet possibility.<br />Welcome to ICISS 2027.</p>
                </div>
                <div className="iciss-gate-bottom">
                  <button type="button" className="iciss-gate-enter" onClick={() => enter(false)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" /></svg>
                    <span><strong>Enter the conference</strong><small>Scroll to explore · or click to enter</small></span>
                  </button>
                  <div className="iciss-gate-location">14–16 January 2027<br />Intelligent Systems &amp; Security</div>
                </div>
              </div>
              <div ref={progressRef} className="iciss-gate-progress" />
            </div>
          )}
        </div>
      </section>
    </>
  );
};



/* ─────────────────────────────────────────────────────
   PARTICLE CANVAS — floating starfield
───────────────────────────────────────────────────── */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;

    const GOLD = [201, 168, 76];
    const BLUE = [29, 111, 232];

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      color: Math.random() > 0.6 ? GOLD : BLUE,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color[0]},${p.color[1]},${p.color[2]},${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); };
  }, []);

  return <canvas ref={canvasRef} id="particle-canvas" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.5 }} />;
};

/* ─────────────────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────
   ROUTE CHANGE HANDLER
   - scrolls to top
   - strips all .visible classes (resets reveal state)
   - after a short paint delay, re-observes every .reveal
     element so in-viewport ones animate immediately
───────────────────────────────────────────────────── */
const RouteHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // 1. Scroll to top instantly
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });

    // 2. Strip stale 'visible' flags from the previous page
    document.querySelectorAll('.reveal.visible').forEach(el => el.classList.remove('visible'));

    // 3. Wait one frame for React to paint the new page, then observe
    const raf = requestAnimationFrame(() => {
      if (hash) {
        let id;
        try { id = decodeURIComponent(hash.slice(1)); } catch { id = hash.slice(1); }
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
      const obs = new IntersectionObserver(
        entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 }   // lower threshold so elements near top trigger too
      );

      document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

      // store on window so we can disconnect on next navigation
      window.__revealObs = obs;
    });

    return () => {
      cancelAnimationFrame(raf);
      if (window.__revealObs) { window.__revealObs.disconnect(); window.__revealObs = null; }
    };
  }, [pathname, hash]);

  return null;
};

const ScrollRevealWrapper = ({ children }) => <>{children}</>;

/* ─────────────────────────────────────────────────────
   LIVE COUNTDOWN to Jan 14 2027
───────────────────────────────────────────────────── */
const Countdown = () => {
  const target = new Date('2027-01-14T09:00:00').getTime();
  const calc = () => {
    const diff = target - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      mins: Math.floor((diff % 3600000) / 60000),
      secs: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, []);
  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="hero-countdown">
      {[['days', 'Days'], ['hours', 'Hrs'], ['mins', 'Min'], ['secs', 'Sec']].map(([k, label], i) => (
        <React.Fragment key={k}>
          {i > 0 && <span className="countdown-sep">:</span>}
          <div className="countdown-unit">
            <div className="countdown-num">{pad(t[k])}</div>
            <div className="countdown-label">{label}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────── */
const linksPlaceholder = 'LinkedIn page coming soon.';
const programLinks = [
  { label: 'Program Schedule', to: '/schedule' },
  { label: 'Keynotes', to: '/keynotes' },
  { label: 'Best Paper Award', to: '/best-paper-award' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'about' | 'papers' | 'venue' | null
  const navRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const fn = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  // Close dropdown on route change
  const closeAll = () => { setOpenDropdown(null); setMobileOpen(false); };

  const toggleDropdown = (name) =>
    setOpenDropdown(prev => (prev === name ? null : name));

  const DropItem = ({ href, to, children }) =>
    href ? (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer" className="dropdown-item" onClick={closeAll}>{children}</a>
    ) : (
      <Link to={to} className="dropdown-item" onClick={closeAll}>{children}</Link>
    );

  const Dropdown = ({ name, label, children }) => (
    <div className={`nav-dropdown-wrap ${openDropdown === name ? 'dd-open' : ''}`}>
      <button
        className="nav-link nav-btn"
        onClick={() => toggleDropdown(name)}
        aria-expanded={openDropdown === name}
      >
        {label} <span className="chevron" aria-hidden="true" />
      </button>
      <div className="dropdown-panel" hidden={openDropdown !== name}>
        {children}
      </div>
    </div>
  );

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''}`} ref={navRef}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo-wrap navbar-logo-left" onClick={closeAll}>
          <img
            src="/iiestlogo.png"
            alt="IIEST Shibpur Logo"
            className="navbar-logo"
          />
        </Link>

        <nav className="navbar-links">
          <Link to="/" className="nav-link" onClick={closeAll}>Home</Link>

          <Dropdown name="about" label="About">
            <DropItem href="/#about-iiest">About IIEST</DropItem>
            <DropItem href="https://www.iiests.ac.in/IIEST/AcaUnitDetails/IT">IT Department</DropItem>
            <DropItem href="/#about-iciss">About ICISS</DropItem>
          </Dropdown>

          <Link to="/committee" className="nav-link" onClick={closeAll}>Committee</Link>

          <Dropdown name="program" label="Program">
            {programLinks.map(({ label, to }) => <DropItem key={to} to={to}>{label}</DropItem>)}
          </Dropdown>

          <Dropdown name="papers" label="Call for Papers">
            <DropItem to="/tracks">Contribution Tracks</DropItem>
            <DropItem to="/guidelines">Author Guidelines</DropItem>
            <DropItem to="/submit-paper">Submit Your Paper</DropItem>
          </Dropdown>

          <a href="/schedule" className="nav-link" onClick={closeAll}>Schedule</a>
          <Link to="/registration" className="nav-link" onClick={closeAll}>Registration</Link>

          <Dropdown name="venue" label="Venue">
            <DropItem to="#">Visa Information</DropItem>
            <DropItem to="/venue">Venue</DropItem>
            <DropItem to="/tourist-destinations">Tourist Destinations</DropItem>
          </Dropdown>

          <Dropdown name="links" label="Links">
            <p className="nav-placeholder">{linksPlaceholder}</p>
          </Dropdown>
          <Link to="/contact" className="nav-link" onClick={closeAll}>Contact Us</Link>
        </nav>
        <Link to="/" className="navbar-logo-wrap navbar-logo-right" onClick={closeAll}>
          <img
            src="/ICISS2027logo.png"
            alt="ICISS 2027 Logo"
            className="navbar-logo"
          />
        </Link>
        <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span className={`ham-line ${mobileOpen ? 'open-1' : ''}`} />
          <span className={`ham-line ${mobileOpen ? 'open-2' : ''}`} />
          <span className={`ham-line ${mobileOpen ? 'open-3' : ''}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          {[
            { label: 'Home', to: '/' },
            { label: 'About IIEST', href: '/#about-iiest' },
            { label: 'IT Department', href: 'https://www.iiests.ac.in/IIEST/AcaUnitDetails/IT' },
            { label: 'About ICISS', href: '/#about-iciss' },
            { label: 'Committee', to: '/committee' },
            { label: 'Program', items: programLinks },
            { label: 'Contribution Tracks', to: '/tracks' },
            { label: 'Author Guidelines', to: '/guidelines' },
            { label: 'Submit Paper', to: '/submit-paper' },
            { label: 'Schedule', href: '/schedule' },
            { label: 'Registration', to: '/registration' },
            { label: 'Venue', to: '/venue' },
            { label: 'Tourist Destinations', to: '/tourist-destinations' },
            { label: 'Links', placeholder: linksPlaceholder },
            { label: 'Contact Us', to: '/contact' },
          ].map(({ label, to, href, items, placeholder }) =>
            items || placeholder ? (
              <details key={label} className="mobile-program">
                <summary className="mobile-link">{label} <span className="chevron" aria-hidden="true" /></summary>
                {placeholder && <p className="nav-placeholder">{placeholder}</p>}
                {items?.map(item => <Link key={item.to} to={item.to} className="mobile-link" onClick={closeAll}>{item.label}</Link>)}
              </details>
            ) : href ? (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer" className="mobile-link" onClick={() => setMobileOpen(false)}>{label}</a>
            ) : (
              <Link key={label} to={to} className="mobile-link" onClick={() => setMobileOpen(false)}>{label}</Link>
            )
          )}
        </div>
      )}
    </header>
  );
};

/* ─────────────────────────────────────────────────────
   HERO
───────────────────────────────────────────────────── */
const Hero = () => (
  <section className="hero-section">
    <div className="hero-bg-grid" />
    <div className="hero-orb hero-orb-1" />
    <div className="hero-orb hero-orb-2" />
    <div className="hero-orb hero-orb-3" />

    <div className="hero-inner">
      {/* Gallery */}
      <div className="hero-gallery">
        <div className="gallery-frame gallery-frame-left">
          <img src="./Vidyasagar_Setu_kolkata.jpg" alt="Vidyasagar Setu" />
          <div className="gallery-label">Vidyasagar Setu</div>
        </div>
        <div className="gallery-frame gallery-frame-center">
          <img src="./vcm2.jpg" alt="Victoria Memorial" />
          <div className="gallery-label">Victoria Memorial</div>
        </div>
        <div className="gallery-frame gallery-frame-right">
          <img src="hwb.jpg" alt="Howrah Bridge" />
          <div className="gallery-label">Howrah Bridge</div>
        </div>
      </div>

      {/* Title */}
      <div className="hero-title-block">
        <div className="hero-eyebrow">IIEST Shibpur · Kolkata, India</div>

        <h1 className="hero-h1">
          3<sup>rd</sup> International Conference on<br />
          Intelligent Systems &amp; Security
        </h1>

        <div className="hero-badge">ICISS 2027</div>

        <div className="hero-date-strip">
          <span>14</span><sup>th</sup> — <span>16</span><sup>th</sup> January 2027
        </div>

        <Countdown />

        <div className="hero-cta-row">
          <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer"
            className="btn-primary hero-register">
            Register Now
            <span>(For Non-Author Attendee)</span>
          </a>
        </div>
      </div>
    </div>

  </section>
);

/* ─────────────────────────────────────────────────────
   CONFERENCE DATE BANNER
───────────────────────────────────────────────────── */
const ConferenceDetails = () => (
  <section className="conf-date-section">
    <div className="conf-date-inner">
      <div className="conf-date-item reveal">
        <span className="conf-date-icon">📅</span>
        <div>
          <div className="conf-date-label">Conference Dates</div>
          <div className="conf-date-value">14<sup>th</sup> – 16<sup>th</sup> January 2027</div>
        </div>
      </div>
      <div className="conf-date-divider" />
      <div className="conf-date-item reveal reveal-delay-1">
        <span className="conf-date-icon">📍</span>
        <div>
          <div className="conf-date-label">Venue</div>
          <div className="conf-date-value">IIEST Shibpur, Howrah, India</div>
        </div>
      </div>
      <div className="conf-date-divider" />
      <div className="conf-date-item reveal reveal-delay-2">
        <span className="conf-date-icon">📄</span>
        <div>
          <div className="conf-date-label">Paper Submission Deadline</div>
          <div className="conf-date-value">
            <span
              style={{
                textDecoration: 'line-through',
                textDecorationColor: 'red',
                textDecorationThickness: '2px',
                marginRight: '8px'
              }}
            >
              30 September 2026
            </span>
            12 October 2026
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────
   VENUE MAP
───────────────────────────────────────────────────── */
const VenueSection = () => (
  <section className="map-section">
    <div className="section-tag centered reveal">Find Us</div>
    <h2 className="section-title reveal">Venue</h2>
    <div className="map-container reveal">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.634645281488!2d88.3045!3d22.5552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMzJzE4LjciTiA4OMKwMTgnMTYuMiJF!5e0!3m2!1sen!2sin!4v1634567890123"
        width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
        title="IIEST Shibpur Map"
      />
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────
   ADDRESS
───────────────────────────────────────────────────── */
const AddressSection = () => (
  <section className="address-section">
    <div className="address-card reveal">
      <div className="address-pin">📌</div>
      <h3>Address</h3>
      <p>Indian Institute of Engineering Science and Technology,<br />
        Botanical Garden Area, Howrah, West Bengal 711103, India</p>
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────
   ABOUT IIEST
───────────────────────────────────────────────────── */
const AboutIIESTSection = () => (
  <section id="about-iiest" className="about-section scroll-mt-24">
    <div className="about-inner">
      <div className="about-img-wrap reveal">
        <img src="./iiestarial.png" alt="IIEST Shibpur Campus" />
        <div className="about-img-badge">Est. 1856</div>
      </div>
      <div className="about-text reveal reveal-delay-2">
        <div className="section-tag">About</div>
        <h2 className="section-title left-align">About IIEST</h2>
        <p>IIEST Shibpur, the Indian Institute of Engineering Science and Technology Shibpur, is a well-respected technical college located in Shibpur, West Bengal, India.</p>
        <p>Established in 1856, it holds a notable place among the oldest engineering colleges in the country. IIEST Shibpur is known for its commitment to promoting research and innovation.</p>
        <p>The college provides ample opportunities for students and faculty to engage in research activities across various disciplines. With its dedicated research facilities and experienced faculty members, IIEST Shibpur offers a conducive environment for students to explore new ideas and contribute to the advancement of knowledge.</p>
        <a
          href="https://www.iiests.ac.in/IIEST/About#:~:text=About%20IIEST%2C%20Shibpur,-IIEST%2C%20Shibpur%20(Erstwhile&text=The%20Institute%20has%20a%20rich,16%20departments%20and%208%20schools."
          target="_blank" rel="noreferrer"
          className="btn-primary"
          style={{ marginTop: '1.75rem', display: 'inline-flex' }}>
          Know More →
        </a>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────
   ABOUT ICISS  (drop-in replacement)
───────────────────────────────────────────────────── */
const AboutICISS = () => (
  <section id="about-iciss" className="about-iciss-section scroll-mt-24">
    <div className="about-iciss-inner">
      <div className="section-tag centered reveal">About the Conference</div>
      <h2 className="section-title reveal">
        About International Conference on<br />Intelligent Systems and Security
      </h2>

      <p className="about-iciss-lead reveal">
        The International Conference on Intelligent Systems and Security is set to take place in January 2027, and will bring together industry experts, practitioners, and researchers in the field. Attendees will have the opportunity to network and collaborate with other professionals in the field. This conference is highly recommended for those looking to stay up-to-date with the latest developments in intelligent systems and security, and to exchange ideas and collaborate on future projects.
      </p>

      <div className="about-iciss-cards">
        <div className="iciss-card reveal reveal-delay-1">
          <div className="iciss-card-icon">🎯</div>
          <h3>Aim</h3>
          <p>The aim of ICISS 2027 is to bring together researchers, practitioners, and industry experts from around the world to foster the exchange of ideas, advances, and innovations in the field of intelligent systems and security. By promoting collaboration and knowledge sharing, ICISS aims to drive the development and adoption of intelligent systems and security technologies.</p>
        </div>
        <div className="iciss-card reveal reveal-delay-2">
          <div className="iciss-card-icon">🔭</div>
          <h3>Scope</h3>
          <p>ICISS welcomes contributions in the form of research papers, case studies, and industry presentations, covering a wide range of topics related to intelligent systems and security. The conference encourages multidisciplinary approaches and invites submissions that explore the union and intersection of intelligent systems and security.</p>
        </div>
      </div>

      {/* ── PUBLICATION SECTION ── */}
      <div className="publication-section reveal" style={{ marginTop: '4rem' }}>
        <div className="section-tag centered">Publication</div>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Publication</h2>

        <div className="publication-cards-row">

          {/* Card 1 — ICISS 2027 Publication */}

          <div className="pub-card pub-card-main reveal reveal-delay-1">
            <div className="pub-card-header">
              <div className="pub-card-label">ICISS 2027</div>
            </div>
            <p className="pub-card-text">
              The Proceedings of ICISS 2027 will be published by  the Springer book series “Lecture Notes in Networks and Systems” (https://www.springer.com/series/15179) (Confirm){' '}
              <span className="pub-springer-inline">
                <img src="data:image/png;base64,PLACEHOLDER" alt="Springer" className="pub-springer-inline-img" />
              </span>{' '}
            </p>
          </div>

          {/* Card 2 — Earlier Conferences */}
          <div className="pub-card pub-card-history reveal reveal-delay-2">
            <div className="pub-card-header">
              <div className="pub-card-label">Earlier Conferences</div>
            </div>

            {/* ICISS 2024 */}
            <div className="earlier-conf-item">
              <div className="earlier-conf-badge">1st</div>
              <div className="earlier-conf-body">
                <div className="earlier-conf-title">
                  1<sup>st</sup> International Conference on Intelligent Systems and Security
                  <span className="earlier-conf-year"> (ICISS 2024)</span>
                </div>
                <div className="earlier-conf-links">
                  <a href="https://iciss2024.in/" target="_blank" rel="noreferrer" className="earlier-link">🌐 Website</a>
                  <a href="https://link.springer.com/book/10.1007/978-981-96-4273-1" target="_blank" rel="noreferrer" className="earlier-link pub-link">
                    📗 Publication
                  </a>
                </div>
                <div className="earlier-conf-book-wrap">
                  <a href="https://link.springer.com/book/10.1007/978-981-96-4273-1" target="_blank" rel="noreferrer">
                    <img
                      src="./icissbook.jpeg"
                      alt="ICISS 2024 Springer Book"
                      className="earlier-conf-book-img"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  </a>
                  <div className="earlier-conf-pub-note">
                    Published in <strong>Lecture Notes in Networks and Systems</strong> by Springer
                  </div>
                </div>
              </div>
            </div>

            <div className="earlier-conf-divider" />

            {/* ICISS 2026 */}
            <div className="earlier-conf-item">
              <div className="earlier-conf-badge second">2nd</div>
              <div className="earlier-conf-body">
                <div className="earlier-conf-title">
                  2<sup>nd</sup> International Conference on Intelligent Systems and Security
                  <span className="earlier-conf-year"> (ICISS 2026)</span>
                </div>
                <div className="earlier-conf-links">
                  <a href="https://iciss2026.iiitnr.ac.in/" target="_blank" rel="noreferrer" className="earlier-link">🌐 Website</a>
                  <span className="earlier-link pub-link-pending">📙 Under Publication</span>
                </div>
                <div className="earlier-conf-pub-note" style={{ marginTop: '0.5rem' }}>
                  Publication: <em>Under Publication by</em>{' '}
                  <strong>Lecture Notes in Networks and Systems (Springer)</strong>
                </div>


              </div>
            </div>

          </div>
        </div>
      </div>
      {/* ── END PUBLICATION SECTION ── */}

    </div>
  </section>
);

/* ─────────────────────────────────────────────────────
   IMPORTANT DATES TIMELINE SECTION
───────────────────────────────────────────────────── */

const ImportantDates = () => {
  const dates = [
    {
      label: 'Paper Submission Deadline',
      oldDate: 'September 30, 2026',
      date: 'October 12, 2026',
      icon: '📝',
      color: 'blue',
    },
    {
      label: 'Notification of Acceptance',
      oldDate: 'October 30, 2026',
      date: 'November 5, 2026',
      icon: '📬',
      color: 'teal',
    },
    {
      label: 'Camera Ready Submission',
      date: 'November 15, 2026',
      icon: '📄',
      color: 'gold',
    },
    {
      label: 'Author Registration Deadline',
      date: 'November 15, 2026',
      icon: '✅',
      color: 'orange',
    },
    {
      label: 'Conference Date',
      date: 'January 14–16, 2027',
      icon: '🎓',
      color: 'highlight',
      isHighlight: true,
    },
  ];

  return (
    <section id="important-dates" className="timeline-section">
      <div className="timeline-inner">
        <div className="section-tag centered reveal">Schedule</div>
        <h2 className="section-title reveal">Timeline</h2>

        <div className="timeline-track">
          {/* Vertical line */}
          <div className="timeline-line" />

          {dates.map((item, i) => (
            <div
              key={i}
              className={`timeline-item reveal reveal-delay-${Math.min(i + 1, 4)} ${item.isHighlight ? 'timeline-item--highlight' : ''}`}
            >
              {/* Left: date */}
              <div className="timeline-date-col">
                <div className="timeline-date">
                  {item.oldDate && (
                    <span
                      style={{
                        textDecoration: 'line-through',
                        textDecorationColor: 'red',
                        textDecorationThickness: '2px',
                        marginRight: '8px',
                        opacity: 0.75
                      }}
                    >
                      {item.oldDate}
                    </span>
                  )}
                  <span>{item.date}</span>
                </div>
              </div>

              {/* Center: dot */}
              <div className="timeline-dot-col">
                <div className={`timeline-dot timeline-dot--${item.color}`}>
                  <span className="timeline-dot-icon">{item.icon}</span>
                </div>
              </div>

              {/* Right: label */}
              <div className="timeline-label-col">
                <div className="timeline-label">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


/* ─────────────────────────────────────────────────────
   CONTACT PAGE
───────────────────────────────────────────────────── */
const ContactPage = () => (
  <section className="page-section">
    <div style={{ position: 'relative' }}>
      <div className="section-tag centered reveal">Reach Out</div>
      <h1 className="section-title reveal">Contact Information</h1>
      <div className="contact-grid">
        {[
          { title: 'General Contact', email: 'conference.iciss@gmail.com' },
          { title: 'Shyamlendu Kandar', email: 'shyamalenduk@it.iiests.ac.in', phone: '+91 70031 98150' }
        ].map((c, i) => (
          <div key={i} className={`contact-card reveal reveal-delay-${i + 1}`}>
            <div className="contact-card-icon">✉️</div>
            <h3>{c.title}</h3>
            <a href={`mailto:${c.email}`} className="contact-email">{c.email}</a>
            {c.phone && <div className="contact-phone">📞 {c.phone}</div>}
          </div>
        ))}
      </div>
    </div>  
  </section>
);

/* ─────────────────────────────────────────────────────
   SPEAKERS PAGE
───────────────────────────────────────────────────── */
const ProgramSchedulePage = () => (
  <section className="page-section">
    <div className="section-tag centered">Program</div>
    <h1 className="section-title">Program Schedule</h1>
    <div className="program-panel">
      <p>Session times and presentation details are awaiting announcement.</p>
      <dl className="program-days">
        {['Thursday, 14', 'Friday, 15', 'Saturday, 16'].map((day, index) => (
          <div key={day}><dt>Day {index + 1}</dt><dd>{day} January 2027</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

const BestPaperAwardPage = () => (
  <section className="page-section">
    <div className="section-tag centered">Program</div>
    <h1 className="section-title">Best Paper Award</h1>
    <p className="program-panel">The ICISS 2027 Best Paper Award details will be announced here.</p>
  </section>
);

const speakers = [
  {
    name: 'Professor Bimal Kumar Roy',
    title: 'Indian Statistical Institute Kolkata, India',
    description: "Prof. Bimal Kumar Roy is a former director of the Indian Statistical Institute. He is a cryptologist from the Cryptology Research Group of the Applied Statistics Unit of ISI, Kolkata. He received a Ph.D. in Combinatorics and Optimization in 1982 from the University of Waterloo Currently, he is working on Combinatorics, and application of Statistics in Cryptology and Design of Experiments. In 2015, Prof. Roy was awarded Padma Shri, India's fourth-highest civilian honour, recognizing his accomplishments and contribution to education. In 2019, Prof. Roy was appointed as the chairperson of the National Statistical Commission, Ministry of Statistics and Programme Implementation, Government of India. ",
    image: './prof-bimal-kumar-roy.jpg'
  },
  {
    name: 'Professor Ajoy Kumar Ray',
    title: 'Indian Institute of Technology Kharagpur, India',
    description: "Prof. Ray has successfully completed twenty research projects and several consultancy projects, sponsored by several agencies like Defence Research & Development Organization, Department of Atomic Energy, Department of Science and Technology, INDAL and so on. He was the Principal Investigator of research projects, sponsored by Intel Corporation during 1997 – 2004. During the course of this research project, he was the co inventor of six US patents jointly with Intel Corporation.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Ajoy_Kumar_Ray_-_Kolkata_2015-11-17_5154.JPG/500px-Ajoy_Kumar_Ray_-_Kolkata_2015-11-17_5154.JPG'
  },
  {
    name: 'Dr. Pranab Kumar Das Gupta',
    title: 'Scientist G, DRDO, India',
    description: 'Dr. Pranab Kumar Das Gupta is a Computer Scientist, management professional, author, and AI educator with 36+ years of experience. He holds a Ph.D. in Computer Science, with executive training from IIM Ahmedabad, IIM Calcutta, and IIM Lucknow, and has authored 20 books. His work focuses on making AI practical and accessible through research, writing, and training in AI, digital transformation, and AI-enabled management.',
    image: './pkd.jpeg'
  },
  {
    name: 'Prof. Mao-Hsiu Hsu',
    title: 'Department of Electro-Optical Engineering, National Formosa University (NFU), Taiwan',
    description: "Prof. Mao-Hsiu Hsu (徐茂修) is an Associate Professor in the Department of Electro-Optical Engineering at National Formosa University (NFU), Taiwan, where he leads the AI SoC System Laboratory (AISCLab). He also serves in affiliated roles with the Taiwan Academic Cybersecurity Center (TACC) and NFU's Computer Center. He brings extensive joint experience spanning the semiconductor/IC design industry and academia, including leadership and technical roles at FocalTech Electronics (Director/Senior Technical Manager), Foxconn, Primax, Chung-Hwa Telecom, and Motorola. His core research bridges artificial intelligence with hardware and cybersecurity applications, spanning deep learning and image signal processing (DeepFake GAN/Diffusion detection, biometric security, image inpainting), AI hardware and IC design (TinyML MCU design, SoC design, edge AI acceleration, high-speed SerDes/RF circuitry), and cybersecurity and edge computing (decentralized frameworks, DDoS detection, federated learning, blockchain security). He has published over 100 technical papers, holds numerous patents, and contributes actively to top-tier IEEE journals and international computer vision and security conferences.",
    image: './image.png'
  },
  {
    name: 'Dr. Pradeep Kumar Dabla',
    title: 'Director Professor & Head, Department of Biochemistry, G.B. Pant Institute of Postgraduate Medical Education & Research (GIPMER), India',
    description: 'Prof. (Dr.) Pradeep Kumar Dabla is a laboratory physician and academician with over 25 years of experience in laboratory quality management, medical devices, molecular biology, clinical research, and artificial intelligence. He actively contributes to national regulatory and quality bodies, such as National Medical Commission (NMC) and other NABL QCI as Lead & Technical Assessor (ISO 15189:2022, ISO 17043:2023), National Faculty, and expert committee.',
    image: './prdab.jpg'
  },
  {
    name: 'Dr. Vitawat Sittakul',
    title: 'Associate Professor, King Mongkut’s University of Technology North Bangkok (KMUTNB), Thailand',
    description: "Dr. Vitawat Sittakul is an Associate Professor in the Department of Electrical and Electronics Engineering Technology and the Head of the 5G and Beyond Wireless Innovation Center at King Mongkut’s University of Technology North Bangkok (KMUTNB), Thailand.He received his B.Eng. in Telecommunication from Chulalongkorn University (2000), an M.Sc. with distinction in Optical and Communication Systems from Northumbria University (2003), and a Ph.D. from the Department of Electrical and Electronic Engineering at the University of Bristol (2006) as a Thai Government scholar.With over 15 years of combined industrial, governmental, and academic experience, Dr. Sittakul has served as a Measurement Engineer at Fabinet, a Senior RF Engineer at AIS, an RF Metrologist at the National Institute of Metrology (Thailand), and a technical consultant for telecommunication firms such as FPRI and TelcoEconomics. He has delivered more than 6 international keynote addresses and has authored 14 journal articles and 37 conference proceedings. His primary research interests include RF devices, antenna measurement, optical communication, wireless communication, RF-over-fiber, active integrated antennas, IoT smart plugs, wireless sensor networks, and fuzzy logic-controlled solar tracking systems.",
    image: './thai.jpeg'
  }
];

const speakerId = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const QuickLinks = () => (
  <nav className="home-module" aria-labelledby="quick-links-title">
    <h2 id="quick-links-title">Quick Links</h2>
    <div className="quick-links">
      {[
        ['Call for Contributions', '/tracks'],
        ['Important Dates', '/#important-dates'],
        ['Program Schedule', '/schedule'],
        ['Registration', '/registration'],
        ['Camera Ready', '/guidelines#camera-ready'],
        ['Venue', '/venue'],
      ].map(([label, to]) => <Link key={to} to={to}>{label}<span aria-hidden="true">→</span></Link>)}
    </div>
  </nav>
);

const venuePhotos = [
  ['/iiest-bidisha-lake.jpg', 'Bidisha Lake', 'Bidisha_Lake_-_Bengal_Engineering_and_Science_University_-_Sibpur_-_Howrah_2013-06-09_0005.JPG'],
  ['/iiest-clock-tower.jpg', 'Campus clock tower', 'Clock_Tower_-_Bengal_Engineering_and_Science_University_-_Sibpur_-_Howrah_2013-06-09_0002.JPG'],
  ['/iiest-madhusudan-bhavan.jpg', 'Madhusudan Bhavan', 'Madhusudan_Bhavan_-_Bengal_Engineering_and_Science_University_-_Sibpur_-_Howrah_2013-06-08_9223.JPG'],
  [GATE_IMAGE, 'IIEST Shibpur entrance'],
  ['/iiestarial.png', 'IIEST Shibpur campus'],
];

const ConferencePartners = () => (
  <div className="hero-partners">
    <section className="hero-partner-group" aria-labelledby="technical-sponsor">
      <h2 id="technical-sponsor" className="hero-partner-heading">
        Technically Co-Sponsored by
      </h2>

      <div className="hero-partner-list">
        <div className="hero-partner">
          <div className="hero-partner-logo">
            <img src="/cdac-logo.jpg" alt="C-DAC logo" />
          </div>
          <p>C-DAC Kolkata</p>
        </div>
      </div>
    </section>

    <section className="hero-partner-group" aria-labelledby="supported-by">
      <h2 id="supported-by" className="hero-partner-heading">
        Supported by
      </h2>

      <div className="hero-partner-list">
        <div className="hero-partner">
          <div className="hero-partner-logo">
            <img
              src="/meity.jpeg"
              alt="Ministry of Electronics and Information Technology, Government of India"
            />
          </div>
          <p>
            Ministry of Electronics and Information Technology
            <span>Government of India</span>
          </p>
        </div>

        <div className="hero-partner">
          <div className="hero-partner-logo">
            <img src="/springer-logo.jpg" alt="Springer logo" />
          </div>
          <p>Springer</p>
        </div>
      </div>
    </section>
  </div>
);

const VenuePhotos = () => {
  const [paused, setPaused] = useState(false);
  return (
    <section className="home-module" aria-labelledby="venue-photos-title">
      <div className="module-heading">
        <h2 id="venue-photos-title">Venue Photos</h2>
        <button type="button" className="gallery-toggle" onClick={() => setPaused(!paused)}>
          {paused ? 'Resume scrolling' : 'Pause scrolling'}
        </button>
      </div>
      <div className="photo-window">
        <div className={`photo-track${paused ? ' paused' : ''}`}>
          {[false, true].map(copy => (
            <div key={String(copy)} className="photo-group" aria-hidden={copy || undefined}>
              {venuePhotos.map(([src, label]) => (
                <figure key={src}>
                  <img src={src} alt="" loading="lazy" />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhotoCredits = () => (
  <section className="page-section">
    <h1 className="section-title">Photo credits</h1>
    <div className="program-panel photo-credits">
      <p>Campus photographs by Biswarup Ganguly, via Wikimedia Commons, licensed under <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</p>
      <ul>
        {venuePhotos.filter(([, , source]) => source).map(([, title, source]) => (
          <li key={source}><a href={`https://commons.wikimedia.org/wiki/File:${source}`}>{title}</a></li>
        ))}
      </ul>
    </div>
  </section>
);

const KeynotePreview = () => (
  <section className="home-module" aria-labelledby="keynote-preview-title">
    <h2 id="keynote-preview-title">Keynote Speakers</h2>
    <div className="keynote-preview">
      {speakers.map(speaker => (
        <Link key={speaker.name} to={`/keynotes#${speakerId(speaker.name)}`}>
          <img src={speaker.image} alt="" loading="lazy" />
          <div><h3>{speaker.name}</h3><p>{speaker.title}</p></div>
        </Link>
      ))}
    </div>
  </section>
);

const KeynotesPage = () => {
  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Program</div>
      <h1 className="section-title reveal">Keynotes</h1>
      <div className="speakers-grid">
        {speakers.map((s, i) => (
          <div id={speakerId(s.name)} key={s.name} className={`speaker-card reveal reveal-delay-${i + 1}`}>
            <div className="speaker-img-wrap"><img src={s.image} alt={s.name} /></div>
            <div className="speaker-info">
              <h3>{s.name}</h3>
              <p className="speaker-title">{s.title}</p>
              <details>
                <summary>Speaker biography</summary>
                <p className="speaker-desc">{s.description}</p>
              </details>
              <details>
                <summary>Abstract</summary>
                <p className="speaker-desc">{s.abstract || 'The abstract will be published here when available.'}</p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// const SpeakersPage = () => (
//   <section className="page-section">
//     <div className="section-tag centered reveal">Keynotes</div>
//     <h1 className="section-title reveal">Our Speakers</h1>
//     <div
//       className="reveal"
//       style={{
//         textAlign: 'center',
//         maxWidth: '600px',
//         margin: '3rem auto 0',
//         padding: '3rem 2rem',
//         border: '1px solid rgba(201, 168, 76, 0.3)',
//         borderRadius: '18px',
//       }}
//     >
//       <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.5rem)', fontWeight: 600 }}>
//         To Be Decided
//       </h2>
//       <p style={{ marginTop: '1rem', opacity: 0.75 }}>
//         Speaker details will be announced soon.
//       </p>
//     </div>
//   </section>
// );

/* ─────────────────────────────────────────────────────
   COMMITTEE PAGE
───────────────────────────────────────────────────── */
const CommitteePage = () => {
  const data = [
    { category: 'Chief Patron', members: [{ name: 'Dr Tejaswini Ananth Kumar', title: 'Chairperson BOG, IIEST, Shibpur, India' }] },
    { category: 'Patron', members: [{ name: 'Dr. V M S R Murthy', title: 'Director, IIEST, Shibpur, India' }] },
    { category: 'General Chairs', members: [{ name: 'Santi Prasad Maity', title: 'IIEST, Shibpur, India' }, { name: 'Arindam Biswas', title: 'IIEST, Shibpur, India' }, { name: 'Sourav Kaity', title: 'Defence Research and Development Organisation (DRDO)' }] },
    { category: 'Organizing Chair', members: [{ name: 'Shyamalendu Kandar', title: 'IIEST, Shibpur, India' }, { name: 'Binanda Sengupta', title: 'IIEST, Shibpur, India' }] },
    { category: 'Program Chairs', members: [{ name: 'Indrajit Ray', title: 'Colorado State University, USA' }, { name: 'Debasis Giri', title: 'MAKAUT, India' }, { name: 'Shyamalendu Kandar', title: 'IIEST, Shibpur, India' }, { name: 'Xiao-Zhi Gao', title: 'University of Eastern Finland, Finland' }] },
    { category: 'Publication Chairs', members: [{ name: 'Ruhul Amin', title: 'IIIT Naya Raipur, India' }, { name: 'Sangram Ray', title: 'NIT Sikkim, India' }] },
    {
      category: 'International Advisory Committee', members: [
        { name: 'Rajkumar Buyya', title: 'University of Melbourne, Australia' },
        { name: 'Vincenzo Puri', title: 'University of Milan, Italy' },
        { name: 'Youngho Park', title: 'Kyungpook National University, Daegu, South Korea' },
        { name: 'Hafizur Rahaman', title: 'IIEST, Shibpur, India' },
        { name: 'Mohammad S. Obaidat', title: 'University of Jordan, Amman, Jordan' },
        { name: 'Sukumar Nandi', title: 'IIT Guwahati, India' },
        { name: 'Muhammad Khurram Khan', title: 'King Saud University, Saudi Arabia' },
        { name: 'D. A. Khan', title: 'NIT Jamshedpur, India' },
        { name: 'Kim-Kwang Raymond Choo', title: 'University of Texas, USA' },
        { name: 'Debiao He', title: 'Wuhan University, China' },
        { name: 'Ashok Kumar Das', title: 'IIIT Hyderabad, India' },
        { name: 'Chiranjeev Kumar', title: 'IIT(ISM) Dhanbad, India' },
      ]
    },
    { category: 'Website Committee', members: [{ name: 'Indrajit Banerjee', title: 'IIEST, Shibpur, India' }, { name: 'Soham Manna', title: 'IIEST, Shibpur, India' }, { name: 'Subarno Mandal', title: 'IIEST, Shibpur, India' }] },
    {
      category: 'Organizing Committee', members: [
        { name: 'Hafizur Rahaman', title: 'IIEST, Shibpur, India' },
        { name: ' Sukanta Das', title: 'IIEST, Shibpur, India' },
        { name: ' Indrajit Banerjee', title: 'IIEST, Shibpur, India' },
        { name: 'Prasun Ghosal', title: 'IIEST, Shibpur, India' },
        { name: ' Tuhina Samanta', title: 'IIEST, Shibpur, India' },
        { name: ' Surajit Kumar Roy', title: 'IIEST, Shibpur, India' },
        { name: ' Ruchira Naskar', title: 'IIEST, Shibpur, India' },
        { name: ' Binanda Sengupta', title: 'IIEST, Shibpur, India' },
        { name: ' Basabdatta Palit', title: 'IIEST, Shibpur, India' },
        { name: 'Dipanjyoti Paul', title: 'IIEST, Shibpur, India' },
        { name: 'Kamalika Bhattacharjee', title: 'IIEST, Shibpur, India' },
        { name: ' Chandan Giri', title: 'IIEST, Shibpur, India' },
        { name: ' Arindam Biswas', title: 'IIEST, Shibpur, India' },
        { name: ' Santi Prasad Maity', title: 'IIEST, Shibpur, India' },
        { name: ' Surajit Ghosh', title: 'IIEST, Shibpur, India' },
        { name: ' Nirnay Ghosh', title: 'IIEST, Shibpur, India' },
        { name: ' Malay Kule', title: 'IIEST, Shibpur, India' },
        { name: ' Samit Biswas', title: 'IIEST, Shibpur, India' },
      ]
    },
    {
      category: 'Finance Committee', members: [
        { name: ' Surajit Kumar Roy', title: 'IIEST, Shibpur, India' },
      ]
    },
    { category: 'Event Management Committee', members: [] },
    {
      category: 'Technical Program Committee', members: [
        { name: 'Akber Ali Khan', title: 'IIMT College of Engineering, Greater Noida, India' },
        { name: 'Alawi A. Al-saggaf', title: 'King Fahd University of Petroleum and Minerals, Saudi Arabia' },
        { name: 'Aloizio Pereira da Silva', title: 'Commonwealth Cyber Initiative Virginia Tech, USA' },
        { name: 'Anil Kumar Singh', title: 'Motilal Nehru National Institute of Technology Allahabad, Prayagraj, India' },
        { name: 'Annappa B', title: 'NIT Karnataka, Surathkal, India' },
        { name: 'Arijit Karati', title: 'National Sun Yat-sen University, Taiwan' },
        { name: 'Arindam Biswas', title: 'Kazi Nazrul University, India' },
        { name: 'Arup Kumar Pal', title: 'IIT Dhanbad, India' },
        { name: 'Badal Soni', title: 'NIT Silchar, India' },
        { name: 'Bhupendra Singh', title: 'IIIT, Pune, India' },
        { name: 'Biswajit R. Bhowmik', title: 'NIT Surathkal, Karnataka, India' },
        { name: 'Biswapati Jana', title: 'Vidyasagar University, India' },
        { name: 'Chowdhury Mofizur Rahman', title: 'State University of Bangladesh, Bangladesh' },
        { name: 'Debashis De', title: 'MAKAUT, India' },
        { name: 'Debdatta Kandar', title: 'North Eastern Hill University, India' },
        { name: 'Deepak Ranjan Nayak', title: 'MNIT Jaipur, India' },
        { name: 'Devesh C Jinwala', title: 'S V National Institute of Technology, Surat, India' },
        { name: 'Dharavath Ramesh', title: 'IIT Dhanbad, India' },
        { name: 'Dhiren Patel', title: 'NIT Surat, India' },
        { name: 'Dushyant Kumar Singh', title: 'MNIT Allahabad, India' },
        { name: 'Goutham Reddy', title: 'University of Illinois, Springfield, USA' },
        { name: 'Jaspal Kaur Saini', title: 'IIIT Una, India' },
        { name: 'K. Himabindu', title: 'NIT Andhra Pradesh, India' },
        { name: 'Kanu Goel', title: 'Punjab Engineering College, India' },
        { name: 'Koushlendra Kumar Singh', title: 'NIT Jamshedpur, India' },
        { name: 'Krishan Berwal', title: 'NIT Kurukshetra, India' },
        { name: 'Mahendra Pratap Yadav', title: 'IIIT Pune, India' },
        { name: 'Mithlesh Arya', title: 'Swami Keshvanand Institute of Technology, Jaipur, India' },
        { name: 'Mueen Uddin', title: 'University of Doha for Science & Technology, Qatar' },
        { name: 'Petra Wiederhold', title: 'Av. Instituto Politécnico Nacional, Mexico' },
        { name: 'Pilli Emmanuel Shubhakar', title: 'Malaviya National Institute of Technology, Jaipur, India' },
        { name: 'Prashant Kumar', title: 'NIT Jalandhar, India' },
        { name: 'Pravan Kumar C', title: 'IIIT Dharwad, India' },
        { name: 'Prema Kumar Veerapaneni', title: 'JP Morgan Chase' },
        { name: 'Rajendra Prasath', title: 'IIIT Chittoor, India' },
        { name: 'Rituraj Soni', title: 'Engineering College Bikaner, India' },
        { name: 'Rolando Herrero', title: 'Northeastern University, USA' },
        { name: 'Sanjit Setua', title: 'Calcutta University, India' },
        { name: 'Satnam Kaur', title: 'Punjab Engineering College, India' },
        { name: 'Satyaki Roy', title: 'University of Alabama in Huntsville, USA' },
        { name: 'Saurav Nanda', title: 'Synopsys, Mountain View, CA, USA' },
        { name: 'Shashi Gurung', title: 'Govt. Hydro Engineering College, India' },
        { name: 'Shefali Arora Chouhan', title: 'NIT Jalandhar, India' },
        { name: 'Sonam Maurya', title: 'IIT Pune, India' },
        { name: 'Soumya Sen', title: 'Calcutta University, India' },
        { name: 'Sujit Das', title: 'National Institute of Technology Warangal, India' },
        { name: 'Tandra Pal', title: 'NIT Durgapur, India' },
        { name: 'Tso Raylin', title: 'National Chengchi University, Taiwan' },
        { name: 'Vijay Kumar Chahar', title: 'NIT Jalandhar, India' },
        { name: 'Vijayan K. Asari', title: 'University of Dayton, USA' },
        { name: 'Vincenzo Piuri', title: 'University of Milan, Italy' },
        { name: 'Xiao-Zhi Gao', title: 'University of Eastern Finland, Finland' },
      ]
    },
  ];

  const nonEmpty = data.filter(g => g.members.length > 0);
  const empty = data.filter(g => g.members.length === 0);

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Team</div>
      <h1 className="section-title reveal">Conference Committee</h1>
      <div className="committee-sections">
        {nonEmpty.map((g, i) => (
          <div key={i} className="committee-block reveal">
            <div className="committee-category">{g.category}</div>
            <div className="committee-members-grid">
              {g.members.map((m, mi) => (
                <div key={mi} className="committee-member-card">
                  <div className="member-avatar">{m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                  <div>
                    <div className="member-name">{m.name}</div>
                    <div className="member-title">{m.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {empty.length > 0 && (
          <div className="committee-block reveal">
            <div className="committee-category tba-category">To Be Announced</div>
            <div className="tba-grid">
              {empty.map((g, i) => <div key={i} className="tba-badge">{g.category}</div>)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   AUTHOR GUIDELINES
───────────────────────────────────────────────────── */
const AuthorGuidelines = () => {
  const cameraReadyGuideline = 'The authors of accepted papers will have an opportunity to make corrections based on the suggestions of the reviewers. They must submit the final camera-ready versions of their papers within the specified deadline.';
  const guidelines = [
    'Each paper must be original and unpublished work, not submitted for publication elsewhere. Authors are responsible for avoiding any copyright infringement issues. Papers should be written in good English.',
    'Submissions must be anonymous, without author name(s), affiliation(s), acknowledgments, or obvious references in LNNS Format (Word, Latex).',
    'The recommended font size is 11 points, and reasonable margins should be used.',
    'Authors are encouraged to follow the given guidelines when preparing their submissions. The papers must be in PDF format and should be submitted electronically through the CMT platform.',
    'All submitted papers that adhere to the submission guidelines will undergo evaluation. The evaluation criteria include originality, technical and/or research content/depth, correctness, relevance to the conference, contributions, and readability.',
    'Authors are expected to ensure that the similarity index of their submitted paper remains below the threshold of < 12% and < 2% from a single source.',
    cameraReadyGuideline,
    'Kindly note that the permissible page length for manuscript submissions is limited to 12 pages. In the event of exceeding this limit, an additional charge of INR 600 per page or $15 per page will apply. The maximum page count with the surcharge is set at 15 pages.',
    'To explore the topics of interest in detail, please visit the About ICISS Page.',
  ];

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Submission</div>
      <h1 className="section-title reveal">Author's Guidelines</h1>
      <div className="guidelines-list">
        {guidelines.map((text, i) => (
          <div key={i} id={text === cameraReadyGuideline ? 'camera-ready' : undefined} className={`guideline-item reveal reveal-delay-${Math.min(i % 4, 4)}`}>
            <div className="guideline-num">{String(i + 1).padStart(2, '0')}</div>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="guidelines-downloads reveal">
        <a href="./ICMC_LNNS_Word_Template.docx" className="download-btn">📄 Word Template (LNNS)</a>
        <a href="https://event.iitg.ac.in/icmc2027/Template/ICMC_LNNS_LaTex_Template-1.zip" className="download-btn">📦 LaTeX Template (LNNS)</a>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   CONTRIBUTION TRACKS PAGE
───────────────────────────────────────────────────── */
const ContributionTracksPage = () => {
  const tracks = [
    {
      id: '01',
      title: 'Intelligent Systems & Applications',
      icon: '🤖',
      color: 'blue',
      topics: [
        'Artificial Intelligence (AI) and Machine Learning (ML) Algorithms & Techniques',
        'Intelligent Data Analysis and Decision Support Systems',
        'Natural Language Processing and Understanding',
        'Computer Vision and Pattern Recognition',
        'IoT and Edge Computing',
        'Robotics and Autonomous Systems',
        'Internet of Things (IoT) and Intelligent Systems Integration',
        'Intelligent Surveillance and Monitoring Systems',
        'Security in Intelligent Transportation Systems',
        'Ethical and Legal Implications of Intelligent Systems',
        'Societal Impact of AI and Intelligent Systems',
        'Cloud and Distributed Computing',
        'Intelligent Communication Networks',
        'Satellite Data Analytics',
        'Land, Ocean and Atmospheric Monitoring',
        'Intelligent Satellite Payloads',
        'Digital Twins for Satellites and Space Systems',
        '5G/6G and Next-Generation ICT',
        'Smart Cities and Smart Infrastructure',
        'ICT for Healthcare',
        'ICT for Agriculture',
        'E-Governance and Digital Transformation',
        'Human–Computer Interaction',
        'Emerging ICT Applications',
        'Satellite Navigation and Positioning',
        'Satellite IoT',
      ],
    },
    {
      id: '02',
      title: 'Network & System Security',
      icon: '🛡️',
      color: 'gold',
      topics: [
        'Network and System Security',
        'Wireless and Mobile Security',
        'Physical Layer Security',
        'Security in Cloud Computing, Big Data, and IoT Environments',
        'Malware Detection and Vulnerability Analysis',
        'Intrusion Detection and Prevention Systems',
        'Cryptography and Secure Communication Protocols',
        'Cyber Threat Intelligence and Incident Response',
        'Ethical Hacking and Penetration Testing',
        'Cyber Risk Management and Governance',
        'Blockchain Technology and Security Applications',
        'Edge Computing Security',
        '5G/6G Security',
        'Communication Protocol Security',
        'Privacy in ICT Systems',
        'Data and Information Security',
        'Intrusion Detection for Space Systems',
        'Space Cyber Threat Detection',
        'Secure Satellite Networks',
      ],
    },
    {
      id: '03',
      title: 'AI Security & Privacy',
      icon: '🔐',
      color: 'teal',
      topics: [
        'Security in Artificial Intelligence and ML Systems',
        'AI for Network Security',
        'Intelligent IoT Security',
        'Adversarial Attacks and Defenses in AI',
        'Privacy-Aware Computing and Differential Privacy',
        'Federated Learning and Secure Distributed AI',
        'Explainable AI (XAI) for Security Applications',
        'AI-Driven Fraud Detection and Anomaly Detection',
        'Secure AI for Cyber Defense',
        'Generative AI Security and Safety',
        'Biometric Systems Security',
        'Human-Computer Interaction in Security Contexts',
        'AI-enabled Cyber-Physical Systems',
        'Intelligent Intrusion Detection',
        'AI for Communication Security',
        'Intelligent Edge/Cloud Security',
        'Autonomous Security Systems',
        'Security of Emerging ICT Technologies',
      ],
    },
  ];

  const colorMap = {
    blue: { accent: '#1d6fe8', glow: 'rgba(29,111,232,0.15)', border: 'rgba(29,111,232,0.3)', tag: 'rgba(29,111,232,0.1)' },
    gold: { accent: '#f0c958', glow: 'rgba(201,168,76,0.15)', border: 'rgba(201,168,76,0.3)', tag: 'rgba(201,168,76,0.08)' },
    teal: { accent: '#2dd4bf', glow: 'rgba(45,212,191,0.12)', border: 'rgba(45,212,191,0.3)', tag: 'rgba(45,212,191,0.07)' },
  };

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Call for Papers</div>
      <h1 className="section-title reveal">Contribution Tracks</h1>

      <p className="tracks-intro reveal">
        ICISS 2027 invites original, unpublished research across three core tracks. Authors may submit full papers, short papers, and industry/demo contributions. All accepted papers will be published in the Lecture Notes in Networks and Systems (LNNS) series by Springer.
      </p>

      <div className="tracks-grid">
        {tracks.map((track, i) => {
          const c = colorMap[track.color];
          return (
            <div
              key={i}
              className={`track-card reveal reveal-delay-${i + 1}`}
              style={{ '--track-accent': c.accent, '--track-glow': c.glow, '--track-border': c.border, '--track-tag': c.tag }}
            >
              <div className="track-header">
                <div className="track-icon">{track.icon}</div>
                <div className="track-id">{track.id}</div>
              </div>
              <h2 className="track-title">{track.title}</h2>
              <ul className="track-topics">
                {track.topics.map((topic, ti) => (
                  <li key={ti} className="track-topic">
                    <span className="track-dot" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="tracks-cta reveal">
        <div className="tracks-cta-inner">
          <div className="tracks-cta-icon">📢</div>
          <div className="tracks-cta-text">
            <h3>Ready to Submit?</h3>
            <p>Submissions must follow the LNNS format and be uploaded via the CMT portal. Maximum 12 pages (up to 15 with surcharge). See Author Guidelines for full details.</p>
          </div>
          <div className="tracks-cta-btns">
            <Link to="/guidelines" className="btn-primary">Author Guidelines</Link>
            <Link to="/submit-paper" className="btn-secondary">Submit Paper →</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   SUBMIT PAPER
───────────────────────────────────────────────────── */
const SubmitPaperPage = () => {
  const content = [
    'The authors are pleasingly invited to submit the full paper of their original, unpublished, research contribution which is not currently under review by another conference or journal. Only the accepted and registered papers will be allowed to present at the conference.',
    'Submissions for the conference must be made online using CMT Portal.',
    "Click on 'Submit Your Paper' button below to proceed with submission."
  ];

  return (
    <>
      <section className="page-section">
        <div className="section-tag centered reveal">Paper Submission</div>
        <h1 className="section-title reveal">Submit Your Paper</h1>
        <div className="submit-card reveal">
          {content.map((t, i) => <p key={i}>{t}</p>)}
          <a href="https://cmt3.research.microsoft.com/ICISS2027." target="_blank" rel="noreferrer"
            className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
            Submit Your Paper →
          </a>
          <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--white)' }}>
            The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
          </p>
        </div>
      </section>
      <ImportantDates />
    </>
  );
};

/* ─────────────────────────────────────────────────────
   REGISTRATION
───────────────────────────────────────────────────── */
const RegistrationPage = () => {
  const fees = [
    { category: 'Academia (Author)', indianEarly: '₹7,000', indianLate: '₹8,000', foreignEarly: '$200', foreignLate: '$250' },
    { category: 'Industry / R&D Organization (Author)', indianEarly: '₹8,000', indianLate: '₹9,000', foreignEarly: '$250', foreignLate: '$300' },
    { category: 'Attending Only (Academia)', indianEarly: '₹3,000', indianLate: '₹3,000', foreignEarly: '$120', foreignLate: '$120' },
    { category: 'Industry Attendee', indianEarly: '₹5,000', indianLate: '₹5,000', foreignEarly: '$150', foreignLate: '$150' },
    { category: 'Accompanying Person', indianEarly: '₹2,000', indianLate: '₹2,000', foreignEarly: '$100', foreignLate: '$100' },
  ];

  const bank = [
    ['Account Name', 'CONTINUING EDUCATION CENTRE BESUS'],
    ['Bank Name', 'PUNJAB NATIONAL BANK'],
    ['Branch Name', 'BESUS BRANCH'],
    ['Account Number', '1532010011963'],
    ['IFSC', 'PUNB0153220'],
    ['MICR Code', '700024396'],
    ['Swift Code', 'PUNBINBBPST'],
    ['Branch Code', '153220'],
  ];

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Register</div>
      <h1 className="section-title reveal">Conference Registration Fee + GST</h1>

      <div className="reg-table-wrap reveal">
        <table className="reg-table">
          <thead>
            <tr>
              <th rowSpan="2" className="reg-th-cat">Category</th>
              <th colSpan="2" className="reg-th-group">Indian Participant</th>
              <th colSpan="2" className="reg-th-group">Foreign Participant</th>
            </tr>
            <tr>
              <th className="reg-th-sub">On or before Nov 10, 2026*</th>
              <th className="reg-th-sub">After Nov 10, 2026*</th>
              <th className="reg-th-sub">On or before Nov 10, 2026*</th>
              <th className="reg-th-sub">After Nov 10, 2026*</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((r, i) => (
              <tr key={i} className="reg-row">
                <td className="reg-td-cat">{r.category}<br /><span className="reg-unit">(per paper/person)</span></td>
                <td className="reg-td">{r.indianEarly} + <span style={{ color: '#d92d2d', fontWeight: 600 }}>₹{(Number(r.indianEarly.replace(/[^0-9.]/g, '')) * 0.18).toLocaleString('en-IN', { maximumFractionDigits: 2 })}*</span></td>
                <td className="reg-td">{r.indianLate} + <span style={{ color: '#d92d2d', fontWeight: 600 }}>₹{(Number(r.indianLate.replace(/[^0-9.]/g, '')) * 0.18).toLocaleString('en-IN', { maximumFractionDigits: 2 })}*</span></td>
                <td className="reg-td">{r.foreignEarly} + <span style={{ color: '#d92d2d', fontWeight: 600 }}>${(Number(r.foreignEarly.replace(/[^0-9.]/g, '')) * 0.18).toLocaleString('en-US', { maximumFractionDigits: 2 })}*</span></td>
                <td className="reg-td">{r.foreignLate} + <span style={{ color: '#d92d2d', fontWeight: 600 }}>${(Number(r.foreignLate.replace(/[^0-9.]/g, '')) * 0.18).toLocaleString('en-US', { maximumFractionDigits: 2 })}*</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="reg-gst-note" style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#d92d2d', fontWeight: 500 }}>
          * 18% GST
        </p>
        <p className="reg-paper-note" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
          Per accepted paper
        </p>
      </div>

      <div className="reg-notice reveal">
        <div className="reg-notice-icon">⚠️</div>
        <div>
          <p>Kindly note that the permissible page length is limited to 12 pages according to the available template. In the event of exceeding this limit, an additional charge of <strong>INR 600 per page</strong> or <strong>$15 per page</strong> will apply.</p>
          <p style={{ marginTop: '0.5rem' }}>Presentation Certificate will be provided to only one presenter per paper.</p>
        </div>
      </div>

      <div className="reg-cta reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p style={{ margin: '0 0 1rem', lineHeight: 1.6, textAlign: 'center' }}>
          For Non-Author Attendee Registration and Accompanying Person Registration (with Author), please click the Register Now button below.
        </p>
        <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer"
          className="btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 3rem' }}>Register Now</a>
      </div>

      <div className="bank-table-wrap reveal">
        <div className="bank-title">Bank Transfer Details</div>
        <table className="bank-table">
          <tbody>
            {bank.map(([label, value], i) => (
              <tr key={i}><td className="bank-label">{label}</td><td className="bank-value">{value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="reg-footnote reveal">
        Last date of author's registration is 10th Nov 2027. After that, an additional fee of ₹1,000 for Indian participants and $50 for foreign participants must be paid.
      </p>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   VENUE PAGE
───────────────────────────────────────────────────── */
const VenuePage = () => {
  const reach = [
    { title: 'Nearest Airport', icon: '✈️', points: [{ name: 'Netaji Subhash Chandra Bose International Airport', detail: '22 km' }] },
    { title: 'Nearest Railway Stations', icon: '🚆', points: [{ name: 'Howrah Railway Station', detail: '5 km' }, { name: 'Shalimar Railway Station', detail: '2 km' }, { name: 'Sealdah Railway Station', detail: '12 km' }] },
  ];

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Location</div>
      <h1 className="section-title reveal">Venue</h1>

      <div className="venue-map-wrap reveal">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.63216834163!2d88.30452391081518!3d22.5554170335032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0279c916f27217%3A0x643666d987d3a01!2sIIEST%20Shibpur!5e0!3m2!1sen!2sin!4v1711812000000"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="IIEST Shibpur Map"
        />
      </div>

      <div className="venue-address-card reveal" style={{ marginBottom: '3rem' }}>
        <span className="venue-pin">📌</span>
        <div>
          <div className="venue-address-label">Address</div>
          <div className="venue-address-text">
            Indian Institute of Engineering Science and Technology,<br />
            Botanical Garden Area, Howrah, West Bengal 711103, India
          </div>
        </div>
      </div>

      <div className="section-tag centered reveal" style={{ marginTop: '3rem' }}>How to Reach</div>
      <h2 className="section-title reveal">Getting Here</h2>

      <div className="reach-grid">
        {reach.map((s, i) => (
          <div key={i} className={`reach-card reveal reveal-delay-${i + 1}`}>
            <div className="reach-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            {s.points.map((p, pi) => (
              <div key={pi} className="reach-point">
                <span className="reach-point-name">{p.name}</span>
                <span className="reach-point-dist">{p.detail}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   TOURIST DESTINATIONS
───────────────────────────────────────────────────── */
const TouristDestinationsPage = () => {
  const destinations = [
    { name: 'Victoria Memorial', description: 'The Victoria Memorial is a large marble building in Kolkata, West Bengal, India. It is dedicated to the memory of Queen Victoria and is now a museum and tourist destination. It is known for its stunning architecture and beautiful gardens.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Victoria-Memorial-Kolkata-India.jpg' },
    { name: 'Kalighat', description: 'Kalighat is a famous Hindu temple dedicated to the goddess Kali. It is one of the 51 Shakti Peethas and holds great religious significance. Devotees from all over the world visit this temple to seek blessings.', image: 'https://www.trawell.in/admin/images/upload/555418767Kolkata_Kalighat_Temple_Main.jpg' },
    { name: 'Indian Museum', description: 'The Indian Museum is the largest and oldest museum in India. It has a vast collection of artifacts, including sculptures, paintings, and archaeological finds. It is a treasure trove of Indian history and culture.', image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Indian_Museum%2C_Courtyard%2C_Kolkata%2C_India.jpg' },
    { name: 'Dakshineswar Kali Temple', description: 'Dakshineswar Kali Temple is a renowned Hindu temple located on the eastern bank of the Hooghly River. It is dedicated to Goddess Kali and is known for its beautiful architecture and spiritual ambiance.', image: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Dakhineshwar_Temple_beside_the_Hoogly%2C_West_Bengal.JPG' },
    { name: "St. Paul's Cathedral", description: "St. Paul's Cathedral is a magnificent Anglican cathedral in Kolkata. It is one of the iconic landmarks of the city and showcases Gothic architecture. The cathedral is known for its serene atmosphere and beautiful stained glass windows.", image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/St_Paul%27s_Cathedral.jpg' },
    { name: 'Tipu Sultan Mosque', description: 'Tipu Sultan Mosque is a historic mosque located in Kolkata. It was built in memory of Tipu Sultan, the ruler of Mysore. The mosque is known for its intricate architecture and peaceful ambiance.', image: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Tipu_Sultan_Mosque_Dharmatala_at_Night.jpg' },
    { name: 'Belur Math', description: 'Belur Math is a spiritual retreat and headquarters of the Ramakrishna Math and Ramakrishna Mission. It is located on the banks of the Hooghly River and is known for its serene environment and architectural beauty.', image: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Belur_Math%2C_Howrah.jpg' },
    { name: 'Jorasanko Thakur Bari', description: 'Jorasanko Thakur Bari is the ancestral home of the Tagore family, including the famous poet Rabindranath Tagore. It is now a museum showcasing the life and works of Rabindranath Tagore. The place holds immense cultural and literary significance.', image: 'https://www.backpacknxplore.com/wp-content/uploads/2019/07/jorasanko-thakur-bari-min_thumb.jpg' },
  ];

  return (
    <section className="page-section">
      <div className="section-tag centered reveal">Explore Kolkata</div>
      <h1 className="section-title reveal">Tourist Destinations</h1>
      <div className="tourist-grid">
        {destinations.map((place, i) => (
          <div key={i} className="tourist-card reveal">
            <div className="tourist-img-wrap">
              <img src={place.image} alt={place.name} />
              <div className="tourist-num">{String(i + 1).padStart(2, '0')}</div>
            </div>
            <div className="tourist-info">
              <h3>{place.name}</h3>
              <p>{place.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────── */
const Footer = () => (
  <>
    <div className="footer-cta-banner">
      <p>Have questions about ICISS 2027?</p>
      <Link to="/contact" className="btn-primary">Contact Us →</Link>
    </div>

    <footer className="main-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="./ICISS2027logo.png" alt="ICISS 2027" className="footer-logo" />
          <p className="footer-tagline">International Conference on Intelligent Systems and Security</p>
          <p className="footer-location">📍 IIEST Shibpur, Howrah, West Bengal, India</p>
        </div>

        <div>
          <div className="footer-nav-title">Navigation</div>
          {[
            { label: 'Home', to: '/' },
            { label: 'Committee', to: '/committee' },
            { label: 'Keynotes', to: '/keynotes' },
            { label: 'Schedule', href: '/schedule' },
            { label: 'Registration', to: '/registration' },
          ].map(({ label, to, href }) =>
            href ? <a key={label} href={href} className="footer-link">{label}</a>
              : <Link key={label} to={to} className="footer-link">{label}</Link>
          )}
        </div>

        <div>
          <div className="footer-nav-title">Submission</div>
          {[
            { label: 'Author Guidelines', to: '/guidelines' },
            { label: 'Submit Paper', to: '/submit-paper' },
            { label: 'About ICISS', href: '/#about-iciss' },
            { label: 'About IIEST', href: '/#about-iiest' },
            { label: 'Contact Us', to: '/contact' },
          ].map(({ label, to, href }) =>
            href ? <a key={label} href={href} className="footer-link">{label}</a>
              : <Link key={label} to={to} className="footer-link">{label}</Link>
          )}
        </div>

        <div>
          <div className="footer-nav-title">Contact</div>
          <a href="mailto:conference.iciss@gmail.com" className="footer-link">conference.iciss@gmail.com</a>
          <a href="mailto:shyamalenduk@it.iiests.ac.in" className="footer-link">shyamalenduk@it.iiests.ac.in</a>
          <span className="footer-link" style={{ cursor: 'default' }}>+91 70031 98150</span>
        </div>
      </div>

      <div className="footer-bottom">
        © 2027 ICISS — IIEST Shibpur. All rights reserved.
        <Link to="/photo-credits">Photo credits</Link>
      </div>
    </footer>
  </>
);

/* ─────────────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────────────── */
export default function App() {
  return (
    <Router>
      <ScrollRevealWrapper>
        <div className="app-root">
          <ParticleCanvas />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={
                <>
                  <GateEntrance><Hero /></GateEntrance>
                  <QuickLinks />
                  <ConferenceDetails />
                  <KeynotePreview />
                  <VenuePhotos />
                  <ConferencePartners />
                  <VenueSection />
                  <AddressSection />
                  <AboutIIESTSection />
                  <AboutICISS />
                  <ImportantDates />
                </>
              } />
              <Route path="/committee" element={<CommitteePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/speakers" element={<Navigate to="/keynotes" replace />} />
              <Route path="/schedule" element={<ProgramSchedulePage />} />
              <Route path="/keynotes" element={<KeynotesPage />} />
              <Route path="/best-paper-award" element={<BestPaperAwardPage />} />
              <Route path="/tracks" element={<ContributionTracksPage />} />
              <Route path="/guidelines" element={<AuthorGuidelines />} />
              <Route path="/submit-paper" element={<SubmitPaperPage />} />
              <Route path="/registration" element={<RegistrationPage />} />
              <Route path="/photo-credits" element={<PhotoCredits />} />
              <Route path="/venue" element={<VenuePage />} />
              <Route path="/tourist-destinations" element={<TouristDestinationsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <RouteHandler />
      </ScrollRevealWrapper>
    </Router>
  );
}
