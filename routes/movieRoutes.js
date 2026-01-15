const express = require('express')
const router = express.Router()

const movieController = require('../controllers/movieController')

router.get('/search' , (req , res) => {
    res.send('search movies')
})
router.get('/movies/:id' , (req , res) => {
    res.send('search movies')
})