'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  X,
  Send,
  Loader2,
} from 'lucide-react';
import { PROYECTOS, Proyecto } from '@/data/proyectos';
import { supabase } from '@/lib/supabase';
import Card3D from '@/components/Card3D';

// Carga dinámica del canvas 3D solo en el cliente para evitar errores SSR
const HeroScene3D = dynamic(() => import('@/components/HeroScene3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full items-center justify-center sm:h-[460px]">
      <div className="h-32 w-32 animate-pulse rounded-full bg-gradient-to-tr from-[#00B4D8]/30 to-[#00D285]/30 blur-xl" />
    </div>
  ),
});

export default function HomePage() {
  const [proyectoActivo, setProyectoActivo] = useState<Proyecto | null>(null);

  // Número dinámico desde Supabase con respaldo
  const [whatsappDestino, setWhatsappDestino] = useState(
    process.env.NEXT_PUBLIC_WHATSAPP_FALLBACK || ''
  );

  // Estados del formulario
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [tipoProyecto, setTipoProyecto] = useState('Landing Page de Ventas');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [enviadoOk, setEnviadoOk] = useState(false);

  useEffect(() => {
    const cargarNumeroWhatsApp = async () => {
      const { data, error } = await supabase
        .from('configuracion')
        .select('whatsapp_destino')
        .eq('id', 1)
        .single();

      if (!error && data?.whatsapp_destino) {
        setWhatsappDestino(data.whatsapp_destino);
      }
    };

    cargarNumeroWhatsApp();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);

    const { error } = await supabase.from('leads').insert([
      {
        nombre,
        whatsapp,
        tipo_proyecto: tipoProyecto,
        mensaje,
      },
    ]);

    if (error) {
      console.error('Error guardando en Supabase:', error.message);
    }

    setEnviando(false);

    const textoMensaje = [
      `Hola *NODOLANDING*, quiero solicitar un presupuesto:`,
      ``,
      `• *Nombre / Negocio:* ${nombre}`,
      `• *Mi WhatsApp:* ${whatsapp}`,
      `• *Tipo de proyecto:* ${tipoProyecto}`,
      mensaje ? `• *Detalles:* ${mensaje}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const numeroLimpio = (whatsappDestino || '595972416624').replace(/\D/g, '');
    const urlWhatsApp = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(
      textoMensaje
    )}`;

    setEnviadoOk(true);
    setNombre('');
    setWhatsapp('');
    setMensaje('');

    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#040914] text-white">
      {/* Grilla de perspectiva 3D sutil en el fondo */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 180, 216, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 133, 0.12) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
        }}
      />

      {/* Luces volumétricas */}
      <div className="pointer-events-none fixed -top-32 left-1/4 z-0 h-[420px] w-[420px] rounded-full bg-[#00B4D8]/20 blur-[140px]" />
      <div className="pointer-events-none fixed top-1/2 right-0 z-0 h-[420px] w-[420px] rounded-full bg-[#00D285]/15 blur-[140px]" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040914]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white p-1 shadow-[0_0_20px_rgba(0,180,216,0.35)]">
              <Image
                src="/logo-nodolanding.png"
                alt="NODOLANDING Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                NODO
                <span className="bg-gradient-to-r from-[#00B4D8] to-[#00D285] bg-clip-text text-transparent">
                  LANDING
                </span>
              </span>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                Desarrollo Web & Conversión
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#proyectos" className="transition hover:text-[#00D285]">
              Trabajos Realizados
            </a>
            <a href="#proceso" className="transition hover:text-[#00D285]">
              Cómo Trabajamos
            </a>
            <a href="#contacto" className="transition hover:text-[#00D285]">
              Presupuesto
            </a>
          </nav>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00B4D8] to-[#00D285] px-5 py-2.5 text-sm font-bold text-[#040914] shadow-[0_0_25px_rgba(0,210,133,0.35)] transition hover:scale-105"
          >
            Cotizar mi Web
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO 3D */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-20 md:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00B4D8]/30 bg-[#00B4D8]/10 px-4 py-1.5 text-xs font-semibold text-[#00D285] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <Sparkles className="h-3.5 w-3.5" />
                Agenda abierta para nuevos negocios y emprendimientos
              </div>

              <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
                Transformamos visitas en{' '}
                <span className="bg-gradient-to-r from-[#00B4D8] via-[#00C49A] to-[#00D285] bg-clip-text text-transparent">
                  clientes reales
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
                Landing pages diseñadas estratégicamente para{' '}
                <strong className="text-white">vender tus productos</strong>,{' '}
                <strong className="text-white">posicionar tu marca</strong> y
                multiplicar tus consultas diarias directamente por WhatsApp.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <a
                  href="#proyectos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00B4D8] to-[#00D285] px-8 py-4 text-base font-extrabold text-[#040914] shadow-[0_15px_35px_-5px_rgba(0,210,133,0.45)] transition hover:scale-105 sm:w-auto"
                >
                  Ver Trabajos Realizados
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <a
                  href="#contacto"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md transition hover:bg-white/10 sm:w-auto"
                >
                  Pedir Presupuesto
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 448 512"
                    aria-hidden="true"
                  >
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                </a>
              </div>

              {/* Métricas */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">24/7</p>
                  <p className="text-xs text-slate-400">Tu vitrina vendiendo</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#00D285] sm:text-3xl">100%</p>
                  <p className="text-xs text-slate-400">Diseño a Medida</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">+Ventas</p>
                  <p className="text-xs text-slate-400">Directo a WhatsApp</p>
                </div>
              </div>
            </div>

            {/* Escultura 3D interactiva */}
            <div className="lg:col-span-5">
              <HeroScene3D />
            </div>
          </div>
        </section>

        {/* PROYECTOS CON TARJETAS 3D TILT (TODA LA TARJETA CLICABLE) */}
        <section id="proyectos" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold tracking-widest text-[#00B4D8] uppercase">
              Portafolio Real
            </span>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Negocios que ya venden con su propia web
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Haz clic en cada proyecto para explorar el diseño completo de arriba a abajo.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* PROYECTO 1: LES ANTOJA? */}
            <div
              onClick={() => setProyectoActivo(PROYECTOS[0])}
              className="cursor-pointer"
            >
              <Card3D className="flex h-full flex-col overflow-hidden">
                <div className="relative h-72 w-full overflow-hidden bg-[#F7EFE5] p-6 text-[#3E2723]">
                  <div className="flex items-center justify-between border-b border-[#3E2723]/10 pb-3 text-xs font-bold">
                    <span>LES ANTOJA?</span>
                    <span className="rounded-full bg-[#3E2723] px-3 py-1 text-[11px] text-[#F7EFE5]">
                      Pedir Ahora →
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-12 items-center gap-4">
                    <div className="col-span-7">
                      <span className="inline-block rounded-full bg-[#E8D8C4] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                        Pastelería Artesanal
                      </span>
                      <h4 className="mt-2 font-serif text-2xl leading-tight font-bold">
                        Momentos dulces recién horneados para vos.
                      </h4>
                      <p className="mt-2 text-xs text-[#5D4037]">
                        Cookies rellenas, iced coffee y tortas personalizadas en Capiatá.
                      </p>
                    </div>
                    <div className="col-span-5 space-y-2">
                      <div className="rounded-xl bg-[#3E2723] p-3 text-[#F7EFE5] shadow-lg">
                        <p className="text-[10px] text-amber-300">Stock: 12</p>
                        <p className="text-xs font-bold">Cookies Ferrero DDL</p>
                        <p className="mt-1 text-xs font-extrabold">Gs. 14.000</p>
                      </div>
                      <div className="rounded-xl bg-white p-3 shadow-md">
                        <p className="text-[10px] font-bold text-amber-800">Bajo pedido</p>
                        <p className="text-xs font-bold">Torta Corazón</p>
                        <p className="mt-0.5 text-xs font-extrabold">Gs. 110.000</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                        Gastronomía & Catálogo
                      </span>
                      <span className="text-xs text-slate-400">Capiatá, PY</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-white">
                      {PROYECTOS[0].nombre}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {PROYECTOS[0].resumen}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      className="w-full rounded-xl bg-gradient-to-r from-[#00B4D8] to-[#00D285] px-4 py-3.5 text-sm font-extrabold text-[#040914] shadow-lg shadow-[#00B4D8]/20 transition hover:opacity-95"
                    >
                      Explorar Web Completa
                    </button>
                  </div>
                </div>
              </Card3D>
            </div>

            {/* PROYECTO 2: ATELIER DECANTS */}
            <div
              onClick={() => setProyectoActivo(PROYECTOS[1])}
              className="cursor-pointer"
            >
              <Card3D className="flex h-full flex-col overflow-hidden">
                <div className="relative h-72 w-full overflow-hidden bg-[#0A0A0A] p-6 text-white">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                    <span className="font-bold tracking-widest text-amber-400">
                      ATELIER DECANTS
                    </span>
                    <span className="rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-black">
                      Bolsa (0)
                    </span>
                  </div>

                  <div className="mt-5 text-center">
                    <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-0.5 text-[10px] text-amber-300">
                      100% Originales • 3ml, 5ml y 10ml
                    </span>
                    <h4 className="mt-2 font-serif text-2xl leading-tight font-bold">
                      El arte de llevar{' '}
                      <span className="italic text-amber-400">fragancias exclusivas</span>{' '}
                      a tu medida.
                    </h4>

                    <div className="mt-4 grid grid-cols-3 gap-2 text-left">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                        <p className="text-[9px] text-amber-400">JEAN PAUL GAULTIER</p>
                        <p className="truncate text-xs font-bold">Le Male Le Parfum</p>
                        <p className="mt-1 text-[11px] text-slate-300">Desde Gs. 50.000</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                        <p className="text-[9px] text-amber-400">YVES SAINT LAURENT</p>
                        <p className="truncate text-xs font-bold">Y Eau de Parfum</p>
                        <p className="mt-1 text-[11px] text-slate-300">Desde Gs. 50.000</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                        <p className="text-[9px] text-amber-400">DIOR</p>
                        <p className="truncate text-xs font-bold">Sauvage Elixir</p>
                        <p className="mt-1 text-[11px] text-slate-300">Desde Gs. 95.000</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-yellow-300">
                        E-Commerce & Asesor Interactivo
                      </span>
                      <span className="text-xs text-slate-400">Todo Paraguay</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-white">
                      {PROYECTOS[1].nombre}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {PROYECTOS[1].resumen}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      className="w-full rounded-xl bg-gradient-to-r from-[#00B4D8] to-[#00D285] px-4 py-3.5 text-sm font-extrabold text-[#040914] shadow-lg shadow-[#00D285]/20 transition hover:opacity-95"
                    >
                      Explorar Web Completa
                    </button>
                  </div>
                </div>
              </Card3D>
            </div>
          </div>
        </section>

        {/* BLOQUE 3 PASOS EN TARJETA ESPACIAL */}
        <section id="proceso" className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-12">
            <div className="text-center">
              <span className="text-xs font-bold tracking-widest text-[#00B4D8] uppercase">
                Simple y sin complicaciones
              </span>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Tu página lista para vender en{' '}
                <span className="text-[#00D285]">3 pasos</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00B4D8]/40 bg-[#040914] text-xl font-extrabold text-[#00B4D8] shadow-[0_10px_25px_rgba(0,180,216,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]">
                  01
                </div>
                <h3 className="mt-5 text-lg font-bold">Conocemos tu negocio</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Conversamos sobre tus productos, precios, estilo de marca y
                  cómo querés recibir los pedidos de tus clientes.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D285]/40 bg-[#040914] text-xl font-extrabold text-[#00D285] shadow-[0_10px_25px_rgba(0,210,133,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]">
                  02
                </div>
                <h3 className="mt-5 text-lg font-bold">Diseño y armado a medida</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Creamos tu página con un diseño moderno, rápido y pensado para
                  que cualquier persona compre fácil desde su celular.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00B4D8] to-[#00D285] text-xl font-extrabold text-[#040914] shadow-[0_10px_30px_rgba(0,210,133,0.4)]">
                  03
                </div>
                <h3 className="mt-5 text-lg font-bold">Publicación y lanzamiento</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Te entregamos tu enlace listo para compartir en Instagram,
                  WhatsApp y campañas publicitarias.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FORMULARIO DIRECTO */}
        <section id="contacto" className="mx-auto max-w-4xl px-6 py-20">
          <div className="rounded-3xl border border-[#00B4D8]/30 bg-gradient-to-b from-[#0A1428]/90 to-[#050B18]/95 p-8 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:p-12">
            <div className="text-center">
              <span className="inline-block rounded-full border border-[#00B4D8]/30 bg-[#00B4D8]/10 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#00B4D8] uppercase">
                Hablemos hoy
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Llevemos tu marca al{' '}
                <span className="bg-gradient-to-r from-[#00B4D8] to-[#00D285] bg-clip-text text-transparent">
                  siguiente nivel
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
                Completa tus datos y te redirigimos directo a WhatsApp con tu
                consulta lista.
              </p>
            </div>

            {enviadoOk ? (
              <div className="mt-8 rounded-2xl border border-[#00D285]/40 bg-[#00D285]/10 p-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#00D285]" />
                <h3 className="mt-4 text-xl font-bold text-white">
                  ¡Consulta registrada!
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Ya abrimos WhatsApp con tu mensaje preparado.
                </p>
                <button
                  onClick={() => setEnviadoOk(false)}
                  className="mt-6 rounded-full bg-white/10 px-6 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Tu Nombre o Negocio
                    </label>
                    <input
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej: María - Dulces del Sur"
                      className="w-full rounded-xl border border-white/15 bg-[#040914]/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#00B4D8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Tu WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Ej: 0981 123 456"
                      className="w-full rounded-xl border border-white/15 bg-[#040914]/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#00B4D8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    ¿Qué necesitas para tu marca?
                  </label>
                  <select
                    value={tipoProyecto}
                    onChange={(e) => setTipoProyecto(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#040914]/90 px-4 py-3 text-sm text-white focus:border-[#00B4D8] focus:outline-none"
                  >
                    <option value="Landing Page de Ventas">
                      Landing Page para promocionar servicios o productos
                    </option>
                    <option value="Catálogo con Pedidos por WhatsApp">
                      Catálogo interactivo con carrito a WhatsApp
                    </option>
                    <option value="Rediseño de Web Actual">
                      Modernizar una página que ya tengo
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Cuéntame brevemente sobre tu negocio
                  </label>
                  <textarea
                    rows={3}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Qué productos o servicios ofreces y qué te gustaría lograr..."
                    className="w-full rounded-xl border border-white/15 bg-[#040914]/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#00B4D8] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={enviando}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00B4D8] to-[#00D285] py-4 text-base font-extrabold text-[#040914] shadow-[0_12px_30px_rgba(0,210,133,0.3)] transition hover:opacity-95 disabled:opacity-60"
                >
                  {enviando ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Preparando WhatsApp...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Solicitar Presupuesto por WhatsApp
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      {whatsappDestino && (
        <a
          href={`https://wa.me/${whatsappDestino.replace(/\D/g, '')}?text=${encodeURIComponent(
            'Hola NODOLANDING, me gustaría consultar por una página web para mi negocio.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 transition hover:scale-110"
        >
          <svg
            className="w-4 h-4 fill-current"
            viewBox="0 0 448 512"
            aria-hidden="true"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
        </a>
      )}

      {/* MODAL CON CAPTURA FULL-PAGE SCROLLEABLE SIN BARRA DE SCROLL VISIBLE */}
      {proyectoActivo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setProyectoActivo(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#081020] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#040914] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-medium text-slate-400">
                  Vista previa completa • Desliza para explorar
                </span>
              </div>

              <button
                onClick={() => setProyectoActivo(null)}
                aria-label="Cerrar vista previa"
                className="rounded-full bg-white/10 p-1.5 text-slate-300 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Contenedor general del modal con no-scrollbar */}
            <div className="no-scrollbar overflow-y-auto p-6 sm:p-7">
              {/* Visor de la imagen full-page con no-scrollbar */}
              <div className="no-scrollbar relative h-[46vh] w-full overflow-y-auto rounded-2xl border border-white/15 bg-[#040914] shadow-inner sm:h-[52vh]">
                <img
                  src={proyectoActivo.imagenFull}
                  alt={`Diseño completo de ${proyectoActivo.nombre}`}
                  className="block h-auto w-full object-contain"
                />
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-[#00D285] uppercase">
                    {proyectoActivo.rubro}
                  </span>
                  <span className="text-xs text-slate-400">
                    {proyectoActivo.ubicacion}
                  </span>
                </div>

                <h3 className="mt-1 text-2xl font-extrabold text-white">
                  {proyectoActivo.nombre}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {proyectoActivo.objetivo}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Lo que se implementó para vender más:
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {proyectoActivo.resultadosClave.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D285]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <a
                    href="#contacto"
                    onClick={() => {
                      setTipoProyecto(`Similar a ${proyectoActivo.nombre}`);
                      setProyectoActivo(null);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00B4D8] to-[#00D285] px-6 py-3.5 text-sm font-extrabold text-[#040914] shadow-lg shadow-[#00D285]/20 transition hover:opacity-95"
                  >
                    Quiero una web así
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#030710] py-10 text-center text-xs text-slate-400">
        <p className="font-bold text-white">
          NODOLANDING • Desarrollo Web & Conversión
        </p>
        <p className="mt-1">© 2026 Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}