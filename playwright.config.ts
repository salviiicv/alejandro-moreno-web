import { defineConfig, devices } from "@playwright/test";
import process from "node:process";

export default defineConfig({
    testDir: "./tests/e2e",
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 2 : 0,
    workers: 2,

    reporter: [
        ["list"],
        ["html", { open: "never" }],
    ],

    use: {
        baseURL: "http://127.0.0.1:4330",
        trace: "retain-on-failure",
    },

    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
        {
            name: "firefox",
            use: { ...devices["Desktop Firefox"] },
        },
    ],

    webServer: {
        command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4330",
        url: "http://127.0.0.1:4330",
        reuseExistingServer: false,
        timeout: 120_000,
        env: {
            SITE_URL: "",
            PUBLIC_WHATSAPP_NUMBER: "",
        },
    },
});