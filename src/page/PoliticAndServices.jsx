import { Link } from 'react-router-dom'

const PoliticAndServices = () => {
  return (
    <div className="legal-container">
      {/* Botón flotante para regresar de forma amigable ya que aquí no hay Header */}
      <div className="legal-back-nav">
        <Link to="/" className="back-link">← Volver al Panel Romar</Link>
      </div>

      <header className="legal-header">
        <h1>Políticas de Privacidad y Términos del Servicio</h1>
        <p className="legal-date">Última actualización: Junio 2026</p>
      </header>

      <main className="legal-content">
        {/* Sección 1 */}
        <section className="legal-section">
          <h2>1. Alcance de los Servicios</h2>
          <p>
            <strong>Romar</strong> proporciona una plataforma en la nube diseñada exclusivamente para la administración,
            seguimiento y control de inventario de productos. Cada usuario cuenta con un espacio de almacenamiento
            aislado y privado, garantizando que los registros cargados solo sean accesibles mediante credenciales autenticadas.
          </p>
        </section>

        {/* Sección 2 */}
        <section className="legal-section">
          <h2>2. Seguridad y Protección de Datos</h2>
          <p>
            Nos tomamos muy en serio la integridad de tu negocio. Toda la información de tus productos y contraseñas de acceso 
            viaja encriptada hacia nuestros servidores y base de datos MongoDB utilizando protocolos seguros. Romar no comparte, 
            vende ni distribuye la información de inventario de ningún usuario con terceros bajo ninguna circunstancia.
          </p>
        </section>

        {/* Sección 3 */}
        <section className="legal-section">
          <h2>3. Responsabilidad del Usuario</h2>
          <p>
            Como titular de la cuenta, eres el único responsable de salvaguardar la confidencialidad de tu token de acceso (JWT) 
            y tus credenciales de inicio de sesión. Cualquier operación de creación, modificación o eliminación de registros 
            realizada bajo tus credenciales será considerada como válida y autorizada por ti.
          </p>
        </section>

        {/* Sección 4 */}
        <section className="legal-section">
          <h2>4. Uso Correcto de la API</h2>
          <p>
            Queda estrictamente prohibido el uso de técnicas de inyección, sobrecarga del servidor mediante peticiones maliciosas (DDoS) 
            o cualquier intento de vulnerar el <code>authMiddleware</code> de nuestro backend. Romar se reserva el derecho de 
            suspender temporal o permanentemente el acceso a aquellas cuentas que muestren un comportamiento anómalo.
          </p>
        </section>

        {/* Sección 5 */}
        <section className="legal-section">
          <h2>5. Modificaciones de los Términos</h2>
          <p>
            Nos reservamos el derecho de actualizar estas políticas para adaptarlas a nuevas regulaciones legales o mejoras de infraestructura 
            técnica en nuestro sistema REST API. Notificaremos cualquier cambio sustancial directamente en la interfaz pública de la aplicación.
          </p>
        </section>
      </main>

      <footer className="legal-footer">
        <p>© {new Date().getFullYear()} Romar S.A. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export { PoliticAndServices }
