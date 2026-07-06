"use client";

import { useState, useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Pencil,
  Star,
  Heart,
  ShieldCheck,
  Zap,
  Download,
  Lock,
  Sparkles,
  BookOpen,
  Paintbrush,
  Puzzle,
  Music,
  Trees,
  Smile,
  Clock,
  CheckCircle2,
  ChevronRight,
  Gift,
  Smartphone,
  Baby,
  Palette,
  Leaf,
  Utensils,
  CalendarClock,
  Infinity as InfinityIcon,
  Headphones,
  Award,
  X,
} from "lucide-react";
import {
  DoodleStar,
  DoodleSparkle,
  DoodleCloud,
  DoodleBalloon,
  DoodleCrayon,
  DoodleSquiggle,
  DoodleHeart,
  Blob,
  WaveDivider,
  CloudDivider,
} from "@/components/landing/decor";

/* ---------- Checkout URLs ---------- */
// Starter plan (R$16) → Cakto checkout
const STARTER_CHECKOUT_URL = "https://pay.cakto.com.br/mdrmebs_967239";
// Complete plan (R$27) → Cakto checkout
const COMPLETE_CHECKOUT_URL = "https://pay.cakto.com.br/6kvmyft_954500";

/* ---------- CTA Button ---------- */
function CtaButton({
  label = "QUERO GARANTIR POR R$ 27 NO PIX",
  pulse = false,
  simple = false,
  onClick,
}: {
  label?: string;
  pulse?: boolean;
  simple?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`btn-cta ${pulse ? "cta-pulse" : ""}`}
      type="button"
    >
      {simple ? (
        <span className="text-lg font-bold leading-tight">{label}</span>
      ) : (
        <>
          <span className="text-xl">🧡</span>
          <span className="flex flex-col items-start leading-none">
            <span className="text-[0.7rem] font-semibold uppercase tracking-wide opacity-90">
              Pagamento único · Pix
            </span>
            <span className="text-lg font-bold leading-tight">{label}</span>
          </span>
        </>
      )}
    </button>
  );
}

/* ============ SECTION 1: HERO ============ */
function Hero({ onCta }: { onCta: () => void }) {
  return (
    <header className="relative overflow-hidden bg-grad-hero px-5 pb-16 pt-10">
      {/* doodles */}
      <DoodleStar className="absolute left-6 top-8 h-6 w-6 animate-twinkle text-cta/50" />
      <DoodleCloud className="absolute right-4 top-6 h-8 w-12 text-white/80" />
      <DoodleSparkle className="absolute right-10 top-24 h-5 w-5 animate-twinkle text-cta/60" />
      <DoodleBalloon className="absolute -left-3 top-40 h-16 w-10 animate-floaty text-ink/25" />
      <Blob
        className="-right-12 -top-10 h-40 w-40"
        color="#FFE7A0"
      />

      {/* badge */}
      <div className="relative mx-auto mb-5 flex w-fit items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-ink shadow-sm backdrop-blur">
        <Sparkles className="h-4 w-4 text-cta" />
        <span>Para pais e mães que querem mais presença</span>
      </div>

      {/* headline */}
      <h1 className="relative mx-auto max-w-[420px] text-center font-display text-[2.1rem] font-bold leading-[1.1] text-ink">
        Crianças felizes{" "}
        <span className="relative whitespace-nowrap text-cta">
          longe das telas
          <DoodleSquiggle className="mx-auto mt-1 h-3 w-32 text-cta/70" />
        </span>
        Brincando de Verdade.
      </h1>

      <p className="relative mx-auto mt-4 max-w-[380px] text-center text-[1.05rem] font-medium leading-relaxed text-ink/80">
        100 atividades práticas e divertidas para seu filho se entreter, criar e
        aprender <strong>sem precisar de celular, tablet ou TV</strong>.
      </p>

      {/* hero image */}
      <div className="relative mx-auto mt-7 w-full max-w-[380px]">
        <div className="absolute -inset-3 -rotate-2 rounded-[40px] bg-white/50 blur-sm" />
        <div className="relative overflow-hidden rounded-[36px] border-4 border-white shadow-[0_18px_40px_-12px_rgba(91,74,90,0.35)]">
          { }
          <img
            src="/images/hero-child.jpg"
            alt="Criança feliz desenhando com giz de cera colorido"
            className="aspect-[3/4] w-full object-cover"
          />
        </div>
        {/* floating chips */}
        <div className="absolute -left-3 top-10 flex rotate-[-6deg] items-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-sm font-bold text-ink shadow-lg">
          <Paintbrush className="h-4 w-4 text-pastel-pink" />
          Sem tela
        </div>
        <div className="absolute -right-2 bottom-12 flex rotate-[5deg] items-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-sm font-bold text-ink shadow-lg">
          <Smile className="h-4 w-4 text-cta" />
          100% diversão
        </div>
      </div>

      {/* first CTA */}
      <div className="relative mx-auto mt-8 w-full max-w-[400px]">
        <CtaButton
          onClick={onCta}
          pulse
          simple
          label="QUERO GARANTIR POR R$27"
        />
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-semibold text-ink/70">
          <Lock className="h-4 w-4" /> Pagamento seguro · Acesso imediato
        </p>
      </div>
    </header>
  );
}

/* ============ SECTION 2: PAIN ============ */
function Pain() {
  const pains = [
    {
      icon: Smartphone,
      text: "Birras e crises quando você tira o tablet",
      tilt: "-rotate-2",
      tail: "left-1/4",
    },
    {
      icon: Clock,
      text: "Horas a fio grudado na TV ou no celular",
      tilt: "rotate-1",
      tail: "left-1/2",
    },
    {
      icon: Baby,
      text: "Dificuldade de brincar sozinho sem estímulo digital",
      tilt: "-rotate-1",
      tail: "right-1/4",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-pain px-5 pb-16 pt-10">
      <CloudDivider color="#FFE7A0" className="absolute inset-x-0 top-0" />
      <DoodleCloud className="absolute right-6 top-24 h-8 w-12 text-white/50" />
      <DoodleSparkle className="absolute left-8 top-44 h-5 w-5 animate-twinkle text-white/70" />
      <DoodleStar className="absolute right-10 top-56 h-5 w-5 animate-twinkle text-cta/50" />

      <div className="relative mt-8">
        <span className="mx-auto block w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          Isso soa familiar?
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          Sua criança vive grudada nas telas?
        </h2>

        {/* thought balloons */}
        <ul className="mx-auto mt-9 flex max-w-[400px] flex-col gap-7">
          {pains.map((p, i) => (
            <li key={i} className={`relative ${p.tilt}`}>
              {/* thought tail (little bubbles pointing down) */}
              <span
                className={`absolute -bottom-2 ${p.tail} h-3 w-3 -translate-x-1/2 rounded-full bg-white/90 shadow-sm`}
                aria-hidden="true"
              />
              <span
                className={`absolute -bottom-6 ${p.tail} h-2 w-2 -translate-x-1/3 translate-x-2 rounded-full bg-white/80 shadow-sm`}
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3 rounded-[28px] bg-white/90 px-5 py-4 shadow-[0_8px_22px_-8px_rgba(91,74,90,0.35)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pastel-pink/45">
                  <p.icon className="h-5 w-5 text-ink" strokeWidth={2.2} />
                </span>
                <span className="text-[0.98rem] font-semibold leading-snug text-ink">
                  {p.text}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-12 max-w-[380px] text-center text-[1.05rem] font-medium leading-relaxed text-ink/85">
          A gente sabe o quanto dói ver seu filho perdido no brilho de uma tela,
          sem vontade de brincar, criar ou se conectar.{" "}
          <strong className="font-bold text-ink">
            Você não está sozinha nessa.
          </strong>
        </p>

        <p className="mx-auto mt-7 max-w-[380px] rounded-3xl bg-white/70 px-5 py-4 text-center text-[1.05rem] font-bold leading-snug text-ink shadow-sm">
          E se houvesse um jeito simples de devolver a{" "}
          <span className="text-cta">alegria de brincar</span> para o seu filho?
        </p>
      </div>
    </section>
  );
}

/* ============ SECTION 3: PRODUCT ============ */
function Product() {
  const features = [
    { icon: BookOpen, label: "100 atividades" },
    { icon: Zap, label: "Acesso imediato" },
    { icon: Leaf, label: "0% telas" },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-product px-5 pb-16 pt-12">
      <CloudDivider color="#D7BCE8" className="absolute inset-x-0 top-0" />
      <DoodleStar className="absolute left-6 top-28 h-6 w-6 animate-twinkle text-white/70" />
      <DoodleBalloon className="absolute right-2 top-44 h-14 w-9 animate-floaty-slow text-white/60" />
      <Blob className="-left-12 top-1/2 h-44 w-44" color="#B5EAD7" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          A solução
        </span>
        <h2 className="mt-4 text-center font-display text-[2rem] font-bold leading-tight text-ink">
          100 Atividades
          <br />
          <span className="text-cta">Sem Telas</span>
        </h2>

        {/* product mockup */}
        <div className="relative mx-auto mt-6 w-full max-w-[340px]">
          <div className="relative overflow-hidden rounded-[32px] border-4 border-white bg-gradient-to-br from-pastel-butter to-pastel-peach p-6 shadow-[0_18px_40px_-12px_rgba(91,74,90,0.4)]">
            {/* mock cover */}
            <div className="rounded-[24px] bg-white p-5 shadow-inner">
              <div className="flex items-center justify-center gap-1.5">
                <DoodleStar className="h-5 w-5 text-cta" />
                <DoodleSparkle className="h-4 w-4 text-pastel-pink" />
                <DoodleStar className="h-5 w-5 text-pastel-mint" />
              </div>
              <h3 className="mt-3 text-center font-display text-2xl font-bold text-ink">
                100 Atividades
                <br />
                Sem Telas
              </h3>
              <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-cta" />
              <p className="mt-3 text-center text-sm font-semibold text-ink/70">
                Diversão real para
                <br />
                crianças felizes
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <Palette className="h-5 w-5 text-pastel-pink" />
                <Puzzle className="h-5 w-5 text-pastel-sky" />
                <Music className="h-5 w-5 text-pastel-mint" />
                <Trees className="h-5 w-5 text-pastel-lilac" />
              </div>
            </div>
            {/* pages peeking */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["Desenho", "Jogos", "Mão na massa"].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl bg-white/80 px-2 py-2 text-center text-[0.7rem] font-bold text-ink"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <DoodleHeart className="absolute -right-2 -top-2 h-7 w-7 text-cta" />
        </div>

        <p className="mx-auto mt-6 max-w-[380px] text-center text-[1.02rem] font-medium leading-relaxed text-ink/80">
          Um material digital completo com{" "}
          <strong>100 ideias testadas e aprovadas</strong>, organizadas por
          categoria, para você tirar do bolso e fazer na hora — em casa, na
          fila do banco, no restaurante ou numa tarde chuvosa.
        </p>

        <div className="mx-auto mt-6 flex max-w-[380px] flex-col gap-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-3xl bg-white/80 px-4 py-3 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pastel-mint/50">
                <f.icon className="h-5 w-5 text-ink" />
              </span>
              <span className="text-base font-bold text-ink">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 4: BENEFITS ============ */
function Benefits() {
  const items = [
    {
      icon: Palette,
      color: "#FFB6C1",
      title: "Estimula a criatividade",
      desc: "Atividades de desenho, pintura e imaginação que desenvolvem o lado artístico do seu filho.",
    },
    {
      icon: Puzzle,
      color: "#A7D8F0",
      title: "Desenvolve o foco",
      desc: "Brincadeiras que prendem a atenção de forma saudável e treinam a concentração longe do hipnotismo das telas.",
    },
    {
      icon: Heart,
      color: "#B5EAD7",
      title: "Aproxima a família",
      desc: "Momentos de conexão real entre pais e filhos, com risadas e memórias que ficam para sempre.",
    },
    {
      icon: Sparkles,
      color: "#FFE7A0",
      title: "Fácil de aplicar",
      desc: "Sem materiais caros nem preparo complicado. O que você precisa provavelmente já tem em casa.",
    },
    {
      icon: Leaf,
      color: "#FFD8B1",
      title: "Tranquilidade para você",
      desc: "Acabaram as birras pelo tablet. Seu filho aprende a se entreter e a brincar sozinho com prazer.",
    },
    {
      icon: BookOpen,
      color: "#D7BCE8",
      title: "Aprende brincando",
      desc: "Cada atividade trabalha habilidades motoras, cognitivas e emocionais sem parecer ‘tarefa’.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-benefits px-5 pb-16 pt-12">
      <WaveDivider color="#A7D8F0" className="absolute inset-x-0 top-0" />
      <DoodleCloud className="absolute left-4 top-28 h-8 w-12 text-white/50" />
      <DoodleSparkle className="absolute right-8 top-40 h-5 w-5 animate-twinkle text-white/70" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          Por que vai transformar seus dias
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          Tudo que sua família ganha
        </h2>

        <div className="mx-auto mt-7 flex max-w-[420px] flex-col gap-4">
          {items.map((b, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-[28px] border-2 border-white bg-white/85 p-5 shadow-[0_8px_24px_-10px_rgba(91,74,90,0.25)]"
            >
              <div
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30"
                style={{ background: b.color }}
              />
              <div className="relative flex items-start gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: b.color }}
                >
                  <b.icon className="h-6 w-6 text-ink" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold leading-tight text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-[0.95rem] font-medium leading-snug text-ink/75">
                    {b.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 5: BONUSES ============ */
function Bonuses() {
  const bonuses = [
    {
      tag: "Bônus #1",
      icon: Utensils,
      color: "#FFB6C1",
      title: "Receitas Divertidas",
      desc: "Receitas simples e lúdicas para fazer com seu filho na cozinha — bolinhos, lanches saudáveis e guloseimas criativas que viram brincadeira.",
    },
    {
      tag: "Bônus #2",
      icon: CalendarClock,
      color: "#A7D8F0",
      title: "Rotina Infantil",
      desc: "Um guia de rotina por idade para organizar o dia com momentos de tela, brincadeiras, estudo e descanso — sem brigas e com mais calma.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-bonus px-5 pb-16 pt-12">
      <WaveDivider flip color="#B5EAD7" className="absolute inset-x-0 top-0" />
      <DoodleStar className="absolute right-6 top-28 h-6 w-6 animate-twinkle text-cta/70" />
      <DoodleBalloon className="absolute left-2 top-40 h-14 w-9 animate-floaty text-cta/50" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit items-center gap-2 rounded-full bg-cta px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-md">
          <Gift className="mr-1 inline h-3.5 w-3.5" /> Brindes exclusivos
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          E ainda leva <span className="text-cta">2 bônus</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[360px] text-center text-[0.98rem] font-medium text-ink/75">
          Comprando hoje você ganha de presente esses 2 materiais extras para
          turbinar ainda mais a diversão em família.
        </p>

        <div className="mx-auto mt-7 flex max-w-[400px] flex-col gap-4">
          {bonuses.map((b, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-[28px] border-4 border-dashed border-white bg-white/80 p-5 shadow-lg"
            >
              <span
                className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase text-white"
                style={{ background: b.color }}
              >
                {b.tag}
              </span>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: b.color }}
                >
                  <b.icon className="h-6 w-6 text-ink" strokeWidth={2.2} />
                </span>
                <h3 className="pr-16 font-display text-lg font-bold leading-tight text-ink">
                  {b.title}
                </h3>
              </div>
              <p className="mt-3 text-[0.95rem] font-medium leading-snug text-ink/75">
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        {/* subtle note: bonuses come with the complete package */}
        <p className="mx-auto mt-6 max-w-[340px] text-center text-[0.78rem] font-medium leading-snug text-ink/50">
          Os bônus acompanham exclusivamente o pacote completo.
        </p>
      </div>
    </section>
  );
}

/* ============ SECTION 6: PRICE (two plans) ============ */

// Shared list of items. `included` indicates what the STARTER plan has.
// (The COMPLETE plan has everything.) The starter plan = only the 100 activities.
const PLAN_ITEMS: { label: string; included: boolean }[] = [
  { label: "100 Atividades Sem Telas (material principal)", included: true },
  { label: "Bônus: Receitas Divertidas", included: false },
  { label: "Bônus: Rotina Infantil", included: false },
  { label: "Acesso vitalício ao material", included: false },
  { label: "Suporte 24h direto com a equipe", included: false },
  { label: "Certificado de conclusão para o pequeno", included: false },
];

function Price({
  onCta,
  onStarterCta,
}: {
  onCta: () => void;
  onStarterCta: () => void;
}) {
  return (
    <section
      id="comprar"
      className="relative overflow-hidden bg-grad-price px-5 pb-16 pt-12"
    >
      <CloudDivider color="#B5EAD7" className="absolute inset-x-0 top-0" />
      <DoodleSparkle className="absolute left-10 top-28 h-5 w-5 animate-twinkle text-cta/70" />
      <DoodleStar className="absolute right-8 top-36 h-6 w-6 animate-twinkle text-white/80" />
      <Blob className="-right-12 top-1/3 h-40 w-40" color="#FFE7A0" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit rounded-full bg-pastel-pink/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          Escolha seu plano
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          Qual plano faz sentido pra você?
        </h2>

        {/* helper text */}
        <p className="mx-auto mt-3 flex max-w-[360px] items-center justify-center gap-1.5 rounded-full bg-white/70 px-4 py-2 text-center text-sm font-bold text-cta shadow-sm">
          <Sparkles className="h-4 w-4" />
          A maioria das famílias escolhe o Plano Completo
        </p>

        <div className="mx-auto mt-7 flex max-w-[420px] flex-col gap-5">
          {/* ===== COMPLETE PLAN (highlighted, on top) ===== */}
          <div className="relative">
            {/* MAIS VENDIDO ribbon */}
            <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2">
              <span className="flex items-center gap-1 rounded-full bg-cta px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-wide text-white shadow-[0_4px_0_0_#f4741f]">
                <Star className="h-3.5 w-3.5 fill-white" /> Mais vendido
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[32px] border-4 border-cta bg-white p-6 shadow-[0_18px_44px_-12px_rgba(244,116,31,0.5)] ring-4 ring-cta/15">
              {/* soft glow corner */}
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cta/10" />

              <div className="relative text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cta/10 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-cta">
                  <Heart className="h-3.5 w-3.5 fill-cta" /> Plano Completo
                </span>
                <h3 className="mt-2 font-display text-[1.7rem] font-bold leading-tight text-ink">
                  Pacote Família
                </h3>
                <p className="mt-1 text-sm font-medium text-ink/65">
                  Tudo que sua família precisa, pra sempre
                </p>

                {/* price */}
                <p className="mt-4 text-sm font-semibold text-ink/60">
                  De{" "}
                  <span className="line-through decoration-2 decoration-cta/70">
                    R$ 97
                  </span>{" "}
                  por apenas
                </p>
                <div className="mt-1 flex items-end justify-center gap-1">
                  <span className="font-display text-xl font-bold text-ink">
                    R$
                  </span>
                  <span className="font-display text-5xl font-bold leading-none text-cta">
                    27
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-ink/70">
                  à vista no Pix · pagamento único
                </p>
              </div>

              {/* items */}
              <ul className="relative mt-5 flex flex-col gap-2.5">
                {PLAN_ITEMS.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-start gap-2.5 text-[0.92rem] font-semibold text-ink/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cta" />
                    {it.label}
                  </li>
                ))}
              </ul>

              <div className="relative mt-6">
                <CtaButton
                  onClick={onCta}
                  pulse
                  simple
                  label="QUERO GARANTIR POR R$27"
                />
              </div>

              <p className="relative mt-3 text-center text-[0.7rem] font-medium text-ink/55">
                Acesso imediato · Sem mensalidade
              </p>
            </div>
          </div>

          {/* ===== STARTER PLAN ===== */}
          <div className="relative overflow-hidden rounded-[28px] border-2 border-white bg-white/80 p-6 shadow-[0_10px_28px_-14px_rgba(91,74,90,0.3)]">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pastel-sky/40 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-ink">
                <BookOpen className="h-3.5 w-3.5" /> Plano Inicial
              </span>
              <h3 className="mt-2 font-display text-[1.4rem] font-bold leading-tight text-ink">
                Só as Atividades
              </h3>
              <p className="mt-1 text-sm font-medium text-ink/65">
                Para quem quer começar com o essencial
              </p>

              {/* price */}
              <div className="mt-4 flex items-end justify-center gap-1">
                <span className="font-display text-lg font-bold text-ink">
                  R$
                </span>
                <span className="font-display text-4xl font-bold leading-none text-ink">
                  16
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-ink/70">
                à vista no Pix · pagamento único
              </p>
            </div>

            {/* items: same list, with ❌ for what's missing */}
            <ul className="mt-5 flex flex-col gap-2.5">
              {PLAN_ITEMS.map((it) => (
                <li
                  key={it.label}
                  className="flex items-start gap-2.5 text-[0.9rem] font-semibold"
                >
                  {it.included ? (
                    <>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cta" />
                      <span className="text-ink/85">{it.label}</span>
                    </>
                  ) : (
                    <>
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cta/15">
                        <X
                          className="h-3.5 w-3.5 text-cta"
                          strokeWidth={3.5}
                        />
                      </span>
                      <span
                        className="text-ink/40"
                        style={{ textDecoration: "line-through" }}
                      >
                        {it.label}
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <button
                onClick={onStarterCta}
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[24px] border-2 border-ink/15 bg-white px-6 py-4 text-center font-display text-base font-bold leading-tight text-ink transition-all duration-200 active:translate-y-0.5 hover:border-cta/40 hover:text-cta"
              >
                QUERO O PLANO INICIAL · R$ 16
              </button>
            </div>

            <p className="mt-3 text-center text-[0.7rem] font-medium text-ink/55">
              Acesso imediato · Sem mensalidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 7: TRUST BADGES ============ */
function Trust() {
  const badges = [
    {
      icon: Lock,
      title: "Compra 100% segura",
      desc: "Pagamento criptografado",
    },
    {
      icon: Download,
      title: "Acesso imediato",
      desc: "Receba na hora por e-mail",
    },
    {
      icon: ShieldCheck,
      title: "Garantia de 7 dias",
      desc: "Não gostou? Devolvemos seu dinheiro",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-trust px-5 pb-14 pt-12">
      <WaveDivider color="#FFD8B1" className="absolute inset-x-0 top-0" />
      <DoodleCloud className="absolute right-4 top-24 h-8 w-12 text-white/50" />

      <div className="relative mt-6">
        <h2 className="text-center font-display text-[1.6rem] font-bold leading-tight text-ink">
          Compre com tranquilidade
        </h2>
        <div className="mx-auto mt-6 flex max-w-[420px] flex-col gap-3">
          {badges.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-3xl bg-white/85 px-5 py-4 shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pastel-mint/60">
                <b.icon className="h-6 w-6 text-ink" strokeWidth={2.2} />
              </span>
              <div>
                <h3 className="font-display text-base font-bold leading-tight text-ink">
                  {b.title}
                </h3>
                <p className="text-sm font-medium text-ink/70">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 8: TESTIMONIALS ============ */
function Testimonials() {
  const moms = [
    {
      name: "Juliana M.",
      kids: "mãe da Helena, 5 anos",
      time: "há 3 meses",
      text: "Foi a melhor compra do ano! A Helena pede pra fazer as atividades todo dia. As birras pelo tablet diminuíram demais.",
    },
    {
      name: "Camila R.",
      kids: "mãe do Theo, 6 anos",
      time: "há 1 ano",
      text: "Eu já não sabia mais o que inventar. Agora tenho um arsenal de ideias na manga. Valeu cada centavo!",
    },
    {
      name: "Patrícia L.",
      kids: "mãe da Laura, 4 anos",
      time: "há 1 mês",
      text: "A Laura ama as atividades de mão na massa. A gente ri juntas e eu percebo o quanto ela evoluiu. Recomendo de olhos fechados.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-testimonials px-5 pb-16 pt-12">
      <CloudDivider color="#FFB6C1" className="absolute inset-x-0 top-0" />
      <DoodleStar className="absolute left-6 top-28 h-6 w-6 animate-twinkle text-white/70" />
      <DoodleHeart className="absolute right-8 top-40 h-6 w-6 text-cta/70" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          O que as mães dizem
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          Histórias reais de famílias felizes
        </h2>

        <div className="mx-auto mt-7 flex max-w-[420px] flex-col gap-5">
          {moms.map((m, i) => (
            <div
              key={i}
              className="relative rounded-[28px] border-2 border-white bg-white/90 p-5 shadow-[0_10px_30px_-12px_rgba(91,74,90,0.3)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-cta">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-cta"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <span className="flex items-center gap-1 text-[0.72rem] font-semibold text-ink/50">
                  <Clock className="h-3 w-3" />
                  {m.time}
                </span>
              </div>
              <p className="mt-3 text-[1rem] font-medium leading-relaxed text-ink/85">
                “{m.text}”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div>
                  <p className="font-display text-base font-bold leading-tight text-ink">
                    {m.name}
                  </p>
                  <p className="text-sm font-medium text-ink/65">{m.kids}</p>
                </div>
                <CheckCircle2 className="ml-auto h-5 w-5 text-pastel-mint" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 9: FAQ ============ */
function Faq() {
  const faqs = [
    {
      q: "Como recebo o material?",
      a: "Assim que o pagamento do Pix é confirmado, você recebe o material completo por e-mail e também fica disponível na sua área de membros. Leva poucos minutos.",
    },
    {
      q: "Preciso imprimir tudo?",
      a: "Não! Você pode usar direto no celular para consultar as ideias. Algumas atividades valem a pena imprimir, mas a maioria usa materiais simples que você já tem em casa.",
    },
    {
      q: "Para qual idade é indicado?",
      a: "As atividades foram pensadas para crianças de 3 a 9 anos, com diferentes níveis de complexidade. Tem opções fáceis para os menores e desafios para os maiores.",
    },
    {
      q: "Meu filho vai enjoar rápido?",
      a: "São 100 atividades divididas em categorias (desenho, jogos, mão na massa, ao ar livre...). Dá pra rodar durante meses sem repetir. E você pode adaptar e repetir as favoritas.",
    },
    {
      q: "E se eu não gostar?",
      a: "Você tem 7 dias de garantia incondicional. Se não curtir por qualquer motivo, é só mandar um e-mail e devolvemos 100% do seu dinheiro. Sem perguntas.",
    },
    {
      q: "O pagamento é seguro?",
      a: "Sim! O pagamento é processado por uma plataforma segura e criptografada. Seus dados ficam protegidos do início ao fim.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-grad-faq px-5 pb-16 pt-12">
      <WaveDivider color="#A7D8F0" className="absolute inset-x-0 top-0" />
      <DoodleCloud className="absolute left-4 top-28 h-8 w-12 text-white/50" />
      <DoodleSparkle className="absolute right-8 top-40 h-5 w-5 animate-twinkle text-white/70" />

      <div className="relative mt-6">
        <span className="mx-auto block w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
          Tirando dúvidas
        </span>
        <h2 className="mt-4 text-center font-display text-[1.9rem] font-bold leading-tight text-ink">
          Perguntas frequentes
        </h2>

        <div className="mx-auto mt-7 max-w-[420px]">
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="overflow-hidden rounded-[24px] border-2 border-white bg-white/85 px-5 shadow-sm data-[state=open]:bg-white"
              >
                <AccordionTrigger className="py-4 text-left font-display text-[1.02rem] font-bold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-[0.95rem] font-medium leading-relaxed text-ink/75">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 10: FINAL CTA ============ */
function FinalCta({ onCta }: { onCta: () => void }) {
  return (
    <section className="relative overflow-hidden bg-grad-final px-5 pb-20 pt-14">
      <WaveDivider color="#B5EAD7" className="absolute inset-x-0 top-0" />
      <DoodleStar className="absolute left-8 top-28 h-7 w-7 animate-twinkle text-cta/70" />
      <DoodleBalloon className="absolute right-4 top-32 h-16 w-10 animate-floaty text-cta/60" />
      <DoodleCloud className="absolute left-10 bottom-32 h-8 w-12 text-white/60" />
      <DoodleSparkle className="absolute right-12 bottom-44 h-5 w-5 animate-twinkle text-white/80" />

      <div className="relative mx-auto mt-6 max-w-[420px] text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white shadow-lg">
          <Heart className="h-8 w-8 fill-cta text-cta" />
        </div>
        <h2 className="font-display text-[2.1rem] font-bold leading-[1.1] text-ink">
          Devolva a alegria
          <br />
          de brincar pro seu filho
        </h2>
        <p className="mx-auto mt-4 max-w-[360px] text-[1.05rem] font-medium leading-relaxed text-ink/80">
          Comece hoje mesmo. Por menos de um lanche, você tem 100 ideias para
          transformar o tempo em família.
        </p>

        {/* mini price reminder */}
        <div className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full bg-white/80 px-5 py-2.5 shadow-sm">
          <span className="text-sm font-semibold text-ink/60 line-through">
            R$ 97
          </span>
          <span className="font-display text-2xl font-bold text-cta">R$ 27</span>
          <span className="text-sm font-bold text-ink/70">no Pix</span>
        </div>

        <div className="mt-7">
          <CtaButton
            onClick={onCta}
            pulse
            simple
            label="QUERO GARANTIR POR R$27"
          />
        </div>

        <div className="mx-auto mt-5 flex max-w-[360px] items-center justify-center gap-4 text-xs font-semibold text-ink/60">
          <span className="flex items-center gap-1">
            <Lock className="h-4 w-4" /> Seguro
          </span>
          <span className="flex items-center gap-1">
            <Zap className="h-4 w-4" /> Imediato
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4" /> 7 dias de garantia
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="bg-ink px-5 py-8 text-center">
      <div className="mx-auto flex max-w-[420px] flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <DoodleStar className="h-5 w-5 text-pastel-butter" />
          <span className="font-display text-lg font-bold text-white">
            100 Atividades Sem Telas
          </span>
        </div>
        <p className="text-sm font-medium leading-relaxed text-white/70">
          Diversão real para crianças felizes. Feito com{" "}
          <DoodleHeart className="inline h-3.5 w-3.5 align-text-bottom text-cta" />{" "}
          para pais e mães.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-white/50">
          <a href="#" className="underline-offset-2 hover:underline">
            Termos de uso
          </a>
          <a href="#" className="underline-offset-2 hover:underline">
            Privacidade
          </a>
          <a href="#" className="underline-offset-2 hover:underline">
            Suporte
          </a>
        </div>
        <p className="mt-3 text-xs text-white/40">
          © {new Date().getFullYear()} 100 Atividades Sem Telas. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  );
}

/* ============ STICKY MOBILE CTA BAR ============ */
function StickyCta({ onCta }: { onCta: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto max-w-[480px] border-t-2 border-white/60 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-8px_rgba(91,74,90,0.3)] backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="hidden flex-col leading-none sm:flex">
            <span className="text-xs font-semibold text-ink/50 line-through">
              R$ 97
            </span>
            <span className="font-display text-xl font-bold text-cta">
              R$ 27{" "}
              <span className="text-xs font-bold text-ink/70">no Pix</span>
            </span>
          </div>
          <button
            onClick={onCta}
            className="btn-cta flex-1"
            type="button"
          >
            <span className="text-lg">🧡</span>
            <span className="text-base font-bold leading-tight">
              QUERO POR R$ 27
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============ PAGE ============ */
export default function Home() {
  const priceRef = useRef<HTMLElement | null>(null);

  // Complete plan (R$27) → redirect to the real Cakto checkout
  const handleCta = () => {
    if (typeof window !== "undefined") {
      window.location.href = COMPLETE_CHECKOUT_URL;
    }
  };

  // Starter plan (R$16) → redirect to the real Cakto checkout
  const handleStarterCta = () => {
    if (typeof window !== "undefined") {
      window.location.href = STARTER_CHECKOUT_URL;
    }
  };

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[480px] flex-col overflow-x-hidden bg-grad-hero">
      <Hero onCta={handleCta} />
      <Pain />
      <Product />
      <Benefits />
      <Bonuses />
      <Price onCta={handleCta} onStarterCta={handleStarterCta} />
      <Trust />
      <Testimonials />
      <Faq />
      <FinalCta onCta={handleCta} />
      <Footer />
      <StickyCta onCta={handleCta} />
      {/* spacer so sticky bar doesn't cover final content */}
      <div className="h-20" aria-hidden="true" />
    </main>
  );
}
