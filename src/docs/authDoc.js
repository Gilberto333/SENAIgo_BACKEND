const paths = {
    '/auth/login': {
        post: {
            tags: ['Autenticação'],
            summary: 'Realiza login do usuário',
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email', 'senha'],
                            properties: {
                                email: { type: 'string', example: 'joao@email.com' },
                                senha: { type: 'string', example: '123456' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Login realizado com sucesso (retorna token JWT)' },
                '401': { description: 'Credenciais inválidas' }
            }
        }
    }
};

module.exports = paths;