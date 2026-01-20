const express = require('express');
const { fetchData, create, updateUser, deleteUser } = require('../controllers/userController');
const router = express.Router();

router.get('/getUser', fetchData);
router.post('/createUser', create);
router.put('/updateUser/:id', updateUser);
router.delete('/deleteUser/:id', deleteUser);
module.exports = router;
