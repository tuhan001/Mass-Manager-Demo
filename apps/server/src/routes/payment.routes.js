import { Router } from 'express';
import { initiate, verifyManualPayment } from '../controllers/payment.controller.js';
import { PAYMENT_STATUS } from '../constants/payment.js';
import { ROLES } from '../constants/roles.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { Payment } from '../models/Payment.js';
import { createResourceRouter } from './resource.routes.js';

const router = Router();

router.use(requireAuth);
router.post('/initiate', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER), initiate);
router.patch('/:id/verify', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER), verifyManualPayment);
router.use(
  '/',
  createResourceRouter(Payment, {
    resourceName: 'payment',
    messScoped: true,
    memberField: 'member',
    searchFields: ['transactionId', 'senderNumber', 'month'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    populate: 'member verifiedBy mess',
    beforeCreate(body, req) {
      return {
        ...body,
        mess: body.mess || req.user.mess,
        member: req.user.role === ROLES.MEMBER ? req.user._id : body.member,
        status: body.transactionId ? PAYMENT_STATUS.SUBMITTED : PAYMENT_STATUS.PENDING,
        submittedAt: body.transactionId ? new Date() : undefined
      };
    }
  })
);

export default router;
