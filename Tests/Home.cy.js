describe('go to home page', ()=> {

    it('validate home page url',()=>{
        const url= 'https://www.bbc.com/';
        cy.iframe('#offer_f096b6d430c8734495f0-0').find('button').click();
        cy.visit(url);

        cy.url().should(url);

    });

    it('validate news on top', ()=>{
        const anchorSelector= '[data-testid="anchor-inner-wrapper"]';
        const newsTitle = cy.get(anchorSelector).invoke('text').then((text))
        console.log(newsTitle);

    });

});