const express = require('express');

const router = express.Router();

const { registerUser,loginUser,getAllUsers,getUserById,updateUser,deleteUser } = require('../controllers/userController');

//specific routes first
router.get('/',getAllUsers);
router.post('/register',registerUser);
router.post('/login',loginUser)

//dynamic routes last
router.get('/:id',getUserById),
router.patch('/:id',updateUser),
router.delete('/:id',deleteUser)

module.exports = router
