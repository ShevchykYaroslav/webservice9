const http = require('http');
const fs = require('fs');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const urlParts = req.url.split('/');

  // Перевіряємо, чи це DELETE-запит на маршрут /items/:id
  if (req.method === 'DELETE' && urlParts[1] === 'items' && urlParts.length === 3) {
    const itemId = urlParts[2];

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

      // Знаходимо індекс елемента, який потрібно видалити
      const itemIndex = items.findIndex(item => item.id.toString() === itemId);

      if (itemIndex !== -1) {
        // Видаляємо 1 елемент за знайденим індексом
        items.splice(itemIndex, 1);

        // Записуємо оновлений масив (без видаленого елемента) назад у файл
        fs.writeFile('data.json', JSON.stringify(items), (writeErr) => {
          if (writeErr) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            return res.end('Internal Server Error');
          }

          // Успішна відповідь: статус 200
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('OK');
        });
      } else {
        // Якщо елемент не знайдено
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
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