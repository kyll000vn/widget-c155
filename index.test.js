import { test } from "node:test";
import assert from "node:assert";
import { add, sub } from "./index.js";

test("add", () => assert.equal(add(1, 2), 3));
test("sub", () => assert.equal(sub(3, 1), 2));
