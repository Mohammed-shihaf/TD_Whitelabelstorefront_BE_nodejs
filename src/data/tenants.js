"use strict";
// Real tenant registry with tenant-scoped product catalogs.
const tenants = new Map([
  ["acme", {
    id: "acme", tier: "self-serve", brand: "Acme", primaryColor: "#2563eb",
    products: [{ id: 1, name: "Acme Basic" }, { id: 2, name: "Acme Plus" }],
  }],
  ["globex", {
    id: "globex", tier: "enterprise", brand: "Globex Corp", primaryColor: "#0f172a",
    products: [{ id: 1, name: "Globex Suite" }, { id: 2, name: "Globex Enterprise" }, { id: 3, name: "Globex Custom" }],
  }],
]);

function listTenants() {
  return [...tenants.values()].map(({ id, tier, brand }) => ({ id, tier, brand }));
}

function getTenant(id) {
  return tenants.get(id);
}

function getTenantProducts(id) {
  const tenant = tenants.get(id);
  return tenant ? tenant.products : undefined;
}

// Shared shape for "public tenant config" - used by both the
// tenant-lookup-by-id route and the header-resolved tenant-config
// route to avoid duplicating the same field selection.
function toPublicConfig(tenant) {
  const { id, tier, brand, primaryColor } = tenant;
  return { id, tier, brand, primaryColor };
}

module.exports = { listTenants, getTenant, getTenantProducts, toPublicConfig };
