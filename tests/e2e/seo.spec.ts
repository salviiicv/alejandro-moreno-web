import { test, expect } from "@playwright/test";

test("homepage contains SEO metadata and structured data", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator('meta[name="description"]'))
        .toHaveAttribute("content", /Marbella.*Cádiz/);

    await expect(page.locator('meta[property="og:title"]'))
        .toHaveAttribute("content", /Alejandro Moreno/);

    await expect(page.locator('meta[property="og:locale"]'))
        .toHaveAttribute("content", "es_ES");

    const json = await page.locator(
        'script[type="application/ld+json"]'
    ).textContent();

    const data = JSON.parse(json!);

    expect(data["@context"]).toBe("https://schema.org");

    expect(data["@graph"]).toEqual(
        expect.arrayContaining([
            expect.objectContaining({
                "@type": "Service",
                areaServed: expect.arrayContaining([
                    "Marbella",
                    "Cádiz capital y alrededores",
                ]),
            }),
        ])
    );
});

test("domain-dependent SEO remains disabled", async ({ page, request }) => {
    await page.goto("/");

    await expect(page.locator('link[rel="canonical"]'))
        .toHaveCount(0);

    await expect(page.locator('meta[property="og:url"]'))
        .toHaveCount(0);

    const response = await request.get("/robots.txt");

    expect(response.status()).toBe(200);

    const robots = await response.text();

    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).not.toContain("Sitemap:");
});