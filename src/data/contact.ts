const whatsappNumber = (
    import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? ""
).trim();

export const contactMessages = {
    general:
        "¡Hola, Ale! Vengo de tu web y me gustaría saber más sobre tus entrenamientos. ¿Podemos hablar sobre mis objetivos?",

    online:
        "¡Hola, Ale! Me interesa la asesoría online. ¿Me cuentas cómo empezar?",

    home:
        "¡Hola, Ale! Me interesa el entrenamiento a domicilio. ¿Hablamos de disponibilidad?",
    
    assessment:
        "¡Hola, Ale! Me gustaría solicitar la primera valoración gratuita. ¿Podemos hablar?",
} as const;

export function getWhatsAppUrl(
    message: string = contactMessages.general,
): string | undefined {
    if (!/^[1-9]\d{6,14}$/.test(whatsappNumber)) {
        return undefined
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}