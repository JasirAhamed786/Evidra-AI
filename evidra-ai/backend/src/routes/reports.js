const express = require('express');
const { getReportController, listReportsController } = require('../controllers/reportController');

const router = express.Router();

router.get('/:id', getReportController);
router.get('/', listReportsController);

module.exports = router;

