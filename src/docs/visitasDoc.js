const paths = {
    '/registrarLocal': {
        post: {
            tags: ['Visitas'],
            summary: 'Registra a visita do usuário a uma sala/local',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                salaId: { type: 'integer', example: 1 }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': { description: 'Visita registrada com sucesso' },
                '400': { description: 'Visita já registrada ou sala inválida' }
            }
        }
    },
    '/visitas/{id}/avaliacao': {
        patch: {
            tags: ['Visitas'],
            summary: 'Avalia uma visita já realizada',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                nota: { type: 'integer', example: 5 },
                                comentario: { type: 'string', example: 'Excelente apresentação!' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Avaliação registrada com sucesso' },
                '404': { description: 'Visita não encontrada' }
            }
        }
    },
    '/locais': {
        get: {
            tags: ['Visitas'],
            summary: 'Lista os locais/visitas registrados',
            responses: {
                '200': { description: 'Lista de locais/visitas' }
            }
        }
    }
};

module.exports = paths;