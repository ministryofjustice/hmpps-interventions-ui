Cypress.Commands.add('stubGetPrisons', responseJson => {
  cy.task('stubGetPrisons', { responseJson })
})

Cypress.Commands.add('stubGetSecuredChildAgencies', responseJson => {
  cy.task('stubGetSecuredChildAgencies', { responseJson })
})
