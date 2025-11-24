[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/TZzxOLln)
# Cache & Connect

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team - Cache & Connect

| Member Name      | GitHub Username      | Role          |
|------------------|----------------------|---------------|
|    Allen Shan    |       fs15593               | Project Leader  |
|    Ryan Main     |        R-MAIN4              | Communication Leader    |
|    Derek Li      |        derek-lii              | GitHub Captain |
|    Shafat Hasan  |     ShafatHasan                 | Project Manager   |

---

## Project Features

- Authentication & Authorization** (uses Next to manage user session and verify login)
- Manage Accounts** (sign up / sign in)
- Middleware or Route Protection** for authenticated users  
- CRUD operations** integrates MongoDB and defines API endpoints to allow Create, Read, and Delete
- Responsive UI** & dynamic navigation bar  

---

## Repository Structure

```
│── cache-and-connect
    └── config
        └── mongodb.ts
    └── public
        └── images and icons
│   └── src
│       └── app - App Router pages & API routes
│            └──   action -> authentication
│            └──   add-event -> add event forms
│            └──   api
                    └──   items -> POST, GET, DELETE
                    └──   signup for user account
│            └──   components → list components
│            └──   data → geo caches in Athens
│            └──   models → Mongoose schemas / MongoDB models
│            └──   Sign_in → sign in to user account
│            └──   Sign_up → sign up to user account
│            └──   Unauthenticated → renders based on authentication status
│       └── .env -> credential for MongoDB
│       └── .env.local
│       └── auth.config.ts
│       └── auth.ts -> authentication system
│       └── middleware.ts -> inspect and direct incoming requests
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
| Styling           | Tailwind CSS                                 |
| Authentication    | NextAuth.js                                  |

---

## Run these commands in terminal
```
install mongodb mongoose
npm install react@rc react-dom@rc leaflet
npm install react-leaflet@next
npm install -D @types/leaflet
```
  
## Run the development server

```
cd ./cache-and-connect/
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints

| Method      | Endpoint             | Description            |
| ----------- | -------------------- | ---------------------- |
| GET         | /api/items           | Fetch all items        |
| POST        | /api/user            | Create a new user      |
| POST        | /api/items           | Create a new item      |
| GET         | /api/items/[id]      | Get item by ID         |
| PUT         | /api/items/[id]      | Update item by ID      |
| DELETE      | /api/items/[id]      | Delete item by ID      |

## Database Models
Item Model
| Field      | Type   | Description     |
| --------   | ------ | --------------- |
| owner      | String | owner of event  |
| title      | String | Title of event  |
| date       | String | Date of event   |
| description| String | Description     |
| x          | String | x coordinate    |
| y          | String | y coordinate    |
| username   | String | User username   |


User Model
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
- Create groups for users to join and chat
- User verifies their email using a one time password
- Search for events based on time and event name
- User profile page
- Image section for each event

## Acknowledgements
- We would like to extend our gratitude to Dr. Stephens, the TAs, and PLAs for their experience and teaching this semester. The Web Dawgs website she created was particularly instrumental where it taught us a lot of foundational skills in developing this project and guiding us to our future careers. 

## Narrative of Accomplishment & Challenges
- We integrated Next.js, MongoDb, and React to develop this full stack website. The protected API routes, authentication, and authorization also protect users. Some of the challenges that we faced includes the dynamic navbar with the signin and signout button and updating the map to include geo cache pins. 
