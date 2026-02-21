// Ruta de prueba
app.get('/', (req, res) => {
  const fs = require('fs');
  const path = require('path');

  const filePath = path.join(__dirname, 'views', 'home.html');

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error al cargar la página de inicio.');
    }

    // Reemplazar {{PORT}} por el puerto real
    const html = data.replace(/{{PORT}}/g, PORT);

    res.send(html);
  });
});
