import { describe, expect, it } from "vitest";
import { FULL_ADDRESS, MAP_LINK_URL, SCHOOL } from "@/lib/site";

describe("current school contact information", () => {
  it("uses the updated address in contact information and map directions", () => {
    expect(FULL_ADDRESS).toBe("Ward No. 3, Bijwad Road, Kantaphod, Tehsil Satwas, District Dewas, Madhya Pradesh 455440, India");
    expect(decodeURIComponent(MAP_LINK_URL)).toContain("Bijwad Road");
    expect(decodeURIComponent(MAP_LINK_URL)).toContain("455440");
  });
  it("uses the owner-supplied principal name", () => {
    expect(SCHOOL.principal.name).toBe("Daljeet Singh Bhatia");
  });
  it("uses the owner-supplied contact email", () => {
    expect(SCHOOL.email).toBe("principal@sujanpublicschool.com");
  });
});
