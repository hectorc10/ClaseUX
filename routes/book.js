var router = require('express').Router();
const booksCtrl = require('../controllers/books.js');

router.get('/get/books', booksCtrl.getBooks);
router.post('/create/book', booksCtrl.postBook);
router.delete('/delete/book', booksCtrl.deleteBook);
module.exports = router;
