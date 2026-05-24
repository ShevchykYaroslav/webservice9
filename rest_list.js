const http = require('http');
const fs = require('fs');

// Отримуємо порт з аргументів командного рядка
const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Перевіряємо метод та маршрут
  if (req.method === 'GET' && req.url === '/items') {
    // Зчитуємо файл data.json
    fs.readFile('data.json', 'utf8', (err, data) => {
      if (err) {
        // Якщо сталася помилка при читанні файлу
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      
      // Успішна відповідь
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    });
  } else {
    // Для всіх інших маршрутів або методів (неправильних)
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server is running on http://127.0.0.1:${port}`);
});