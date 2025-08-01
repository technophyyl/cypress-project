describe('BBC Homepage Tests', () => {
    const baseUrl = 'https://www.bbc.com/';
  
    beforeEach(() => {
      cy.visit(baseUrl);
      // Handle cookie consent or other popups if present
      cy.get('body').then(($body) => {
        const popupSelector = 'button[id*="accept"], [data-testid*="accept"], [aria-label*="accept"], #bbccookies-continue-button';
        if ($body.find(popupSelector).length > 0) {
          cy.get(popupSelector).click({ force: true });
          cy.log('Popup dismissed.');
        } else {
          cy.log('No popup found, proceeding with tests.');
        }
      });
    });
  
    it('validates the homepage URL', () => {
      cy.url().should('eq', baseUrl);
    });
  
    it('validates the news title is visible and prints it to the console', () => {
      // Converted XPath to CSS selector (simplified)
      const headlineSelector = '#main-content article section:nth-of-type(1) div div div:nth-of-type(1) div:nth-of-type(3) div div div div:nth-of-type(2) div:nth-of-type(1) a div div h2';
      
      // Debugging: Log potential headline elements to find the correct selector
      cy.get('h1, h2, h3, [data-testid*="title"], [data-testid*="headline"]').each(($el, index) => {
        cy.log(`Element ${index}:`, {
          text: $el.text().trim(),
          dataTestId: $el.attr('data-testid'),
          class: $el.attr('class'),
          tag: $el.prop('tagName')
        });
      });
  
      // Validate the headline
      cy.get(headlineSelector, { timeout: 15000 })
        .should('be.visible')
        .invoke('text')
        .then((text) => {
          const trimmedText = text.trim();
          expect(trimmedText).to.not.be.empty; // Validate text is not empty
          cy.log('News Title:', trimmedText); // Log to Cypress Test Runner
          console.log('News Title:', trimmedText); // Log to browser console
        });
    });
  });