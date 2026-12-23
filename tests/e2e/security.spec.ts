import { test, expect } from "@playwright/test";

const paths = [
    "/",
    "/aviso-legal/",
    "/privacidad/",
    "/cookies/",
];

for (const path of paths) {
    test(`security controls are present on ${path}`, async ({ page }) => {
        const response = await page.goto(path);

        expect(response?.status()).toBe(200);

        const headers = response!.headers();

        expect(headers["x-content-type-options"]).toBe("nosniff");
        expect(headers["x-frame-options"]).toBe("DENY");

        expect(headers["referrer-policy"])
            .toBe("strict-origin-when-cross-origin");

        expect(headers["permissions-policy"]).toContain("camera=()");
        expect(headers["permissions-policy"]).toContain("microphone=()");
        expect(headers["permissions-policy"]).toContain("geolocation=()");

        expect(headers["content-security-policy"])
            .toBe("frame-ancestors 'none'");

        const csp = await page.locator(
            'meta[http-equiv="content-security-policy"]'
        ).getAttribute("content");

        expect(csp).toBeTruthy();
        expect(csp).toContain("default-src 'self'");
        expect(csp).toContain("object-src 'none'");
        expect(csp).toContain("base-uri 'none'");
        expect(csp).not.toContain("'unsafe-inline'");
        expect(csp).not.toContain("'unsafe-eval'");

        await expect(page.locator('meta[name="robots"]'))
            .toHaveAttribute("content", "noindex, follow");
    });
}