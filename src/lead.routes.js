import {Router} from "express";
import {LeadController} from './Lead.controller.js';
export const router = Router();

router.get('/leads', LeadController.getAllLeads);
router.post('/leads', LeadController.createLead);
router.get('/leads/:id', LeadController.getLeadById);
router.post('/leads/:id/reviews', LeadController.addReviewToLead);
router.put('/leads/:id', LeadController.updateLead);
router.delete('/leads/:id', LeadController.deleteLead);
