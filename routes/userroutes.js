const express = require('express');
const router = express.Router();
const { createUser, loginUser } = require('../controller/userservices');

router.post('/create-user', createUser);
router.post('/login', loginUser);

module.exports = router;