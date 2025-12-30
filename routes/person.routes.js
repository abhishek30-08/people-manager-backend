const express = require('express');
const router = express.Router();
const personController = require('../controllers/person.controller');

// GET all people
router.get('/', personController.getAllPeople);

// GET person by ID
router.get('/:id', personController.getPersonById);

// CREATE new person
router.post('/', personController.createPerson);

// UPDATE person
router.put('/:id', personController.updatePerson);

// DELETE person
router.delete('/:id', personController.deletePerson);

module.exports = router;
