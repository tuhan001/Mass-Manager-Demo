import { Router } from 'express';
import { ROLES } from '../constants/roles.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { Notification } from '../models/Notification.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createResourceRouter } from './resource.routes.js';

const router = Router();

router.use(requireAuth);
router.patch(
  '/:id/read',
  authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER),
  asyncHandler(async (req, res) => {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { readAt: new Date() },
      { new: true }
    );
    res.json({ success: true, data: notification });
  })
);
router.patch(
  '/read-all',
  authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER),
  asyncHandler(async (req, res) => {
    await Notification.updateMany({ user: req.user._id, readAt: { $exists: false } }, { readAt: new Date() });
    res.json({ success: true, message: 'Notifications marked as read' });
  })
);
router.use(
  '/',
  createResourceRouter(Notification, {
    resourceName: 'notification',
    messScoped: false,
    memberField: 'user',
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'user mess'
  })
);

export default router;
