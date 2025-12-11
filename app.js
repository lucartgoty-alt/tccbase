const express = require('express')
const app = express()
const port = 3000

const sequelize = require('./config/database');
//sequelize.sync({ force: true });

app.use(express.json())

const routes = require('./routes.js')

app.use('/users', routes)

app.get('/', (req,res) => {
  res.send("AOBA")
})

app.listen(port, () => console.log(`Server running on port ${port}`))
