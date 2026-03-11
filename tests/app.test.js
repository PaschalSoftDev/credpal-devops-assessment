const request = require("supertest");
const app = require("../src/index");

describe("API Endpoints", () => {
  it("GET /health should return 200 and healthy status", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual("healthy");
  });

  it("GET /status should return 200 and running status", async () => {
    const res = await request(app).get("/status");
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual("running");
  });

  it("POST /process should return 200", async () => {
    const res = await request(app).post("/process").send({ test: "data" });
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Data processed successfully");
  });
});
