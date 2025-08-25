// cypress/e2e/demoblaze-api.cy.js

describe('Demoblaze API Testing', () => {
  const baseUrl = 'https://api.demoblaze.com'
  
  // Datos de prueba
  const testUser = {
    username: `testuser_${Date.now()}`,
    password: 'testpassword123'
  }
  
  const existingUser = {
    username: 'existinguser',
    password: 'password123'
  }

  describe('Signup API Tests', () => {
    
    it('Debería crear un nuevo usuario exitosamente', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: testUser.username,
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        // En demoblaze, un signup exitoso retorna un string vacío en errorMessage
        expect(response.body.errorMessage).to.be.empty
      })
    })

    it('Debería fallar al intentar crear un usuario ya existente', () => {
      // Primero creamos el usuario
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: existingUser.username,
          password: existingUser.password
        }
      })

      // Luego intentamos crearlo de nuevo
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: existingUser.username,
          password: existingUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.contain('This user already exist')
      })
    })

    it('Debería fallar con datos inválidos - usuario vacío', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: '',
          password: 'password123'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.not.be.empty
      })
    })

    it('Debería fallar con datos inválidos - contraseña vacía', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: 'testuser',
          password: ''
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.not.be.empty
      })
    })
  })

  describe('Login API Tests', () => {
    
    before(() => {
      // Crear usuario para las pruebas de login
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: testUser.username,
          password: testUser.password
        }
      })
    })

    it('Debería hacer login exitosamente con credenciales correctas', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: testUser.username,
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('Auth_token')
        expect(response.body.Auth_token).to.not.be.empty
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.be.empty
      })
    })

    it('Debería fallar con usuario incorrecto', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: 'usuarioInexistente',
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.contain('User does not exist')
      })
    })

    it('Debería fallar con contraseña incorrecta', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: testUser.username,
          password: 'contraseñaIncorrecta'
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.contain('Wrong password')
      })
    })

    it('Debería fallar con datos vacíos - usuario vacío', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: '',
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.not.be.empty
      })
    })

    it('Debería fallar con datos vacíos - contraseña vacía', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: testUser.username,
          password: ''
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.not.be.empty
      })
    })

    it('Debería validar la estructura de la respuesta exitosa', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: testUser.username,
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.be.an('object')
        expect(response.body).to.have.all.keys('Auth_token', 'errorMessage')
        expect(response.body.Auth_token).to.be.a('string')
        expect(response.body.errorMessage).to.be.a('string')
        expect(response.headers).to.have.property('content-type')
        expect(response.headers['content-type']).to.contain('application/json')
      })
    })

    it('Debería validar el tiempo de respuesta', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          username: testUser.username,
          password: testUser.password
        },
        timeout: 5000
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.duration).to.be.lessThan(5000)
      })
    })
  })

  describe('Pruebas de Edge Cases', () => {
    
    it('Debería manejar caracteres especiales en username', () => {
      const specialUser = `user@#$%_${Date.now()}`
      
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: specialUser,
          password: 'password123'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
        // La respuesta puede variar dependiendo de cómo maneja la API los caracteres especiales
      })
    })

    it('Debería manejar username muy largo', () => {
      const longUsername = 'a'.repeat(100)
      
      cy.request({
        method: 'POST',
        url: `${baseUrl}/signup`,
        body: {
          username: longUsername,
          password: 'password123'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
      })
    })

    it('Debería manejar solicitudes concurrentes', () => {
      const promises = []
      
      for (let i = 0; i < 5; i++) {
        const uniqueUser = `concurrent_user_${Date.now()}_${i}`
        promises.push(
          cy.request({
            method: 'POST',
            url: `${baseUrl}/signup`,
            body: {
              username: uniqueUser,
              password: 'password123'
            }
          })
        )
      }
      
      // Cypress maneja las promesas de manera diferente, 
      // pero podemos validar que todas las respuestas sean exitosas
      promises.forEach(promise => {
        promise.then(response => {
          expect(response.status).to.eq(200)
        })
      })
    })
  })
})