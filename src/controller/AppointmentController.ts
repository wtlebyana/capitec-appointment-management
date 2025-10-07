const appointmentService = require('../service/AppointmentService');
import type { Request, Response } from 'express';

export const appointmentController = {
    createAppointment: (req: Request, res: Response) => {
        const result = appointmentService.createAppointment(req.body);
        if ('error' in result) {
            return res.status(result.error === 'Time slot already booked' ? 409 : 400)
                .json({ message: result.error });
        }
        res.status(201).json({ message: 'Appointment created', appointment: result });
    },

    getAppointments: (req: Request, res: Response) => {
        const branchId = req.query.branchId ? parseInt(req.query.branchId as string) : undefined;
        res.json(appointmentService.getAppointments(branchId));
    }
};
export default appointmentController;