const paths = {
    '/cadastrarUsuario': {
        post: {
            tags: ['Usuários'],
            summary: 'Cadastra um novo usuário',
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['nome', 'email', 'cpf', 'senha'],
                            properties: {
                                nome: { type: 'string', example: 'Maria Silva' },
                                email: { type: 'string', example: 'maria@email.com' },
                                cpf: { type: 'string', example: '12345678901' },
                                senha: { type: 'string', example: '123456' }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': {
                    description: 'Usuário cadastrado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    sucesso: { type: 'string', example: 'Usuário cadastrado com sucesso!' },
                                    usuario: { type: 'object' },
                                    token: { type: 'string' }
                                }
                            }
                        }
                    }
                },
                '400': { description: 'Dados inválidos, CPF inválido ou usuário já cadastrado' },
                '500': { description: 'Erro ao cadastrar usuário' }
            }
        }
    },
    '/ranking': {
        get: {
            tags: ['Usuários'],
            summary: 'Obtém o ranking de usuários por pontuação',
            parameters: [
                {
                    name: 'limite',
                    in: 'query',
                    required: false,
                    schema: { type: 'integer', default: 10 },
                    description: 'Quantidade máxima de usuários retornados'
                }
            ],
            responses: {
                '200': { description: 'Ranking retornado com sucesso' },
                '500': { description: 'Erro ao buscar o ranking' }
            }
        }
    },
    '/perfil': {
        get: {
            tags: ['Usuários'],
            summary: 'Obtém o perfil completo do usuário autenticado',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Perfil retornado com sucesso' },
                '401': { description: 'Usuário não autenticado' },
                '404': { description: 'Usuário não encontrado' }
            }
        }
    },
    '/': {
        get: {
            tags: ['Usuários'],
            summary: 'Lista todos os usuários (Admin)',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Lista de usuários retornada com sucesso' },
                '401': { description: 'Não autenticado' },
                '403': { description: 'Acesso restrito a administradores' }
            }
        }
    },
    '/{id}': {
        get: {
            tags: ['Usuários'],
            summary: 'Busca um usuário por ID (Admin)',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Usuário encontrado' },
                '400': { description: 'ID inválido' },
                '404': { description: 'Usuário não encontrado' }
            }
        }
    },
    '/{id}/visitas': {
        get: {
            tags: ['Usuários'],
            summary: 'Lista o histórico de visitas de um usuário (Admin)',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Visitas retornadas com sucesso' },
                '400': { description: 'ID inválido' },
                '404': { description: 'Usuário não encontrado' }
            }
        }
    }
};

module.exports = paths;