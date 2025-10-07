const express = require('express');
const router = express.Router();
import {timeSlotController} from '../controller/TimeSlotController';


router.get('/', timeSlotController.getTimeSlots);
router.post('/', timeSlotController.createTimeSlot);

module.exports = router;
