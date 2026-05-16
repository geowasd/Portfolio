require('dotenv').config()

const express = require('express')
const path = require('path')

//express app
const app = express()

//front end static files
app.use(express.static(path.join(__dirname, '../frontend')))

//middleware
app.use((req, res, next) => {
    console.log(req.path, req.method)
    next()
}) 

//fallback route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'))
})

//listen for requests
app.listen(process.env.PORT, () => {
    console.log('listening on port', process.env.PORT)
})


