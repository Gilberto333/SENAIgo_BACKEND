const paths = {
    '/salas': {
        get: {
            tags: ['Salas'],
            summary: 'Lista todas as salas ativas',
            responses: {
                '200': { description: 'Lista de salas ativas' },
                '500': { description: 'Erro ao listar salas ativas' }
            }
        }
    },
    '/todasSalas': {
        get: {
            tags: ['Salas'],
            summary: 'Lista todas as salas, incluindo inativas (Admin)',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Lista completa de salas' },
                '403': { description: 'Acesso restrito a administradores' }
            }
        }
    },
    '/cadastrarSala': {
        post: {
            tags: ['Salas'],
            summary: 'Cadastra uma nova sala ou palestra (Admin)',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['nome', 'pontos'],
                            properties: {
                                nome: { type: 'string', example: 'Laboratório de Robótica' },
                                descricao: { type: 'string', example: 'Demonstração de braços robóticos' },
                                pontos: { type: 'integer', example: 50 },
                                ativa: { type: 'boolean', example: true },
                                modoPalestra: { type: 'boolean', example: false },
                                questao: {
                                    type: 'object',
                                    description: 'Obrigatório apenas se modoPalestra for true',
                                    properties: {
                                        pergunta: { type: 'string', example: 'Qual linguagem é usada no Arduino?' },
                                        alternativas: {
                                            type: 'object',
                                            properties: {
                                                A: { type: 'string', example: 'C/C++' },
                                                B: { type: 'string', example: 'Ruby' },
                                                C: { type: 'string', example: 'Swift' },
                                                D: { type: 'string', example: 'PHP' },
                                                E: { type: 'string', example: 'SQL' }
                                            }
                                        },
                                        correta: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'], example: 'A' }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': { description: 'Sala cadastrada com sucesso' },
                '400': { description: 'Dados ou questão de palestra inválidos' },
                '403': { description: 'Acesso restrito a administradores' }
            }
        }
    },
    '/atualizarSala/{id}': {
        put: {
            tags: ['Salas'],
            summary: 'Atualiza os dados de uma sala existente (Admin)',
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
                                nome: { type: 'string', example: 'Sala Maker' },
                                descricao: { type: 'string', example: 'Impressão 3D e prototipagem' },
                                pontos: { type: 'integer', example: 100 },
                                ativa: { type: 'boolean', example: true },
                                modoPalestra: { type: 'boolean', example: false }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Sala atualizada com sucesso' },
                '400': { description: 'ID ou dados inválidos' },
                '404': { description: 'Sala não encontrada' }
            }
        }
    },
    '/removerSala/{id}': {
        delete: {
            tags: ['Salas'],
            summary: 'Remove uma sala que ainda não possui visitas (Admin)',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Sala removida com sucesso' },
                '404': { description: 'Sala não encontrada' },
                '409': { description: 'Sala já possui visitas e não pode ser removida' }
            }
        }
    },
    '/bloquearLeitura/{id}': {
        patch: {
            tags: ['Salas'],
            summary: 'Bloqueia ou desbloqueia a leitura de QR Code da sala (Admin)',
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
                            required: ['bloquear_leitura'],
                            properties: {
                                bloquear_leitura: { type: 'boolean', example: true },
                                bloqueada_ate: { type: 'string', format: 'date-time', nullable: true, example: '2026-12-04T18:00:00Z' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Configuração de leitura atualizada' },
                '400': { description: 'Parâmetros inválidos' },
                '404': { description: 'Sala não encontrada' }
            }
        }
    },
    '/responderQuiz/{id}': {
        post: {
            tags: ['Salas'],
            summary: 'Envia a resposta do quiz de uma sala em Modo Palestra',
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
                            required: ['respostaEscolhida'],
                            properties: {
                                respostaEscolhida: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'], example: 'A' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Resposta validada (indica se acertou e os pontos ganhos)' },
                '400': { description: 'Alternativa inválida ou sala sem quiz' },
                '403': { description: 'Leitura da sala bloqueada no momento' },
                '404': { description: 'Sala não encontrada ou inativa' }
            }
        }
    }
};

module.exports = paths;