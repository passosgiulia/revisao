const express = require('express');
const app = express();

// Middleware para aceitar JSON no corpo das requisições
app.use(express.json());

// Importa as rotas
const clientRoutes = require('./routes/clients');
const orderRoutes = require('./routes/orders');

// Usa as rotas com prefixo
app.use('/api/clients', clientRoutes);
app.use('/api/orders', orderRoutes);

// Rota raiz só para teste
app.get('/', (req, res) => {
    res.json({
        message: 'API rodando!',
        timestamp: new Date().toISOString()
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

module.exports = app;

