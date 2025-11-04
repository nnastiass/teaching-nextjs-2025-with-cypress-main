describe('Zochova', () => {
    beforeEach(() => {
        cy.visit('https://zochova.sk/');
    });

    it('kontakt', () => {
        cy.get('div[id="hamburger"]').click();
        cy.contains("Kontakt").click();
        cy.url().should('include', '/kontakt');
        cy.contains('Zochova 9').should('be.visible')

    });

});
