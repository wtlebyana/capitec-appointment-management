import type { TimeSlotDTO } from '../dto/TimeSlotDTO';
let idCounter = 1;

let timeSlots: TimeSlotDTO[] = [];

class TimeSlotService {


    createTimeSlot(data: { branchId: number; time: string; }): TimeSlotDTO | { error: string } {
        if (!data.branchId || !data.time) {
            return { error: 'branchId and time required' };
        }

        const conflict = timeSlots.find(
            ts => ts.branchId === data.branchId && ts.time === data.time
        );

        if (conflict) {
            return { error: 'Time slot already exists' };
        }

        const newSlot: TimeSlotDTO = {
            id: idCounter++,
            branchId: data.branchId,
            time: data.time
        };

        timeSlots.push(newSlot);
        return newSlot;
    }

    getTimeSlots(branchId?: number): TimeSlotDTO[] {
        return branchId ? timeSlots.filter(ts => ts.branchId === branchId) : timeSlots;
    }

}
export default new TimeSlotService();

