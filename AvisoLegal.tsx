import React from 'react';

const AvisoLegal: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Aviso Legal y Términos de Uso
        </h1>

        <div className="space-y-8">
          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              1.1. Datos identificativos del responsable
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <strong>Denominación social:</strong> MAGMA 500 LLC.<br/>
              <strong>EIN:</strong> 35-2780706.<br/>
              <strong>Domicilio:</strong> 205 VISTA OESTE ST NW SUITE E 1267, ALBUQUERQUE NM 87120, Estados Unidos.<br/>
              <strong>Email:</strong> admin@xpansionempresarial.com.<br/>
              <strong>Actividad:</strong> Venta de formación y mentoría de negocios.
            </p>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              1.2. Finalidad de la página web
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Información sobre programas y formaciones.</li>
              <li>Venta de servicios de formación y mentoría.</li>
              <li>Gestión de la relación comercial.</li>
              <li>Respuesta a dudas por email.</li>
            </ul>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              1.3. Usuarios
            </h2>
            <p className="text-gray-300 leading-relaxed">
              El acceso y/o uso de este sitio web atribuye la condición de USUARIO, que acepta los presentes términos de uso.
            </p>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              1.4. Uso del sitio web y captura de información
            </h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2 text-white">1.4.1. Uso del sitio web</h3>
              <p className="text-gray-300 leading-relaxed">
                El USUARIO asume la responsabilidad del uso de la web y se compromete a un uso adecuado,
                no empleándola para actividades ilícitas, difundir propaganda discriminatoria,
                provocar daños, o intentar acceder a cuentas de otros usuarios.
              </p>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              2. Propiedad Intelectual e Industrial
            </h2>
            <p className="text-gray-300 leading-relaxed">
              MAGMA 500 LLC es titular de todos los derechos de propiedad intelectual e industrial
              de su página web y de los elementos contenidos en la misma. Quedan expresamente
              prohibidas la reproducción, distribución y comunicación pública de los contenidos sin autorización.
            </p>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              3. Exclusión de Garantías y Responsabilidad
            </h2>
            <p className="text-gray-300 leading-relaxed">
              MAGMA 500 LLC no se hace responsable de los daños y perjuicios que pudieran ocasionar
              por errores u omisiones en los contenidos, o por la indisponibilidad del sitio web.
            </p>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              4. Política de Privacidad
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Los datos personales proporcionados por los usuarios serán tratados conforme a lo establecido
              en nuestra Política de Privacidad disponible en este sitio web.
            </p>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              5. Legislación aplicable y jurisdicción
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Para la resolución de todas las controversias o cuestiones relacionadas con este sitio web,
              las partes se someten a la legislación de los Estados Unidos y a los tribunales de Albuquerque, NM.
            </p>
          </section>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-sm">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="/"
            className="inline-block bg-[#29bd72] text-black font-bold py-3 px-8 rounded-lg hover:bg-[#24a865] transition-colors"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
};

export default AvisoLegal;