import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Handshake,
  ShieldCheck,
  Briefcase,
  ClipboardList,
  Search,
  Rocket,
  ChevronDown,
  CheckCircle2,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios | Mexport Canada",
  description:
    "Conexión comercial estratégica, gestión de permisos y asesoría sectorial para empresas que buscan expandirse entre México y Canadá.",
};

const faqs = [
  {
    q: "¿Cuánto tiempo toma el proceso de conexión?",
    a: "Depende de la complejidad, pero generalmente en 2 a 4 semanas ya tenemos un panorama claro de las regulaciones y contactos potenciales para tu empresa. La primera evaluación la hacemos en 24 horas.",
  },
  {
    q: "¿Qué industrias o sectores abarcan?",
    a: "Actualmente trabajamos con construcción, metalúrgica, manufactura e importación de productos (como muebles). Nuestra red se expande constantemente según la demanda de nuestra comunidad.",
  },
  {
    q: "¿Cómo protegen la información de mi empresa?",
    a: "Tu información es tratada con absoluta confidencialidad. Solo compartimos tus datos con posibles socios comerciales previa autorización tuya. Nunca vendemos ni distribuimos información a terceros.",
  },
  {
    q: "¿Necesito tener experiencia en comercio internacional?",
    a: "Para nada. Precisamente existimos para simplificarte todo el proceso. Ya sea que estés exportando por primera vez o buscando nuevos mercados, te acompañamos de principio a fin.",
  },
  {
    q: "¿Tiene algún costo la evaluación inicial?",
    a: "No. La primera evaluación de tu proyecto es completamente gratuita y sin compromiso. Analizamos tu caso y te explicamos exactamente cómo podemos ayudarte antes de que tomes cualquier decisión.",
  },
];

export default function Servicios() {
  return (
    <>
      {/* ===== HERO — Full-width image with centered overlay ===== */}
      <section className="relative pt-16 min-h-[70vh] sm:min-h-[85vh] flex items-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Equipo profesional asesorando negocios internacionales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/60 to-gray-900/80"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 sm:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-white/20">
              <Briefcase className="w-4 h-4" />
              Nuestros Servicios
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Expandir tu negocio a Canadá{" "}
              <span className="text-gold-accent">nunca fue tan fácil</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Como tu &ldquo;punto broker&rdquo;, nos encargamos de las
              barreras legales y operativas para que tú te enfoques en lo que
              mejor sabes hacer: cerrar negocios.
            </p>

            <div className="mt-10">
              <a
                href="#evaluacion"
                className="inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold px-8 py-4 rounded-full text-lg transition-all shadow-lg shadow-red-primary/30"
              >
                Solicita tu evaluación gratuita
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Floating service indicator cards */}
          <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center">
              <Handshake className="w-7 h-7 text-gold-accent mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">Conexión B2B</p>
              <p className="text-gray-300 text-xs mt-1">Brokerage estratégico</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center">
              <ShieldCheck className="w-7 h-7 text-green-cta mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">Permisos y CBO</p>
              <p className="text-gray-300 text-xs mt-1">Compliance internacional</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center">
              <Briefcase className="w-7 h-7 text-red-primary mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">Asesoría sectorial</p>
              <p className="text-gray-300 text-xs mt-1">Expertise por industria</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAS: PROBLEMA - AGITACIÓN - SOLUCIÓN ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Exportar debería ser una oportunidad,{" "}
              <span className="text-red-primary">no un dolor de cabeza</span>
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Regulaciones extranjeras que cambian constantemente. Normativas de
              construcción que requieren escalar al CBO. Permisos que nadie te
              explica. Contactos que se pierden después de cada evento
              comercial. ¿Te suena familiar?
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              <strong className="text-gray-900">
                No tienes que resolver todo esto solo.
              </strong>{" "}
              Mexport Canada es el grupo de brokers experto que absorbe toda esa
              complejidad para que tú solo te preocupes por una cosa: hacer
              crecer tu negocio.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SERVICIOS PAQUETIZADOS ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Tres pilares para tu{" "}
              <span className="text-green-cta">expansión internacional</span>
            </h2>
          </div>

          {/* Servicio 1 */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 lg:mb-20">
            <div className="relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Conexión comercial estratégica B2B"
                  width={800}
                  height={500}
                  className="object-cover w-full h-[240px] sm:h-[300px] lg:h-[380px]"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -right-4 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-red-primary/10 rounded-xl flex items-center justify-center">
                  <Handshake className="w-6 h-6 text-red-primary" />
                </div>
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-red-primary uppercase tracking-wider">
                Servicio 01
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
                Conexión Comercial Estratégica
              </h3>
              <p className="text-lg text-gray-500 mt-1">Brokerage B2B</p>

              <p className="mt-6 text-gray-600 leading-relaxed">
                Funcionamos como la plataforma de interconexión para negocios
                afines. Identificamos empresas canadienses que buscan
                exactamente lo que tú ofreces — y empresas mexicanas que
                necesitan lo que Canadá produce.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Filtrado y validación de prospectos comerciales
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Presentaciones estratégicas entre empresas complementarias
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Seguimiento activo hasta el cierre del negocio
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Servicio 2 */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 lg:mb-20">
            <div className="order-2 lg:order-1">
              <span className="text-sm font-bold text-green-cta uppercase tracking-wider">
                Servicio 02
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
                Gestión de Permisos y Regulaciones
              </h3>
              <p className="text-lg text-gray-500 mt-1">
                Compliance Internacional
              </p>

              <p className="mt-6 text-gray-600 leading-relaxed">
                Las normativas canadienses pueden ser un laberinto. Desde
                escalar documentación al CBO para permisos de construcción
                hasta descifrar regulaciones de importación para productos
                específicos — nosotros hacemos el trabajo pesado.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Investigación de permisos y normativas vigentes
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Gestión de documentación ante organismos regulatorios (CBO)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Asesoría en cumplimiento legal para operar en Canadá
                  </p>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Gestión de documentos y regulaciones"
                  width={800}
                  height={500}
                  className="object-cover w-full h-[240px] sm:h-[300px] lg:h-[380px]"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-green-cta" />
                </div>
              </div>
            </div>
          </div>

          {/* Servicio 3 */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Asesoría sectorial especializada"
                  width={800}
                  height={500}
                  className="object-cover w-full h-[240px] sm:h-[300px] lg:h-[380px]"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -right-4 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gold-accent/20 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-gold-accent" />
                </div>
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-gold-accent uppercase tracking-wider">
                Servicio 03
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
                Asesoría Sectorial Especializada
              </h3>
              <p className="text-lg text-gray-500 mt-1">
                Expertise por Industria
              </p>

              <p className="mt-6 text-gray-600 leading-relaxed">
                Cada industria tiene sus propias reglas. No es lo mismo importar
                muebles que gestionar un proyecto de construcción a gran escala.
                Adaptamos nuestra asesoría a tu nicho específico.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Construcción y proyectos de infraestructura
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Metalúrgica, manufactura e industria pesada
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Importación de productos (muebles, materiales, etc.)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CÓMO FUNCIONA ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Tres pasos.{" "}
              <span className="text-green-cta">Así de simple.</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Diseñamos nuestro proceso para que inviertas el mínimo esfuerzo y
              obtengas el máximo resultado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-red-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                1
              </div>
              <div className="w-14 h-14 bg-red-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 mt-2">
                <ClipboardList className="w-7 h-7 text-red-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Nos cuentas tu proyecto
              </h3>
              <p className="text-gray-600 text-sm">
                Llena un formulario rápido con la información básica de tu
                empresa y lo que estás buscando. Toma menos de 2 minutos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-green-cta rounded-full flex items-center justify-center text-white font-bold text-sm">
                2
              </div>
              <div className="w-14 h-14 bg-green-cta/10 rounded-xl flex items-center justify-center mx-auto mb-6 mt-2">
                <Search className="w-7 h-7 text-green-cta" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Evaluamos tu viabilidad
              </h3>
              <p className="text-gray-600 text-sm">
                Analizamos las regulaciones, permisos y posibles conexiones
                comerciales para tu industria. Te entregamos un panorama claro.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gold-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                3
              </div>
              <div className="w-14 h-14 bg-gold-accent/20 rounded-xl flex items-center justify-center mx-auto mb-6 mt-2">
                <Rocket className="w-7 h-7 text-gold-accent" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Iniciamos las conexiones
              </h3>
              <p className="text-gray-600 text-sm">
                Te presentamos a tus futuros socios comerciales y te
                acompañamos hasta el cierre del negocio. Sin sorpresas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQs ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Preguntas{" "}
              <span className="text-green-cta">frecuentes</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Resolvemos tus dudas antes de que tengas que preguntar.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-gray-light rounded-2xl border border-gray-100"
              >
                <summary className="flex items-center justify-between cursor-pointer p-4 sm:p-6 text-gray-900 font-semibold text-sm sm:text-base">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-gray-600 leading-relaxed text-sm sm:text-base">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section id="evaluacion" className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative">
                <Image
                  src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Evaluación gratuita de tu proyecto"
                  width={800}
                  height={600}
                  className="object-cover w-full h-full min-h-[280px] sm:min-h-[400px]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent lg:bg-gradient-to-t"></div>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8">
                  <div className="flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                    <Clock className="w-8 h-8 text-green-cta" />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">
                        15 minutos de asesoría gratuita
                      </p>
                      <p className="text-xs text-gray-500">
                        Evaluamos tu caso sin costo ni compromiso
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Hablemos de tu proyecto
                </h2>
                <p className="mt-3 text-gray-600">
                  Solicita tu evaluación gratuita de 15 minutos. Analizamos tu
                  industria, tus necesidades y te mostramos exactamente cómo
                  conectarte con el mercado canadiense.
                </p>

                <form className="mt-8 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                    <input
                      type="text"
                      placeholder="Tu empresa"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="tu@empresa.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                  />
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all text-gray-600">
                    <option value="">¿En qué industria operas?</option>
                    <option value="construccion">Construcción</option>
                    <option value="metalurgica">Metalúrgica</option>
                    <option value="manufactura">Manufactura</option>
                    <option value="importacion">Importación de productos</option>
                    <option value="otro">Otra industria</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold py-4 rounded-xl transition-colors text-lg shadow-lg shadow-red-primary/20"
                  >
                    Solicita tu evaluación gratuita
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-center text-sm text-gray-500">
                    Sin costo. Sin compromiso. Te contactamos en 24 horas.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
