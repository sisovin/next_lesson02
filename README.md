# Next_Lesson02: Understanding the Next.js API Routes and Page Routing Tutorial

## Overview
This tutorial demonstrates how to implement API routes and page routing in Next.js 13+ using the App Router.

## Table of Contents
1. [Project Setup](#project-setup)
2. [API Routes](#api-routes)
3. [Page Routes](#page-routes)
4. [File Naming Conventions](#file-naming-conventions)
5. [Testing](#testing)

## Project Setup
```bash
npx create-next-app@latest ./
cd next_lesson02
npm run dev
```

## API Routes

### Folder Structure

```

app/
├── user/
│   └── page.js         # Handles /user route
├── about/
│   └── page.js         # Handles /about route
├── api/
│   ├── hello/
│   │   └── route.js    # Handles /api/hello
│   └── users/
│       └── route.js    # Handles /api/users
```

### Example Endpoints

1. Hello API

```javascript
// filepath: app/api/hello/route.js
export async function GET(request) {
    return new Response('Hello from Next.js API!', {
        headers: { 'Content-Type': 'text/plain' }
    });
}
```

2. Users API

```javascript
// filepath: app/api/users/route.js
export async function GET() {
    const users = [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' },
        { id: 3, name: 'Bob Johnson' }
    ];
    return Response.json(users);
}
```

## Page Routes

### Creating a User Page

```javascript
// filepath: app/user/page.js
export default function UserPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-4xl font-bold">Hello User</h1>
        </div>
    );
}
```

### Navigation Link

```javascript
// filepath: app/page.js
<a href="/user" className="rounded-full border...">
    User Page
</a>
```

## File Naming Conventions

### Page Routes

- ✅ `page.js` - Required for pages
- ❌ `user.js` - Not allowed
- ❌ `index.js` - Not allowed in App Router

### API Routes

- ✅ `route.js` - Required for API endpoints
- ❌ `page.js` - Wrong for API
- ❌ `api.js` - Not allowed

## Testing

### Start Development Server

```bash
npm run dev
```

### Access Points

- Main page: <http://localhost:3000>
- User page: <http://localhost:3000/user>
- Hello API: <http://localhost:3000/api/hello>
- Users API: <http://localhost:3000/api/users>

## Key Takeaways

1. Use `route.js` for API endpoints
2. Use `page.js` for page routes
3. Follow folder-based routing structure
4. API routes go in

api

5. Page routes go directly in

app

## Author

**[Chieng Sisovin](https://github.com/sisovin)**

## GitHub Integration Steps

1. **Initialize Git Repository:**

   ```sh
   git init
   ```

2. **Add Remote Repository:**

   ```sh
   git remote add origin https://github.com/sisovin/next_lesson02.git
   ```

3. **Commit and Push Changes:**

   ```sh
   git add .
   git commit -m "Initial commit the next_lesson02"
   git push -u origin main
   ```

```
