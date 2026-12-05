const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const app = require("../src/app");

test("GET /api/health returns service status", async () => {
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
  assert.equal(res.body.service, "devspace-api");
});

// Validation runs before any database call, so no MongoDB is needed in CI.
test("POST /api/posts without title/content returns 400", async () => {
  const res = await request(app).post("/api/posts").send({ title: "  ", content: "" });
  assert.equal(res.status, 400);
  assert.match(res.body.message, /required/i);
});
