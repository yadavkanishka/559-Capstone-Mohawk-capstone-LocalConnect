
const userA = {
  email: Cypress.env("userAEmail") || "User3@example.com",
  password: Cypress.env("userAPassword") || "Testing@12",
};

const userB = {
  email: Cypress.env("userBEmail") || "user2@testing.com",
  password: Cypress.env("userBPassword") || "Username@12",
};

const admin = {
  email: Cypress.env("adminEmail"),
  password: Cypress.env("adminPassword"),
};

function login(email, password) {
  cy.visit("login.php");
  cy.get('input[name="email"]').type(email);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should("include", "dashboard.php");
}

describe("Week 10 - Security Tests", () => {
  it("TC-S1 - Rejects SQL injection in login", () => {
    cy.visit("login.php");

    cy.get('input[name="csrf"]').invoke("val").then((csrf) => {
      cy.request({
        method: "POST",
        url: "login.php",
        form: true,
        followRedirect: false,
        body: {
          csrf,
          email: "admin@test.com' OR '1'='1",
          password: "anything",
          redirect: "/dashboard.php",
        },
      }).then((response) => {
        expect(response.status).to.be.oneOf([200, 302]);
        expect(response.headers.location || "").not.to.include("dashboard.php");
      });
    });
  });

  it("TC-S2 - Rejects a weak password during registration", () => {
    cy.visit("register.php");

    cy.get('input[name="email"]').type(`weak-${Date.now()}@example.com`);
    cy.get('input[name="password"]').type("weak");
    cy.get('input[name="full_name"]').type("Cypress Test User");

    cy.get('button[type="submit"]').click();

    cy.contains(
      "Password must be at least 8 characters",
    ).should("be.visible");
  });

  it("TC-S2 - Accepts a strong password during registration", () => {
    cy.visit("register.php");

    const email = `strong-${Date.now()}@example.com`;

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type("Password123!");
    cy.get('input[name="full_name"]').type("Cypress Test User");

    cy.get('button[type="submit"]').click();

    cy.url().should("include", "posts.php");
  });

  it("TC-U4 / TC-S3 - User B cannot delete User A's post", () => {
    const title = `Week10 Protected Post ${Date.now()}`;

    login(userA.email, userA.password);

    cy.visit("post-create.php");
    cy.get('input[name="title"]').type(title);
    cy.get('textarea[name="description"]').type("RBAC automated test.");
    cy.get('textarea[name="required_skills"]').type("PHP");
    cy.get('input[name="location"]').type("Hamilton");
    cy.contains("button", "Create Collaboration").click();

    cy.url().should("include", "posts.php");

    cy.contains("h3.post-title", title)
      .closest(".post-card")
      .find('a[href*="post-edit.php"]')
      .invoke("attr", "href")
      .then((href) => {
        const postId = new URL(href, window.location.origin)
          .searchParams.get("id");

        expect(postId).to.exist;

        cy.clearCookies();
        login(userB.email, userB.password);

        cy.visit("post-create.php");

        cy.get('input[name="csrf"]').invoke("val").then((csrf) => {
          cy.request({
            method: "POST",
            url: "post-delete.php",
            form: true,
            followRedirect: false,
            body: {
              post_id: postId,
              csrf,
            },
          }).then((response) => {
            expect(response.status).to.be.oneOf([200, 302]);
          });
        });

        cy.visit("posts.php");
        cy.contains("h3.post-title", title).should("be.visible");
      });
  });

  it("TC-S3 - Admin can delete another user's post", () => {
    if (!admin.email || !admin.password) {
      cy.log("Skipped: configure adminEmail and adminPassword first.");
      return;
    }

    const title = `Week10 Admin Delete ${Date.now()}`;

    login(userA.email, userA.password);

    cy.visit("post-create.php");
    cy.get('input[name="title"]').type(title);
    cy.get('textarea[name="description"]').type("Admin deletion test.");
    cy.get('textarea[name="required_skills"]').type("PHP");
    cy.get('input[name="location"]').type("Hamilton");
    cy.contains("button", "Create Collaboration").click();

    cy.contains("h3.post-title", title)
      .closest(".post-card")
      .find('a[href*="post-edit.php"]')
      .invoke("attr", "href")
      .then((href) => {
        const postId = new URL(href, window.location.origin)
          .searchParams.get("id");

        cy.clearCookies();
        login(admin.email, admin.password);

        cy.visit("post-create.php");

        cy.get('input[name="csrf"]').invoke("val").then((csrf) => {
          cy.request({
            method: "POST",
            url: "post-delete.php",
            form: true,
            followRedirect: false,
            body: {
              post_id: postId,
              csrf,
            },
          }).then((response) => {
            expect(response.status).to.be.oneOf([200, 302]);
          });
        });

        cy.visit("posts.php");
        cy.contains("h3.post-title", title).should("not.exist");
      });
  });

  it("TC-S4 - Prevents submitted XSS from executing", () => {
    const title = `XSS Test ${Date.now()}`;
    const payload = "<script>alert('hack')</script>";

    login(userA.email, userA.password);

    cy.visit("post-create.php");
    cy.get('input[name="title"]').type(title);
    cy.get('textarea[name="description"]').type(payload);
    cy.get('textarea[name="required_skills"]').type("PHP");
    cy.get('input[name="location"]').type("Hamilton");

    cy.contains("button", "Create Collaboration").click();

    cy.visit("posts.php");

    cy.contains("h3.post-title", title)
      .closest(".post-card")
      .within(() => {
        cy.get("script").should("not.exist");
        cy.contains(payload).should("be.visible");
      });

    cy.on("window:alert", (message) => {
      expect(message).not.to.equal("hack");
    });
  });
});
