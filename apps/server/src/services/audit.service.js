import { ActivityLog } from '../models/ActivityLog.js';

export async function logActivity(req, { action, entity, entityId, description, metadata = {} }) {
  if (!req.user) return null;

  return ActivityLog.create({
    actor: req.user._id,
    mess: req.user.mess,
    action,
    entity,
    entityId,
    description,
    ip: req.ip,
    userAgent: req.get('user-agent'),
    metadata
  });
}
