const paths = {
    '/resgatarProduto': {
        post: {
            tags: ['Resgates'],
            summary: 'Resgata um produto utilizando os pontos do usuário',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['produtoId'],
                            properties: {
                                produtoId: { type: 'integer', example: 1 }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': { description: 'Produto resgatado com sucesso (retorna resgate e saldo atualizado)' },
                '400': { description: 'Pontos insuficientes' },
                '404': { description: 'Produto não encontrado' },
                '409': { description: 'Produto esgotado' }
            }
        }
    },
    '/resgates': {
        get: {
            tags: ['Resgates'],
            summary: 'Lista os resgates realizados pelo usuário autenticado',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Lista de resgates do usuário' },
                '401': { description: 'Não autenticado' }
            }
        }
    },
    '/admin/resgates/cpf/{cpf}': {
        get: {
            tags: ['Resgates'],
            summary: 'Consulta os resgates de um usuário pelo CPF',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'cpf', in: 'path', required: true, schema: { type: 'string', example: '12345678901' } }
            ],
            responses: {
                '200': { description: 'Dados do usuário e lista de resgates' },
                '400': { description: 'CPF inválido (deve conter 11 dígitos)' },
                '404': { description: 'Nenhum usuário encontrado para o CPF informado' }
            }
        }
    }
};

module.exports = paths;