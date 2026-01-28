import { groq } from 'next-sanity'

// Obtiene el documento de landing page
export const landingPageQuery = groq`
  *[_type == "landingPage"][0] {
    titulo,
    descripcion,
    ctaTexto,
    ctaUrl
  }
`

// Obtiene todos los mensajes del sistema
export const systemMessagesQuery = groq`
  *[_type == "systemMessages"][0] {
    errorGenerico,
    errorBaseDatos,
    limiteAlcanzadoTitulo,
    limiteAlcanzadoDescripcion,
    cargando
  }
`

// Obtiene la configuración de planes
export const appConfigQuery = groq`
  *[_type == "appConfig"][0] {
    limiteFree,
    limiteTareasFreeTexto,
    planFreeNombre,
    planProNombre,
    planProPrecio,
    precioProCentavos,
    planProBeneficios
  }
`
