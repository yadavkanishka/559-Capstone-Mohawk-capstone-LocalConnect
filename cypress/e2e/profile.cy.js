describe('LocalConnect Profile', () => {

    beforeEach(() => {
        cy.visit('/login.php');

        cy.get('input[name="email"]').type('User3@example.com');
        cy.get('input[name="password"]').type('Testing@12');

        cy.get('button[type="submit"]').click();

        cy.visit( '/dashboard.php');
    });

    it('TC-P1 - User can open their profile', () => {
    cy.visit('/profile.php');

    // Check the visible profile heading
    cy.get('.profile-header h1')
      .should('be.visible')
      .and('have.text', 'My Profile');

    // Check the Edit Profile button
    cy.get('#profile-view')
      .contains('button', 'Edit Profile')
      .should('be.visible')
      .click();

    // Check that the edit form is displayed
    cy.get('#profile-edit').should('be.visible');

    // Check all profile fields
    cy.get('#profile-edit input[name="full_name"]').should('be.visible');
    cy.get('#profile-edit input[name="location"]').should('be.visible');
    cy.get('#profile-edit textarea[name="skills"]').should('be.visible');
    cy.get('#profile-edit textarea[name="interests"]').should('be.visible');
    cy.get('#profile-edit textarea[name="biography"]').should('be.visible');

    cy.get('#profile-edit')
      .contains('button', 'Save Profile')
      .should('be.visible');
});

    it('TC-P2 - User can update and save their profile', () => {
        cy.visit('/profile.php');

        // Open the edit form
        cy.contains('button', 'Edit Profile').should('be.visible').click();

        cy.get('input[name="full_name"]')
            .clear()
            .type('Cypress Test User');

        cy.get('input[name="location"]')
            .clear()
            .type('Hamilton, ON');

        cy.get('textarea[name="skills"]')
            .clear()
            .type('PHP, JavaScript, SQL');

        cy.get('textarea[name="interests"]')
            .clear()
            .type('Technology, Community Projects');

        cy.get('textarea[name="biography"]')
            .clear()
            .type('This profile was updated using Cypress.');

        cy.contains('button', 'Save Profile').click();

        cy.contains('Profile updated successfully.')
            .should('be.visible');

        // After saving, the page returns to the profile view
        cy.contains('Cypress Test User').should('be.visible');
        cy.contains('Hamilton, ON').should('be.visible');
        cy.contains('PHP, JavaScript, SQL').should('be.visible');
        cy.contains('Technology, Community Projects').should('be.visible');
        cy.contains('This profile was updated using Cypress.').should('be.visible');
    });

    it('TC-P3 - Saved profile information remains after reload', () => {
        cy.visit('/profile.php');

        cy.contains('Cypress Test User').should('be.visible');
        cy.contains('Hamilton, ON').should('be.visible');
        cy.contains('PHP, JavaScript, SQL').should('be.visible');
        cy.contains('Technology, Community Projects').should('be.visible');
        cy.contains('This profile was updated using Cypress.').should('be.visible');
    });

});