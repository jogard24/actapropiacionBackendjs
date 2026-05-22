const express = require('express')
const app = express()
const port = 3000

app.get('/Bienvenida', (req, res) => {
  res.send(
    {
        mensaje: '¡Bienvenido gestion academica!',
    });
});

app.get('/Aprendices', (req, res) => {
    res.send(
        [
            {
                aprendiz: 'Juan',
                id: 1,
            },
            {
                aprendiz: 'Maria',
                id: 2,
            }
        ]
    );
});

app.get('/Programas', (req, res) => {
    res.send(
        {
            programa: 'Desarrollo de Software',
            id: 1,
        },
        {
            programa: 'Analisis de Datos',
            id: 2,
        }
    );

});

app.listen(port, () => {
    console.log(`Servidor gestion academica  http://localhost:${port}`);   
});
    