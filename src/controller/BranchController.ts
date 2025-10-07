import branchService from '../service/BranchService';
import {BranchDTO} from "../dto/BranchDTO";

export const branchController = {

    createBranch: (req: { body: any }, res: { status: (code: number) => any; json: (obj: any) => void }) => {
        const result = branchService.createBranch(req.body);
        if ('error' in result) {
            return res.status(400).json({ message: result.error });
        }
        res.status(201).json({ message: 'Branch created', branch: result });
    },

    getBranches: (_req: any, res: { json: (arg0: BranchDTO[]) => void; }) => {
        const result = branchService.getBranches();
        res.json(result);
    }
};
export default branchController;

