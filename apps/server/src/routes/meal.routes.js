import { Router } from 'express';
import { closeMonth, getMealRate, upsertDailyMeal } from '../controllers/meal.controller.js';
import { createResourceRouter } from './resource.routes.js';
import { Meal } from '../models/Meal.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { ROLES } from '../constants/roles.js';

const router = Router();

router.use(requireAuth);
router.post('/daily', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER), upsertDailyMeal);
router.get('/rate', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER), getMealRate);
router.post('/monthly-closing', authorize(ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER), closeMonth);
router.use(
  '/',
  createResourceRouter(Meal, {
    resourceName: 'meal',
    messScoped: true,
    memberField: 'member',
    searchFields: ['status'],
    readRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    writeRoles: [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER, ROLES.MEMBER],
    populate: 'member mess'
  })
);

export default router;
