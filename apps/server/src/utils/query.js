export function buildQueryOptions(query, searchFields = []) {
  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 20), 1), 100);
  const skip = (page - 1) * limit;
  const sort = query.sort || '-createdAt';

  const filter = {};

  for (const [key, value] of Object.entries(query)) {
    if (['page', 'limit', 'sort', 'search', 'fields'].includes(key)) continue;
    if (value !== undefined && value !== '') filter[key] = value;
  }

  if (query.search && searchFields.length) {
    filter.$or = searchFields.map((field) => ({
      [field]: { $regex: query.search, $options: 'i' }
    }));
  }

  return { filter, page, limit, skip, sort };
}
