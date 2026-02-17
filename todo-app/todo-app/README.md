# 📋 Full-Stack Todo Application

A complete Todo application built with **Spring Boot** (backend) + **React + TypeScript** (frontend).

---

## 🏗️ Architecture Overview

```
todo-app/
├── backend/                         # Spring Boot application
│   └── src/main/java/com/todo/app/
│       ├── TodoApplication.java     # Entry point
│       ├── config/
│       │   ├── WebConfig.java       # CORS configuration
│       │   └── DataInitializer.java # Sample data on startup
│       ├── controller/
│       │   └── TodoController.java  # REST endpoints
│       ├── service/
│       │   ├── TodoService.java     # Interface
│       │   └── TodoServiceImpl.java # Business logic
│       ├── repository/
│       │   └── TodoRepository.java  # JPA repository
│       ├── model/
│       │   └── Todo.java            # JPA entity
│       ├── dto/
│       │   ├── TodoRequest.java     # Input DTO (with validation)
│       │   ├── TodoResponse.java    # Output DTO
│       │   └── ApiResponse.java     # Generic wrapper
│       └── exception/
│           ├── TodoNotFoundException.java
│           └── GlobalExceptionHandler.java
│
└── frontend/                        # React + TypeScript application
    └── src/
        ├── App.tsx                  # Root component
        ├── App.css                  # All styles
        ├── types/
        │   └── todo.ts              # TypeScript interfaces
        ├── services/
        │   └── todoService.ts       # Axios API layer
        ├── hooks/
        │   └── useTodos.ts          # State management hook
        └── components/
            ├── AddTodoForm.tsx      # Create todo form
            ├── TodoList.tsx         # List wrapper
            ├── TodoItem.tsx         # Individual item (inline edit)
            ├── FilterBar.tsx        # All / Active / Completed
            └── ErrorBanner.tsx      # Error display
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.8+ |
| Node.js | 18+ |
| npm | 8+ |

---

### Backend Setup

```bash
# Navigate to the backend directory
cd todo-app/backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The API will start at **http://localhost:8080**

> **H2 Console**: http://localhost:8080/h2-console
> - JDBC URL: `jdbc:h2:mem:tododb`
> - Username: `sa` | Password: *(empty)*

---

### Frontend Setup

```bash
# Navigate to the frontend directory
cd todo-app/frontend

# Install dependencies
npm install

# Start development server
npm start
```

The React app will open at **http://localhost:3000**

---

## 🗄️ Database

The application uses **H2 in-memory database** by default — no setup required. Data resets on each restart.

To switch to **PostgreSQL**, update `application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/tododb
spring.datasource.driver-class-name=org.postgresql.Driver
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
```

And add the PostgreSQL dependency to `pom.xml`:

```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
```

---

## 📡 API Reference

**Base URL:** `http://localhost:8080/api/todos`

All responses are wrapped in:
```json
{
  "success": true,
  "message": "...",
  "data": { ... },
  "timestamp": "2025-02-17T10:00:00"
}
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/todos` | Create a new todo |
| `GET` | `/api/todos` | Get all todos |
| `GET` | `/api/todos?completed=true` | Filter by completed status |
| `GET` | `/api/todos/{id}` | Get a single todo |
| `PUT` | `/api/todos/{id}` | Update a todo |
| `PATCH` | `/api/todos/{id}/toggle` | Toggle completed status |
| `DELETE` | `/api/todos/{id}` | Delete a todo |

### Sample Requests

**Create a Todo**
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Learn Spring Boot",
  "description": "Build a full REST API",
  "completed": false
}
```

**Response** `201 Created`
```json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "id": 1,
    "title": "Learn Spring Boot",
    "description": "Build a full REST API",
    "completed": false,
    "createdAt": "2025-02-17T10:00:00"
  }
}
```

**Get All Todos**
```http
GET /api/todos
GET /api/todos?completed=false
GET /api/todos?completed=true
```

**Update a Todo**
```http
PUT /api/todos/1
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}
```

**Toggle Completed**
```http
PATCH /api/todos/1/toggle
```

**Delete a Todo**
```http
DELETE /api/todos/1
```

---

## ✅ Validation Rules

| Field | Rules |
|-------|-------|
| `title` | Required, 1–255 characters |
| `description` | Optional, max 1000 characters |
| `completed` | Boolean, defaults to `false` |

**Validation error response** `400 Bad Request`:
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "title": "Title is mandatory"
  }
}
```

---

## 🖥️ Frontend Features

| Feature | Implementation |
|---------|---------------|
| List todos | `TodoList` + `useTodos` hook |
| Filter todos | `FilterBar` (All / Active / Completed) |
| Add todo | `AddTodoForm` with expandable description |
| Inline edit | `TodoItem` edit mode (Escape to cancel, Enter to save) |
| Toggle complete | Checkbox in each `TodoItem` |
| Delete todo | Trash button on hover |
| Error handling | `ErrorBanner` with dismiss |
| Loading state | Spinner while fetching |

---

## 🧪 Running Tests

```bash
# Backend integration tests
cd backend
mvn test
```

Tests cover:
- Create todo (success and validation failure)
- Get all todos (with and without filter)
- Update todo
- Toggle todo
- Delete todo
- 404 handling

---

## 🔧 Design Decisions

**Backend:**
- Clean layered architecture: Controller → Service → Repository
- Interface-based service for testability (`TodoService` / `TodoServiceImpl`)
- Generic `ApiResponse<T>` wrapper for consistent responses
- `GlobalExceptionHandler` for centralised error handling
- `@CreationTimestamp` for automatic `createdAt` population
- Dedicated PATCH endpoint for toggle (avoids full PUT for simple state change)

**Frontend:**
- Custom `useTodos` hook encapsulates all API calls and state
- Optimistic local updates (no full refetch after mutations)
- Filter-aware toggle (removes item from filtered view immediately)
- Keyboard shortcuts in edit mode: `Enter` to save, `Escape` to cancel
- ARIA labels throughout for accessibility
- CSS custom properties for consistent theming
