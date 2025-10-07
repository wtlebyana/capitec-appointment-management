import {appointmentController} from "../controller/AppointmentController";
const express = require('express');
const router = express.Router();

router.get('/', appointmentController.getAppointments);
router.post('/', appointmentController.createAppointment);

module.exports = router;
