
describe("Portfolio Application - E2E Testing", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  // Test 1: Homepage
  it("loads the portfolio homepage successfully", () => {
    cy.contains("h1", "Andria Abella").should("be.visible");

    cy.contains("Software Engineering Technician Student")
      .should("be.visible");

    cy.get("img[alt='Andria Abella']")
      .should("be.visible");

    cy.contains("My Mission:").should("be.visible");
  });

  // Test 2: About Me navigation
  it("navigates to the About Me page", () => {
    cy.get("nav").contains("About Me").click();

    cy.location("pathname").should("eq", "/about");
    cy.get("main, section").should("be.visible");
  });

  // Test 3: Projects navigation
  it("navigates to the Projects page", () => {
    cy.get("nav").contains("Projects").click();

    cy.location("pathname").should("eq", "/projects");
    cy.get("main, section").should("be.visible");
  });

  // Test 4: Education navigation
  it("navigates to the Education page", () => {
    cy.get("nav").contains("Education").click();

    cy.location("pathname").should("eq", "/education");
    cy.get("main, section").should("be.visible");
  });

  // Test 5: Services navigation
  it("navigates to the Services page", () => {
    cy.get("nav").contains("Services").click();

    cy.location("pathname").should("eq", "/services");
    cy.get("main, section").should("be.visible");
  });

  // Test 6: Actual contact form submission
  it("submits the contact form successfully", () => {
    cy.intercept("POST", "**/api/contacts").as("submitContact");

    cy.get("nav").contains("Contact Me").click();

    cy.location("pathname").should("eq", "/contact");

    cy.get("#firstName").type("Cypress");
    cy.get("#lastName").type("Test");
    cy.get("#contactNumber").type("4165550100");
    cy.get("#email").type("cypress@example.com");
    cy.get("#message").type(
      "Automated E2E test for COMP229 Assignment 4."
    );

    cy.contains("button", "Send Message").click();

    cy.wait("@submitContact")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);

    cy.location("pathname").should("eq", "/");

    cy.contains("Thank You!").should("be.visible");

    cy.contains(
      "Your message has been submitted successfully."
    ).should("be.visible");
  });

  // Test 7: Invalid sign-in credentials
  it("rejects invalid sign-in credentials", () => {
    cy.intercept("POST", "**/api/auth/signin")
      .as("invalidSignin");

    cy.get("nav").contains("Sign In").click();

    cy.get("#email").type("invalid@example.com");
    cy.get("#password").type("InvalidPassword123");

    cy.contains("button", "Sign In").click();

    cy.wait("@invalidSignin")
      .its("response.statusCode")
      .should("be.oneOf", [400, 401, 404]);

    cy.get("[role='alert']").should("be.visible");

    cy.location("pathname").should("eq", "/signin");
  });

  // Test 8: Successful sign-in and sign-out
  // Uses a simulated successful API response
  it("updates navigation after sign-in and sign-out", () => {
    cy.intercept("POST", "**/api/auth/signin", {
      statusCode: 200,
      body: {
        token: "cypress-test-token",
        user: {
          name: "Cypress Test User",
          email: "cypress@example.com",
          role: "user"
        }
      }
    }).as("successfulSignin");

    cy.get("nav").contains("Sign In").click();

    cy.get("#email").type("cypress@example.com");
    cy.get("#password").type("TestPassword123");

    cy.contains("button", "Sign In").click();

    cy.wait("@successfulSignin");

    cy.location("pathname").should("eq", "/");

    cy.get("nav").contains("button", "Sign Out")
      .should("be.visible")
      .click();

    cy.location("pathname").should("eq", "/signin");

    cy.get("nav").contains("Sign In").should("be.visible");
    cy.get("nav").contains("Sign Up").should("be.visible");

    cy.window().then((win) => {
      expect(win.sessionStorage.getItem("token")).to.be.null;
      expect(win.sessionStorage.getItem("user")).to.be.null;
    });

    cy.screenshot("Portfolio_E2E_Final");
  });

});
