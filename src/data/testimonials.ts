import pilarPoster from "../assets/testimonials/pilar.jpg";
import alePoster from "../assets/testimonials/ale.jpg";
import marioPoster from "../assets/testimonials/mario.jpg";

export const testimonials = [
    {
        name: "Pilar",
        videoId: "WOeQGXJ-6vk",
        poster: pilarPoster,
        title: "Adaptación a cualquier nivel",
        rating: 5,
        quote:
            "Alejandro se adapta desde el primer momento, tengas el nivel que tengas.",
    },
    {
        name: "Ale",
        videoId: "yhu0GF8X5W8",
        poster: alePoster,
        title: "Adaptación y versatilidad",
        rating: 5,
        quote:
            "Totalmente recomendable, especialmente para atletas de tenis o pádel.",
    },
    {
        name: "Mario",
        videoId: "8l1exzXQM-Y",
        poster: marioPoster,
        title: "Motivación y gran ambiente",
        rating: 5,
        quote:
            "Alejandro transmite unas ganas y una energía increíbles. Sus sesiones están muy bien preparadas, son funcionales y muy divertidas.",
    },
] as const;