import checkAccessibility from '../support/accessibility'

context('Accessibility', () => {
  it('checks the reminders list', () => {
    cy.visit('/')
    cy.get('#result-count').should('contain.text', 'Showing 2 results')
    checkAccessibility()
  })

  it('checks the filtered reminders list', () => {
    cy.visit('/')
    cy.get('#template').click()
    cy.get('#status').click()
    cy.get('#apply-filters-button').click()
    cy.get('#result-count').should('contain.text', 'Showing 1 result')
    checkAccessibility()
  })

  it('checks the reminders list with no results', () => {
    cy.visit('/')
    cy.get('#keywords').type('no matching reminders')
    cy.get('#apply-filters-button').click()
    cy.get('.govuk-warning-text').should('contain.text', 'No results')
    checkAccessibility()
  })

  it('checks date validation errors', () => {
    cy.visit('/?from=01%2F01%2F2000&to=01%2F01%2F2000')
    cy.get('.govuk-error-summary').should('contain.text', 'There is a problem')
    checkAccessibility()
  })

  it('checks a notification', () => {
    cy.visit('/notification/N56/00000000-0000-0000-0000-000000000001')
    cy.get('h1').should('have.text', 'Text message')
    checkAccessibility()
  })

  ;['invalid', 'missing', 'duplicates'].forEach(type => {
    it(`checks ${type} mobile numbers`, () => {
      cy.visit(`/data-quality/${type}?provider=N56`)
      cy.get('h1').should('contain.text', 'Data quality')
      checkAccessibility()
    })
  })

  it('checks the authorisation error page', () => {
    cy.visit('/data-quality/invalid?provider=N99', { failOnStatusCode: false })
    cy.url().should('contain', '/autherror')
    cy.get('h1').should('contain.text', 'Authorisation Error')
    checkAccessibility()
  })
})
