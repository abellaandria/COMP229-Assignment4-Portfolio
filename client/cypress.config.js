
import { defineConfig } from "cypress";

export default defineConfig({
  // Assignment 4 - E2E Testing Configuration
  video: true,
  screenshotOnRunFailure: true,

  viewportWidth: 1280,
  viewportHeight: 800,

  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.js",

    setupNodeEvents(on, config) {
      return config;
    },
  },
});
