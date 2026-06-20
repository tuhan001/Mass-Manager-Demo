import { ROLES } from '../constants/roles.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildQueryOptions } from '../utils/query.js';
import { logActivity } from '../services/audit.service.js';

function mergeScope(req, filter, options = {}) {
  const scoped = { ...filter };

  if (options.messScoped && req.user.role !== ROLES.SUPER_ADMIN) {
    if (!req.user.mess) throw new ApiError(403, 'User is not assigned to a mess');
    if (options.includeGlobalMess) {
      scoped.$or = [{ mess: req.user.mess }, { mess: null }, { mess: { $exists: false } }];
    } else {
      scoped.mess = req.user.mess;
    }
  }

  if (req.user.role === ROLES.MEMBER && options.memberField) {
    scoped[options.memberField] = req.user._id;
  }

  return scoped;
}

function withActorDefaults(Model, req, payload, options) {
  const data = { ...payload };

  if (options.messScoped && !data.mess && req.user.mess) {
    data.mess = req.user.mess;
  }

  if (req.user.role === ROLES.MEMBER && options.memberField) {
    data[options.memberField] = req.user._id;
  }

  if (Model.schema.path('createdBy') && !data.createdBy) data.createdBy = req.user._id;
  if (Model.schema.path('enteredBy') && !data.enteredBy) data.enteredBy = req.user._id;
  if (Model.schema.path('publishedBy') && !data.publishedBy) data.publishedBy = req.user._id;

  return data;
}

export function createResourceController(Model, options = {}) {
  const resourceName = options.resourceName || Model.modelName;

  return {
    list: asyncHandler(async (req, res) => {
      const { filter, page, limit, skip, sort } = buildQueryOptions(req.query, options.searchFields);
      const scopedFilter = mergeScope(req, filter, options);

      const [items, total] = await Promise.all([
        Model.find(scopedFilter)
          .sort(sort)
          .skip(skip)
          .limit(limit)
          .populate(options.populate || ''),
        Model.countDocuments(scopedFilter)
      ]);

      res.json({
        success: true,
        data: items,
        meta: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });
    }),

    create: asyncHandler(async (req, res) => {
      const payload = options.beforeCreate
        ? await options.beforeCreate(req.body, req)
        : withActorDefaults(Model, req, req.body, options);

      const item = await Model.create(payload);
      await logActivity(req, {
        action: `${resourceName}.create`,
        entity: resourceName,
        entityId: item._id,
        description: `${resourceName} created`
      });

      res.status(201).json({ success: true, data: item });
    }),

    getById: asyncHandler(async (req, res) => {
      const scopedFilter = mergeScope(req, { _id: req.params.id }, options);
      const item = await Model.findOne(scopedFilter).populate(options.populate || '');
      if (!item) throw new ApiError(404, `${resourceName} not found`);
      res.json({ success: true, data: item });
    }),

    update: asyncHandler(async (req, res) => {
      const scopedFilter = mergeScope(req, { _id: req.params.id }, options);
      const item = await Model.findOneAndUpdate(scopedFilter, req.body, {
        new: true,
        runValidators: true
      });

      if (!item) throw new ApiError(404, `${resourceName} not found`);

      await logActivity(req, {
        action: `${resourceName}.update`,
        entity: resourceName,
        entityId: item._id,
        description: `${resourceName} updated`
      });

      res.json({ success: true, data: item });
    }),

    remove: asyncHandler(async (req, res) => {
      const scopedFilter = mergeScope(req, { _id: req.params.id }, options);
      const item = await Model.findOneAndDelete(scopedFilter);
      if (!item) throw new ApiError(404, `${resourceName} not found`);

      await logActivity(req, {
        action: `${resourceName}.delete`,
        entity: resourceName,
        entityId: item._id,
        description: `${resourceName} deleted`
      });

      res.json({ success: true, data: item });
    })
  };
}
