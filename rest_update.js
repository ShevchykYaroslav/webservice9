const http = require('http');
const fs = require('fs');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const urlParts = req.url.split('/');

  // Перевіряємо, чи це PUT-запит на маршрут /items/:id
  if (req.method === 'PUT' && urlParts[1] === 'items' && urlParts.length === 3) {
    const itemId = urlParts[2];
    let body = '';

    // Збираємо дані з тіла запиту
    req.on('data', chunk => {
      body += chunk.toString();
    });

    // Коли всі дані отримано
    req.on('end', () => {
      try {
        const updateData = JSON.parse(body);

        // Зчитуємо файл data.json
        fs.readFile('data.json', 'utf8', (err, data) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            return res.end('Internal Server Error');
          }

          let items = [];
          try {
            items = JSON.parse(data);
          } catch (parseError) {
            items = [];
          }

          // Знаходимо індекс елемента, який потрібно оновити
          const itemIndex = items.findIndex(item => item.id.toString() === itemId);

          if (itemIndex !== -1) {
            // Оновлюємо елемент, об'єднуючи старі дані з новими
            items[itemIndex] = { ...items[itemIndex], ...updateData };

            // Записуємо оновлений масив назад у файл
            fs.writeFile('data.json', JSON.stringify(items), (writeErr) => {
              if (writeErr) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                return res.end('Internal Server Error');
              }

              // Успішна відповідь: статус 200 та оновлений об'єкт
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify(items[itemIndex]));
            });
          } else {
            // Якщо елемент не знайдено
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found');
          }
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