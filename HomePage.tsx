import React, { useState, useEffect } from 'react';

// --- HELPER COMPONENTS (Defined outside main component) ---

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  isPrimary?: boolean;
}

const CTAButton: React.FC<CTAButtonProps> = ({ children, href = '#', className = '', isPrimary = true }) => {
  const primaryStyles = 'bg-[#29bd72] text-black shadow-md shadow-[#29bd72]/30 hover:shadow-lg hover:shadow-[#29bd72]/50 hover:bg-[#24a865]';
  const secondaryStyles = 'bg-transparent text-[#29bd72] border-2 border-[#29bd72] hover:bg-[#29bd72]/10';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block font-bold py-3 px-8 rounded-lg text-center transform transition duration-300 hover:scale-105 ${isPrimary ? primaryStyles : secondaryStyles} ${className}`}
    >
      {children}
    </a>
  );
};

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Section: React.FC<SectionProps> = ({ children, className = '', id }) => (
  <section id={id} className={`py-16 md:py-24 px-6 md:px-8 lg:px-16 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const CrossIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

// --- ICON COMPONENTS ---
const StrategyIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
);

const GroupIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
);

const SupportIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const EventsIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const PlatformIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const ProcessIcon = () => (
    <svg className="h-6 w-6 text-[#29bd72] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);

const HomePage: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const bookingLink = "https://api.leadconnectorhq.com/widget/booking/2cRPJlLNJao3XgBIzphN";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const howWeWorkItems = [
        { text: "Acompañamiento individual estratégico.", icon: <StrategyIcon /> },
        { text: "Sesiones grupales de implementación.", icon: <GroupIcon /> },
        { text: "Soporte técnico continuo.", icon: <SupportIcon /> },
        { text: "Eventos presenciales cada 3 meses.", icon: <EventsIcon /> },
        { text: "Plataforma formativa completa, sin paja y 100 % aplicable.", icon: <PlatformIcon /> },
        { text: "Procesos, plantillas y guiones validados que solo tendrás que adaptar a tu cliente.", icon: <ProcessIcon /> }
    ];

  return (
    <div className="bg-black text-white font-['Poppins']">
        {/* Sticky Header */}
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-sm shadow-lg shadow-green-500/10' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <a href="/">
                    <img src="http://xpansionempresarial.com/wp-content/uploads/2025/11/XpansionEmpresarial.png" alt="Xpansión Empresarial Logo" className="h-40 w-auto" />
                </a>
                <CTAButton href={bookingLink} className="hidden md:inline-block py-2 px-6">Agenda tu sesión</CTAButton>
            </div>
        </header>

        <main>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center text-center pt-24 pb-12 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('http://xpansionempresarial.com/wp-content/uploads/2025/11/FondoXE-copia.jpg')" }}>
                    <div className="absolute inset-0 bg-black opacity-30"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/20 rounded-full filter blur-3xl animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-72 h-72 bg-green-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-sm md:text-base font-semibold uppercase tracking-widest text-[#29bd72] mb-4">PROGRAMA DE ACELERACIÓN DE NEGOCIOS</h1>
                    <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-10" style={{textShadow: '0 2px 10px rgba(41, 189, 114, 0.3)'}}>
                        Transforma tu negocio en un modelo sólido, con ventas estables, predecibles y sin estrategias agotadoras.
                    </h2>
                    <CTAButton href={bookingLink} className="text-lg">
                        👉 Agenda tu sesión de diagnóstico gratuita
                    </CTAButton>
                </div>
            </section>

            {/* Problem Statement Section */}
            <Section className="bg-gradient-to-b from-black via-black/95 to-black">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">Cuando tu crecimiento depende solo de ti</h2>
                    <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-5xl mx-auto">
                        Llega un punto en el que el negocio deja de avanzar, no por falta de talento… sino porque todo depende de ti.
                    </p>
                </div>

                <div className="space-y-8 text-center">
                    <div className="space-y-4">
                        <p className="text-lg md:text-xl text-gray-300">De tu energía, de tu constancia, de tus ganas.</p>
                        <p className="text-lg md:text-xl text-gray-300">Y aunque desde fuera parezca que todo va bien, por dentro sientes que no puedes sostenerlo mucho más.</p>
                        <p className="text-lg md:text-xl text-gray-300">Has probado estrategias, formaciones y lanzamientos. Pero los ingresos siguen siendo irregulares. Y cada mes toca empezar de cero otra vez.</p>
                    </div>

                    <div className="mt-12">
                        <h3 className="text-2xl md:text-3xl font-bold text-[#29bd72] mb-8">Lo que te trajo hasta aquí ya no te llevará más lejos</h3>
                        <div className="grid md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
                            <div>
                                <p className="text-lg text-gray-300 mb-4">Durante años, la visibilidad, los directos y los lanzamientos eran la única forma de crecer. Pero el mercado ha cambiado.</p>
                                <p className="text-lg text-gray-300">Tu cliente ya no compra por impulso: busca confianza, resultados y estructura.</p>
                            </div>
                            <div>
                                <p className="text-lg text-gray-300">Seguir repitiendo el mismo patrón solo te mantiene en la rueda. Más horas. Más esfuerzo. Menos libertad. No se trata de hacer más, sino de construir algo que funcione aunque tú no estés empujando.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Solution Section */}
            <Section className="bg-gradient-to-b from-black to-black relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#29bd72]/10 via-transparent to-[#29bd72]/5"></div>
                <div className="relative z-10">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-bold text-[#29bd72] mb-6">La nueva manera de crecer (sin perder el control)</h3>
                        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
                            La expansión real ocurre cuando tu negocio tiene una base sólida. Y eso significa construir un sistema que te genere ventas estables y predecibles, mes tras mes.
                        </p>
                    </div>

                    <div className="relative flex justify-center mb-16">
                        <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-[#29bd72]/30 to-[#29bd72]/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                            <div className="text-center">
                                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-[#29bd72]/20 to-transparent rounded-lg animate-pulse"></div>
                                <p className="text-xs md:text-sm text-gray-400">Sistema de Ventas Predecible</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-12">Los 3 pilares del sistema</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: "Oferta de Alta Conversión", desc: "Una oferta que se vende sola porque resuelve un problema real." },
                                { title: "Programa Transformacional", desc: "Un programa de alto valor que crea resultados, reputación y recurrencia." },
                                { title: "Sistema de Ventas Predecible", desc: "Un sistema que te permite generar oportunidades de forma constante y con estructura." }
                            ].map((item, index) => (
                                <div key={index} className="bg-gradient-to-b from-gray-900/90 to-black/90 border border-gray-800 rounded-lg p-8 hover:border-[#29bd72]/50 transition-colors">
                                    <h4 className="text-xl font-semibold text-white mb-4">{item.title}</h4>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12">
                            <CTAButton href={bookingLink} className="text-lg">
                                👉 Descubre cómo aplicar este sistema a tu negocio
                            </CTAButton>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Target Audience Section */}
            <Section className="bg-gradient-to-b from-black to-black relative">
                <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Si estás en este punto, esto es para ti</h3>

                <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    <div className="space-y-8">
                        <h4 className="text-2xl md:text-3xl font-semibold text-[#29bd72]">Es para ti si…</h4>
                        <div className="space-y-6">
                            {[
                                "Ya tienes un negocio funcionando, con una promesa validada.",
                                "Estás empezando, y aunque aún no generas ingresos, sabes exactamente lo que quieres aportar a tus clientes.",
                                "Quieres crecer, y estás dispuesta a dar el salto porque en el fondo sabes que estás lista para ello.",
                                "Buscas dejar de perder tiempo con programas vacíos de valor y quieres una guía clara, con acompañamiento real de personas que ya han logrado los resultados que estás buscando."
                            ].map((item, index) => (
                                <div key={index} className="flex items-start space-x-4">
                                    <CheckIcon />
                                    <p className="text-lg text-gray-300 leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-2xl md:text-3xl font-semibold text-red-500">No es para ti si…</h4>
                        <div className="space-y-6">
                            {[
                                "No tienes ni idea de qué quieres emprender.",
                                "Estás buscando lograr libertad de vida y financiera sin trabajar.",
                                "Buscas una fórmula mágica que te lleve adonde quieres rápido y sin esfuerzo.",
                                "No estás dispuest@ a liderar tu propio proceso de transformación."
                            ].map((item, index) => (
                                <div key={index} className="flex items-start space-x-4">
                                    <CrossIcon />
                                    <p className="text-lg text-gray-300 leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* Results Section */}
            <Section className="bg-gradient-to-b from-black via-black/95 to-black relative">
                <div className="text-center mb-16">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Lo que puedes esperar de este proceso</h3>
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
                        En este programa vas a diseñar, construir y activar tu sistema de ventas predecible, con una estrategia personalizada a tu negocio.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {[
                        "Crecimiento estable y sostenido.",
                        "Clientes de alto valor, sin persecución ni descuentos.",
                        "Más libertad, más claridad y un negocio que funciona."
                    ].map((item, index) => (
                        <div key={index} className="text-center">
                            <h4 className="text-xl md:text-2xl font-bold text-[#29bd72] mb-4">{item}</h4>
                        </div>
                    ))}
                </div>
            </Section>

            {/* How We Work Section */}
            <Section className="bg-gradient-to-b from-black to-black relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#29bd72]/5 via-transparent to-[#29bd72]/5"></div>
                <div className="relative z-10">
                    <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Cómo trabajamos contigo</h3>
                    <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto mb-16 leading-relaxed">
                        Combinamos acompañamiento estratégico individual, mentorías grupales y espacios de conexión presencial para que no te quedes en la teoría: avances, implementes y veas resultados reales.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {howWeWorkItems.map((item, index) => (
                            <div key={index} className="flex items-start space-x-4 bg-black/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-[#29bd72]/50 transition-colors">
                                <div className="flex-shrink-0 mt-1">{item.icon}</div>
                                <p className="text-lg text-gray-300 leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Philosophy Section */}
            <Section className="bg-gradient-to-b from-black via-black to-black relative">
                <div className="max-w-4xl mx-auto text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-12">Nuestra forma de entender la expansión</h3>
                    <div className="space-y-8 text-lg md:text-xl text-gray-300 leading-relaxed">
                        <p>
                            En Xpansión Empresarial entendemos la expansión como algo más que crecer en facturación. Para nosotros, expandirse significa construir un negocio que puedas sostener, escalar y disfrutar, sin depender de tu energía ni de estrategias agotadoras.
                        </p>
                        <p>
                            Acompañamos a mentores, coaches y terapeutas a diseñar negocios sólidos, rentables y predecibles, basados en tres pilares fundamentales: una oferta de alta conversión, un programa transformacional y un sistema de ventas predecible.
                        </p>
                        <p>
                            Nuestro enfoque combina estrategia, estructura y acompañamiento real, para que dejes de reaccionar y empieces a liderar tu crecimiento con claridad. Porque la expansión no consiste en hacer más, sino en hacer lo correcto, de forma constante y sostenible.
                        </p>
                    </div>
                </div>
            </Section>

            {/* About Eli Section */}
            <Section className="bg-gradient-to-b from-black via-black/95 to-black relative">
                <div className="text-center mb-16">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Quién está detrás de todo esto?</h3>
                    <div className="flex justify-center mb-12">
                        <img
                            src="https://elilorente.com/wp-content/uploads/2024/08/EliLorente-Isla23.jpg"
                            alt="Eli Lorente"
                            className="rounded-xl object-cover w-64 h-64 shadow-2xl shadow-[#29bd72]/20"
                        />
                    </div>
                    <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed">
                        <p>
                            Soy Eli Lorente, mentora de negocios digitales de mentoría, consultoría y formación.
                        </p>
                        <p>
                            Desde 2019, he ayudado a más de 100 coaches, consultoras y formadoras a posicionarse como referentes, generar ingresos constantes y construir negocios que les den la libertad que merecen.
                        </p>
                        <p>
                            Con más de 10 años de experiencia en marketing digital, desarrollé un método claro y efectivo para emprendedores que quieren resultados simples en un entorno saturado de estrategias complicadas. En menos de 90 días, aplicando mi metodología, mis clientes han duplicado su rentabilidad y alcanzado ingresos constantes.
                        </p>
                        <p>
                            Como cofundadora de Isla23, diseñé eventos exclusivos que reunieron a las marcas personales más influyentes de España, con más de 500 asistentes a nivel presencial. Hoy, trabajo con emprendedoras de negocios de coaching y formación que buscan escalar sus negocios sin renunciar a su calidad de vida.
                        </p>
                        <p>
                            Mi misión es transformar la forma en que emprendes, ayudándote a atraer clientes cualificados y construir un negocio sostenible que te ofrezca tiempo, libertad y plenitud.
                        </p>
                        <p className="text-2xl font-semibold text-[#29bd72] italic mt-12">
                            "La libertad llega cuando tu negocio puede respirar sin ti"
                        </p>
                    </div>
                </div>
            </Section>

            {/* Final CTA Section */}
            <Section className="bg-gradient-to-b from-black to-black relative overflow-hidden">
                <div className="text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">¿Lista para transformar tu negocio?</h3>
                    <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                        Agenda una sesión gratuita donde analizaremos tu negocio, detectaremos qué está frenando tu crecimiento y diseñaremos un plan claro para estabilizar y escalar tus resultados.
                    </p>
                    <CTAButton href={bookingLink} className="text-lg">
                        👉 Agenda tu sesión de diagnóstico gratuita
                    </CTAButton>
                </div>
            </Section>
        </main>

        {/* Footer */}
        <footer className="bg-black border-t border-gray-900 py-12 px-6">
            <div className="max-w-6xl mx-auto text-center">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 mb-8">
                    <div className="text-sm text-gray-400">
                        Copyright © 2025 Xpansión Empresarial · Todos los derechos reservados
                    </div>
                    <div className="flex space-x-6 text-sm">
                        <a href="/aviso-legal" className="text-gray-400 hover:text-[#29bd72] transition-colors">
                            Aviso Legal
                        </a>
                        <a href="/politica-ventas" className="text-gray-400 hover:text-[#29bd72] transition-colors">
                            Política de Ventas
                        </a>
                    </div>
                </div>
                <div className="text-xs text-gray-500">
                    Dirección: 205 Vista Oeste St NW Suite E 1267, Albuquerque, NM 87120 · EIN 35-2780706
                </div>
            </div>
        </footer>
    </div>
  );
};

export default HomePage;