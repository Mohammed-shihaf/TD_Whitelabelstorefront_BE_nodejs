"use strict";
const express = require("express");
const { listTenants, getTenant, toPublicConfig } = require("../data/tenants");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ tenants: listTenants() });
});

router.get("/:id/config", (req, res) => {
  const tenant = getTenant(req.params.id);
  if (!tenant) return res.status(404).json({ error: "unknown tenant" });
  res.json(toPublicConfig(tenant));
});

module.exports = router;
