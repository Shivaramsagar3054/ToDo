const express = require('express')
const router = express.Router();
const createController = require('../controllers/createController');
const dashboardController = require('../controllers/dashboardController');
const updateController = require('../controllers/updateController');
const deleteController = require('../controllers/deleteController')



router.get('/create', (req, res) => {
    res.render('index'); 
});


router.post('/create',createController);
router.get('/dashboard',dashboardController);
router.get('/update/:id',updateController.takeTask);
router.post('/update/:id',updateController.updateTask);
router.get('/delete/:id',deleteController);
module.exports=router;