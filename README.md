# Wonderfully Feline 🐱

A little more curiosity. A lot more cats.

**Wonderfully Feline** is an interactive cat discovery website celebrating cats, their behaviour, their senses, and the special ways they communicate with the world around them.

Explore fascinating cat facts, learn to understand feline body language, and discover more about what makes cats so wonderfully unique.

## Features

- **Home:** An introduction to the world of cats, with featured content and illustrations.
- **Explore:** Discover 12 topics across five categories:
  - Cat Behaviour
  - Cat Communication
  - Feline Senses
  - Cats & Humans
  - Everyday Cat Life
- **Interactive experiences:** Explore cat body language and feline senses through interactive illustrations.
- **Saved topics:** Save interesting topics and revisit them whenever you like.
- **Cat Fact Jar:** Discover a random cat fact retrieved from a MongoDB database through a custom API.
- **Responsive design:** Designed to work across desktop, tablet and mobile devices.

## Technologies

### Frontend
- React
- JavaScript
- React Router
- Vite
- CSS

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- CORS
- dotenv


## Project Structure

The project is organised as a monorepo with separate frontend and backend folders.

```text
wonderfully-feline/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
└── README.md
```

## API

The Cat Fact Jar uses a custom Express API connected to MongoDB.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/facts/random` | Retrieves a random cat fact |

The API returns a cat fact containing its title, fact, additional information and category.

It returns a `404` response if no facts are available and a `500` response if retrieval fails.


## Deployment

- **Frontend:** To be added
- **Backend API:** To be added

## A little more about the project

Wonderfully Feline was created to make discovering and understanding cats an enjoyable experience, combining informative content, interactive features and playful illustrations.

Made with curiosity and a lot of love for cats. 🐾


