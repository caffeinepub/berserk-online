import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  ChevronDown,
  Clock,
  Facebook,
  FileText,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  Star,
  Trophy,
  Video,
  X,
  XCircle,
  Youtube,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSubmitLead } from "./hooks/useSubmitLead";
import { type Lang, translations } from "./translations";

// ── Countdown hook ──────────────────────────────────────────────────────────
const LAUNCH_DATE = new Date("2026-04-06T00:00:00");

const calcCountdown = () => {
  const diff = LAUNCH_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  };
};

function useCountdown() {
  const [time, setTime] = useState(calcCountdown);
  useEffect(() => {
    const id = setInterval(() => setTime(calcCountdown()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

// ── Intersection observer hook ──────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("fade-in-section");
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── CountdownDisplay ────────────────────────────────────────────────────────
function CountdownDisplay({
  t,
  label,
}: {
  t: {
    countdownDays: string;
    countdownHours: string;
    countdownMins: string;
    countdownSecs: string;
  };
  label: string;
}) {
  const { days, hours, mins, secs } = useCountdown();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
        {label}
      </p>
      <div className="flex items-end gap-3 flex-wrap justify-center">
        {[
          { val: days, label: t.countdownDays },
          { val: hours, label: t.countdownHours },
          { val: mins, label: t.countdownMins },
          { val: secs, label: t.countdownSecs },
        ].map((item, idx) => (
          <div key={item.label} className="flex items-end gap-3">
            <div className="flex flex-col items-center">
              <div className="countdown-box">
                <span className="countdown-digit">{pad(item.val)}</span>
              </div>
              <span className="text-[10px] font-bold text-foreground/40 mt-2 uppercase tracking-[0.15em]">
                {item.label}
              </span>
            </div>
            {idx < 3 && (
              <span className="text-3xl font-black text-primary/40 mb-6 leading-none">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── LangSwitcher ────────────────────────────────────────────────────────────
const FLAGS: Record<Lang, string> = { pl: "🇵🇱", ru: "🇷🇺", uk: "🇺🇦", en: "🇬🇧" };
const LANGS: Lang[] = ["pl", "ru", "uk", "en"];

function LangSwitcher({
  lang,
  onChangeLang,
}: { lang: Lang; onChangeLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" data-ocid="header.language.select">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 hover:border-white/30 text-sm font-medium transition-all bg-white/5 hover:bg-white/10"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{FLAGS[lang]}</span>
        <span className="uppercase text-xs font-bold tracking-wide">
          {lang}
        </span>
        <ChevronDown className="w-3 h-3 opacity-60" />
      </button>
      {open && (
        <div className="absolute right-0 mt-1.5 w-28 rounded-lg border border-white/15 bg-card shadow-xl z-50 overflow-hidden">
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                onChangeLang(l);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 transition-colors ${
                l === lang ? "bg-primary/20 text-primary" : ""
              }`}
            >
              <span>{FLAGS[l]}</span>
              <span className="uppercase font-bold tracking-wide text-xs">
                {l}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── LegalModal ──────────────────────────────────────────────────────────────
function LegalModal({
  open,
  onClose,
  title,
  text,
  ocid,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  text: string;
  ocid: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-2xl max-h-[80vh] overflow-y-auto border-white/15"
        data-ocid={ocid}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
          {text}
        </div>
        <div className="mt-6 flex justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="legal.modal.close_button"
          >
            Zamknij / Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── SectionHeading ───────────────────────────────────────────────────────────
function SectionHeading({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="font-display text-4xl md:text-5xl font-bold">
        {children}
      </h2>
      <span className="section-accent-bar" />
    </div>
  );
}

// ── StarRating ──────────────────────────────────────────────────────────────
function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static decorative star rating
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem("berserk_lang") as Lang) || "pl";
  });
  const t = translations[lang];

  const { submit: submitLead, status: formState } = useSubmitLead();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTariff, setSelectedTariff] = useState<"Standard" | "VIP">(
    "Standard",
  );
  const [showMobileCta, setShowMobileCta] = useState(true);
  const [legalModal, setLegalModal] = useState<
    "privacy" | "terms" | "weapons" | null
  >(null);

  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [rodo, setRodo] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleChangeLang = useCallback((l: Lang) => {
    setLang(l);
    localStorage.setItem("berserk_lang", l);
  }, []);

  // Scroll to section
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  // Hide mobile CTA when form is in view
  useEffect(() => {
    const formEl = document.getElementById("contact");
    if (!formEl) return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowMobileCta(!entry.isIntersecting),
      { threshold: 0.3 },
    );
    obs.observe(formEl);
    return () => obs.disconnect();
  }, []);

  // Set tariff from pricing section clicks
  const handlePricingCta = (tariff: "Standard" | "VIP") => {
    setSelectedTariff(tariff);
    scrollTo("contact");
  };

  // Form validation
  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Required";
    if (!phone.trim()) errs.phone = "Required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email))
      errs.email = "Valid email required";
    if (!rodo) errs.rodo = "Required";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await submitLead(name, phone, email, selectedTariff, lang);
    if (formState !== "error") {
      setName("");
      setPhone("");
      setEmail("");
      setRodo(false);
      setMarketing(false);
    }
  };

  // Section refs for fade-in
  const heroRef = useFadeIn() as React.RefObject<HTMLElement>;
  const problemsRef = useFadeIn() as React.RefObject<HTMLElement>;
  const programRef = useFadeIn() as React.RefObject<HTMLElement>;
  const instructorsRef = useFadeIn() as React.RefObject<HTMLElement>;
  const testimonialsRef = useFadeIn() as React.RefObject<HTMLElement>;
  const pricingRef = useFadeIn() as React.RefObject<HTMLElement>;
  const formRef = useFadeIn() as React.RefObject<HTMLElement>;
  const faqRef = useFadeIn() as React.RefObject<HTMLElement>;

  const navLinks = [
    { id: "program", label: t.nav.program, ocid: "nav.program.link" },
    {
      id: "instructors",
      label: t.nav.instructors,
      ocid: "nav.instructors.link",
    },
    { id: "reviews", label: t.nav.reviews, ocid: "nav.reviews.link" },
    { id: "pricing", label: t.nav.pricing, ocid: "nav.pricing.link" },
    { id: "faq", label: t.nav.faq, ocid: "nav.faq.link" },
    { id: "contact", label: t.nav.contact, ocid: "nav.contact.link" },
  ];

  const instructors = [
    { name: "Marek Kowalski", initials: "MK" },
    { name: "Anna Nowak", initials: "AN" },
    { name: "Piotr Wiśniewski", initials: "PW" },
  ];

  const reviews = [
    {
      name: "Tomasz K.",
      text: "Zdałem egzamin za pierwszym razem! Materiał jest świetnie ułożony, każdy moduł logicznie wynika z poprzedniego.",
      lang: "PL",
    },
    {
      name: "Олег М.",
      text: "Отличная подготовка к экзамену PZSS. Всё понятно, структурировано, видео качественные.",
      lang: "RU",
    },
    {
      name: "Natalia W.",
      text: "Jako osoba zaczynająca od zera — kurs był idealny. Nie czułam się zagubiona ani przez chwilę.",
      lang: "PL",
    },
    {
      name: "Dmytro S.",
      text: "Підготовка до іспиту пройшла без стресу. Модуль 7 особливо корисний.",
      lang: "UK",
    },
  ];

  const standardFeatures =
    lang === "pl"
      ? [
          "7 modułów wideo",
          "Materiały PDF",
          "Testy",
          "Certyfikat BERSERK Online",
          "Dostęp bezterminowy",
        ]
      : lang === "ru"
        ? [
            "7 видео-модулей",
            "Материалы PDF",
            "Тесты",
            "Сертификат BERSERK Online",
            "Безлимитный доступ",
          ]
        : lang === "uk"
          ? [
              "7 відео-модулів",
              "Матеріали PDF",
              "Тести",
              "Сертифікат BERSERK Online",
              "Безстроковий доступ",
            ]
          : [
              "7 video modules",
              "PDF materials",
              "Tests",
              "BERSERK Online Certificate",
              "Lifetime access",
            ];

  const vipFeatures =
    lang === "pl"
      ? [
          "Wszystko z STANDARD",
          "Trening stacjonarny w BERSERK",
          "Konsultacja personalna",
          "Priorytetowe wsparcie",
        ]
      : lang === "ru"
        ? [
            "Всё из STANDARD",
            "Очная тренировка в BERSERK",
            "Персональная консультация",
            "Приоритетная поддержка",
          ]
        : lang === "uk"
          ? [
              "Все з STANDARD",
              "Очне тренування в BERSERK",
              "Особиста консультація",
              "Пріоритетна підтримка",
            ]
          : [
              "Everything in STANDARD",
              "In-person training at BERSERK",
              "Personal consultation",
              "Priority support",
            ];

  return (
    <div className="min-h-screen bg-background text-foreground dark font-body">
      {/* ── HEADER ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-md bg-card/90">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex-shrink-0 p-0 bg-transparent border-none cursor-pointer"
          >
            <img
              src="/assets/Berserk_logo.png.webp"
              alt="BERSERK Online"
              height="40"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                data-ocid={link.ocid}
                onClick={() => scrollTo(link.id)}
                className="nav-link text-sm text-foreground/70 hover:text-foreground font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LangSwitcher lang={lang} onChangeLang={handleChangeLang} />
            <Button
              size="sm"
              className="hidden sm:flex bg-primary hover:bg-primary/90 text-white font-semibold"
              onClick={() => scrollTo("contact")}
              data-ocid="header.primary_button"
            >
              {t.nav.cta}
            </Button>
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-1.5 hover:bg-white/10 rounded-md"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-card/95 backdrop-blur-md">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  data-ocid={link.ocid}
                  onClick={() => scrollTo(link.id)}
                  className="text-left px-3 py-2.5 rounded-md hover:bg-white/10 text-sm font-medium text-foreground/80"
                >
                  {link.label}
                </button>
              ))}
              <Button
                className="mt-2 bg-primary hover:bg-primary/90 text-white font-semibold"
                onClick={() => scrollTo("contact")}
                data-ocid="header.primary_button"
              >
                {t.nav.cta}
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        id="hero"
        ref={heroRef as React.RefObject<HTMLDivElement>}
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
          }}
        />
        <div className="hero-overlay absolute inset-0" />

        {/* Decorative target rings — right side */}
        <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 pointer-events-none">
          {[480, 380, 280, 180, 90].map((size, idx) => (
            <div
              key={size}
              className="absolute rounded-full border"
              style={{
                width: size,
                height: size,
                right: -size / 2,
                top: "50%",
                transform: "translateY(-50%)",
                borderColor: `oklch(0.62 0.22 37 / ${idx === 4 ? 0.25 : 0.04 + idx * 0.015})`,
              }}
            />
          ))}
        </div>
        {/* Left subtle rings */}
        <div className="absolute left-[-120px] top-1/3 pointer-events-none opacity-[0.03]">
          {[300, 220, 140].map((size) => (
            <div
              key={size}
              className="absolute rounded-full border border-white"
              style={{
                width: size,
                height: size,
                left: -size / 2,
                top: "50%",
                transform: "translateY(-50%)",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          {/* Early Bird */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-black mb-8 badge-pulse shadow-[0_0_20px_rgba(255,69,0,0.25)] tracking-wide">
            <Trophy className="w-4 h-4" />
            {t.hero.earlyBird}
          </div>

          <h1 className="hero-h1 font-display text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 max-w-4xl mx-auto leading-[1.05] tracking-tight">
            {t.hero.h1}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 active:scale-[0.98] text-white font-black text-lg px-10 h-14 rounded-xl shadow-berserk-glow transition-all duration-200 hover:shadow-[0_0_40px_rgba(255,69,0,0.4)]"
              onClick={() => scrollTo("contact")}
              data-ocid="hero.primary_button"
            >
              {t.hero.cta}
            </Button>
            <span className="text-xs text-white/40 font-medium">
              {lang === "pl"
                ? "Bez zobowiązań"
                : lang === "ru"
                  ? "Без обязательств"
                  : lang === "uk"
                    ? "Без зобов'язань"
                    : "No commitment"}
            </span>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm"
              >
                <CheckCircle className="w-4 h-4 text-success" />
                {badge}
              </div>
            ))}
          </div>

          {/* Countdown */}
          <CountdownDisplay t={t.hero} label={t.hero.countdownLabel} />
        </div>
      </section>

      {/* ── PROBLEM → SOLUTION ── */}
      <section
        ref={problemsRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-background"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-16">{t.problems.title}</SectionHeading>

          <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 items-center max-w-5xl mx-auto">
            {/* Pains */}
            <div className="flex flex-col gap-4">
              {[t.problems.pain1, t.problems.pain2, t.problems.pain3].map(
                (pain) => (
                  <div
                    key={pain}
                    className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20"
                  >
                    <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/90 font-medium">{pain}</p>
                  </div>
                ),
              )}
            </div>

            {/* Arrow */}
            <div className="flex justify-center lg:flex-col items-center gap-2">
              <div className="hidden lg:flex flex-col items-center gap-1">
                <ArrowRight className="w-8 h-8 text-primary rotate-0 lg:rotate-0" />
              </div>
              <div className="lg:hidden">
                <ArrowRight className="w-8 h-8 text-primary rotate-90" />
              </div>
            </div>

            {/* Solutions */}
            <div className="flex flex-col gap-4">
              {[t.problems.sol1, t.problems.sol2, t.problems.sol3].map(
                (sol) => (
                  <div
                    key={sol}
                    className="flex items-start gap-3 p-4 rounded-xl bg-success/10 border border-success/20"
                  >
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/90 font-medium">{sol}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── COURSE PROGRAM ── */}
      <section
        id="program"
        ref={programRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-card/30"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-8">{t.program.title}</SectionHeading>

          {/* Stats bar */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-foreground/60">
            {t.program.stats.split("|").map((stat, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static stats list
              <div key={i} className="flex items-center gap-1.5">
                {i === 0 && <BookOpen className="w-4 h-4 text-primary" />}
                {i === 1 && <Video className="w-4 h-4 text-primary" />}
                {i === 2 && <Clock className="w-4 h-4 text-primary" />}
                {i === 3 && <FileText className="w-4 h-4 text-primary" />}
                <span className="font-medium text-foreground/80">
                  {stat.trim()}
                </span>
              </div>
            ))}
          </div>

          {/* Accordion modules */}
          <Accordion
            type="single"
            collapsible
            className="max-w-3xl mx-auto space-y-3"
          >
            {t.program.modules.map((mod, i) => (
              <AccordionItem
                key={mod.title}
                value={`module-${i}`}
                data-ocid={`module.item.${i + 1}`}
                className="module-card border border-white/10 rounded-xl overflow-hidden bg-card px-0"
              >
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-white/5 [&[data-state=open]]:text-primary font-semibold text-left">
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>{mod.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4">
                  <ul className="space-y-2 mb-3">
                    {mod.lessons.map((lesson) => (
                      <li
                        key={lesson}
                        className="flex items-center gap-2 text-sm text-foreground/75"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10 text-xs text-foreground/50">
                    <Video className="w-3.5 h-3.5" />
                    {mod.format}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Completion block */}
          <div className="mt-10 max-w-3xl mx-auto p-6 rounded-xl bg-primary/10 border border-primary/25 text-center">
            <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground/80">
              {t.program.completion}
            </p>
          </div>
        </div>
      </section>

      {/* ── INSTRUCTORS ── */}
      <section
        id="instructors"
        ref={instructorsRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-background"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-16">
            {t.instructors.title}
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {instructors.map((inst, i) => (
              <div
                key={inst.name}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-white/10 hover:border-white/20 transition-colors"
              >
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full mb-4 flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-br from-primary/60 to-primary/20 border-2 border-primary/30">
                  {inst.initials}
                </div>
                <h3 className="font-display font-bold text-lg mb-1">
                  {inst.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-2">
                  {t.instructors.roles[i]}
                </p>
                <p className="text-xs text-foreground/50 mb-3">
                  {t.instructors.exp}
                </p>
                <div className="text-xs text-foreground/60 mb-3">
                  PZSS Instruktor kat. I | IPSC Master
                </div>
                <span className="text-xs text-foreground/30 italic border border-white/10 rounded px-2 py-1">
                  {t.instructors.placeholder}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        id="reviews"
        ref={testimonialsRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-card/30"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-8">
            {t.testimonials.title}
          </SectionHeading>

          {/* Google rating */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <StarRating />
            <span className="font-bold text-lg">5.0</span>
            <span className="text-foreground/50 text-sm">·</span>
            <span className="text-sm text-foreground/60">
              {t.testimonials.ratingLabel}
            </span>
            <span className="text-foreground/30">|</span>
            <span className="text-xs font-bold text-foreground/50 border border-white/20 rounded px-2 py-0.5">
              PZSS
            </span>
            <span className="text-xs font-bold text-foreground/50 border border-white/20 rounded px-2 py-0.5">
              IPSC
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="p-6 rounded-2xl bg-card border border-white/[0.08] hover:border-white/[0.15] transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/50 to-primary/15 flex items-center justify-center text-sm font-black text-white border border-primary/20">
                      {review.name[0]}
                    </div>
                    <div>
                      <span className="font-bold text-sm block">
                        {review.name}
                      </span>
                      <span className="text-[10px] font-bold text-foreground/35 uppercase tracking-wider">
                        {review.lang}
                      </span>
                    </div>
                  </div>
                  <StarRating />
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed italic border-l-2 border-primary/30 pl-3">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section
        id="pricing"
        ref={pricingRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-background"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-16">{t.pricing.title}</SectionHeading>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
            {/* STANDARD */}
            <div className="relative p-7 rounded-2xl bg-card border border-white/10 hover:border-white/20 transition-all">
              <div className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-white/8 text-foreground/60 rounded-full mb-5">
                {t.pricing.standard.badge}
              </div>
              <h3 className="font-display text-2xl font-black mb-3">
                {t.pricing.standard.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-black text-foreground tracking-tight leading-none">
                  299 PLN
                </span>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-sm text-foreground/35 line-through">
                  429 PLN
                </span>
              </div>
              <ul className="space-y-3 mb-7">
                {standardFeatures.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-white/10 hover:bg-white/18 active:scale-[0.98] text-white font-semibold h-12 rounded-xl border border-white/15 hover:border-white/30 transition-all duration-200"
                variant="outline"
                onClick={() => handlePricingCta("Standard")}
                data-ocid="pricing.standard.button"
              >
                {t.pricing.standard.cta}
              </Button>
            </div>

            {/* VIP */}
            <div className="vip-card relative p-7 rounded-2xl border-2 border-primary/60 transition-colors">
              {/* Top badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                <span className="px-5 py-1.5 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-full shadow-[0_4px_20px_rgba(255,69,0,0.5)]">
                  {t.pricing.vip.badge}
                </span>
              </div>
              {/* Subtle shine ray */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-gradient-to-bl from-primary/10 to-transparent pointer-events-none rounded-tr-2xl" />

              <div className="inline-block px-3 py-1 text-xs font-black uppercase tracking-widest bg-primary/25 text-primary rounded-full mb-5 mt-3">
                VIP
              </div>
              <h3 className="font-display text-2xl font-black mb-3">
                {t.pricing.vip.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-black text-primary tracking-tight leading-none">
                  599 PLN
                </span>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-sm text-foreground/35 line-through">
                  849 PLN
                </span>
                <span className="text-xs font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full">
                  Early Bird
                </span>
              </div>
              <ul className="space-y-3 mb-7">
                {vipFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm font-medium"
                  >
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] text-white font-black text-base h-12 rounded-xl shadow-[0_4px_24px_rgba(255,69,0,0.35)] hover:shadow-[0_4px_32px_rgba(255,69,0,0.5)] transition-all duration-200"
                onClick={() => handlePricingCta("VIP")}
                data-ocid="pricing.vip.button"
              >
                {t.pricing.vip.cta}
              </Button>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex justify-center mb-8">
            <CountdownDisplay t={t.hero} label={t.pricing.earlyBirdLabel} />
          </div>

          {/* Guarantee */}
          <div className="max-w-2xl mx-auto text-center p-4 rounded-xl bg-success/10 border border-success/20">
            <Shield className="w-6 h-6 text-success mx-auto mb-2" />
            <p className="text-sm text-foreground/80">{t.pricing.guarantee}</p>
          </div>
        </div>
      </section>

      {/* ── ENROLLMENT FORM ── */}
      <section
        id="contact"
        ref={formRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-card/30"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <SectionHeading className="mb-10">{t.form.title}</SectionHeading>

            {formState === "success" ? (
              <div
                data-ocid="form.success_state"
                className="text-center p-8 rounded-2xl bg-success/15 border border-success/30"
              >
                <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
                <p className="text-lg font-semibold text-success">
                  {t.form.successMessage}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 p-8 rounded-2xl bg-card border border-white/15"
              >
                {/* Name */}
                <div>
                  <Label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    {t.form.namePlaceholder} *
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="bg-background/50 border-white/20 focus:border-primary"
                    required
                    data-ocid="form.name.input"
                    aria-invalid={!!formErrors.name}
                  />
                  {formErrors.name && (
                    <p className="text-xs text-destructive mt-1">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <Label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    {lang === "pl"
                      ? "Telefon"
                      : lang === "ru"
                        ? "Телефон"
                        : lang === "uk"
                          ? "Телефон"
                          : "Phone"}{" "}
                    *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.form.phonePlaceholder}
                    className="bg-background/50 border-white/20 focus:border-primary"
                    required
                    data-ocid="form.phone.input"
                    aria-invalid={!!formErrors.phone}
                    autoComplete="tel"
                  />
                  {formErrors.phone && (
                    <p className="text-xs text-destructive mt-1">
                      {formErrors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <Label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.form.emailPlaceholder}
                    className="bg-background/50 border-white/20 focus:border-primary"
                    required
                    data-ocid="form.email.input"
                    aria-invalid={!!formErrors.email}
                    autoComplete="email"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-destructive mt-1">
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Tariff */}
                <div data-ocid="form.tariff.radio">
                  <Label className="mb-2 block text-sm font-medium">
                    {t.form.tariffLabel} *
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Standard", "VIP"] as const).map((tariff) => (
                      <label
                        key={tariff}
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedTariff === tariff
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-white/20 hover:border-white/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="tariff"
                          value={tariff}
                          checked={selectedTariff === tariff}
                          onChange={() => setSelectedTariff(tariff)}
                          className="sr-only"
                        />
                        <span className="font-bold text-sm">{tariff}</span>
                        <span className="text-xs opacity-70">
                          {tariff === "Standard" ? "299 PLN" : "599 PLN"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* RODO */}
                <div className="space-y-3">
                  <div
                    className="flex items-start gap-3"
                    data-ocid="form.rodo.checkbox"
                  >
                    <Checkbox
                      id="rodo"
                      checked={rodo}
                      onCheckedChange={(v) => setRodo(!!v)}
                      className="mt-0.5 border-white/30"
                      aria-invalid={!!formErrors.rodo}
                    />
                    <Label
                      htmlFor="rodo"
                      className="text-xs text-foreground/70 leading-relaxed cursor-pointer"
                    >
                      {t.form.rodoLabel} *
                    </Label>
                  </div>
                  {formErrors.rodo && (
                    <p className="text-xs text-destructive">
                      {formErrors.rodo}
                    </p>
                  )}

                  <div
                    className="flex items-start gap-3"
                    data-ocid="form.marketing.checkbox"
                  >
                    <Checkbox
                      id="marketing"
                      checked={marketing}
                      onCheckedChange={(v) => setMarketing(!!v)}
                      className="mt-0.5 border-white/30"
                    />
                    <Label
                      htmlFor="marketing"
                      className="text-xs text-foreground/70 leading-relaxed cursor-pointer"
                    >
                      {t.form.marketingLabel}
                    </Label>
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={formState === "loading"}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-base py-6 shadow-berserk-glow"
                  data-ocid="form.submit_button"
                >
                  {formState === "loading" ? (
                    <>
                      <Loader2
                        className="w-4 h-4 mr-2 animate-spin"
                        data-ocid="form.loading_state"
                      />
                      {t.form.loading}
                    </>
                  ) : (
                    t.form.submitBtn
                  )}
                </Button>

                {formState === "error" && (
                  <p
                    data-ocid="form.error_state"
                    className="text-sm text-destructive text-center p-3 bg-destructive/10 rounded-lg"
                  >
                    {t.form.errorMessage}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        id="faq"
        ref={faqRef as React.RefObject<HTMLDivElement>}
        className="py-20 bg-background"
      >
        <div className="container mx-auto px-4">
          <SectionHeading className="mb-14">{t.faq.title}</SectionHeading>
          <Accordion
            type="single"
            collapsible
            className="max-w-2xl mx-auto space-y-3"
          >
            {t.faq.items.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`faq-${i}`}
                data-ocid={`faq.item.${i + 1}`}
                className="border border-white/10 rounded-xl overflow-hidden bg-card px-0"
              >
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-white/5 font-semibold text-left text-sm">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4 text-sm text-foreground/70 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-14 bg-card border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <img
                src="/assets/Berserk_logo.png.webp"
                alt="BERSERK Online"
                height="36"
                className="h-9 w-auto object-contain mb-4"
              />
              <p className="text-sm text-foreground/50 leading-relaxed max-w-xs">
                {lang === "pl"
                  ? "Platforma edukacyjna online dla sportowców strzelectwa sportowego."
                  : lang === "ru"
                    ? "Онлайн-образовательная платформа для стрелков-спортсменов."
                    : lang === "uk"
                      ? "Онлайн-освітня платформа для стрілків-спортсменів."
                      : "Online education platform for shooting sports athletes."}
              </p>
              {/* Socials */}
              <div className="flex gap-3 mt-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground/50 mb-4">
                {t.nav.contact}
              </h4>
              <div className="space-y-3 text-sm text-foreground/70">
                <a
                  href="mailto:kontakt@berserkonline.pl"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  kontakt@berserkonline.pl
                </a>
                <a
                  href="tel:+48572366270"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  +48 572 366 270
                </a>
                <a
                  href="tel:+48572211700"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  +48 572 211 700
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Generała Wiktora Thommée 1A,
                    <br />
                    05-102 Nowy Dwór Mazowiecki
                  </span>
                </div>
              </div>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground/50 mb-4">
                {lang === "pl"
                  ? "Dokumenty"
                  : lang === "ru"
                    ? "Документы"
                    : lang === "uk"
                      ? "Документи"
                      : "Legal"}
              </h4>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setLegalModal("privacy")}
                  className="text-sm text-foreground/60 hover:text-primary text-left transition-colors"
                  data-ocid="legal.privacy.button"
                >
                  {t.footer.legal.privacy}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal("terms")}
                  className="text-sm text-foreground/60 hover:text-primary text-left transition-colors"
                  data-ocid="legal.terms.button"
                >
                  {t.footer.legal.terms}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal("weapons")}
                  className="text-sm text-foreground/60 hover:text-primary text-left transition-colors"
                  data-ocid="legal.weapons.button"
                >
                  {t.footer.legal.weapons}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-foreground/40">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {/* ── MOBILE FLOATING CTA ── */}
      {showMobileCta && (
        <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden">
          <button
            type="button"
            className="w-full py-4 bg-primary text-white font-bold text-base flex items-center justify-center gap-2 hover:bg-primary/90 active:bg-primary/80 transition-colors"
            onClick={() => scrollTo("contact")}
            data-ocid="mobile.cta.button"
          >
            {t.mobileCta}
          </button>
        </div>
      )}

      {/* ── LEGAL MODALS ── */}
      <LegalModal
        open={legalModal === "privacy"}
        onClose={() => setLegalModal(null)}
        title={t.legal.privacyTitle}
        text={t.legal.privacyText}
        ocid="legal.privacy.modal"
      />
      <LegalModal
        open={legalModal === "terms"}
        onClose={() => setLegalModal(null)}
        title={t.legal.termsTitle}
        text={t.legal.termsText}
        ocid="legal.terms.modal"
      />
      <LegalModal
        open={legalModal === "weapons"}
        onClose={() => setLegalModal(null)}
        title={t.legal.weaponsTitle}
        text={t.legal.weaponsText}
        ocid="legal.weapons.modal"
      />
    </div>
  );
}
