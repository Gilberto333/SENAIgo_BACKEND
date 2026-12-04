const paths = {
    '/auth/esqueciSenha': {
        post: {
            tags: ['Senha'],
            summary: 'Envia um código de 6 dígitos para o e-mail do usuário',
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email'],
                            properties: {
                                email: { type: 'string', example: 'maria@email.com' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Código de 6 dígitos enviado por e-mail' },
                '400': { description: 'E-mail obrigatório ou formato inválido' },
                '404': { description: 'Nenhum usuário encontrado com esse e-mail' }
            }
        }
    },
    '/auth/redefinirSenha': {
        post: {
            tags: ['Senha'],
            summary: 'Redefine a senha utilizando o código recebido por e-mail',
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email', 'codigo', 'novaSenha'],
                            properties: {
                                email: { type: 'string', example: 'maria@email.com' },
                                codigo: { type: 'string', example: '123456' },
                                novaSenha: { type: 'string', example: 'novaSenha123' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Senha alterada com sucesso' },
                '400': { description: 'Código incorreto, expirado ou senha menor que 6 caracteres' },
                '404': { description: 'Usuário não encontrado' }
            }
        }
    }
};

module.exports = paths;