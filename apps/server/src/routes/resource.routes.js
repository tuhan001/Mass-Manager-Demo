import { Router } from 'express';
import { ROLES } from '../constants/roles.js';
import { requireAuth, authorize } from '../middleware/auth.js';
import { createResourceController } from '../controllers/resource.controller.js';

export function createResourceRouter(Model, options = {}) {
  const router = Router();
  const controller = createResourceController(Model, options);
  const readRoles = options.readRoles || Object.values(ROLES);
  const writeRoles = options.writeRoles || [ROLES.SUPER_ADMIN, ROLES.MESS_MANAGER];
  const deleteRoles = options.deleteRoles || [ROLES.SUPER_ADMIN];

  router.use(requireAuth);
  router.get('/', authorize(...readRoles), controller.list);
  router.post('/', authorize(...writeRoles), controller.create);
  router.get('/:id', authorize(...readRoles), controller.getById);
  router.patch('/:id', authorize(...writeRoles), controller.update);
  router.delete('/:id', authorize(...deleteRoles), controller.remove);

  return router;
}
