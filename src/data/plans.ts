import { contactMessages } from "./contact";

export const plans = [
    {
        variant: "online",
        badge: "Flexibilidad horaria",
        title: "Asesoría Online",
        description: "Entrena en tu gimnasio o en casa, a tu ritmo, con una planificación personalizada y seguimiento continuo.",
        features: [
            {
                title: "Planificación personalizada",
                description: "adaptada a tu nivel, material y objetivos."
            },
            {
                title: "Corrección de técnica por vídeo",
                description: "y adaptación de los ejercicios."
            },
            {
                title: "Revisiones periódicas",
                description: "para ajustar tu entrenamiento."
            },
            {
                title: "Contacto directo por WhatsApp",
                description: "para resolver tus dudas."
            }
        ],
        buttonLabel: "Empezar online",
        message: contactMessages.online
    },
    {
        variant: "home",
        badge: "Individual o grupo reducido",
        title: "Entrenamiento a domicilio",
        description: "Me desplazo a tu domicilio o espacio de entrenamiento con el material necesario para realizar las sesiones.",
        features: [
            {
                title: "Sesiones personalizadas",
                description: "en tu domicilio o al aire libre."
            },
            {
                title: "Material incluido",
                description: "para realizar entrenamientos variados."
            },
            {
                title: "Supervisión técnica en directo",
                description: "durante cada sesión."
            },
            {
                title: "Sin desplazamientos",
                description: "aprovecha tu tiempo entrenando."
            }
        ],
        buttonLabel: "Reservar a domicilio",
        message: contactMessages.home
    }
] as const;