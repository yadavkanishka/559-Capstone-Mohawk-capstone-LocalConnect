
describe('LocalConnect - Week 11 and Week 12 UI Tests', () => {

    const viewports = [
        { name: 'Desktop', width: 1280, height: 800 },
        { name: 'Tablet', width: 768, height: 1024 },
        { name: 'Mobile', width: 390, height: 844 },
        { name: 'Small Mobile', width: 320, height: 720 }
    ];

    viewports.forEach((viewport) => {

        it(`should display the homepage without horizontal page overflow on ${viewport.name}`, () => {

            cy.viewport(viewport.width, viewport.height);
            cy.visit('/');

            cy.get('body').should('be.visible');

            cy.document().then((doc) => {
                const bodyWidth = doc.body.scrollWidth;
                const windowWidth = doc.documentElement.clientWidth;

                expect(
                    bodyWidth,
                    `Page width at ${viewport.width}px`
                ).to.be.at.most(windowWidth);
            });
        });

    });

    it('should have a responsive viewport meta tag', () => {

        cy.visit('/');

        cy.get('meta[name="viewport"]')
            .should('exist')
            .and('have.attr', 'content')
            .and('include', 'width=device-width');
    });

    it('should display images within their available container width', () => {

        cy.visit('/');

        cy.get('img').each(($img) => {
            cy.wrap($img).should('be.visible');

            cy.wrap($img).then(($element) => {
                const image = $element[0];

                if (image.complete && image.naturalWidth > 0) {
                    expect(image.clientWidth).to.be.at.most(
                        image.parentElement.clientWidth
                    );
                }
            });
        });
    });

    it('should provide visible keyboard focus on interactive elements', () => {

        cy.visit('/');

        cy.get('a, button, input, select, textarea')
            .filter(':visible')
            .first()
            .focus()
            .should('have.css', 'outline-style')
            .and('not.equal', 'none');
    });

});
