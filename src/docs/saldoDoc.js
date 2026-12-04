const paths = {
    '/saldo': {
        get: {
            tags: ['Saldo'],
            summary: 'Consulta o saldo atual de pontos do usuário logado',
            security: [{ BearerAuth: [] }],
            responses: {
                '200': { description: 'Saldo retornado com sucesso' },
                '401': { description: 'Não autenticado' }
            }
        }
    }
};

module.exports = paths;