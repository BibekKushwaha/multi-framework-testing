describe('Testing app', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/')
  })

  it('is able to log in', () => {
    cy.contains('Login').should('exist')
    cy.contains('Login').click()
    cy.contains('Signin to your Account').should('exist', { timeout: 10000 })
    cy.get('#email').type('mbibek116@gmail.com');

    // Fill in the password field
    cy.get('#password').type('Bibek@123');

    cy.get('button').eq(4).click()

    cy.contains('View Content').should("exist", {timeout: 10000})
  })

})
 