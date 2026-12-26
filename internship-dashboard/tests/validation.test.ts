import { test, expect } from "vitest";
import { validateName } from "../utils/validation";

test("Rejects names shorter than three characters", () => {
    expect(validateName("Al")).toBe(
        "Name must contain at least 3 characters."
    );
});

test("Accepts a valid name", () => {
    expect(validateName("Sabikun")).toBe("");
});