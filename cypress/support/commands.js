// Comando personalizado para signup
Cypress.Commands.add('apiSignup', (username, password) => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('apiUrl')}/signup`,
      body: {
        username: username,
        password: password
      }
    })
  })
  
  // Comando personalizado para login
  Cypress.Commands.add('apiLogin', (username, password) => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('apiUrl')}/login`,
      body: {
        username: username,
        password: password
      }
    })
  })
  
  // Comando para generar datos de prueba únicos
  Cypress.Commands.add('generateTestUser', () => {
    return {
      username: `testuser_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      password: 'testpassword123'
    }
  })