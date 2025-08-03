// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('getBraintreeInput', (iframeSelector, inputSelector = 'input') => {
  return cy
    .get(iframeSelector, { timeout: 10000 })
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
    .find(inputSelector, { timeout: 10000 })
    .should('be.visible');
});

Cypress.Commands.add('fillRecipient', (user) => {
  cy.get('#«R2pcmfetkbddb»').type(user.FirstName);
  cy.get('#«R4pcmfetkbddb»').type(user.LastName);
  cy.get('#«Rp9cmfetkbddb»').type(user.Street);
  cy.get('#«R199cmfetkbddb»').type(user.HouseNumber);
  cy.get('#«Rr9cmfetkbddb»').type(user.PostCode);
  cy.get('#«R1b9cmfetkbddb»').type(user.City);
});

Cypress.Commands.add('fillSender', (user) => {
    cy.get('#«r7»').type(user.FirstName);
    cy.get('#«r8»').type(user.LastName);
    cy.get('#«rf»').type(user.Street);
    cy.get('#«rg»').type(user.HouseNumber);
    cy.get('#«rh»').type(user.PostCode);
    cy.get('#«ri»').type(user.City);
    cy.get('#«rj»').type(user.Email);
});