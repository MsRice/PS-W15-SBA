const axios = require('axios');

async function searchMovies(req, res){
  const { title } = req.query

  if (!title) {
    return res.status(400).json({
      error: 'Title query parameter is required'
    })
  }

  try {
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        s: title,
        apikey: process.env.OMDB_API_KEY
      }
    })

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      error: 'Failed to fetch movies from OMDb'
    })
  }
}

async function getMovieDetails(req, res){
  const { id } = req.params;

  try {
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        i: id,
        apikey: process.env.OMDB_API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      error: 'Failed to fetch movie details from OMDb'
    });
  }
}

module.exports = {
    searchMovies,
    getMovieDetails
}