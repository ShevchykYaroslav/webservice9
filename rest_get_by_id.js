const http = require('http');
const fs = require('fs');

// Отримуємо порт з аргументів командного рядка
const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Розбиваємо URL на частини по слешу '/'
  // Наприклад, для '/items/1' отримаємо масив: ['', 'items', '1']
  const urlParts = req.url.split('/');

  // Перевіряємо метод GET, кореневий шлях 'items' та наявність параметра id (довжина масиву 3)
  if (req.method === 'GET' && urlParts[1] === 'items' && urlParts.length === 3) {
    const itemId = urlParts[2]; // Отримуємо id з URL

    // Зчитуємо файл data.json
    fs.readFile('data.json', 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      
      try {
        // Парсимо JSON-дані у масив об'єктів
        const items = JSON.parse(data);
        
        // Шукаємо потрібний елемент.
        // Використовуємо .toString() для item.id, оскільки itemId з URL є рядком.
        const foundItem = items.find(item => item.id.toString() === itemId);

        if (foundItem) {
          // Якщо елемент знайдено, повертаємо його зі статусом 200
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(foundItem));
        } else {
          // Якщо елемент відсутній, повертаємо статус 404
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('Not Found');
        }
      } catch (parseError) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error parsing JSON');
      }
    });
  } else {
    // Якщо маршрут не збігається, повертаємо 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server is running on http://127.0.0.1:${port}`);
});