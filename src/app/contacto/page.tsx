import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Globe,
  QrCode,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto | Mexport Canada",
  description:
    "Contáctanos para iniciar tu expansión comercial entre México y Canadá. Respuesta garantizada en menos de 24 horas.",
};

export default function Contacto() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-light/30 to-white"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-cta/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-cta/10 text-green-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <MessageCircle className="w-4 h-4" />
                Contacto
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                Demos el{" "}
                <span className="text-red-primary">siguiente paso</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
                Como tu grupo de brokers, estamos listos para ayudarte a
                conectar tu empresa y hacer funcionar tus negocios
                internacionales. Hablemos de tu próximo gran negocio en Canadá.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Respuesta en 24h
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Sin compromiso
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-cta" />
                  Evaluación gratuita
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Contacto con el equipo Mexport Canada"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[480px]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FORMULARIO + INFO ===== */}
      <section className="py-20 lg:py-28 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Formulario - 3 columnas */}
            <div className="lg:col-span-3 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
              <p className="text-sm text-green-cta font-semibold mb-1">
                Formulario de contacto
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Hablemos de tu proyecto
              </h2>
              <p className="text-sm text-gray-500 mb-8">
                Completa este formulario en menos de 1 minuto y te contactaremos
                en las próximas 24 horas.
              </p>

              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre completo"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      placeholder="tu@empresa.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+52 o +1"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interés principal
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all text-gray-600">
                    <option value="">¿Cómo podemos ayudarte?</option>
                    <option value="conectar">
                      Conectar con empresas en Canadá
                    </option>
                    <option value="importar">
                      Importación de productos (ej. muebles)
                    </option>
                    <option value="permisos">
                      Permisos y regulaciones (ej. CBO)
                    </option>
                    <option value="catalogo">
                      Unirme al catálogo de empresas
                    </option>
                    <option value="otro">Otros</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuéntanos sobre tu proyecto (opcional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="¿Qué tipo de negocio tienes y qué estás buscando?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-light focus:ring-2 focus:ring-green-cta/20 focus:border-green-cta outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-red-primary hover:bg-red-primary-hover text-white font-semibold py-4 rounded-xl transition-colors text-lg shadow-lg shadow-red-primary/20"
                >
                  Inicia tu expansión
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-center text-sm text-gray-500">
                  Sin compromiso. Sin costos ocultos. Respuesta en 24 horas.
                </p>
              </form>
            </div>

            {/* Info lateral - 2 columnas */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contacto directo */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-6">
                  Contacto directo
                </h3>

                <div className="space-y-5">
                  <a
                    href="mailto:info@mexportcanada.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center group-hover:bg-green-cta/20 transition-colors">
                      <Mail className="w-5 h-5 text-green-cta" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-semibold text-gray-900 group-hover:text-green-cta transition-colors">
                        info@mexportcanada.com
                      </p>
                    </div>
                  </a>

                  <a href="tel:+1XXXXXXXXXX" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center group-hover:bg-green-cta/20 transition-colors">
                      <Phone className="w-5 h-5 text-green-cta" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Teléfono</p>
                      <p className="font-semibold text-gray-900 group-hover:text-green-cta transition-colors">
                        +1 (xxx) xxx-xxxx
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/1XXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-green-cta/10 rounded-xl flex items-center justify-center group-hover:bg-green-cta/20 transition-colors">
                      <MessageCircle className="w-5 h-5 text-green-cta" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">WhatsApp</p>
                      <p className="font-semibold text-gray-900 group-hover:text-green-cta transition-colors">
                        Escríbenos directo
                      </p>
                    </div>
                  </a>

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
                </div>
              </div>

              {/* QR Code */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold-accent/20 rounded-xl flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-gold-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Código QR
                    </h3>
                    <p className="text-sm text-gray-500">
                      ¿Nos conociste en un evento?
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Si escaneaste el código QR de nuestra tarjeta de
                  presentación, estás en el lugar correcto. Llena el formulario
                  y te contactamos directamente.
                </p>
              </div>

              {/* Visión */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-gold-accent" />
                  <h3 className="text-lg font-bold">
                    El &ldquo;Amazon para negocios&rdquo;
                  </h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Al contactarnos, das el primer paso para unirte a nuestra
                  plataforma de interconexión, diseñada para que no pierdas
                  oportunidades y hagas negocios como en un
                  &ldquo;Amazon para empresas&rdquo;. Somos tu punto broker de
                  confianza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
