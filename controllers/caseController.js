const Case = require('../models/Case');

// 1. To view all cases
exports.getCases = async (req, res) => {
    try {
        const cases = await Case.find().populate('customer_id', 'name');
        res.json(cases);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. to add new case
exports.addCase = async (req, res) => {
    try {
        const newCase = new Case(req.body);
        await newCase.save();
        res.json({ msg: 'Case Created Successfully', newCase });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// 3. To update case status
exports.updateCaseStatus = async (req, res) => {
    try {
        const updatedCase = await Case.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status }, 
            { new: true } 
        );
        
        if (!updatedCase) {
            return res.status(404).json({ msg: "Case not found" });
        }

        res.json({ msg: "Case Updated Successfully", updatedCase });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};