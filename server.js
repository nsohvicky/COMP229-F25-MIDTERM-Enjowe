/**
 * Midterm API Project - COMP229
 *
 * Challenge: Implement the API logic for managing a collection of video games!
 *
 * Here's the setup:
 * A server is already running on port 3000 with an array of game objects.
 * Your mission is to implement the missing logic for each of the endpoints below.
 *
 * Endpoints:
 * 1. GET /api/games       - Retrieve the full list of games.
 * 2. GET /api/games/filter?genre=[genre name] - Retrieve games by genre match.
 * 3. GET /api/games/:id   - Retrieve a game by its index.
 * 4. POST /api/games      - Add a new game to the library.
 * 5. PUT /api/games/:id   - Update a game by its index.
 * 6. DELETE /api/games/:id - Remove a game from the library by its index.
 *
 * The array of games is already defined for you, but you need to bring the logic
 * to life. Test your work using tools like Postman, Thunder Client, or Insomnia.
 *
 * Submission Requirements:
 * 1. Screenshots: Provide one per endpoint, showing the request details and a
 *    successful response with the correct status code.
 * 2. Code Submission: Zip your project, share the repo link, and ensure your
 *    personalized games are present.
 *
 * Good luck, and may your code be bug-free!
 */

const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());

// Serve static files (e.g., images, CSS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Array of game objects
let games = [
  { title: 'The Legend of Zelda: Breath of the Wild', genre: 'Adventure', platform: 'Nintendo Switch', year: 2017, developer: 'Nintendo' },
  { title: 'God of War', genre: 'Action', platform: 'PlayStation 4', year: 2018, developer: 'Santa Monica Studio' },
  { title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC', year: 2017, developer: 'Team Cherry' },
  { title: 'Forza Horizon 5', genre: 'Racing', platform: 'Xbox Series X|S', year: 2021, developer: 'Playground Games' },
  { title: 'Stardew Valley', genre: 'Simulation', platform: 'Nintendo Switch', year: 2016, developer: 'ConcernedApe' }
];

// adding games

games.push(
  { title: 'Super Mario World', genre: 'Platformer', platform: 'SNES', year: 1990, developer: 'Nintendo' },
  { title: 'Half-Life',         genre: 'FPS',        platform: 'PC',   year: 1998, developer: 'Valve' }
);


// Helper functions

function validateGame(body) {
  const required = ['title', 'genre', 'platform', 'year', 'developer'];
  for (const k of required) if (!(k in body)) return `Missing field: ${k}`;
  const yr = Number(body.year);
  if (!Number.isInteger(yr) || yr < 1970 || yr > 2100) return 'Invalid year (1970–2100 integer)';
  return null;
}
function parseIndex(param) {
  const i = Number(param);
  return Number.isInteger(i) && i >= 0 && i < games.length ? i : -1;
}
// Set the port for the server
const PORT = 3000;


// Serve the instructions HTML file (index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/index.html'));
});

// API Endpoints

// GET /api/games
// Description: Get all games
// Task: Implement logic to return the full list of games
app.get('/api/games', (req, res) => {
  // TODO: Add logic to return all games

  res.json(games);
});

// GET /api/games/filter?genre=[genre name]
// Description: Filter games by genre
// Task: Implement logic to return games matching the specified genre
app.get('/api/games/filter', (req, res) => {
  // TODO: Add logic to filter games by genre
  
  const genre = (req.query.genre || '').toString().trim().toLowerCase();
  if (!genre) return res.status(400).json({ error: 'genre query parameter is required' });
  const result = games.filter(g => (g.genre || '').toLowerCase() === genre);
  res.json(result);
});

// GET /api/games/:id
// Description: Get a specific game by ID
// Task: Implement logic to return a game by its index (ID)
app.get('/api/games/:id', (req, res) => {
  // TODO: Add logic to return a game by its index (ID)
  
const i = parseIndex(req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  res.json(games[i]);
}); 

// POST /api/games
// Description: Add a new game
// Task: Implement logic to add a new game to the array
app.post('/api/games', (req, res) => {
  
  // TODO: Add logic to add a new game to the array
  
  const newGame = req.body;
  if (!newGame.title || !newGame.genre || !newGame.platform || !newGame.year || !newGame.developer) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  games.push(newGame);
  res.status(201).json(newGame);
});  

// PUT /api/games/:id
// Description: Update a game by ID
// Task: Implement logic to update a game by its index (ID)
app.put('/api/games/:id', (req, res) => {
  // TODO: Add logic to update a game by its index
  
 const i = parseIndex(req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const err = validateGame(req.body || {});
  if (err) return res.status(400).json({ error: err });
  games[i] = {
    title: req.body.title,
    genre: req.body.genre,
    platform: req.body.platform,
    year: Number(req.body.year),
    developer: req.body.developer
  };
  res.json({ index: i, game: games[i] });
});

// DELETE /api/games/:id
// Description: Remove a game by ID
// Task: Implement logic to remove a game by its index (ID)
app.delete('/api/games/:id', (req, res) => {
  // TODO: Add logic to remove a game by its index
 
   const i = parseIndex(req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const removed = games.splice(i, 1)[0];
  res.json({ removedIndex: i, removed });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
