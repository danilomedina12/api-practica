# API de Usuarios – Node.js + Express + PostgreSQL

API REST simple para gestionar usuarios (CRUD), construida con Express y PostgreSQL.
Incluye validaciones, manejo centralizado de errores, middlewares y arquitectura modular.

## Requisitos

- Node.js >= 18
- PostgreSQL >= 13
- npm

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/danilomedina12/api-practica.git
cd api-practica
```

### Instalar dependencias

```bash
npm install
```
### Crear archivo .env en la raíz del proyecto
#### EJEMPLO
```env
DB_USER=api_user
DB_PASSWORD=apipass123
DB_HOST=localhost
DB_PORT=5432
DB_NAME=api_practica
PORT=3000
```


### Bases de datos
Crear la base y el usuario en PostgreSQL
```sql 
CREATE USER api_user WITH PASSWORD 'apipass123'; 
CREATE DATABASE api_practica OWNER api_user;
```
esto a modo de ejemplo, cualquier nombre y clave para la BD está bien

Crear la tabla

```sql
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
);
```

## ejecución

Normalmente usé 
```bash
node --watch index.js
```

# Endpoints
## Listar la página
```http
GET /usuarios?page=1&limit=10
```

### ejemplo para 5 resultados solamente
```bash
curl http://localhost:3000/usuarios?page=1&limit=5
```

## Obtener usuario por ID
```http
GET /usuarios/:id
```
Si queremos al usuario con id 1
```bash
curl http://localhost:3000/usuarios/1 
```

## Crear usuario
```http
POST /usuarios
```
```bash
curl -X POST http://localhost:3000/usuarios \
    -H "Content-Type: application/json" \
    -d '{"nombre":"Ana","email":"ana@mail.com"}'

```

## Actualizar usuario completo

```http
PUT /usuarios/:id
```
```bash
curl -X PUT http://localhost:3000/usuarios/1 \
    -H "Content-Type: application/json"
    -d '{"nombre":"Ana Gómez", "email":"ana2@mail.com"}'
```

## Actualizar solo mail

```http
PATCH /usuarios/:id/email
```
```bash
curl -X PATCH http://localhost:3000/usuarios/1/email \
    -H "Content-Type: application/json"
    -d '{"email":"nuevo@mail.com"}'
```

## Eliminar usuario
```http
DELETE /usuarios/:id
```
```bash
curl -X DELETE http://localhost:3000/usuarios/1
```

## Manejo de errores

El archivo `errorHandler.js` centraliza toda la lógica de errores de la aplicación.

- Los validadores lanzan errores con `statusCode`.
- Las rutas no usan `try/catch`.
- Express captura los errores y los envía al middleware global.
- El cliente siempre recibe respuestas consistentes.

Esto simplifica los endpoints y separa responsabilidades.