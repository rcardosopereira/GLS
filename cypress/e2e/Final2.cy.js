describe('GLS Test Challenge', () => {
    let user;
    let card;

    before(() => {
        cy.fixture('UserInfo.json').then((u) => user = u);
        cy.fixture('CreditCard.json').then((c) => card = c);
    });

    beforeEach(() => {
        cy.on('uncaught:exception', (err) => {
            if (
                err.message.includes('teardown cannot be called after teardown') ||
                err.message.includes('Cannot read properties of null (reading \'removeChild\')')
            ) {
                return false;
            }
        });

        cy.visit('https://www.gls-pakete.de/en/private-customers/parcel-shipping/parcel-configuration');
        cy.title().should('include', 'Configure your parcel - shipping as a private customer | GLS'); //smoke test to ensure the page is loaded
        cy.get('aside#usercentrics-cmp-ui').shadow().find('button#accept').should('be.visible'); // smoke test to ensure the cookie consent button is visible
        cy.get('aside#usercentrics-cmp-ui').shadow().find('button#accept').should('be.visible').click();
        
    });

    it('Should perform complete test until the payment part.', () => {
        cy.fillRecipient(user);

        cy.get('[data-testid="addToCartButton"]').scrollIntoView().should('be.visible'); //smoke test to ensure the button is visible
        cy.get('[data-testid="addToCartButton"]').scrollIntoView().click();
        cy.get('[data-testid="continueToCartButton"]').click();
        cy.get('[data-testid="toCheckoutButton"]').should('be.visible').click(); //smoke test to ensure the checkout button is visible and clickable

        cy.fillSender(user);

        cy.get('.braintree-option__card > .braintree-option__label').click();

        cy.getBraintreeInput('iframe[name="braintree-hosted-field-number"]', 'input[data-braintree-name="number"]').type(card.CreditCardNumber); // smoke test to ensure the card number input is visible with custom command.
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-expirationDate"]', 'input[data-braintree-name="expirationDate"]').type(card.ExpiryDate);
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-cvv"]', 'input[data-braintree-name="cvv"]').type(card.SecurityCode);

        cy.get('[data-testid="saveSenderAddressButton"]').click();
        cy.wait(3000);
        cy.get('[data-testid="buyNowButton"]').click();
        cy.wait(5000);

        cy.get('._alertContent_18hj9_54 > ._typography_19wjc_30').should('contain.text', 'Bei der Verarbeitung Ihrer Zahlung ist ein Problem aufgetreten');
    });

    it('Should complete the checkout process and validate order summary', () => {

        cy.fillRecipient(user);

        cy.get('[data-testid="addToCartButton"]').scrollIntoView().click();
        cy.get('[data-testid="continueToCartButton"]').click();
        cy.get('[data-testid="toCheckoutButton"]').click();

       cy.fillSender(user);

        cy.get('.braintree-option__card > .braintree-option__label').click();

        cy.getBraintreeInput('iframe[name="braintree-hosted-field-number"]', 'input[data-braintree-name="number"]').type(card.CreditCardNumber);
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-expirationDate"]', 'input[data-braintree-name="expirationDate"]').type(card.ExpiryDate);
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-cvv"]', 'input[data-braintree-name="cvv"]').type(card.SecurityCode);

        cy.get('[data-testid="buyNowButton"]').should('not.be.disabled');
    });

    it('Should validate that the total cost is €6.70', () => {
        cy.fillRecipient(user);

        cy.get('[data-testid="addToCartButton"]').scrollIntoView().click();

        cy.get('[data-testid="continueToCartButton"]').click();

        cy.get('[data-testid="totalCost"]').invoke('text').then((text) => {
            const trimmedText = text.trim();
            expect(trimmedText).to.eq('€6.70');
        });
    });

    it('Should show the message "Please save your sender details"', () => {

        cy.fillRecipient(user);

        cy.get('[data-testid="addToCartButton"]').scrollIntoView().click();
        cy.get('[data-testid="continueToCartButton"]').click();
        cy.get('[data-testid="toCheckoutButton"]').click();
        cy.get('.braintree-option__card > .braintree-option__label').click();

        cy.getBraintreeInput('iframe[name="braintree-hosted-field-number"]', 'input[data-braintree-name="number"]').type(card.CreditCardNumber);
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-expirationDate"]', 'input[data-braintree-name="expirationDate"]').type(card.ExpiryDate);
        cy.getBraintreeInput('iframe[name="braintree-hosted-field-cvv"]', 'input[data-braintree-name="cvv"]').type(card.SecurityCode);

        cy.get('[data-testid="buyNowButton"]').click();

        cy.get('#senderValidation > ._typography_19wjc_30').should('contain.text', 'Please save your sender details');
    });

    it('Should show validation errors when sender fields are empty', () => {
        cy.get('[data-testid="addToCartButton"]').scrollIntoView().click();
        cy.get('#«R2pcmfetkbddb»-error-message').should('contain.text', 'First Name is required');
        cy.get('#«R4pcmfetkbddb»-error-message').should('contain.text', 'Last Name is required');
        cy.get('#«Rp9cmfetkbddb»-error-message').should('contain.text', 'Street is required');
        cy.get('#«R199cmfetkbddb»-error-message').should('contain.text', 'House number is required');
        cy.get('#«Rr9cmfetkbddb»-error-message').should('contain.text', 'Postcode is required');
        cy.get('#«R1b9cmfetkbddb»-error-message').should('contain.text', 'City is required');
    });

    it('Should show error for invalid email format.', () => {
        cy.fillRecipient(user);
        cy.get('[data-testid="addToCartButton"]').click();
        cy.get('[data-testid="continueToCartButton"]').click();
        cy.get('[data-testid="toCheckoutButton"]').click();
        cy.get('#«rj»').type('!@#$qwerty.com');
        cy.get('[data-testid="buyNowButton"]').click();
        cy.get('[data-testid="saveSenderAddressButton"]').click();
        cy.get('#«rj»-error-message').should('contain.text', 'Invalid Email Address');
    });

    it('Should show an error for House number when exceed 10 characters.', () => {
        cy.fillRecipient(user);
        cy.get('[data-testid="addToCartButton"]').click();
        cy.get('[data-testid="continueToCartButton"]').click();
        cy.get('[data-testid="toCheckoutButton"]').click();
        cy.get('#«rg»').type('55555555555');
        cy.get('[data-testid="buyNowButton"]').click();
        cy.get('[data-testid="saveSenderAddressButton"]').click();
        cy.get('#«rg»-error-message > span').should('contain.text', "House number can't exceed 10 characters");
    });
    
});