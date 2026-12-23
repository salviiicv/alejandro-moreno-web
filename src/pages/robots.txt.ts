import type { APIRoute } from "astro";
import { siteConfig } from "../data/site";

export const GET: APIRoute = ({ site }) => {
    const lines = [
        "User-agent: *",
        "Allow: /",
    ];

    if (site && siteConfig.indexable) {
        const sitemapUrl = new URL("sitemap-index.xml", site);

        lines.push("", `Sitemap: ${sitemapUrl.href}`);
    }

    return new Response(lines.join("\n") + "\n", {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        },
    });
};