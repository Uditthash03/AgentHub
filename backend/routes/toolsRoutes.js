const express = require('express');
const router = express.Router();
const { getTools, executeTool } = require('../controllers/toolsController');

router.get('/', getTools);
router.post('/:id/execute', executeTool);

module.exports = router;
