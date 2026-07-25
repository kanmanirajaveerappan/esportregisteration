import { useEffect, useRef, useState } from 'react';
import {
  Flame, Trophy, Users, Gamepad2, Calendar, Crown, Medal, Shield,
  ArrowRight, ChevronUp, Menu, X, Search, Play, Download, Star,
  Wallet, Bell, Target, Zap, MapPin, Clock, CheckCircle2, Quote,
  Twitter, Youtube, Instagram, Twitch, ChevronDown,
} from 'lucide-react';

/* =========================================================
   LORD ESPORTZ — Home Page
   Dark premium esports tournament landing page
   ========================================================= */

/* ---------- Reveal-on-scroll hook ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Countdown timer ---------- */
function useCountdown(target: string) {
  const calc = () => {
    const diff = new Date(target).getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff / 3600000) % 24),
      m: Math.floor((diff / 60000) % 60),
      s: Math.floor((diff / 1000) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return t;
}

/* ---------- Floating embers ---------- */
function Embers() {
  const ems = Array.from({ length: 28 });
  return (
    <div className="embers" aria-hidden="true">
      {ems.map((_, i) => {
        const left = Math.random() * 100;
        const dur = 6 + Math.random() * 8;
        const delay = Math.random() * 8;
        const size = 2 + Math.random() * 3;
        return (
          <span
            key={i}
            className="ember"
            style={{
              left: `${left}%`,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
              width: `${size}px`,
              height: `${size}px`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- Logo mark ---------- */
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#ff0000] to-[#ff5500] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,0,0.5)]">
        <Flame className="w-6 h-6 text-white" strokeWidth={2.5} />
      </div>
      <div className="leading-none">
        <span className="font-display font-black text-xl tracking-widest text-white glow-text">LORD</span>
        <span className="font-display font-black text-xl tracking-widest text-[#ff5500]"> ESPORTZ</span>
      </div>
    </div>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Tournaments', href: '#tournaments' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Teams', href: '#teams' },
    { label: 'Leaderboard', href: '#leaderboard' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'About', href: '#about' },
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0a0a]/85 backdrop-blur-md border-b border-[#ff0000]/20 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        <a href="#home"><Logo /></a>
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <button className="btn-ghost text-sm">Login</button>
          <button className="btn-lord text-sm"><span>Register</span></button>
        </div>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#0a0a0a]/95 backdrop-blur-lg border-t border-[#ff0000]/20 mt-3">
          <div className="px-5 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link" onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <div className="flex gap-3 mt-2">
              <button className="btn-ghost flex-1 text-sm">Login</button>
              <button className="btn-lord flex-1 text-sm"><span>Register</span></button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const t = useCountdown('2026-08-15T18:00:00');
  const digits = [
    { v: t.d, l: 'Days' },
    { v: t.h, l: 'Hours' },
    { v: t.m, l: 'Minutes' },
    { v: t.s, l: 'Seconds' },
  ];
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Dark gradient overlay over battlefield bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/60 to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0a_85%)]" />
      <div className="relative max-w-7xl mx-auto px-5 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-display tracking-widest uppercase text-[#ff5500] mb-6">
            <Zap className="w-3.5 h-3.5" /> Season 7 — Now Live
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl leading-[1.05] text-white glow-text">
            RISE. CONQUER.<br />
            <span className="bg-gradient-to-r from-[#ff0000] to-[#ff5500] bg-clip-text text-transparent">DOMINATE.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
            The ultimate esports battleground. Compete in Free Fire, BGMI & Valorant tournaments,
            win massive prize pools, and etch your name in the Hall of Fame.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="btn-lord"><span className="flex items-center gap-2">Join Tournament <ArrowRight className="w-4 h-4" /></span></button>
            <button className="btn-ghost flex items-center gap-2"><Play className="w-4 h-4" /> Watch Live</button>
          </div>
        </div>

        {/* Countdown */}
        <div className="mt-14 reveal">
          <p className="font-display text-xs tracking-[0.3em] text-[#ff5500] uppercase mb-4">Next Mega Tournament Starts In</p>
          <div className="flex gap-3 md:gap-5">
            {digits.map((d) => (
              <div key={d.l} className="glass-card px-4 md:px-7 py-4 md:py-5 text-center min-w-[80px] md:min-w-[110px]">
                <div className="count-digit">{String(d.v).padStart(2, '0')}</div>
                <div className="text-[0.65rem] md:text-xs text-white/50 uppercase tracking-widest mt-1 font-display">{d.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Stat strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
          {[
            { icon: Trophy, label: 'Tournaments', val: '240+' },
            { icon: Users, label: 'Active Players', val: '18K+' },
            { icon: Wallet, label: 'Prize Pool', val: '₹50L+' },
            { icon: Crown, label: 'Champions', val: '320' },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5 flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#ff0000]/20 to-[#ff5500]/20 border border-[#ff0000]/30 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-[#ff5500]" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">{s.val}</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Sponsors marquee ---------- */
function Sponsors() {
  const brands = ['RAZER', 'RED BULL', 'HYPERX', 'LOGITECH G', 'NVIDIA', 'MONSTER', 'ASUS ROG', 'SECRETLAB'];
  const row = [...brands, ...brands];
  return (
    <section className="py-10 border-y border-[#ff0000]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 mb-6 text-center">
        <p className="font-display text-xs tracking-[0.3em] text-white/40 uppercase">Official Partners & Sponsors</p>
      </div>
      <div className="relative">
        <div className="marquee">
          {row.map((b, i) => (
            <span key={i} className="font-display font-bold text-lg md:text-2xl text-white/30 hover:text-[#ff5500] transition-colors whitespace-nowrap tracking-widest">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tournaments ---------- */
function Tournaments() {
  const items = [
    {
      title: 'LORD Pro Series — Free Fire',
      mode: 'Squad', prize: '₹10,00,000', date: 'Aug 15, 2026', slots: '480 / 600',
      img: 'https://images.pexels.com/photos/7915217/pexels-photo-7915217.jpeg?auto=compress&cs=tinysrgb&w=900',
      tag: 'Featured', icon: Flame,
    },
    {
      title: 'BGMI Masters Cup',
      mode: 'Duo', prize: '₹5,00,000', date: 'Aug 22, 2026', slots: '210 / 300',
      img: 'https://images.pexels.com/photos/1670974/pexels-photo-1670974.jpeg?auto=compress&cs=tinysrgb&w=900',
      tag: 'Hot', icon: Gamepad2,
    },
    {
      title: 'Valorant Champions Clash',
      mode: '5v5', prize: '₹8,00,000', date: 'Sep 05, 2026', slots: '96 / 128',
      img: 'https://images.pexels.com/photos/7766537/pexels-photo-7766537.jpeg?auto=compress&cs=tinysrgb&w=900',
      tag: 'New', icon: Target,
    },
  ];
  return (
    <section id="tournaments" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">LATEST <span className="text-[#ff5500]">TOURNAMENTS</span></h2>
          <div className="section-rule" />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {items.map((t) => (
            <article key={t.title} className="glass-card overflow-hidden reveal group">
              <div className="relative h-52 overflow-hidden">
                <img src={t.img} alt={t.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-[#ff0000] to-[#ff5500] text-xs font-display font-bold uppercase tracking-wider">
                  {t.tag}
                </span>
                <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white/90">
                  <t.icon className="w-4 h-4 text-[#ff5500]" />
                  <span className="text-xs font-display uppercase tracking-wider">{t.mode}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-white leading-tight">{t.title}</h3>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-white/60"><Trophy className="w-4 h-4 text-[#ff5500]" /> {t.prize}</div>
                  <div className="flex items-center gap-2 text-white/60"><Calendar className="w-4 h-4 text-[#ff5500]" /> {t.date}</div>
                  <div className="flex items-center gap-2 text-white/60"><Users className="w-4 h-4 text-[#ff5500]" /> {t.slots}</div>
                  <div className="flex items-center gap-2 text-[#ff5500]"><CheckCircle2 className="w-4 h-4" /> Open</div>
                </div>
                <button className="btn-lord w-full mt-5 text-sm"><span>Register Now</span></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Prize Pool ---------- */
function PrizePool() {
  const tiers = [
    { place: '1st', amount: '₹5,00,000', pct: '50%', highlight: true },
    { place: '2nd', amount: '₹2,50,000', pct: '25%', highlight: false },
    { place: '3rd', amount: '₹1,50,000', pct: '15%', highlight: false },
    { place: '4th-10th', amount: '₹1,00,000', pct: '10%', highlight: false },
  ];
  return (
    <section className="py-24 relative">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">PRIZE <span className="text-[#ff5500]">POOL</span></h2>
          <div className="section-rule" />
          <p className="mt-4 text-white/60">Total Mega Pool — <span className="font-display font-bold text-[#ff5500] text-2xl">₹10,00,000</span></p>
        </div>
        <div className="grid md:grid-cols-4 gap-5 mt-12">
          {tiers.map((t) => (
            <div key={t.place} className={`glass-card p-6 text-center reveal ${t.highlight ? 'border-[#ff0000] shadow-[0_0_30px_rgba(255,0,0,0.3)]' : ''}`}>
              <Crown className={`w-8 h-8 mx-auto mb-3 ${t.highlight ? 'text-[#ff0000]' : 'text-[#ff5500]'}`} />
              <div className="font-display text-sm text-white/50 uppercase tracking-widest">{t.place}</div>
              <div className="font-display font-black text-2xl text-white mt-2">{t.amount}</div>
              <div className="text-[#ff5500] font-display text-sm mt-1">{t.pct} of pool</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Top Players ---------- */
function TopPlayers() {
  const players = [
    { name: 'GhostReaper', ign: 'GH0ST', rank: 1, kills: 1842, rating: 9820, img: 'https://images.pexels.com/photos/3785084/pexels-photo-3785084.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'VenomX', ign: 'VNMX', rank: 2, kills: 1720, rating: 9610, img: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'ShadowBlade', ign: 'SHDW', rank: 3, kills: 1655, rating: 9480, img: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'NightFury', ign: 'NTRY', rank: 4, kills: 1590, rating: 9310, img: 'https://images.pexels.com/photos/7640297/pexels-photo-7640297.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];
  return (
    <section id="leaderboard" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">TOP <span className="text-[#ff5500]">PLAYERS</span></h2>
          <div className="section-rule" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {players.map((p) => (
            <div key={p.name} className="glass-card p-5 text-center reveal group">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className={`absolute inset-0 rounded-full ${p.rank === 1 ? 'pulse-ring' : ''} bg-gradient-to-br from-[#ff0000] to-[#ff5500] p-0.5`}>
                  <img src={p.img} alt={p.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#0a0a0a] border-2 border-[#ff0000] flex items-center justify-center font-display font-bold text-xs text-[#ff5500]">
                  {p.rank}
                </div>
              </div>
              <h3 className="font-display font-bold text-white">{p.name}</h3>
              <p className="text-xs text-white/40 font-display tracking-widest">{p.ign}</p>
              <div className="mt-4 flex justify-around text-sm">
                <div>
                  <div className="font-display font-bold text-[#ff5500]">{p.kills}</div>
                  <div className="text-[0.65rem] text-white/40 uppercase">Kills</div>
                </div>
                <div>
                  <div className="font-display font-bold text-[#ff5500]">{p.rating}</div>
                  <div className="text-[0.65rem] text-white/40 uppercase">Rating</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Latest Winners ---------- */
function LatestWinners() {
  const wins = [
    { team: 'Phoenix Legion', tournament: 'LORD Pro Series S6', prize: '₹5,00,000', date: 'Jul 20, 2026' },
    { team: 'Void Strikers', tournament: 'BGMI Masters Cup', prize: '₹2,50,000', date: 'Jul 10, 2026' },
    { team: 'Apex Predators', tournament: 'Valorant Clash', prize: '₹4,00,000', date: 'Jun 28, 2026' },
  ];
  return (
    <section className="py-24 relative">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">LATEST <span className="text-[#ff5500]">WINNERS</span></h2>
          <div className="section-rule" />
        </div>
        <div className="mt-12 space-y-4">
          {wins.map((w, i) => (
            <div key={i} className="glass-card p-5 flex items-center gap-4 reveal">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff0000] to-[#ff5500] flex items-center justify-center flex-shrink-0">
                <Medal className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-white">{w.team}</h3>
                <p className="text-sm text-white/50">{w.tournament}</p>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-[#ff5500]">{w.prize}</div>
                <div className="text-xs text-white/40">{w.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery Preview ---------- */
function GalleryPreview() {
  const imgs = [
    'https://images.pexels.com/photos/7915217/pexels-photo-7915217.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1670974/pexels-photo-1670974.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/7766537/pexels-photo-7766537.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3785084/pexels-photo-3785084.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/7640297/pexels-photo-7640297.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600',
  ];
  return (
    <section id="gallery" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">GALLERY <span className="text-[#ff5500]">PREVIEW</span></h2>
          <div className="section-rule" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          {imgs.map((src, i) => (
            <div key={i} className="relative h-48 md:h-60 rounded-xl overflow-hidden group reveal cursor-pointer">
              <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff0000]/60 transition-colors rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Download App ---------- */
function DownloadApp() {
  return (
    <section className="py-24 relative">
      <div className="max-w-5xl mx-auto px-5">
        <div className="glass-card p-8 md:p-12 reveal relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#ff0000]/20 rounded-full blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-black text-3xl md:text-4xl text-white">GET THE <span className="text-[#ff5500]">LORD APP</span></h2>
              <p className="mt-4 text-white/60">Download our mobile app to register on the go, track live scores, manage your team, and never miss a match.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="btn-lord text-sm"><span className="flex items-center gap-2"><Download className="w-4 h-4" /> Android APK</span></button>
                <button className="btn-ghost text-sm flex items-center gap-2"><Download className="w-4 h-4" /> iOS — Soon</button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-48 h-48 rounded-2xl bg-white p-3 shadow-[0_0_40px_rgba(255,0,0,0.4)]">
                <div className="w-full h-full rounded-xl bg-[#0a0a0a] grid grid-cols-6 gap-0.5 p-2">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-[#ff0000]' : 'bg-[#ff5500]'}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const quotes = [
    { text: 'Won my first tournament on LORD ESPORTZ and the payout was instant. Best organized platform in India.', name: 'Aarav "GhostReaper" Singh', role: 'Pro Player' },
    { text: 'The match scheduling and room ID system is flawless. Our squad has played 30+ tournaments here.', name: 'Riya "VenomX" Patel', role: 'Team Captain' },
    { text: 'From registration to results, everything is transparent. The leaderboard system keeps us grinding.', name: 'Kabir "ShadowBlade" Khan', role: 'MVP Season 6' },
  ];
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">PLAYER <span className="text-[#ff5500]">VOICES</span></h2>
          <div className="section-rule" />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {quotes.map((q, i) => (
            <div key={i} className="glass-card p-6 reveal">
              <Quote className="w-8 h-8 text-[#ff5500] mb-4" />
              <p className="text-white/80 leading-relaxed">"{q.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff0000] to-[#ff5500]" />
                <div>
                  <div className="font-display font-bold text-white text-sm">{q.name}</div>
                  <div className="text-xs text-white/40">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    { q: 'How do I register for a tournament?', a: 'Create an account, complete your player profile with your Free Fire UID and IGN, then head to the Tournaments page and click Register. Pay the entry fee via UPI and you are in.' },
    { q: 'What are the prize payout methods?', a: 'Winnings are credited to your LORD wallet within 24 hours of results being published. You can withdraw to UPI or bank account directly from your wallet.' },
    { q: 'Can I play solo or do I need a team?', a: 'Both. We host Solo, Duo, Squad, and 5v5 tournaments. You can register solo and we will match you, or create/join a team from your dashboard.' },
    { q: 'What happens if I get disconnected mid-match?', a: 'Matches follow fair play rules. Disconnections are treated as eliminations. Room IDs and passwords are shared 15 minutes before match start in your notifications.' },
    { q: 'Is there an entry fee?', a: 'Entry fees vary by tournament tier — from free community events to premium paid tournaments. The fee is clearly displayed on each tournament card.' },
  ];
  return (
    <section className="py-24 relative">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center reveal">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">FREQUENTLY ASKED <span className="text-[#ff5500]">QUESTIONS</span></h2>
          <div className="section-rule" />
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="glass-card overflow-hidden reveal">
              <button
                className="w-full p-5 flex items-center justify-between text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-display font-semibold text-white pr-4">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#ff5500] flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-white/60 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact CTA ---------- */
function ContactCTA() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-5">
        <div className="glass-card p-10 md:p-14 text-center reveal relative overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#ff0000]/20 rounded-full blur-3xl" />
          <div className="relative">
            <Shield className="w-12 h-12 text-[#ff5500] mx-auto mb-4" />
            <h2 className="font-display font-black text-3xl md:text-5xl text-white">READY TO <span className="text-[#ff5500]">BATTLE?</span></h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Join 18,000+ players competing on India's most premium esports platform. Your journey to becoming a LORD champion starts now.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="btn-lord"><span className="flex items-center gap-2">Create Free Account <ArrowRight className="w-4 h-4" /></span></button>
              <button className="btn-ghost flex items-center gap-2"><Bell className="w-4 h-4" /> Contact Support</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    { title: 'Tournaments', links: ['Free Fire', 'BGMI', 'Valorant', 'Custom Rooms', 'Match Schedule'] },
    { title: 'Players', links: ['Leaderboard', 'Hall of Fame', 'Team Rankings', 'Create Team', 'Join Team'] },
    { title: 'Company', links: ['About Us', 'News', 'Announcements', 'Partners', 'Contact'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Fair Play Rules', 'Refund Policy', 'FAQ'] },
  ];
  return (
    <footer className="border-t border-[#ff0000]/20 pt-16 pb-8 bg-[#0a0a0a]/80">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid md:grid-cols-6 gap-10">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-white/50 text-sm leading-relaxed max-w-xs">
              LORD ESPORTZ is India's premium esports tournament platform. Built by gamers, for gamers.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Youtube, Instagram, Twitch].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:border-[#ff0000] transition-colors">
                  <Icon className="w-4 h-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display font-bold text-sm text-[#ff5500] uppercase tracking-widest mb-4">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">© 2026 LORD ESPORTZ. All rights reserved.</p>
          <p className="text-xs text-white/40">Designed for champions. Play fair. Play hard.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Loader, Back-to-top, Cursor ---------- */
function Chrome() {
  const [loaded, setLoaded] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };
    const grow = () => cursorRef.current?.classList.add('grow');
    const shrink = () => cursorRef.current?.classList.remove('grow');
    window.addEventListener('mousemove', move);
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });
    return () => {
      window.removeEventListener('mousemove', move);
      document.querySelectorAll('a, button').forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
    };
  }, [loaded]);

  return (
    <>
      <div className={`loader-screen ${loaded ? 'hidden' : ''}`}>
        <div className="loader-ring" />
        <div className="font-display font-black text-2xl tracking-widest"><span className="text-white">LORD</span> <span className="text-[#ff5500]">ESPORTZ</span></div>
      </div>
      <div ref={cursorRef} className="lord-cursor" />
      <button
        className={`back-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ChevronUp className="w-5 h-5 text-white" />
      </button>
    </>
  );
}

/* ---------- App ---------- */
function App() {
  useReveal();
  return (
    <div className="relative min-h-screen">
      <div className="battlefield-bg" />
      <Embers />
      <Chrome />
      <Navbar />
      <main>
        <Hero />
        <Sponsors />
        <Tournaments />
        <PrizePool />
        <TopPlayers />
        <LatestWinners />
        <GalleryPreview />
        <DownloadApp />
        <Testimonials />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
