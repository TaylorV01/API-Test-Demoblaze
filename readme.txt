Demoblaze API Testing con Cypress

Este proyecto contiene las pruebas automaticas para los endpoints designup y login de la API de Demoblaze
Estructura del proyecto:
 cypress-demoblaze-tests/
├── cypress/
│   ├── e2e/
│   │   └── demoblaze-api.cy.js
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│   └── fixtures/
├── cypress.config.js
├── package.json
└── README.md

Requisitos 
    Node JS v22>
    Cypres v13>

Pasos de instalación
1.- Clonar el repositorio o descarga los archivos
2.- Instalar las dependencias con el comando: 
    npm install

Ejecución de las pruebas
 Modo interactivo (Cypress Test Runner)
  ejecutar el comando:
    npm run cy:open
 Modo Headless(Terminal)
    npm run cy:run
 Ejecutar solo las pruebas de API
    npm run cy:run:api 
 Ejecutar con interfaz gráfica visible
    npm run cy:run:headed

Casos de prueba incluidos 

Singup API Test
    Crear nuevo usuario exitosamente 
    Fallar al crear un usuario ya existente
    Fallar con usuario vacio
    Fallar con contraseña vacía

login API tests
    Login exitoso con credenciales correctas
    Fallar con un usuario incorrecto
    Fallar con contraseña incorrecta 
    Fallar con datos vacios
    Validar estructura de respuesta
    Validar tiempo de respuesta

Casos extra
    Manejo de caracteres especiales
    Username muy largo
    Solicitudes concurrentes

APIS probadas
 URL: https://api.demoblaze.com/signup
 Metodo: POST
 Body:
 {
  "username": "string",
  "password": "string"
}

URL: https://api.demoblaze.com/login
Metodo: POST
Body:
{
  "username": "string", 
  "password": "string"
}

Configuración
    La configuracion principal esta en cypress.config.js

    Timeouts configurados para APIS
    Retry automático en caso de fallo
    Variables de entorno para URLs

Datos de Prueba
    Usuarios únicos generados dinámicamente con timestamp
    Datos de prueba predefinidos para casos específicos
    Validaciones de estructura de respuesta
