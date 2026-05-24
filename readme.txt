фінальній скріншот із меню модюля, де видно пройдені вправи зробити неможливо, так як видає помилку EPERM, Permission denied.

тому всі завдання виконано, але просто без скріншоту.


Ось детальний файл README.md у текстовому форматі, де розписано, як запускати та перевіряти кожне завдання окремо.

9.1 REST LIST (GET /items)
Повертає список усіх ресурсів із файлу data.json.

1. Підготовка даних:

Bash
cat > data.json <<'JSON'
[
  { "id": 1, "name": "Alpha" },
  { "id": 2, "name": "Beta" }
]
JSON
2. Запуск сервера:

Bash
node rest_list.js 3000
3. Тестування (cURL):

Bash
curl -i http://127.0.0.1:3000/items
4. Валідація завдання:

Bash
eu-node-basics verify 26 rest_list.js
9.2 REST GET BY ID (GET /items/:id)
Повертає конкретний ресурс за його ідентифікатором.

1. Запуск сервера (використовується data.json з попереднього кроку):

Bash
node rest_get_by_id.js 3000
2. Тестування (cURL):

Bash
# Успішний запит
curl -i http://127.0.0.1:3000/items/1

# Перевірка помилки 404 (ресурс не знайдено)
curl -i http://127.0.0.1:3000/items/99
3. Валідація завдання:

Bash
eu-node-basics verify 27 rest_get_by_id.js
9.3 REST CREATE (POST /items)
Створює новий ресурс і додає його до data.json.

1. Підготовка початкових даних:

Bash
cat > data.json <<'JSON'
[
  { "id": 1, "name": "Alpha" }
]
JSON
2. Запуск сервера:

Bash
node rest_create.js 3000
3. Тестування (cURL):

Bash
curl -i -X POST http://127.0.0.1:3000/items \
  -H "Content-Type: application/json" \
  --data-binary '{"id":2,"name":"Beta"}'
Для перевірки змін у файлі можна виконати: cat data.json

4. Валідація завдання:

Bash
eu-node-basics verify 28 rest_create.js
9.4 REST UPDATE (PUT /items/:id)
Оновлює існуючий ресурс за його ідентифікатором.

1. Підготовка початкових даних:

Bash
cat > data.json <<'JSON'
[
  { "id": 1, "name": "Alpha" },
  { "id": 2, "name": "Beta" }
]
JSON
2. Запуск сервера:

Bash
node rest_update.js 3000
3. Тестування (cURL):

Bash
curl -i -X PUT http://127.0.0.1:3000/items/2 \
  -H "Content-Type: application/json" \
  --data-binary '{"name":"Updated Beta"}'
4. Валідація завдання:

Bash
eu-node-basics verify 29 rest_update.js
9.5 REST DELETE (DELETE /items/:id)
Видаляє ресурс із data.json за його ідентифікатором.

1. Підготовка початкових даних:

Bash
cat > data.json <<'JSON'
[
  { "id": 1, "name": "Alpha" },
  { "id": 2, "name": "Beta" },
  { "id": 3, "name": "Gamma" }
]
JSON
2. Запуск сервера:

Bash
node rest_delete.js 3000
3. Тестування (cURL):

Bash
curl -i -X DELETE http://127.0.0.1:3000/items/2
Для перевірки успішного видалення елемента виконайте: cat data.json

4. Валідація завдання:

Bash
eu-node-basics verify 30 rest_delete.js