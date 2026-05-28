# Gestor de Gastos Compartidos - API RESTful

API para gestión de gastos compartidos entre grupos de usuarios. Construida con TypeScript, Express.js, Sequelize ORM y MySQL.

## Requisitos

- Node.js >= 18
- MySQL >= 8
- npm

## Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd gestor-gastos-api

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de MySQL

# 4. Sincronizar base de datos (crea las tablas)
npm run db:sync

# 5. Iniciar servidor de desarrollo
npm run dev
```

## Variables de Entorno

| Variable     | Descripción                  | Valor por Defecto |
|--------------|------------------------------|-------------------|
| DB_HOST      | Host de MySQL                | localhost         |
| DB_PORT      | Puerto de MySQL              | 3306              |
| DB_USER      | Usuario de MySQL             | root              |
| DB_PASSWORD  | Contraseña de MySQL          |                   |
| DB_NAME      | Nombre de la base de datos   | gestorgastos      |
| JWT_SECRET   | Secreto para firmar JWT      |                   |
| PORT         | Puerto del servidor Express  | 3000              |

## Endpoints

### Auth

| Método | Ruta              | Auth | Descripción                      |
|--------|-------------------|------|----------------------------------|
| POST   | /api/auth/register| No   | Registrar nuevo usuario          |
| POST   | /api/auth/login   | No   | Iniciar sesión                   |
| GET    | /api/auth/me      | Sí   | Obtener usuario autenticado      |

### Users

| Método | Ruta          | Auth | Descripción                     |
|--------|---------------|------|---------------------------------|
| GET    | /api/users/:id| Sí   | Obtener usuario por ID          |
| PUT    | /api/users/:id| Sí   | Actualizar usuario              |

### Groups

| Método | Ruta                           | Auth | Descripción                     |
|--------|--------------------------------|------|---------------------------------|
| POST   | /api/groups                    | Sí   | Crear grupo                     |
| GET    | /api/groups                    | Sí   | Listar grupos del usuario       |
| GET    | /api/groups/:id                | Sí   | Obtener grupo por ID            |
| PUT    | /api/groups/:id                | Sí   | Actualizar grupo                |
| DELETE | /api/groups/:id                | Sí   | Eliminar grupo                  |
| POST   | /api/groups/:id/members        | Sí   | Agregar miembro por email       |
| DELETE | /api/groups/:id/members/:userId| Sí   | Eliminar miembro                |

### Expenses

| Método | Ruta                                    | Auth | Descripción                     |
|--------|-----------------------------------------|------|---------------------------------|
| POST   | /api/groups/:groupId/expenses           | Sí   | Crear gasto                     |
| GET    | /api/groups/:groupId/expenses           | Sí   | Listar gastos del grupo         |
| GET    | /api/groups/:groupId/expenses/:id       | Sí   | Obtener gasto por ID            |
| PUT    | /api/groups/:groupId/expenses/:id       | Sí   | Actualizar gasto                |
| DELETE | /api/groups/:groupId/expenses/:id       | Sí   | Eliminar gasto                  |

### Balances

| Método | Ruta                           | Auth | Descripción                     |
|--------|--------------------------------|------|---------------------------------|
| GET    | /api/groups/:groupId/balances  | Sí   | Calcular deudas simplificadas   |

### Payments

| Método | Ruta                           | Auth | Descripción                     |
|--------|--------------------------------|------|---------------------------------|
| POST   | /api/groups/:groupId/payments  | Sí   | Registrar liquidación           |
| GET    | /api/groups/:groupId/payments  | Sí   | Listar liquidaciones del grupo  |

## Formato de Respuestas

Todas las respuestas siguen el formato:

```json
{
  "success": true,
  "data": {},
  "message": "Mensaje opcional"
}
```

En caso de error:

```json
{
  "success": false,
  "message": "Descripción del error"
}
```

## Scripts Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo con hot-reload
npm run build    # Compilar TypeScript a JavaScript
npm start        # Iniciar servidor de producción
npm run db:sync  # Sincronizar modelos con la base de datos
```

## Algoritmo de Simplificación de Deudas

El endpoint `/balances` implementa un algoritmo greedy que:

1. Calcula el balance neto de cada usuario (total pagado - total que le corresponde)
2. Considera los pagos ya realizados
3. Minimiza el número de transacciones mediante un algoritmo greedy de compensación de créditos y débitos

## Estructura del Proyecto

```
src/
├── config/           # Configuración (DB, env)
├── controllers/      # Controladores (manejo de requests/responses)
├── middlewares/       # Middlewares (auth, error handling)
├── models/           # Modelos Sequelize
├── routes/           # Definición de rutas
├── services/         # Lógica de negocio
└── app.ts            # Punto de entrada
```
