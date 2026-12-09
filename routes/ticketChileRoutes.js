const express = require('express');
const router = express.Router();
const ticketChileCtrl = require('../controllers/ticketChileController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', ticketChileCtrl.getAll);
router.get('/number/:ticket_number', ticketChileCtrl.getByTicketNumber);
router.get('/:id', ticketChileCtrl.getOne);
router.post('/', ticketChileCtrl.create);
router.put('/:id', ticketChileCtrl.update);
router.delete('/:id', ticketChileCtrl.delete);

module.exports = router;
