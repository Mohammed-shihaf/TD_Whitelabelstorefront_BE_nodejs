"use strict";
const express = require("express");
const { getTenant, getTenantProducts, toPublicConfig } = require("../data/tenants");
const router = express.Router();

// Header-based tenant resolution (subdomain-based in a real deployment).
router.get("/tenant-config", (req, res) => {
  const tenant = getTenant(req.header("x-tenant-id"));
  if (!tenant) return res.status(404).json({ error: "unknown tenant" });
  res.json(toPublicConfig(tenant));
});

router.get("/tenant-products", (req, res) => {
  const products = getTenantProducts(req.header("x-tenant-id"));
  if (!products) return res.status(404).json({ error: "unknown tenant" });
  res.json({ products });
});

module.exports = router;
