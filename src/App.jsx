import { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/locomotive-scroll.css";
import ParticleRays from "./components/ParticleRays";
import LaserFlow from "./components/LaserFlow";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Code2,
  FileCode2,
  GraduationCap,
  Menu,
  MessageCircle,
  Package,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

/* ============================================================
   KONFIGURASI: data resmi NexaRenew Technologies
   ============================================================ */
const CONFIG = {
  whatsapp: "6281337518198",
  whatsappDisplay: "0813-3751-8198",
  instagram: "https://www.instagram.com/nexarenew.tech",
  youtube: "https://www.youtube.com/results?search_query=Zaxkyy",
  tokopedia: "https://www.tokopedia.com/search?q=Nexarenew%20Tech",
};

const wa = (pesan) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(pesan)}`;

const EASE = [0.22, 1, 0.36, 1];

const NAV = [
  ["Layanan", "#layanan"],
  ["Alur", "#alur"],
  ["Portofolio", "#portofolio"],
  ["Harga", "#harga"],
  ["FAQ", "#faq"],
];

const MARQUEE_ITEMS = [
  "Website Personal & Portofolio",
  "CV Online & Bio Link",
  "Sistem Skripsi & PA",
  "SPK & AIoT",
  "UMKM & Landing Page",
  "Company Profile Bisnis",
  "Custom Web & E-Commerce",
  "Hosting & Domain .my.id/.com",
  "Cloud & VPS",
  "Source Code Siap Jalan",
];

const SERVICES = [
  {
    icon: User,
    title: "Website Personal & Portofolio",
    desc: "Tampilan elegan, responsif di HP & desktop, cepat, dan siap dikembangkan.",
    tags: ["Portofolio", "CV Online", "Bio Link", "Landing Page"],
  },
  {
    icon: GraduationCap,
    title: "Sistem Skripsi, PA & AIoT",
    desc: "Kode bersih siap sidang, lengkap dengan gratis sesi penjelasan alur kode.",
    tags: ["Web Fullstack", "Sistem Informasi", "SPK", "AIoT"],
  },
  {
    icon: Building2,
    title: "Website Bisnis & Custom App",
    desc: "Solusi online profesional termasuk domain .com, hosting 1 tahun & SSL.",
    tags: ["UMKM & Landing Page", "Company Profile", "E-Commerce", "Dashboard Admin"],
  },
  {
    icon: Package,
    title: "Produk Digital & Source Code",
    desc: "Template dan source code siap pakai tersedia di Tokopedia: Nexarenew Tech.",
    tags: ["Siap Jalan", "Template Web", "Panduan Instalasi"],
    link: { label: "Buka Tokopedia", href: CONFIG.tokopedia },
  },
];

const STEPS = [
  { icon: MessageCircle, title: "Konsultasi", desc: "Diskusikan kebutuhan, target, dan tenggat secara gratis." },
  { icon: FileCode2, title: "Proposal", desc: "Rincian fitur, biaya, jadwal, dan rancangan disepakati di awal." },
  { icon: Code2, title: "Pengembangan", desc: "Update progres berkala lewat demo agar revisi lebih cepat." },
  { icon: ShieldCheck, title: "Serah Terima", desc: "Source code, dokumentasi, panduan, dan garansi bug." },
];

const PROJECTS = [
  {
    title: "Orion AI",
    cat: "AI & AIoT",
    image: "/projects/orion-ai.jpg",
    desc: "Platform asisten AI untuk merancang aplikasi web di sandbox, dokumen Office, dan API Gateway.",
    tags: ["AI Agent", "Next.js", "API Gateway"],
  },
  {
    title: "SMAN 1 Pamekasan",
    cat: "Website",
    image: "/projects/sman1-pamekasan.jpg",
    desc: "Website resmi sekolah modern dengan Virtual Tour 360°, berita prestasi, dan Portal Admin.",
    tags: ["Company Profile", "Virtual Tour", "CMS"],
  },
  {
    title: "Aquaculture AIoT",
    cat: "AI & AIoT",
    image: "/projects/aquaculture-aiot.jpg",
    desc: "Sistem monitoring tambak udang berbasis IoT & AI secara real-time dengan peringatan dini.",
    tags: ["IoT", "AI Analytics", "Real-Time"],
  },
  {
    title: "SmartLeaf AI",
    cat: "AI & AIoT",
    image: "/projects/smartleaf-ai.jpg",
    desc: "Klasifikasi mutu daun tembakau berbasis AI presisi lengkap dengan aplikasi Android.",
    tags: ["Computer Vision", "Android", "PKM-KC"],
  },
  {
    title: "DORA. AI",
    cat: "AI & AIoT",
    image: "/projects/dora-wa.jpg",
    desc: "Agen WhatsApp Bisnis cerdas & otomatis self-hosted dengan dashboard admin modern.",
    tags: ["WhatsApp AI", "Automation", "Dashboard"],
  },
  {
    title: "Technotainment 2026",
    cat: "Website",
    image: "/projects/technotainment.jpg",
    desc: "Website event kompetisi teknologi & hiburan lengkap dengan registrasi dan pengumuman.",
    tags: ["Event Web", "React", "Registrasi"],
  },
  {
    title: "OmniSight BI",
    cat: "AI & AIoT",
    image: "/projects/omnisight-bi.jpg",
    desc: "Platform Business Intelligence berbasis AI untuk prakiraan penjualan dan deteksi anomali.",
    tags: ["AI BI", "Analytics", "Dashboard"],
  },
  {
    title: "Portal Real Estate",
    cat: "Website",
    image: "/projects/real-estate.jpg",
    desc: "Website pencarian & listing properti dengan filter tipe, status, lokasi, dan agen.",
    tags: ["Portal Properti", "Fullstack", "MySQL"],
  },
  {
    title: "Online Car Rental",
    cat: "Website",
    image: "/projects/car-rental.jpg",
    desc: "Website sewa mobil online dengan katalog armada, pencarian cepat, dan pemesanan.",
    tags: ["Booking Web", "Catalog", "Fullstack"],
  },
  {
    title: "WashApp Laundry",
    cat: "Sistem & App",
    image: "/projects/washapp-laundry.jpg",
    desc: "Sistem manajemen laundry untuk pencatatan transaksi, status cucian, dan laporan.",
    tags: ["Web App", "POS Laundry", "MySQL"],
  },
  {
    title: "Aplikasi Pembayaran SPP",
    cat: "Sistem & App",
    image: "/projects/pembayaran-spp.jpg",
    desc: "Sistem pembayaran SPP sekolah multi-role Admin & User untuk pencatatan transparan.",
    tags: ["Sistem Sekolah", "Multi-Role", "Web App"],
  },
  {
    title: "Aplikasi Inventaris",
    cat: "Sistem & App",
    image: "/projects/aplikasi-inventaris.jpg",
    desc: "Sistem manajemen daftar inventaris, peminjaman, pengembalian barang, dan rekap laporan.",
    tags: ["Inventaris", "CRUD", "Dashboard"],
  },
];

const FILTERS = ["Semua", "AI & AIoT", "Website", "Sistem & App"];

const PLANS = [
  {
    name: "Individu",
    desc: "Portofolio, CV Online, Bio Link & Landing Page Personal.",
    startPrice: "Rp 300rb",
    rows: [
      ["Lokal (Tanpa Hosting)", "Rp 300rb"],
      ["Online + Hosting & Domain", "Rp 750rb"],
    ],
    note: "Desain responsif, panduan instalasi & garansi bug.",
  },
  {
    name: "Mahasiswa & PA",
    desc: "Web Fullstack, Sistem Informasi, SPK & AIoT siap sidang.",
    startPrice: "Rp 650rb",
    rows: [
      ["Lokal (Source Code + DB)", "Rp 650rb"],
      ["Online + Hosting & Domain", "Rp 1,1 Jt"],
    ],
    note: "Gratis penjelasan alur kode & revisi sebelum demo.",
  },
  {
    name: "Bisnis & UMKM",
    desc: "Include domain .com, hosting 1 tahun, SSL & standar berlisensi.",
    startPrice: "Rp 1,5 Jt",
    featured: true,
    rows: [
      ["UMKM & Landing Page", "Rp 1,5 Jt"],
      ["Company Profile Bisnis", "Rp 2,8 Jt"],
      ["Custom Web / E-Commerce", "Rp 5,5 Jt"],
    ],
    note: "Opsi shared hosting, email bisnis, hingga Cloud/VPS.",
  },
];

const FAQS = [
  ["Berapa lama pengerjaan proyek?", "Tergantung ruang lingkup. Landing page umumnya lebih singkat dibanding aplikasi custom. Jadwal pasti selalu dicantumkan di proposal sebelum dimulai."],
  ["Apakah harga sudah final?", "Harga yang tertera adalah harga mulai dari. Biaya final mengikuti fitur yang disepakati dan transparan di awal."],
  ["Bagaimana sistem pembayarannya?", "Pembayaran bertahap (uang muka dan pelunasan) sesuai kesepakatan di proposal."],
  ["Apakah saya mendapat source code?", "Ya. Untuk proyek custom, source code dan dokumentasi diserahkan penuh sesuai kesepakatan."],
  ["Bagaimana batasan asistensi skripsi/PA?", "Kami mendampingi teknis pembuatan sistem dan menjelaskan alur kodenya. Pastikan bentuk bantuan sesuai aturan kampus Anda."],
];

/* ---------- Komponen reusable ---------- */
function Logo({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="470 355 608 682" className={className} role="img" aria-label="Logo NexaRenew">
      <path fill="#3A7D4E" d="M481 365 L940 692 Q905 722 870 699 L527 453 V820 L481 922 Z" />
      <path fill="#3A7D4E" d="M1067 1027 L608 705 Q643 674 678 697 L1020 938 L1022 580 L1067 477 Z" />
      <path fill="#7D8E9F" d="M1067 365 V410 L940 692 L905 668 L991 473 L834 581 L800 556 Z" />
      <path fill="#7D8E9F" d="M481 1027 V982 L608 705 L643 730 L560 918 L712 811 L749 837 Z" />
    </svg>
  );
}

const btnPrimary =
  "group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2F663F] px-6 py-2.5 text-sm font-semibold text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#3A7D4E] hover:shadow-[0_8px_28px_-6px_rgba(58,125,78,0.55)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3A2]";

const btnGhost =
  "nx-glass-sm inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-[background-color,border-color,transform] duration-200 hover:border-white/30 hover:bg-white/[0.1] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3A2]";

function Ext({ href, className, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

function Reveal({ children, delay = 0, y = 22, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SpotlightCard({ children, className = "", delay = 0, featured = false }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      transition={{
        opacity: { duration: 0.6, delay, ease: EASE },
        y: { duration: 0.35, ease: EASE },
      }}
      className={`nx-spotlight rounded-2xl border bg-[#111614]/95 transition-[border-color,box-shadow] duration-300 ${
        featured
          ? "border-[#3A7D4E]/70 shadow-[0_18px_50px_-20px_rgba(58,125,78,0.45)] hover:border-[#8FD3A2]/70"
          : "border-white/[0.08] hover:border-[#3A7D4E]/60"
      } ${className}`}
    >
      {children}
    </motion.article>
  );
}

function Heading({ eyebrow, title, desc }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-xl text-center">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8FD3A2]">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-pretty text-sm text-[#94A3B8] sm:text-base">{desc}</p>}
    </Reveal>
  );
}

/* ---------- Halaman utama ---------- */
export default function NexaRenewLanding() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [preview, setPreview] = useState(null);
  const [faq, setFaq] = useState(0);
  const locoRef = useRef(null);
  const ctaCardRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 28;
    setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    if (latest < 240) setActiveNav((prev) => (prev === "" ? prev : ""));
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const locomotive = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.12,
        smoothWheel: !prefersReduced,
        wheelMultiplier: 1.0,
        syncTouch: false,
      },
    });
    locoRef.current = locomotive;

    const sectionIds = NAV.map(([, href]) => href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      locomotive.destroy();
      locoRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!preview) {
      locoRef.current?.start();
      return;
    }
    locoRef.current?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      locoRef.current?.start();
    };
  }, [preview]);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    setOpen(false);
    if (locoRef.current) {
      locoRef.current.scrollTo(href, { offset: href === "#top" ? 0 : -96 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const shown = PROJECTS.filter((p) => filter === "Semua" || p.cat === filter);
  const consult = wa("Halo NexaRenew, saya ingin konsultasi gratis.");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#0A0D0C] text-[#F8FAFC]">
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#2F663F] via-[#8FD3A2] to-[#3A7D4E]"
          aria-hidden="true"
        />

        {/* Modern Floating Pill Navbar — explicit .nx-glass so blur persists in Safari & prod build */}
        <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto w-full max-w-3xl"
          >
            <nav
              aria-label="Navigasi utama"
              className={`nx-glass pointer-events-auto flex w-full items-center justify-between rounded-full border p-1.5 pl-4 transition-[background-color,border-color,box-shadow] duration-300 ${
                scrolled
                  ? "border-white/15 bg-[#101513]/80 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)]"
                  : "border-white/12 bg-[#101513]/55 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.55)]"
              }`}
            >
              <a
                href="#top"
                onClick={(e) => handleAnchor(e, "#top")}
                className="group flex items-center gap-2 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FD3A2]"
              >
                <motion.span whileHover={{ rotate: 8, scale: 1.08 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
                  <Logo className="h-7 w-7" />
                </motion.span>
                <span className="text-sm font-bold tracking-tight">NexaRenew</span>
              </a>

              <div className="hidden items-center gap-0.5 md:flex">
                {NAV.map(([label, href]) => {
                  const isActive = activeNav === href;
                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={(e) => handleAnchor(e, href)}
                      className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                        isActive ? "text-white" : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white/[0.1] ring-1 ring-white/10"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </a>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <Ext href={consult} className={`${btnPrimary} hidden !min-h-[38px] !px-4 !py-1.5 !text-xs md:inline-flex`}>
                  Konsultasi
                </Ext>

                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white md:hidden"
                  onClick={() => setOpen((v) => !v)}
                  aria-label="Toggle menu"
                  aria-expanded={open}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </nav>
          </motion.div>

          {/* Floating Mobile Pill Dropdown */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="mx-auto mt-2.5 w-full max-w-3xl md:hidden"
              >
                <div className="nx-glass pointer-events-auto overflow-hidden rounded-3xl border border-white/15 bg-[#101513]/85 p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)]">
                  <div className="flex flex-col gap-1">
                    {NAV.map(([label, href]) => (
                      <a
                        key={href}
                        href={href}
                        onClick={(e) => handleAnchor(e, href)}
                        className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                          activeNav === href
                            ? "bg-white/10 text-white"
                            : "text-[#CBD5E1] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {label}
                      </a>
                    ))}
                    <Ext href={consult} className={`${btnPrimary} mt-2`}>
                      Konsultasi Gratis
                    </Ext>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* Hero — Simple, airy, animated with emerald ParticleRays */}
          <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28 sm:pt-36">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.12) 94%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.12) 94%, transparent 100%)",
              }}
              aria-hidden="true"
            >
              <ParticleRays
                color="#3A9D5D"
                particleColor="#8FD3A2"
                intensity={0.95}
                angle={0}
                spread={1.08}
                length={1.05}
                rayCount={12}
                particleCount={9500}
                sparkle={1}
                rippleStrength={1}
                intro={true}
              />
            </div>

            <div className="relative mx-auto max-w-3xl px-5 text-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="nx-glass-sm mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#3A7D4E]/45 bg-[#131816]/65 px-4 py-1.5 text-xs font-medium text-[#8FD3A2]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8FD3A2] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8FD3A2]" />
                </span>
                Promo Launching · Konsultasi Awal Gratis
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl"
              >
                Ide Anda, kami bangun jadi{" "}
                <span className="nx-shimmer">teknologi yang bekerja.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
                className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#94A3B8] sm:text-lg"
              >
                Website, aplikasi, sistem AI, hingga asistensi proyek akhir untuk UMKM, bisnis, dan mahasiswa dengan proses yang transparan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
                className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                <Ext href={wa("Halo NexaRenew, saya ingin memulai proyek.")} className={btnPrimary}>
                  Mulai Proyek
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Ext>
                <a
                  href="#portofolio"
                  onClick={(e) => handleAnchor(e, "#portofolio")}
                  className={btnGhost}
                >
                  Lihat Portofolio
                </a>
              </motion.div>
            </div>

            {/* Smooth infinite capability marquee */}
            <motion.div
              data-scroll
              data-scroll-speed="0.06"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="nx-marquee relative mx-auto mt-20 w-full max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
            >
              <div className="nx-marquee-track gap-3">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                  <span
                    key={`${item}-${i}`}
                    className="whitespace-nowrap rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-1.5 text-xs text-[#94A3B8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Layanan — Clean 2x2 Spotlight Grid */}
          <section id="layanan" className="mx-auto max-w-5xl px-5 py-24">
            <Heading eyebrow="Layanan" title="Satu mitra untuk kebutuhan digital Anda" />
            <div className="grid gap-5 sm:grid-cols-2">
              {SERVICES.map(({ icon: Icon, title, desc, tags, link }, i) => (
                <SpotlightCard key={title} delay={i * 0.07} className="group flex flex-col p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F663F]/20 text-[#8FD3A2] transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:bg-[#2F663F] group-hover:text-white">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] text-[#CBD5E1]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {link && (
                    <Ext
                      href={link.href}
                      className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#8FD3A2] transition-colors hover:text-white"
                    >
                      {link.label} <ArrowUpRight size={14} />
                    </Ext>
                  )}
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Alur Kerja — Minimalist animated timeline */}
          <section id="alur" className="mx-auto max-w-5xl px-5 py-24">
            <Heading eyebrow="Alur Kerja" title="Transparan dari awal sampai selesai" />
            <div className="relative">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px origin-left bg-gradient-to-r from-[#2F663F]/20 via-[#8FD3A2]/50 to-[#2F663F]/20 lg:block"
                aria-hidden="true"
              />
              <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map(({ icon: Icon, title, desc }, i) => (
                  <motion.li
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
                    className="relative"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3A7D4E]/40 bg-[#111614] text-[#8FD3A2]">
                        <Icon size={20} />
                      </div>
                      <span className="tabular-nums text-xs font-semibold tracking-widest text-[#7D8E9F]">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold">{title}</h3>
                    <p className="mt-1.5 text-pretty text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </section>

          {/* Portofolio — Real project screenshots + Lightbox */}
          <section id="portofolio" className="mx-auto max-w-5xl px-5 py-24">
            <Heading
              eyebrow="Portofolio"
              title="Karya & proyek yang telah kami bangun"
              desc="Beberapa website, sistem informasi, dan platform AI/AIoT dari portofolio kami. Klik kartu untuk melihat pratinjau penuh."
            />

            <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={`relative min-h-[40px] rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3A2] ${
                      active ? "text-white" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilter"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#2F663F]"
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </button>
                );
              })}
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {shown.map((project) => {
                  const { title, cat, image, desc, tags } = project;
                  return (
                    <motion.article
                      key={title}
                      initial={{ opacity: 0, scale: 0.96, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      onClick={() => setPreview(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPreview(project);
                        }
                      }}
                      aria-label={`Lihat pratinjau ${title}`}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111614]/95 transition-[border-color,box-shadow] duration-300 hover:border-[#3A7D4E]/70 hover:shadow-[0_16px_40px_-20px_rgba(58,125,78,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3A2]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D110F]">
                        <img
                          src={image}
                          alt={`Tampilan proyek ${title}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top outline-1 -outline-offset-1 outline-white/10 transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111614]/80 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#0A0D0C]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#E2E8F0]">
                          {cat}
                        </span>
                        <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0A0D0C]/85 text-[#E2E8F0] opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-bold tracking-tight">{title}</h3>
                        <p className="mt-1.5 text-pretty text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                          {desc}
                        </p>
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                          {tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#A9BCCF]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </section>

          {/* Harga — Clean, minimal professional layout */}
          <section id="harga" className="mx-auto max-w-5xl px-5 py-24">
            <Heading
              eyebrow="Daftar Harga"
              title="Harga transparan sesuai kebutuhan"
              desc="Tersedia opsi Lokal maupun Terima Beres Online."
            />
            <div className="grid gap-6 lg:grid-cols-3">
              {PLANS.map(({ name, desc, startPrice, rows, note, featured }, i) => (
                <SpotlightCard key={name} delay={i * 0.08} featured={featured} className="flex flex-col p-8">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-white">{name}</h3>
                    {featured && (
                      <span className="rounded-full bg-[#2F663F]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#8FD3A2]">
                        Populer
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-pretty text-sm text-[#94A3B8]">{desc}</p>

                  <div className="mt-7">
                    <span className="text-xs text-[#7D8E9F]">Mulai dari</span>
                    <p className="mt-0.5 tabular-nums text-4xl font-bold tracking-tight text-white">
                      {startPrice}
                    </p>
                  </div>

                  <dl className="my-7 divide-y divide-white/[0.07] border-y border-white/[0.07] text-sm">
                    {rows.map(([label, price]) => (
                      <div key={label} className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-[#CBD5E1]">{label}</dt>
                        <dd className="shrink-0 tabular-nums font-semibold text-[#8FD3A2]">{price}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mb-8 flex items-start gap-2 text-pretty text-xs leading-relaxed text-[#94A3B8]">
                    <Check size={14} className="mt-0.5 shrink-0 text-[#8FD3A2]" />
                    <span>{note}</span>
                  </p>

                  <Ext
                    href={wa(`Halo NexaRenew, saya tertarik dengan Paket ${name}.`)}
                    className={`${featured ? btnPrimary : btnGhost} mt-auto w-full`}
                  >
                    Konsultasi Paket
                  </Ext>
                </SpotlightCard>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-8 text-center">
              <p className="text-xs text-[#7D8E9F]">
                Opsi hosting fleksibel: Shared Hosting (.my.id/.com) hingga Cloud/VPS sesuai skala proyek.
              </p>
            </Reveal>
          </section>

          {/* FAQ — Smooth Framer Motion accordion */}
          <section id="faq" className="relative z-10 mx-auto max-w-2xl px-5 py-24">
            <Heading eyebrow="FAQ" title="Pertanyaan umum" />
            <div className="space-y-3">
              {FAQS.map(([q, a], i) => {
                const isOpen = faq === i;
                return (
                  <Reveal key={q} delay={i * 0.04}>
                    <div
                      className={`overflow-hidden rounded-2xl border bg-[#111614]/80 transition-colors duration-200 ${
                        isOpen ? "border-[#3A7D4E]/50" : "border-white/[0.08]"
                      }`}
                    >
                      <button
                        onClick={() => setFaq(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold sm:text-base"
                      >
                        <span>{q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="shrink-0 text-[#8FD3A2]"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-pretty text-sm leading-relaxed text-[#94A3B8]">
                              {a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* CTA — Curved Emerald LaserFlow from high top-right to center */}
          <section className="relative -mt-28 overflow-hidden pb-24 pt-72 sm:-mt-36 sm:pt-88">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0.3) 17%, rgba(0,0,0,0.75) 26%, #000 35%, #000 84%, rgba(0,0,0,0.35) 94%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0.3) 17%, rgba(0,0,0,0.75) 26%, #000 35%, #000 84%, rgba(0,0,0,0.35) 94%, transparent 100%)",
              }}
              aria-hidden="true"
            >
              <LaserFlow
                surfaceRef={ctaCardRef}
                beamPosition={0.5}
                curved={true}
                color="#22c55e"
                intensity={1.65}
                beamWidth={1.45}
                flare={1.45}
                spread={1.65}
                spill={1.05}
                fog={0.22}
                dust={1.45}
                dpr={1.5}
                intro={true}
              />
            </div>

            <div className="relative z-10 mx-auto max-w-4xl px-5">
              <div
                ref={ctaCardRef}
                className="relative overflow-hidden rounded-3xl border border-[#3A7D4E]/45 bg-[#0C100E] px-6 py-16 text-center shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]"
              >
                <div className="nx-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative mx-auto max-w-lg">
                  <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                    Siap mewujudkan proyek Anda?
                  </h2>
                  <p className="mt-3 text-pretty text-sm text-[#CBD5E1] sm:text-base">
                    Ceritakan idenya, kami bantu susun langkah pertamanya. Konsultasi awal gratis.
                  </p>
                  <Ext href={consult} className={`${btnPrimary} mt-8`}>
                    <MessageCircle size={17} /> Konsultasi WA · {CONFIG.whatsappDisplay}
                  </Ext>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer — Minimalist multi-column + giant brand watermark */}
        <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#0B0F0D]">
          <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 sm:pt-24">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
              {/* Brand */}
              <div className="lg:col-span-2">
                <a
                  href="#top"
                  onClick={(e) => handleAnchor(e, "#top")}
                  className="inline-flex items-center gap-2.5"
                >
                  <Logo className="h-6 w-6" />
                  <span className="text-sm font-bold tracking-tight text-white">
                    NexaRenew{" "}
                    <span className="font-normal text-[#7D8E9F]">Technologies</span>
                  </span>
                </a>
                <p className="mt-3 text-xs text-[#64748B]">Probolinggo, Jawa Timur · Indonesia</p>
              </div>

              {/* Column 1: Layanan */}
              <div>
                <h3 className="mb-4 text-xs font-semibold text-white">Layanan</h3>
                <ul className="space-y-3 text-xs text-[#7D8E9F]">
                  {[
                    ["Website Personal", "#layanan"],
                    ["Sistem Skripsi & PA", "#layanan"],
                    ["Website Bisnis", "#layanan"],
                    ["Custom App & AIoT", "#layanan"],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={(e) => handleAnchor(e, href)}
                        className="transition-colors hover:text-white"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Ext href={CONFIG.tokopedia} className="transition-colors hover:text-white">
                      Source Code
                    </Ext>
                  </li>
                </ul>
              </div>

              {/* Column 2: Navigasi */}
              <div>
                <h3 className="mb-4 text-xs font-semibold text-white">Navigasi</h3>
                <ul className="space-y-3 text-xs text-[#7D8E9F]">
                  {NAV.map(([label, href]) => (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={(e) => handleAnchor(e, href)}
                        className="transition-colors hover:text-white"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Paket */}
              <div>
                <h3 className="mb-4 text-xs font-semibold text-white">Paket</h3>
                <ul className="space-y-3 text-xs text-[#7D8E9F]">
                  {[
                    ["Individu · Rp 300rb", "#harga"],
                    ["Mahasiswa · Rp 650rb", "#harga"],
                    ["Bisnis · Rp 1,5 Jt", "#harga"],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={(e) => handleAnchor(e, href)}
                        className="transition-colors hover:text-white"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Ext href={consult} className="transition-colors hover:text-[#8FD3A2]">
                      Konsultasi Gratis
                    </Ext>
                  </li>
                </ul>
              </div>

              {/* Column 4: Terhubung */}
              <div>
                <h3 className="mb-4 text-xs font-semibold text-white">Terhubung</h3>
                <ul className="space-y-3 text-xs text-[#7D8E9F]">
                  {[
                    ["Instagram", CONFIG.instagram],
                    ["YouTube", CONFIG.youtube],
                    ["Tokopedia", CONFIG.tokopedia],
                    [`WA ${CONFIG.whatsappDisplay}`, consult],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <Ext href={href} className="transition-colors hover:text-white">
                        {label}
                      </Ext>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Divider + Copyright */}
            <div className="mt-16 border-t border-white/[0.07] pt-7">
              <p className="text-xs text-[#64748B]">
                Copyright © {new Date().getFullYear()} NexaRenew Technologies. All rights reserved.
              </p>
            </div>

            {/* Giant architectural watermark with fade-to-black gradient */}
            <div
              aria-hidden="true"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.65) 42%, rgba(0,0,0,0.16) 76%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.65) 42%, rgba(0,0,0,0.16) 76%, transparent 100%)",
              }}
              className="pointer-events-none mt-8 flex select-none items-center justify-center gap-3 sm:mt-10 sm:gap-5"
            >
              <Logo className="h-[clamp(3.2rem,11vw,8.5rem)] w-auto shrink-0 opacity-[0.26] grayscale" />
              <span className="text-[clamp(3.2rem,12.5vw,9.8rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-white/[0.12]">
                NexaRenew
              </span>
            </div>
          </div>
        </footer>

        {/* Lightbox Preview Modal */}
        <AnimatePresence>
          {preview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setPreview(null)}
              className="nx-glass-sm fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
              role="dialog"
              aria-modal="true"
              aria-label={`Pratinjau ${preview.title}`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.28, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#101513] shadow-2xl"
              >
                <button
                  onClick={() => setPreview(null)}
                  aria-label="Tutup pratinjau"
                  className="nx-glass-sm absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0D0C]/75 text-white transition-colors hover:bg-white/15"
                >
                  <X size={18} />
                </button>
                <img
                  src={preview.image}
                  alt={preview.title}
                  className="max-h-[72vh] w-full bg-[#0A0D0C] object-contain"
                />
                <div className="flex flex-col gap-3 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8FD3A2]">
                      {preview.cat}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold">{preview.title}</h3>
                    <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">{preview.desc}</p>
                  </div>
                  <Ext
                    href={wa(`Halo NexaRenew, saya tertarik membuat proyek seperti ${preview.title}.`)}
                    className={`${btnPrimary} shrink-0 !text-xs`}
                  >
                    Tanya Proyek Serupa
                  </Ext>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-5 right-5 z-40"
        >
          <Ext
            href={consult}
            aria-label="Chat WhatsApp"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#2F663F] text-white shadow-[0_12px_30px_-6px_rgba(47,102,63,0.75)] transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-[#3A7D4E] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3A2]"
          >
            <MessageCircle size={22} />
          </Ext>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
