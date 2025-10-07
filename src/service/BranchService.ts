import type { BranchDTO } from '../dto/BranchDTO';

let branches: BranchDTO[] = [];
let idCounter = 1;

class BranchService {

    createBranch(data: { name: string; location: string; }) {
        if (!data.name || !data.location) return { error: 'name and location required' };
        const newBranch: BranchDTO = {
            id: idCounter++,
            name: data.name,
            location: data.location
        };
        branches.push(newBranch);
        return newBranch;
    }

    getBranches() {
        return branches;
    }
}
export default new BranchService();
