[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/TZzxOLln)
# Cache & Connect

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team - Group_Name_Here 

| Member Name      | GitHub Username      | Role          |
|------------------|----------------------|---------------|
|    Allen Shan    |                      | Project Leader  |
|    Shafat Hasan  |                      | Project Manager   |
|    Ryan Main     |                      | Communication Leader    |
|    Derek Li      |                      | GitHub Captain |

---

## Project Features (Example)

- Authentication & Authorization** (login/sign-up, protected routes)  
- Middleware or Route Protection** for authenticated users  
- CRUD operations** using a database or API  
- Responsive UI** & dynamic navigation bar  

---

## Repository Structure

```
│── cache-and-connect
│   └── src
│       └── app - App Router pages & API routes
│            └──   components → list components
│            └──   models → Mongoose schemas / MongoDB models
│            └──   data → data for geocaches
│── design - mockups.md 
│── images - mockup images, etc.
└── status - WEEKLY_STATUS.md

```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React + Next.js (App Router)                 |
| Backend           | Next.js API Routes / Node.js                 |
| Database          | MongoDB + Mongoose                           |
| Styling           | Tailwind CSS ?? / Custom CSS Modules ??      |
| Authentication    | NextAuth.js                                  |

---

## Run the development server

```
cd ./cache-and-connect/
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints (Examples – update as you build)

| Method      | Endpoint             | Description            |
| ----------- | -------------------- | ---------------------- |
| GET         | /api/items           | Fetch all items        |
| POST        | /api/items           | Create a new item      |
| GET         | /api/items/[id]      | Get item by ID         |
| PUT         | /api/items/[id]      | Update item by ID      |
| DELETE      | /api/items/[id]      | Delete item by ID 
| ...         | ...                  | ... 
| ...         | ...                  | ...                    |

## Database Models
Item
| Field      | Type   | Description     |
| --------   | ------ | --------------- |
| owner      | String | owner of event  |
| title      | String | Title of event  |
| date       | String | Date of event   |
| description| String | Description     |
| x          | String | x coordinate    |
| y          | String | y coordinate    |
User
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| username | String | unique username |
| email    | String | Unique email    |
| password | String | Hashed password |

## Client Routes (example)
| Route             | Description       |
| ----------------- | ----------------- |
| `/`               | Homepage          |
| `/Sign_Up`        | User Registration |
| `/Sign_In`        | User Log in       |
| `/edit-item`      | Edit item form    |
| `/add-event`      | Add item form     |
| `/Unauthenticated`| View Map Page     |

## Future Improvements
- what would you like to do next?

## Acknowledgements
- kudos to ....

## Run these commands in terminal
- install mongodb mongoose
- npm install react@rc react-dom@rc leaflet
- npm install react-leaflet@next
- npm install -D @types/leaflet

