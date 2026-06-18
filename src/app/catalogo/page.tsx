import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Star,
  Globe,
  Eye,
  Filter,
  Handshake,
  Building2,
  TrendingUp,
  CheckCircle2,
  Hammer,
  Armchair,
  Wrench,
  Factory,
  MapPinned,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Catálogo de Empresas Afiliadas | Mexport Canada",
  description:
    "Conoce a las empresas que ya están haciendo negocios entre México y Canadá a través de nuestra red comercial binacional exclusiva.",
};

export default function Catalogo() {
  return (
    <>
      {/* ===== HERO — Centered text + bento mosaic background ===== */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-gray-900">
        {/* Bento mosaic background */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-1 opacity-20">
          <div className="relative col-span-2 row-span-2">
            <Image src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800" alt="" fill className="object-cover" priority />
          </div>
          <div className="relative">
            <Image src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <Image src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <Image src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=400" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <Image src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400" alt="" fill className="object-cover" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/50 to-gray-900/90"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gold-accent/20 backdrop-blur-sm text-gold-accent text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-gold-accent/30">
            <Globe className="w-4 h-4" />
            Red Comercial Binacional
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight max-w-4xl mx-auto">
            Socios Estratégicos{" "}
            <span className="text-gold-accent">Mexport</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Conoce a las empresas que ya están rompiendo fronteras y haciendo
            negocios entre México y Canadá. Esta no es una lista — es un club
            exclusivo de negocios.
          </p>

          {/* Stats row */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 lg:gap-16">
            <div className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-gold-accent">4+</p>
              <p className="text-sm text-gray-400 mt-1">Sectores activos</p>
            </div>
            <div className="w-px h-14 bg-white/20 hidden sm:block"></div>
            <div className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-green-cta">MX–CA</p>
              <p className="text-sm text-gray-400 mt-1">Corredor binacional</p>
            </div>
            <div className="w-px h-14 bg-white/20 hidden sm:block"></div>
            <div className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-red-primary">24h</p>
              <p className="text-sm text-gray-400 mt-1">Respuesta inicial</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SOCIO FUNDADOR / EMPRESA DESTACADA ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-red-primary/10 text-red-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              <Star className="w-4 h-4" />
              Socio Fundador
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Empresa <span className="text-green-cta">Destacada</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              La primera empresa en confiar en Mexport para su expansión
              internacional. Cuando otros ven que alguien ya dio el paso, la
              decisión se vuelve más fácil.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative">
                <Image
                  src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Empresa afiliada destacada - sector construcción"
                  width={800}
                  height={600}
                  className="object-cover w-full h-full min-h-[260px] sm:min-h-[400px]"
                />
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                  <span className="bg-gold-accent text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    SOCIO FUNDADOR
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                <div className="w-16 h-16 bg-red-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-red-primary" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  [Nombre de la Empresa]
                </h3>
                <p className="text-green-cta font-semibold mt-1">
                  Sector: Construcción
                </p>

                <p className="mt-6 text-gray-600 leading-relaxed">
                  Esta compañía fue la primera en confiar en el modelo Mexport
                  para expandir sus operaciones de construcción al mercado
                  canadiense. Gracias a nuestra intermediación, lograron
                  conectar con socios locales, navegar las regulaciones del CBO
                  y posicionar sus servicios en Ontario.
                </p>

                <blockquote className="mt-6 border-l-4 border-gold-accent pl-4 italic text-gray-500">
                  &ldquo;Mexport nos abrió las puertas que no sabíamos que
                  existían. Sin su asesoría, hubiéramos perdido meses tratando
                  de entender las normativas canadienses por nuestra
                  cuenta.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTORES EN DESARROLLO ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-green-cta/10 text-green-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              <TrendingUp className="w-4 h-4" />
              En Expansión
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Sectores en{" "}
              <span className="text-red-primary">desarrollo</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Estamos expandiendo nuestra cartera.{" "}
              <strong className="text-gray-900">
                Sé la primera empresa de tu sector en nuestra red exclusiva.
              </strong>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Construcción - Activo */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border-2 border-green-cta relative group hover:shadow-lg transition-shadow">
              <div className="relative h-36 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sector construcción"
                  width={400}
                  height={250}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-green-cta text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Activo
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Hammer className="w-4 h-4 text-green-cta" />
                  <h3 className="font-bold text-gray-900">Construcción</h3>
                </div>
                <p className="text-sm text-gray-500">1 empresa afiliada</p>
                <p className="text-xs text-gray-400 mt-2">Estructuras, permisos CBO, proyectos de infraestructura</p>
              </div>
            </div>

            {/* Metalúrgica */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 border-dashed relative group hover:shadow-lg hover:border-gold-accent transition-all">
              <div className="relative h-36 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sector metalúrgica"
                  width={400}
                  height={250}
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Próximamente
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-4 h-4 text-gold-accent" />
                  <h3 className="font-bold text-gray-900">Metalúrgica</h3>
                </div>
                <p className="text-sm text-green-cta font-medium">Sé el primero</p>
                <p className="text-xs text-gray-400 mt-2">Piezas de precisión, industria automotriz y aeroespacial</p>
              </div>
            </div>

            {/* Manufactura */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 border-dashed relative group hover:shadow-lg hover:border-gold-accent transition-all">
              <div className="relative h-36 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sector manufactura"
                  width={400}
                  height={250}
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Próximamente
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Factory className="w-4 h-4 text-gold-accent" />
                  <h3 className="font-bold text-gray-900">Manufactura</h3>
                </div>
                <p className="text-sm text-green-cta font-medium">Sé el primero</p>
                <p className="text-xs text-gray-400 mt-2">Textiles, productos artesanales, cadenas de distribución</p>
              </div>
            </div>

            {/* Importación de Muebles */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 border-dashed relative group hover:shadow-lg hover:border-gold-accent transition-all">
              <div className="relative h-36 overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sector importación de muebles"
                  width={400}
                  height={250}
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                />
                <span className="absolute top-3 left-3 bg-gold-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Próximamente
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Armchair className="w-4 h-4 text-gold-accent" />
                  <h3 className="font-bold text-gray-900">Importación de Muebles</h3>
                </div>
                <p className="text-sm text-green-cta font-medium">Sé el primero</p>
                <p className="text-xs text-gray-400 mt-2">Muebles artesanales, diseño mexicano, interiorismo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BENEFICIOS ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              ¿Por qué estar en{" "}
              <span className="text-green-cta">este catálogo?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-red-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-red-primary/20 transition-colors">
                <Eye className="w-7 h-7 text-red-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Visibilidad Binacional
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Exposición directa ante inversores y socios en caravanas
                comerciales y eventos de networking entre México y Canadá.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-cta/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-cta/20 transition-colors">
                <Filter className="w-7 h-7 text-green-cta" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Cero Fricción
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Nosotros nos encargamos del filtrado y la validación para que tú
                solo hables con prospectos calificados y listos para negociar.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-gold-accent/20 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-accent/30 transition-colors">
                <Handshake className="w-7 h-7 text-gold-accent" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Conexión Directa
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Funciona como un &ldquo;Amazon para negocios&rdquo;: el
                contacto es preciso y facilitado por nuestros brokers expertos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA: POSTULA TU EMPRESA ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                ¿Listo para formar parte de la red?
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Las empresas pioneras en cada sector serán las primeras en
                recibir conexiones cuando su categoría se active. No esperes a
                que tu competencia te gane el lugar.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Proceso de registro en menos de 1 minuto
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Evaluación personalizada de tu perfil empresarial
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-cta shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Sin costo de registro — la evaluación es gratuita
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-light rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
              <p className="text-sm text-gray-500 mb-6">
                Llena este breve formulario en menos de 1 minuto y nuestro
                equipo evaluará cómo integrarte a nuestra red comercial.
              </p>

              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre de contacto
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre de la empresa
                    </label>
                    <input
                      type="text"
                      placeholder="Tu empresa"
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
                    Sector de tu empresa
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all text-gray-600">
                    <option value="">Selecciona tu sector</option>
                    <option value="construccion">Construcción</option>
                    <option value="metalurgica">Metalúrgica</option>
                    <option value="manufactura">Manufactura</option>
                    <option value="importacion">Importación de productos</option>
                    <option value="otro">Otro sector</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción breve de tu empresa
                  </label>
                  <textarea
                    rows={3}
                    placeholder="¿Qué hace tu empresa y qué buscas en Canadá?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold py-4 rounded-xl transition-colors text-lg shadow-lg shadow-red-primary/20"
                >
                  Postula tu Empresa
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-center text-sm text-gray-500">
                  Sin costo. Nuestro equipo te contacta en 24 horas.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
