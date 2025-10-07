import {AppointmentDTO} from "../dto/AppointmentDTO";

export const validateAppointmentData = (data: AppointmentDTO): string | null => {
    const {date, time } = data;
    if (!date || !time) return ' date, and time are required';
    return null;
};