import Lead from "./Lead.model.js";

export const LeadController = {
    getAllLeads: async (req, res) => {
        const leads = await Lead.find();
        res.json(leads);
    },
    createLead: async (req, res) => {
        const { name, email, phone } = req.body;
        const newLead = new Lead({ name, email, phone });
        await newLead.save();
        res.status(201).json({ message: 'Lead created successfully', lead: newLead });
    },
    getLeadById: async (req, res) => {
        const { id } = req.params;
        try {
            const lead = await Lead.findById(id);
            if (!lead) {
                return res.status(404).json({ message: 'Lead not found' });
            }
            res.json(lead);
        } catch (err) {
            res.status(400).json({ message: 'Invalid lead ID' });
        }
    },
    addReviewToLead: async (req, res) => {
        const { id } = req.params;
        const { review } = req.body;
        try {
            const lead = await Lead.findById(id);
            if (!lead) {
                return res.status(404).json({ message: 'Lead not found' });
            }
            lead.reviews.push(review);
            await lead.save();
            res.json({ message: 'Review added successfully', lead });
        } catch (err) {
            res.status(400).json({ message: 'Invalid lead ID' });
        }
    },
    updateLead: async (req, res) => {
        const { id } = req.params;
        const { name, email, phone } = req.body;
        try {
            const lead = await Lead.findById(id);
            if (!lead) {
                return res.status(404).json({ message: 'Lead not found' });
            }
            lead.name = name || lead.name;
            lead.email = email || lead.email;
            lead.phone = phone || lead.phone;
            await lead.save();
            res.json({ message: 'Lead updated successfully', lead });
        } catch (err) {
            res.status(400).json({ message: 'Invalid lead ID' });
        }
    },
    deleteLead: async (req, res) => {
        const {id} = req.params;
        try {
            const lead = await Lead.findByIdAndDelete(id);
            if (!lead) {
                return res.status(404).json({message: 'Lead not found'});
            }
            res.json({message: 'Lead deleted successfully'});
        } catch (err) {
            res.status(400).json({message: 'Invalid lead ID'});
        }
    }
};

