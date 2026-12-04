const paths = {
    '/eventos': {
        post: {
            tags: ['Eventos'],
            summary: 'Cria um novo evento',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                nome: { type: 'string', example: 'Mundo SENAI 2026' },
                                descricao: { type: 'string', example: 'Feira de tecnologia e inovação' }
                            }
                        }
                    }
                }
            },
            responses: {
                '201': { description: 'Evento criado com sucesso' }
            }
        }
    },
    '/eventos/entrar': {
        post: {
            tags: ['Eventos'],
            summary: 'Inscreve o usuário autenticado em um evento',
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                codigo: { type: 'string', example: 'SENAI2026' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'Entrada no evento realizada com sucesso' }
            }
        }
    },
    '/eventos/meus': {
        get: {
            tags: ['Eventos'],
            summary: 'Lista os eventos em que o usuário está participando',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Lista de eventos do usuário' }
            }
        }
    },
    '/eventos/{eventoId}/sair': {
        post: {
            tags: ['Eventos'],
            summary: 'Remove o usuário autenticado do evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Saída do evento realizada' }
            }
        }
    },
    '/eventos/{eventoId}': {
        delete: {
            tags: ['Eventos'],
            summary: 'Exclui um evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Evento excluído com sucesso' }
            }
        }
    },
    '/eventos/{eventoId}/salas': {
        get: {
            tags: ['Eventos'],
            summary: 'Lista as salas vinculadas a um evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Lista de salas do evento' }
            }
        },
        post: {
            tags: ['Eventos'],
            summary: 'Adiciona uma sala a um evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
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
                '201': { description: 'Sala adicionada ao evento' }
            }
        }
    },
    '/eventos/{eventoId}/salas/{salaId}': {
        delete: {
            tags: ['Eventos'],
            summary: 'Remove uma sala de um evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } },
                { name: 'salaId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Sala removida do evento' }
            }
        }
    },
    '/eventos/{eventoId}/qrcode/escanear': {
        post: {
            tags: ['Eventos'],
            summary: 'Escaneia o QR Code de uma sala dentro do evento',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                qrCode: { type: 'string', example: 'sala-1-token' }
                            }
                        }
                    }
                }
            },
            responses: {
                '200': { description: 'QR Code validado com sucesso' }
            }
        }
    },
    '/eventos/{eventoId}/home': {
        get: {
            tags: ['Eventos'],
            summary: 'Obtém os dados da tela inicial do evento para o usuário',
            security: [{ BearerAuth: [] }],
            parameters: [
                { name: 'eventoId', in: 'path', required: true, schema: { type: 'integer' } }
            ],
            responses: {
                '200': { description: 'Dados da home do evento' }
            }
        }
    }
};

module.exports = paths;