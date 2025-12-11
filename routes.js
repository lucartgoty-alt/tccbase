const express = require('express')
const router = express.Router()

const Todo = require('./models/Todo')
const User = require('./models/User')

// Users
router.get('/', (req, res) => {
    User.findAll()
        .then(users => res.status(200).json(users))
        .catch(err => res.status(500).json({ error: 'Failed to retrieve users' }))
})

router.post('/', (req, res) => {
    const { username, password } = req.body;
    User.create({ username, password })
        .then(user => res.status(201).json(user))
        .catch(err =>{ 
            console.error('ERRO DETALHADO DO SEQUELIZE:', err);
            res.status(500).json({ error: 'Failed to create user' });
        })
})

router.get('/:id', (req, res) => {
    User.findByPk(req.params.id)
        .then(user => {
            if (user) res.status(200).json(user)
            else res.status(404).json({ error: 'User not found' })
        })
        .catch(err => res.status(500).json({ error: 'Failed to retrieve user' }))
})

// Todos
router.get('/:userid/todos', (req, res) => {
    Todo.findAll({ where: { userid: req.params.userid } })
        .then(todos => res.status(200).json(todos))
        .catch(err => res.status(500).json({ error: 'Failed to retrieve todos' }))
})

router.post('/:userid/todos', (req, res) => {
    const { title, description } = req.body;
    const { userid } = req.params;

    Todo.create({ title, description, userId: userid })
        .then(todo => res.status(201).json(todo))
        .catch(err => res.status(500).json({ error: 'Failed to create todo' }))
})

router.delete('/:userid/todos/:id', (req, res) => {
    const { userid, id } = req.params;

    Todo.destroy({ where: { id, userid } })
        .then(deleted => {
            if (deleted) res.status(200).json({ message: 'Todo deleted successfully' })
            else res.status(404).json({ error: 'Todo not found' })
        })
        .catch(err => res.status(500).json({ error: 'Failed to delete todo' }))
})

router.put('/:userid/todos/:id', (req, res) => {
    const { userid, id } = req.params;
    const { completed } = req.body;

    Todo.update({ completed }, { where: { id, userid } })
        .then(([updated]) => {
            if (updated) res.status(200).json({ message: 'Todo updated successfully' })
            else res.status(404).json({ error: 'Todo not found' })
        })
        .catch(err => res.status(500).json({ error: 'Failed to update todo' }))
})

module.exports = router;
