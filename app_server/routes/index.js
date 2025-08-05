const express = require('express');
const router = express.Router();
const mainController = require('../controller/main');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
  router.get('/', mainController.index);
});

module.exports = router;
