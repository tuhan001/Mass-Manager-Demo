import bcrypt from 'bcryptjs';
import { Router } from 'express';
import analyticsRoutes from './analytics.routes.js';
import authRoutes from './auth.routes.js';
import mealRoutes from './meal.routes.js';
import notificationRoutes from './notification.routes.js';
import paymentRoutes from './payment.routes.js';
import reportRoutes from './report.routes.js';
import uploadRoutes from './upload.routes.js';
import { ROLES } from '../constants/roles.js';
import {
  ActivityLog,
  Complaint,
  Expense,
  GuestMeal,
  Menu,
  Mess,
  Notice,
  Role,
  Setting,
  User,
  UtilityBill
} from '../models/index.js';
import { createResourceRouter } from './resource.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/meals', mealRoutes);
router.use('/payments', paymentRoutes);
router.use('/reports', reportRoutes);
router.use('/notifications', notificationRoutes);
router.use('/uploads', uploadRoutes);

router.use(
  '/roles',
  createResourceRouter(Role, {
    resourceName: 'role',
    messScoped: false,
    searchFields: ['name', 'label'],
    readRoles: [ROLES.SUPER_ADMIN],
    writeRoles: [ROLES.SUPER_ADMIN]
  })
);

router.use(
  '/messes',
  createResourceRouter(Mess, {
    resourceName: 'mess',
    messScoped: false,
    searchFields: ['name', 'slug', 'address.district', 'address.area'],
    readRoles: [ROLES.SUPER_ADMIN],
    writeRoles: [ROLES.SUPER_ADMIN],
    populate: 'manager'
  })
);

router.use(
  '/users',
  createResourceRouter(User, {
    resourceName: 'user',
    messScoped: true,
    searchFields: ['name', 'email', 'phone'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'mess',
    async beforeCreate(body, req) {
      return {
        ...body,
        mess: body.mess || req.user.mess,
        role: body.role || ROLES.MEMBER,
        status: body.status || 'active',
        passwordHash: await bcrypt.hash(body.password || 'Password123!', 12)
      };
    }
  })
);

router.use(
  '/members',
  createResourceRouter(User, {
    resourceName: 'member',
    messScoped: true,
    searchFields: ['name', 'email', 'phone'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'mess',
    async beforeCreate(body, req) {
      return {
        ...body,
        mess: body.mess || req.user.mess,
        role: body.role || ROLES.MEMBER,
        status: body.status || 'active',
        passwordHash: await bcrypt.hash(body.password || 'Password123!', 12)
      };
    }
  })
);

router.use(
  '/guest-meals',
  createResourceRouter(GuestMeal, {
    resourceName: 'guestMeal',
    messScoped: true,
    memberField: 'hostMember',
    searchFields: ['mealSlot', 'note'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    populate: 'hostMember mess enteredBy'
  })
);

router.use(
  '/expenses',
  createResourceRouter(Expense, {
    resourceName: 'expense',
    messScoped: true,
    searchFields: ['category', 'vendor', 'description', 'month'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'paidBy createdBy mess'
  })
);

router.use(
  '/utility-bills',
  createResourceRouter(UtilityBill, {
    resourceName: 'utilityBill',
    messScoped: true,
    searchFields: ['type', 'billingMonth', 'status'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'createdBy mess allocations.member'
  })
);

router.use(
  '/notices',
  createResourceRouter(Notice, {
    resourceName: 'notice',
    messScoped: true,
    includeGlobalMess: true,
    searchFields: ['title', 'body', 'priority'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'publishedBy mess'
  })
);

router.use(
  '/complaints',
  createResourceRouter(Complaint, {
    resourceName: 'complaint',
    messScoped: true,
    memberField: 'member',
    searchFields: ['subject', 'description', 'category', 'status'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    populate: 'member assignedTo mess'
  })
);

router.use(
  '/menus',
  createResourceRouter(Menu, {
    resourceName: 'menu',
    messScoped: true,
    searchFields: ['breakfast.items', 'lunch.items', 'dinner.items'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'createdBy mess'
  })
);

router.use(
  '/settings',
  createResourceRouter(Setting, {
    resourceName: 'setting',
    messScoped: true,
    searchFields: ['key', 'scope'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    populate: 'updatedBy mess user'
  })
);

router.use(
  '/activity-logs',
  createResourceRouter(ActivityLog, {
    resourceName: 'activityLog',
    messScoped: true,
    searchFields: ['action', 'entity', 'description'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER],
    writeRoles: [ROLES.SUPER_ADMIN],
    populate: 'actor mess'
  })
);

export default router;
