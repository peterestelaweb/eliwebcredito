import React from 'react';

const PoliticaVentas: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Política de Ventas y Devolución
        </h1>

        <div className="space-y-8">
          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              1. Condiciones Generales de Venta
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Todas las ventas de productos y servicios formativos realizadas a través de aceleradora.xpansionempresarial.com
              se rigen por las siguientes condiciones generales:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>El cliente acepta estas condiciones al realizar cualquier compra.</li>
              <li>Los precios mostrados incluyen todos los impuestos aplicables.</li>
              <li>Los servicios digitales se proporcionan según las especificaciones de cada programa.</li>
            </ul>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              2. Métodos de Pago
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>Aceptamos los siguientes métodos de pago:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Tarjetas de crédito/débito (Visa, MasterCard, American Express)</li>
                <li>PayPal</li>
                <li>Transferencia bancaria (para programas de alto valor)</li>
                <li>Plazos de pago personalizados (bajo evaluación)</li>
              </ul>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              3. Política de Devolución
            </h2>
            <div className="space-y-4 text-gray-300">
              <h3 className="text-xl font-semibold text-white">3.1. Programas Digitales</h3>
              <p>
                Los programas digitales tienen un período de reflexión de 14 días desde la fecha de compra.
                Si el cliente no ha comenzado el programa y solicita la devolución dentro de este período,
                se reembolsará el importe completo menos los costos de procesamiento (5%).
              </p>

              <h3 className="text-xl font-semibold text-white">3.2. Mentoría Personalizada</h3>
              <p>
                Los servicios de mentoría personalizada no son reembolsables una vez que se ha realizado
                la primera sesión de asesoramiento, ya que implican dedicación exclusiva por parte de nuestros mentores.
              </p>

              <h3 className="text-xl font-semibold text-white">3.3. Eventos Presenciales</h3>
              <p>
                Para eventos presenciales, las cancelaciones con reembolso completo se aceptan hasta 30 días
                antes del evento. Entre 30 y 7 días antes, se reembolsará el 50%. Menos de 7 días antes,
                no se realizarán reembolsos.
              </p>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              4. Proceso de Devolución
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>Para solicitar una devolución, el cliente debe:</p>
              <ol className="list-decimal list-inside ml-4 space-y-2">
                <li>Enviar un email a admin@xpansionempresarial.com con el asunto "Solicitud de Devolución"</li>
                <li>Incluir número de pedido y motivo de la devolución</li>
                <li>Especificar el producto/servicio a devolver</li>
                <li>Proporcionar datos bancarios para el reembolso</li>
              </ol>
              <p className="mt-4">
                Las devoluciones se procesarán en un plazo máximo de 15 días hábiles desde la recepción
                de la solicitud completa.
              </p>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              5. Garantía de Satisfacción
            </h2>
            <div className="space-y-3 text-gray-300">
              <p className="font-semibold">Garantía de Resultados:</p>
              <p>
                Para programas de mentoría extendida (más de 3 meses), ofrecemos una garantía de resultados.
                Si después de completar el 100% del programa y seguir todas las recomendaciones,
                el cliente no ha logrado los resultados prometidos, ofreceremos un programa complementario
                gratuito hasta alcanzar los objetivos establecidos.
              </p>
              <p className="mt-4">
                Esta garantía no aplica si el cliente no ha completado todas las sesiones,
                tareas o implementaciones propuestas durante el programa.
              </p>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              6. Cancelación de Servicios
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>El cliente puede cancelar suscripciones mensuales en cualquier momento:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Cancelación antes del día 15: no se cobrará el siguiente mes</li>
                <li>Cancelación después del día 15: se mantendrá el acceso hasta final del mes actual</li>
                <li>No se realizarán reembolsos de cuotas ya pagadas</li>
              </ul>
            </div>
          </section>

          <section className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#29bd72]">
              7. Contacto para Consultas
            </h2>
            <div className="text-gray-300">
              <p>Para cualquier consulta sobre ventas, devoluciones o garantías:</p>
              <p className="mt-2">
                <strong>Email:</strong> admin@xpansionempresarial.com<br/>
                <strong>Horario de atención:</strong> Lunes a Viernes, 9:00 - 18:00 (GMT-6)<br/>
                <strong>Tiempo de respuesta:</strong> 24-48 horas hábiles
              </p>
            </div>
          </section>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-sm">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>
        </div>

        <div className="text-center mt-12 space-x-4">
          <a
            href="/"
            className="inline-block bg-[#29bd72] text-black font-bold py-3 px-8 rounded-lg hover:bg-[#24a865] transition-colors"
          >
            Volver al inicio
          </a>
          <a
            href="/aviso-legal"
            className="inline-block bg-gray-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Aviso Legal
          </a>
        </div>
      </div>
    </div>
  );
};

export default PoliticaVentas;