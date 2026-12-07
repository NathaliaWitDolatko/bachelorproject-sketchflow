import { describe, it, expect } from "vitest";
import { matchStatusToTab, isPaid, countDueThisWeek } from "./overviewHelpers";

describe("matchStatusToTab", () => {
  it("puts newly requested commission in the new request tab", () => {
    const status = "Requested";
    const result = matchStatusToTab(status);
    expect(result).toBe("new-request");
  });

  it("puts commission in progress in the to-do tab", () => {
    const status = "In progress";
    const result = matchStatusToTab(status);
    expect(result).toBe("to-do");
  });

  it("puts completed commission in the finished tab", () => {
    const status = "Completed";
    const result = matchStatusToTab(status);
    expect(result).toBe("finished");
  });

  it("puts commission waiting for payment in the awaiting client tab", () => {
    const status = "Offer";
    const result = matchStatusToTab(status);
    expect(result).toBe("awaiting-client");
  });

  it("puts a commission without a status in the awaiting client tab", () => {
    const status = undefined;
    const result = matchStatusToTab(status);
    expect(result).toBe("awaiting-client");
  });
});

describe("isPaid", () => {
  it("shows a commission in progress as paid", () => {
    const status = "In progress";
    const result = isPaid(status);
    expect(result).toBe(true);
  });

  it("shows a commission waiting for payment as unpaid", () => {
    const status = "Offer";
    const result = isPaid(status);
    expect(result).toBe(false);
  });
});

describe("countDueThisWeek", () => {
  const today = new Date("2026-12-07");

  it("counts a commission due in 3 days", () => {
    const commissions = [{ status: "In progress", delivery: "2026-10-12" }];
    const result = countDueThisWeek(commissions, today);
    expect(result).toBe(1);
  });

  it("does not count a commission due in 2 weeks", () => {
    const commissions = [{ status: "In progress", delivery: "2026-12-20" }];
    const result = countDueThisWeek(commissions, today);
    expect(result).toBe(0);
  });

  it("counts a commission due today", () => {
    const commissions = [{ status: "In progress", delivery: "2026-12-07" }];
    const result = countDueThisWeek(commissions, today);
    expect(result).toBe(1);
  });
});
