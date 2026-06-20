import { Router } from 'express';
import { exportExcel, exportPdf, summary } from '../controllers/report.controller.js';
import { ROLES } from '../constants/roles.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { Report } from '../models/Report.js';
import { createResourceRouter } from './resource.routes.js';

const router = Router();

router.use(requireAuth);
router.get('/summary', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER), summary);
router.get('/export/pdf', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER), exportPdf);
router.get('/export/excel', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER), exportExcel);
router.use(
  '/',
  createResourceRouter(Report, {
    resourceName: 'report',
    messScoped: true,
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'generatedBy mess'
  })
);

export default router;
