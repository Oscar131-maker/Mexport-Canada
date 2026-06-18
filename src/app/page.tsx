import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Handshake,
  ShieldCheck,
  Building2,
  Users,
  Mail,
  Phone,
  MapPin,
  QrCode,
  ChevronRight,
  CheckCircle2,
  Hammer,
  Armchair,
  Factory,
  Wrench,
  MapPinned,
} from "lucide-react";

export default function Home() {
  return (
    <>
      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-light/30 to-white"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-cta/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-primary/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-cta/10 text-green-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Globe className="w-4 h-4" />
                Tu puente comercial México–Canadá
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                El mercado canadiense{" "}
                <span className="text-red-primary">no tiene</span>{" "}
                <span className="text-red-primary">por qué ser difícil</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
                Somos el grupo de brokers que conecta tu empresa con oportunidades
                reales en Canadá. Sin complicaciones, sin barreras: solo
                resultados comerciales.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold px-8 py-4 rounded-full text-lg transition-all shadow-lg shadow-red-primary/20 hover:shadow-xl hover:shadow-red-primary/30"
                >
                  Conéctate hoy
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-green-cta text-gray-700 hover:text-green-cta font-semibold px-8 py-4 rounded-full text-lg transition-all"
                >
                  Descubre cómo funciona
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Sin costos ocultos
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Respuesta en 24h
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Red verificada
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Equipo de negocios internacionales colaborando"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[240px] sm:h-[340px] lg:h-[500px]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="hidden sm:block absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-cta/10 rounded-full flex items-center justify-center">
                    <Globe className="w-5 h-5 text-green-cta" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">México – Canadá</p>
                    <p className="text-xs text-gray-500">Conexiones activas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: SERVICES ===== */}
      <section id="servicios" className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Exportar es complejo.{" "}
              <span className="text-green-cta">Nosotros lo simplificamos.</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Lidiar con regulaciones extranjeras, buscar socios confiables y
              navegar trámites internacionales consume tiempo y energía. Mexport
              hace el trabajo pesado por ti.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
              <div className="w-14 h-14 bg-red-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-primary/20 transition-colors">
                <Handshake className="w-7 h-7 text-red-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Conexiones comerciales
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Identificamos y conectamos tu negocio con empresas canadienses
                que buscan exactamente lo que ofreces. Sin intermediarios
                innecesarios.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
              <div className="w-14 h-14 bg-green-cta/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-cta/20 transition-colors">
                <ShieldCheck className="w-7 h-7 text-green-cta" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Permisos y regulaciones
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Investigamos y gestionamos los permisos, normativas y
                regulaciones que tu empresa necesita para operar legalmente en
                Canadá.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
              <div className="w-14 h-14 bg-gold-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-accent/30 transition-colors">
                <Building2 className="w-7 h-7 text-gold-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Asesoría integral
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Desde la exploración del mercado hasta el cierre de negocios, te
                acompañamos en cada paso de tu expansión internacional.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="/servicios"
              className="inline-flex items-center gap-2 text-green-cta hover:text-green-cta-hover font-semibold transition-colors"
            >
              Ver todos nuestros servicios
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: COMMERCIAL NETWORK ===== */}
      <section id="red" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Únete a las empresas que{" "}
                <span className="text-red-primary">
                  ya están cerrando negocios
                </span>
              </h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Nuestra red de empresas afiliadas crece cada día. Al formar
                parte de la comunidad Mexport, tu negocio gana visibilidad ante
                compradores y socios que buscan activamente lo que tú ofreces.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-cta/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Perfil de empresa visible</strong> para toda la red
                    de compradores canadienses y mexicanos
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-cta/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Conexiones directas</strong> con empresas de
                    construcción, metalurgia, manufactura y más
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-cta/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Plataforma en expansión</strong> — sé de los
                    primeros en posicionarte en nuestro catálogo
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="/catalogo"
                  className="inline-flex items-center gap-2 bg-green-cta hover:bg-green-cta-hover text-white font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Ver Catálogo de Empresas
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Network Visual */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl relative">
                <Image
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Red de empresas colaborando internacionalmente"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[320px] sm:h-[400px] lg:h-[480px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="w-8 h-8 bg-red-primary/10 rounded-lg flex items-center justify-center mb-2">
                        <Building2 className="w-4 h-4 text-red-primary" />
                      </div>
                      <p className="font-semibold text-gray-900 text-sm">Construcción</p>
                      <p className="text-xs text-gray-500">Empresas activas</p>
                    </div>
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="w-8 h-8 bg-green-cta/10 rounded-lg flex items-center justify-center mb-2">
                        <Building2 className="w-4 h-4 text-green-cta" />
                      </div>
                      <p className="font-semibold text-gray-900 text-sm">Metalúrgica</p>
                      <p className="text-xs text-gray-500">Próximamente</p>
                    </div>
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="w-8 h-8 bg-gold-accent/20 rounded-lg flex items-center justify-center mb-2">
                        <Building2 className="w-4 h-4 text-gold-accent" />
                      </div>
                      <p className="font-semibold text-gray-900 text-sm">Manufactura</p>
                      <p className="text-xs text-gray-500">Próximamente</p>
                    </div>
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-sm flex items-center justify-center">
                      <p className="text-sm text-gray-500 text-center">+ Más sectores</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3.5: AFFILIATE COMPANIES PREVIEW ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Empresas que ya{" "}
              <span className="text-green-cta">confían en Mexport</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Conoce a algunos de los negocios que están haciendo crecer sus
              operaciones entre México y Canadá a través de nuestra plataforma.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Company 1 — Construcción (activa) */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Torres de Acero S.A. de C.V."
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-green-cta text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Activa
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Hammer className="w-4 h-4 text-red-primary" />
                  <span className="text-xs font-semibold text-red-primary uppercase tracking-wider">Construcción</span>
                </div>
                <h3 className="font-bold text-gray-900">Torres de Acero S.A. de C.V.</h3>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                  <MapPinned className="w-3 h-3" /> Monterrey, MX → Ontario, CA
                </p>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  Estructuras metálicas y proyectos de construcción industrial con presencia en el mercado canadiense.
                </p>
              </div>
            </div>

            {/* Company 2 — Importación de Muebles */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Muebles Artesanos del Bajío"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  En proceso
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Armchair className="w-4 h-4 text-gold-accent" />
                  <span className="text-xs font-semibold text-gold-accent uppercase tracking-wider">Importación</span>
                </div>
                <h3 className="font-bold text-gray-900">Muebles Artesanos del Bajío</h3>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                  <MapPinned className="w-3 h-3" /> Guadalajara, MX → Toronto, CA
                </p>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  Muebles artesanales de madera y diseño mexicano para el mercado de interiorismo en Canadá.
                </p>
              </div>
            </div>

            {/* Company 3 — Metalúrgica */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="MetalMex Industrial"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  En proceso
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-4 h-4 text-green-cta" />
                  <span className="text-xs font-semibold text-green-cta uppercase tracking-wider">Metalúrgica</span>
                </div>
                <h3 className="font-bold text-gray-900">MetalMex Industrial</h3>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                  <MapPinned className="w-3 h-3" /> Querétaro, MX → Alberta, CA
                </p>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  Manufactura de piezas metálicas de precisión para la industria automotriz y aeroespacial.
                </p>
              </div>
            </div>

            {/* Company 4 — Manufactura */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Grupo Textil Oaxaca"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  En proceso
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Factory className="w-4 h-4 text-red-primary" />
                  <span className="text-xs font-semibold text-red-primary uppercase tracking-wider">Manufactura</span>
                </div>
                <h3 className="font-bold text-gray-900">Grupo Textil Oaxaca</h3>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                  <MapPinned className="w-3 h-3" /> Oaxaca, MX → Vancouver, CA
                </p>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  Productos textiles artesanales y sustentables para cadenas de distribución en Norteamérica.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 bg-green-cta hover:bg-green-cta-hover text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Ver el catálogo completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: ABOUT US ===== */}
      <section id="nosotros" className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* About Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Equipo profesional de Mexport Canada"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[280px] sm:h-[350px] lg:h-[450px]"
                />
              </div>
              <div className="hidden sm:block absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-red-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Punto Broker</p>
                    <p className="text-xs text-gray-500">De confianza</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-red-primary/10 text-red-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Users className="w-4 h-4" />
                Sobre Nosotros
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                No somos una agencia más.{" "}
                <span className="text-green-cta">
                  Somos tu socio estratégico.
                </span>
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Cuando una caravana comercial de 50 empresas mexicanas llegó a
                Toronto, el 95% se fue sin cerrar un solo negocio. Nosotros
                existimos para que eso no te pase. Mexport Canada nació de la
                necesidad real de conectar empresas que quieren crecer, pero no
                saben por dónde empezar en un mercado extranjero.
              </p>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Funcionamos como tu{" "}
                <strong className="text-gray-900">punto broker</strong>: una
                plataforma de confianza donde empresas mexicanas y canadienses se
                encuentran, negocian y cierran acuerdos — con nosotros facilitando
                cada paso del camino.
              </p>

              <div className="mt-10">
                <a
                  href="/sobre-nosotros"
                  className="inline-flex items-center gap-2 text-red-primary hover:text-red-primary-hover font-semibold transition-colors"
                >
                  Conoce más sobre nosotros
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: CONTACT ===== */}
      <section id="contacto" className="py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Da el primer paso.{" "}
                <span className="text-red-primary">Es gratis y toma 30 segundos.</span>
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Déjanos tus datos y un experto te contactará en menos de 24
                horas para evaluar tu perfil y mostrarte cómo podemos conectarte
                con el mercado canadiense.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-green-cta" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-gray-900">
                      info@mexportcanada.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-cta" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Teléfono</p>
                    <p className="font-semibold text-gray-900">
                      +1 (xxx) xxx-xxxx
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-cta" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ubicación</p>
                    <p className="font-semibold text-gray-900">
                      Toronto, Ontario, Canadá
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold-accent/20 rounded-xl flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-gold-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Código QR</p>
                    <p className="font-semibold text-gray-900">
                      Escanea desde nuestra tarjeta de presentación
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-light rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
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
                    ¿Qué tipo de conexión buscas?
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all text-gray-600">
                    <option value="">Selecciona una opción</option>
                    <option value="exportar">Quiero exportar a Canadá</option>
                    <option value="importar">Quiero importar desde Canadá</option>
                    <option value="socio">Busco un socio comercial</option>
                    <option value="permisos">Necesito asesoría en permisos</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Cuéntanos brevemente sobre tu negocio..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-primary hover:bg-red-primary-hover text-white font-semibold py-4 rounded-xl transition-colors text-lg shadow-lg shadow-red-primary/20"
                >
                  Enviar y recibir asesoría gratuita
                </button>
                <p className="text-center text-sm text-gray-500">
                  Sin compromiso. Te contactamos en menos de 24 horas.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
