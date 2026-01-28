// Tipo para la respuesta de landingPageQuery
export interface LandingPage {
    titulo: string
    descripcion: string
    ctaTexto: string
    ctaUrl: string
}

// Tipo para la respuesta de systemMessagesQuery
export interface SystemMessages {
    errorGenerico: string
    errorBaseDatos: string
    limiteAlcanzadoTitulo: string
    limiteAlcanzadoDescripcion: string
    cargando: string
}

// Tipo para la respuesta de appConfigQuery
export interface AppConfig {
    limiteFree: number
    limiteTareasFreeTexto: string
    planFreeNombre: string
    planProNombre: string
    planProPrecio: string
    precioProCentavos: number
    planProBeneficios: string[]
}
