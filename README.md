## 🔐 Middleware

### Logger
- Логує всі запити (метод + URL)

### Auth (/users)
- Перевіряє наявність заголовка Authorization
- Без нього → 401

### Validation (/users POST/PUT)
- Перевіряє username і password

### Permissions (/articles)
- Перевіряє роль (header: role=admin)
- Інакше → 403

### Error Handler
- Ловить всі помилки → 500