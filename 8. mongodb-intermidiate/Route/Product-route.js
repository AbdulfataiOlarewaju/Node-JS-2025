const express = require('express');
const {insertSampleProducts, getProductsStart, getProductsAnalysis} = require('../controllers/Product-controllers')



const router = express.Router()


router.post('/add', insertSampleProducts)
router.get('/start', getProductsStart)
router.get('/analysic', getProductsAnalysis)







module.exports = router;
 