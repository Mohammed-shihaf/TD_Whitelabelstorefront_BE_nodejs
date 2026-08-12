"use strict";
const express = require("express");
const tenantsRouter = require("./routes/tenants");
const tenantConfigRouter = require("./routes/tenantConfig");

const app = express();
app.use(express.json());

// White-Label / Multi-Tenant Storefront: backend resolves tenant
// identity from a header and returns tenant-scoped config + catalog.
app.use("/api/tenants", tenantsRouter);
app.use("/api", tenantConfigRouter);
app.get("/health", (req, res) => res.json({ status: "ok" }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`whitelabelstorefront-backend-nodejs listening on ${port}`));
}
module.exports = app;
