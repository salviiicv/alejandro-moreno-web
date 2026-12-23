// @ts-check

import { defineConfig } from "astro/config";
import process from "node:process";
import sitemap from "@astrojs/sitemap";

const configuredSite = process.env.SITE_URL?.trim();

const siteUrl = configuredSite
    ? new URL(configuredSite)
    : undefined;

if (
    siteUrl &&
    (
        siteUrl.protocol !== "https:" ||
        siteUrl.username ||
        siteUrl.password ||
        siteUrl.pathname !== "/" ||
        siteUrl.search ||
        siteUrl.hash
    )
) {
    throw new Error(
        "SITE_URL must be a valid HTTPS origin without a path, query or fragment."
    );
}

export default defineConfig({
    site: siteUrl?.origin,
    integrations: siteUrl ? [sitemap()] : [],

    markdown: {
        syntaxHighlight: false,
    },

    vite: {
        build: {
            assetsInlineLimit: 0,
        },
    },

    server: {
        headers: {
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
            "Content-Security-Policy": "frame-ancestors 'none'",
        },
    },

    security: {
        csp: {
            directives: [
                "default-src 'self'",
                "base-uri 'none'",
                "object-src 'none'",
                "img-src 'self'",
                "font-src 'self'",
                "connect-src 'self'",
                "frame-src https://www.youtube-nocookie.com",
                "form-action 'none'",
            ],
        },
    },
});