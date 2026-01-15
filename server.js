require('dotenv').config();
const axios = require('axios');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

const movieRouter = require('./routes/movieRoutes');
const { searchMovies, getMovieDetails } = require('./controllers/movieController');
app.use(express.json())

app.use('/api/search', searchMovies);
app.use('/api/movies', getMovieDetails);

app.get('/', (req, res) => {
  res.send("<h1>Hi Paul!</h1>");
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});