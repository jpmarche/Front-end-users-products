// Configuración dinámica para estructurar el formulario de Login
export const LOGIN_FORM_FIELDS = [
  { name: "email", label: "Correo Electrónico:", type: "email", placeholder: "ejemplo@romar.com" },
  { name: "password", label: "Contraseña:", type: "password", placeholder: "••••••••" }
];

// Configuración dinámica para estructurar el formulario de Registro
export const REGISTER_FORM_FIELDS = [
  { name: "userName", label: "Nombre de Usuario:", type: "text", placeholder: "Ej: juampamarche" },
  { name: "email", label: "Correo Electrónico:", type: "email", placeholder: "ejemplo@romar.com" },
  { name: "password", label: "Contraseña:", type: "password", placeholder: "Mín. 8 caracteres, Mayús, Núm y Especial" }
];

// Centralización de textos estáticos y mensajes de asistencia
export const AUTH_MESSAGES = {
  passwordHelp: "Mínimo 8 caracteres, una mayúscula, un número y un carácter especial (@$!%*?&.#_-).",
  welcomeSub: "Gestiona tu cuenta y resumen de actividad en Romar"
};
