const paths = {
    '/api/dashboard': {
        get: {
            tags: ['Dashboard'],
            summary: 'Obtém os dados gerais do dashboard',
            responses: {
                '200': { description: 'Dados completos do dashboard' }
            }
        }
    },
    '/api/dashboard/resumo': {
        get: {
            tags: ['Dashboard'],
            summary: 'Obtém o resumo de métricas',
            responses: {
                '200': { description: 'Resumo retornado com sucesso' }
            }
        }
    },
   '/api/dashboard/salas': {
        get: {
            tags: ['Dashboard'],
            summary: 'Lista as salas mais visitadas',
            responses: {
                '200': { description: 'Ranking de salas mais visitadas' }
            }
        }
    },
    '/api/dashboard/projecao': {
        get: {
            tags: ['Dashboard'],
            summary: 'Gera projeções de visitação/engajamento',
            responses: {
                '200': { description: 'Projeção gerada com sucesso' }
            }
        }
    },
    '/api/dashboard/avaliacoes': {
        get: {
            tags: ['Dashboard'],
            summary: 'Lista as avaliações das salas',
            responses: {
                '200': { description: 'Lista de avaliações' }
            }
        }
    }
};

module.exports = paths;