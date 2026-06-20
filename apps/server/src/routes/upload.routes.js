import { Router } from 'express';
import { uploadFile } from '../controllers/upload.controller.js';
import { ROLES } from '../constants/roles.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.post(
  '/',
  requireAuth,
  authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER),
  upload.single('file'),
  uploadFile
);

export default router;
