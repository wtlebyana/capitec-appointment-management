const express = require('express');
const router = express.Router();


router.use('/branches', require('./branchRoutes'));
router.use('/timeslots', require('./timeSlotRoutes'));
router.use('/appointments', require('./appointmentRoutes'));

module.exports = router;
