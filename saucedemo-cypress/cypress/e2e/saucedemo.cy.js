describe('SauceDemo E2E Tests', () => {
  
  // TC01 - Valid Login
  it('TC01 - Verify login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.url().should('include', '/inventory.html')
  })

  // TC02 - Invalid Login
  it('TC02 - Verify login with invalid credentials', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('wrong_user')
    cy.get('#password').type('wrong_pass')
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })

  // TC03 - Add Product to Cart
  it('TC03 - Verify product add to cart', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_badge').should('have.text', '1')
  })

  // TC04 - Remove Product from Cart
  it('TC04 - Verify product removal from cart', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').click()
    cy.get('#remove-sauce-labs-backpack').click()
    cy.get('.cart_item').should('not.exist')
  })

  // TC05 - Checkout Process
  it('TC05 - Verify checkout process', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()
    cy.get('#first-name').type('Misba')
    cy.get('#last-name').type('Shaikh')
    cy.get('#postal-code').type('12345')
    cy.get('#continue').click()
    cy.get('.summary_info').should('be.visible')
  })

})
