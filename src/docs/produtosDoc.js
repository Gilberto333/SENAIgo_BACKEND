const paths = {
    '/produtos': {
        get: {
            tags: ['Produtos'],
            summary: 'Lista todos os produtos disponíveis na loja',
            responses: {
                '200': { description: 'Lista de produtos' }
            }
        }
    },
    '/produtos/{id}': {
        get: {
            tags: ['Produtos'],
            summary: 'Busca um produto específico pelo ID',
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Dados do produto' },
                '404': { description: 'Produto não encontrado' }
            }
        }
    },
    '/cadastrarProduto': {
        post: {
            tags: ['Produtos'],
            summary: 'Cadastra um novo produto para resgate (Admin)',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['nome', 'pontos', 'estoque'],
                            properties: {
                                nome: { type: 'string', example: 'Garrafa Térmica SENAI' },
                                descricao: { type: 'string', example: 'Garrafa inox 500ml' },
                                pontos: { type: 'integer', example: 300 },
                                estoque: { type: 'integer', example: 25 },
                                imagem: { type: 'string', example: 'https://exemplo.com/garrafa.png' }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': { description: 'Produto cadastrado com sucesso' },
                '403': { description: 'Acesso restrito a administradores' }
            }
        }
    },
    '/atualizarProduto/{id}': {
        put: {
            tags: ['Produtos'],
            summary: 'Atualiza um produto existente (Admin)',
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
                                nome: { type: 'string', example: 'Camiseta SENAIgo' },
                                descricao: { type: 'string', example: 'Algodão tamanho G' },
                                pontos: { type: 'integer', example: 500 },
                                estoque: { type: 'integer', example: 10 },
                                imagem: { type: 'string', example: 'https://exemplo.com/camiseta.png' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Produto atualizado com sucesso' },
                '404': { description: 'Produto não encontrado' }
            }
        }
    },
    '/removerProduto/{id}': {
        delete: {
            tags: ['Produtos'],
            summary: 'Remove um produto pelo ID (Admin)',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Produto removido com sucesso' },
                '404': { description: 'Produto não encontrado' }
            }
        }
    }
};

module.exports = paths;