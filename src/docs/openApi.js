const authDoc = require('./authDoc');
const usuariosDoc = require('./usuariosDoc');
const senhaDoc = require('./senhaDoc');
const saldoDoc = require('./saldoDoc');
const salasDoc = require('./salasDoc');
const produtosDoc = require('./produtosDoc');
const resgatesDoc = require('./resgatesDoc');
const visitasDoc = require('./visitasDoc');
const eventosDoc = require('./eventosDoc');
const dashboardDoc = require('./dashboardDoc');

module.exports = {
    openapi: '3.0.3',
    info: {
        title: 'SENAIgo Api',
        version: '1.0.0',
        description: 'API do sistema SENAIgo'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'Servidor Local' },
        {url: 'https://api-senaigo-dev.vercel.app', description: 'Servidor Dev produção'}
    ],
    components: {
        securitySchemes: {
            BearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        }
    },
    paths: {
        ...authDoc,
        ...usuariosDoc,
        ...senhaDoc,
        ...saldoDoc,
        ...salasDoc,
        ...produtosDoc,
        ...resgatesDoc,
        ...visitasDoc,
        ...eventosDoc,
        ...dashboardDoc
    }
};