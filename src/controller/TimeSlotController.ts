import timeSlotService from '../service/TimeSlotService';

export const timeSlotController = {

    createTimeSlot: (req: { body: any; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message: any; }): void; new(): any; }; }; }) => {
        const result = timeSlotService.createTimeSlot(req.body);
        if (result) return res.status(400).json({ message: result });
        res.status(201).json(result);
    },

    getTimeSlots: (req: { query: { branchId: string; }; }, res: { json: (arg0: any) => void; }) => {
        const branchId = parseInt(req.query.branchId);
        const results = timeSlotService.getTimeSlots(branchId);
        res.json(results);
    },
};
export default timeSlotController;

