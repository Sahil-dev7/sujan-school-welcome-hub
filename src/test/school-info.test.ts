import { describe, expect, it } from "vitest";
import { SCHOOL } from "@/lib/site";

describe("current school contact information", () => {
  it("uses the owner-supplied principal name", () => {
    expect(SCHOOL.principal.name).toBe("Daljeet Singh Bhatia");
  });
  it("uses the owner-supplied contact email", () => {
    expect(SCHOOL.email).toBe("principal@sujanpublicschool.com");
  });
});
