import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import { validateBody } from "../src/middlewares/validation.middleware";

function createResponse() {
  return {
    statusCode: 200,
    payload: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.payload = payload;
      return this;
    },
  };
}

test("validateBody replaces the request body with parsed data", async () => {
  const req = { body: { count: "12", extra: "discarded" } };
  const res = createResponse();
  let nextCalled = false;
  const middleware = validateBody(z.object({ count: z.coerce.number().int().positive() }));

  await middleware(req as never, res as never, (() => { nextCalled = true; }) as never);

  assert.equal(nextCalled, true);
  assert.deepEqual(req.body, { count: 12 });
});

test("validateBody returns a 400 response for invalid input", async () => {
  const req = { body: { count: "-2" } };
  const res = createResponse();
  let nextCalled = false;
  const middleware = validateBody(z.object({ count: z.coerce.number().int().positive() }));

  await middleware(req as never, res as never, (() => { nextCalled = true; }) as never);

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 400);
  assert.equal((res.payload as { success: boolean }).success, false);
});
