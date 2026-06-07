const express = require('express');
const { listLogsController } = require('../controllers/logController');

const router = express.Router();

router.get('/', listLogsController);

module.exports = router;

