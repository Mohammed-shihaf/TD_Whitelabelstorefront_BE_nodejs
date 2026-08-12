"use strict";
const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("GET /api/tenants", () => {
  it("lists all tenants without exposing product catalogs", async () => {
    const res = await request(app).get("/api/tenants");
    expect(res.body.tenants).to.have.lengthOf(2);
    expect(res.body.tenants[0]).to.not.have.property("products");
  });
});

describe("GET /api/tenants/:id/config", () => {
  it("returns a tenant's public config", async () => {
    const res = await request(app).get("/api/tenants/acme/config");
    expect(res.body.brand).to.equal("Acme");
  });

  it("404s for an unknown tenant id", async () => {
    const res = await request(app).get("/api/tenants/nope/config");
    expect(res.status).to.equal(404);
  });
});
