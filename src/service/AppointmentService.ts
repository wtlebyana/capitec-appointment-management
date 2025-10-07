import type { AppointmentDTO } from '../dto/AppointmentDTO';
import { validateAppointmentData } from '../utilCommon/validator';

let appointments: AppointmentDTO[] = [];
let idCounter = 1;

class AppointmentService {

    createAppointment(data: AppointmentDTO): AppointmentDTO | { error: string } {
        const error = validateAppointmentData(data);
        if (error) return { error };

        // Prevent double booking
        const conflict = appointments.find(
            appt => appt.branchId === data.branchId && appt.date === data.date && appt.time === data.time
        );
        if (conflict) return { error: 'Time slot already booked' };

        // Create new appointment
        const newAppointment: AppointmentDTO = { ...data, id: idCounter++ };
        appointments.push(newAppointment);

        // Simulate confirmation email
        console.log(`Simulated email to ${data.email || 'user@example.com'}: Appointment confirmed for ${data.date} at ${data.time}`);

        return newAppointment;
    }

    getAppointments(branchId?: number): AppointmentDTO[] {
        return branchId ? appointments.filter(a => a.branchId === branchId) : appointments;
    }
}
module.exports = new AppointmentService();

export default new AppointmentService();
