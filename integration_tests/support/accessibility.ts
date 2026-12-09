export default function checkAccessibility(): void {
  cy.injectAxe()
  cy.checkA11y(
    undefined,
    {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      },
    },
    violations => cy.task('logA11yViolations', violations, { log: false }),
  )
  cy.task('logA11ySuccess', null, { log: false })
}
