import { siteConfig } from "./site";

const trainer = {
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Entrenador personal"
};

export const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "Entrenamiento personal a domicilio",
            serviceType: "Entrenamiento personal",
            provider: trainer,
            areaServed: siteConfig.serviceAreas
        },
        {
            "@type": "Service",
            name: "Asesoría de entrenamiento online",
            serviceType: "Entrenamiento personal online",
            provider: trainer
        }
    ]
} as const;