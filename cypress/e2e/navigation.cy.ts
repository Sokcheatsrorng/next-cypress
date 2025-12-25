describe('navigation test', () => {
  it('passes', () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    cy.visit('/'),
    cy.visit('/about')

  })
})

describe('testing component', ()=> {
  it('testing component',()=>{
    cy.get('[data-id="btn-tester"]').click()
  })
})