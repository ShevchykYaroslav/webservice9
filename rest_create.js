const http = require('http');
const fs = require('fs');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Перевіряємо, чи це POST-запит на маршрут /items
  if (req.method === 'POST' && req.url === '/items') {
    let body = '';

    // Збираємо дані з тіла запиту (вони приходять частинами)
    req.on('data', chunk => {
      body += chunk.toString();
    });

    // Коли всі дані отримано
    req.on('end', () => {
      try {
        // Парсимо отриманий JSON
        const newItem = JSON.parse(body);

        // Зчитуємо існуючий файл data.json
        fs.readFile('data.json', 'utf8', (err, data) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            return res.end('Internal Server Error');
          }

          let items = [];
          try {
            items = JSON.parse(data);
          } catch (parseError) {
            // Якщо файл порожній або містить невалідний JSON
            items = [];
          }

          // Додаємо новий елемент до масиву
          items.push(newItem);

          // Записуємо оновлений масив назад у файл
          fs.writeFile('data.json', JSON.stringify(items), (writeErr) => {
            if (writeErr) {
              res.writeHead(500, { 'Content-Type': 'text/plain' });
              return res.end('Internal Server Error');
            }

            // Успішна відповідь: статус 201 (Created) та доданий об'єкт
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newItem));
          });
        });
      } catch (error) {
        // Якщо в тілі запиту був невалідний JSON
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Bad Request: Invalid JSON');
      }
    });
  } else {
    // Для невідомих маршрутів або неправильних методів
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server is running on http://127.0.0.1:${port}`);
});