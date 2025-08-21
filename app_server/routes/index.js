var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'P.kshathishka 23EG107E44' });
});
const ctrlLocations = require('../controllers/location');
const ctrlOthers = require('../controllers/about');
router.get('/home',ctrlLocations.homelist);
router.get('/location', ctrlLocations.locationInfo);
router.get('/location/review/new', ctrlLocations.addReview);
router.get('/about', ctrlOthers.about);
module.exports = router;