import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Globe,
  Users,
  Target,
  TrendingUp,
  Building2,
  CheckCircle2,
  QrCode,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Mexport Canada",
  description:
    "Conoce la historia detrás de Mexport Canada: tu punto broker de confianza para conectar empresas entre México y Canadá.",
};

export default function SobreNosotros() {
  return (
    <>
      {/* ===== HERO — Asymmetric split with image backdrop and floating card ===== */}
      <section className="relative pt-16 overflow-hidden bg-gray-900 lg:min-h-[80vh] flex items-end">
        <Image
          src="https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Equipo de negocios internacionales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-gray-900/30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 sm:py-28 lg:py-32">
          <div className="lg:grid lg:grid-cols-5 lg:gap-12 items-end">
            {/* Text — 3 cols */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-white/20">
                <Users className="w-4 h-4" />
                Sobre Nosotros
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Tu puente directo para{" "}
                <span className="text-gold-accent">hacer negocios</span> entre
                México y Canadá
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl">
                Somos un grupo de brokers dedicados a facilitar y hacer
                funcionar las conexiones comerciales entre negocios y empresas
                de ambos países. Sin barreras. Sin complicaciones.
              </p>
            </div>

            {/* Floating stat card — 2 cols */}
            <div className="lg:col-span-2 mt-10 lg:mt-0">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/15">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-gold-accent">95%</p>
                    <p className="text-xs text-gray-300 mt-1">de empresas perdían la oportunidad</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-cta">24h</p>
                    <p className="text-xs text-gray-300 mt-1">tiempo de primera respuesta</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-primary">MX–CA</p>
                    <p className="text-xs text-gray-300 mt-1">corredor binacional exclusivo</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">4+</p>
                    <p className="text-xs text-gray-300 mt-1">sectores industriales</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NUESTRA HISTORIA ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Evento de networking empresarial"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[260px] sm:h-[340px] lg:h-[420px]"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <p className="text-3xl font-bold text-red-primary">95%</p>
                <p className="text-xs text-gray-500">
                  de las empresas perdieron
                  <br />
                  la oportunidad
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Una frustración que se convirtió en{" "}
                <span className="text-green-cta">misión</span>
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Todo comenzó en Toronto, cuando una caravana comercial trajo a
                decenas de empresas mexicanas con un solo objetivo: abrir
                puertas en el mercado canadiense. Durante días, empresarios de
                ambos lados intercambiaron tarjetas, compartieron ideas y
                soñaron con alianzas.
              </p>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Pero al terminar el evento, la realidad golpeó:{" "}
                <strong className="text-gray-900">
                  el 95% de las empresas se fueron sin cerrar un solo acuerdo.
                </strong>{" "}
                Los contactos se perdieron, las oportunidades se evaporaron y
                meses de preparación quedaron en nada.
              </p>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Mexport Canada nació de esa frustración. Decidimos que ninguna
                empresa debería volver a perder una oportunidad transnacional
                por falta de un intermediario confiable que mantenga vivas esas
                conexiones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MODELO: AMAZON PARA NEGOCIOS ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-cta/10 text-green-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Target className="w-4 h-4" />
                Nuestro Modelo
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Piensa en un{" "}
                <span className="text-red-primary">
                  &ldquo;Amazon para negocios&rdquo;
                </span>
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Funcionamos como tu{" "}
                <strong className="text-gray-900">punto broker</strong>: una
                plataforma centralizada donde las empresas mexicanas y
                canadienses se encuentran, se evalúan y cierran tratos — con
                nosotros facilitando cada paso.
              </p>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Nos encargamos de la parte más pesada: investigar permisos,
                descifrar regulaciones complejas (como escalar al CBO para
                proyectos de construcción) y filtrar los contactos para que tú
                solo hables con prospectos reales.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    <strong>Tú pones el negocio</strong> — nosotros ponemos las
                    conexiones, los permisos y la estructura
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    <strong>Cero burocracia para ti</strong> — gestionamos las
                    normativas del mercado canadiense
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    <strong>Contactos calificados</strong> — no enviamos spam,
                    conectamos negocios afines
                  </p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Plataforma de conexión de negocios"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[450px]"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-cta/10 rounded-full flex items-center justify-center">
                    <Globe className="w-5 h-5 text-green-cta" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Punto Broker
                    </p>
                    <p className="text-xs text-gray-500">Modelo centralizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VISIÓN A FUTURO ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gold-accent/20 text-gold-accent text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              <TrendingUp className="w-4 h-4" />
              Visión a Futuro
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Estamos construyendo la red comercial{" "}
              <span className="text-green-cta">más exclusiva</span> entre
              México y Canadá
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Hoy estamos en la etapa de crecimiento — y eso significa una
              oportunidad única para ti. Las empresas que se afilien ahora
              serán los pioneros de su sector dentro de nuestra plataforma.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-red-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-7 h-7 text-red-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Construcción
              </h3>
              <p className="text-gray-600 text-sm">
                Sector activo y en expansión. Ya estamos conectando empresas de
                construcción con el mercado canadiense.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-green-cta/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-7 h-7 text-green-cta" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Metalúrgica
              </h3>
              <p className="text-gray-600 text-sm">
                Subsección en desarrollo. Sé la primera empresa metalúrgica en
                posicionarse dentro de nuestra red.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-gold-accent/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-7 h-7 text-gold-accent" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Importación y Más
              </h3>
              <p className="text-gray-600 text-sm">
                Muebles, manufactura, servicios profesionales... Los sectores
                crecen según la demanda de nuestra comunidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA CONTACTO ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Cuéntanos tu proyecto y{" "}
                <span className="text-red-primary">te conectamos</span>
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Déjanos tus datos sin compromiso para evaluar los permisos y
                regulaciones de tu industria. Un experto de nuestro equipo te
                contactará en menos de 24 horas.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-accent/20 rounded-xl flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-gold-accent" />
                </div>
                <p className="text-sm text-gray-600">
                  ¿Nos conociste en un evento? Escanea el código QR de nuestra
                  tarjeta de presentación para llegar directamente aquí.
                </p>
              </div>
            </div>

            <div className="bg-gray-light rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
              <p className="text-sm text-gray-500 mb-6">
                Completa este formulario en menos de 1 minuto.
              </p>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="tu@empresa.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuéntanos brevemente tu proyecto
                  </label>
                  <textarea
                    rows={3}
                    placeholder="¿Qué tipo de conexión buscas?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold py-4 rounded-xl transition-colors text-lg shadow-lg shadow-red-primary/20"
                >
                  Cuéntanos tu proyecto y te conectamos
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-center text-sm text-gray-500">
                  Sin compromiso. Respuesta garantizada en 24 horas.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
