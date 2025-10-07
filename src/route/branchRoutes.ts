import {branchController} from "../controller/BranchController";
const express = require('express');
const router = express.Router();

router.get('/', branchController.getBranches);
router.post('/', branchController.createBranch);

module.exports = router;
