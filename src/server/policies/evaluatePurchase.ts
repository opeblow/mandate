export type PurchaseDecision = "APPROVED" | "REJECTED" | "NEEDS_HUMAN_APPROVAL";

export interface PurchaseEvaluationInput {
 supplierRegistered: boolean;
 supplierActive: boolean;
 recipientMatchesSupplier: boolean;
 tokenAllowed: boolean;
 categoryAllowed: boolean;
 amount: number;
 maxTransactionAmount: number;
 dailySpent: number;
 dailySpendingLimit: number;
 invoiceAlreadyProcessed: boolean;
 sessionActive: boolean;
 sessionExpired: boolean;
 sessionRevoked: boolean;
 manualApprovalRequired: boolean;
}

export function evaluatePurchase(input: PurchaseEvaluationInput) {
  const checks = [
    { rule: "registered_supplier", passed: input.supplierRegistered, detail: input.supplierRegistered ? "Supplier is registered" : "Supplier is not registered" },
    { rule: "active_supplier", passed: input.supplierActive, detail: input.supplierActive ? "Supplier is active" : "Supplier is inactive" },
    { rule: "recipient_match", passed: input.recipientMatchesSupplier, detail: input.recipientMatchesSupplier ? "Recipient matches the supplier record" : "Recipient does not match the supplier record" },
    { rule: "allowed_token", passed: input.tokenAllowed, detail: input.tokenAllowed ? "Token is allowed" : "Token is not allowed" },
    { rule: "allowed_category", passed: input.categoryAllowed, detail: input.categoryAllowed ? "Category is permitted" : "Category is not permitted" },
    { rule: "transaction_limit", passed: input.amount <= input.maxTransactionAmount, detail: `Amount is ${input.amount <= input.maxTransactionAmount ? "within" : "above"} the per-purchase limit` },
    {
      rule: "daily_budget",
      passed: input.dailySpent + input.amount <= input.dailySpendingLimit,
      detail: input.dailySpent + input.amount <= input.dailySpendingLimit
        ? "Daily budget is available"
        : "Daily budget would be exceeded",
    },
    { rule: "unique_invoice", passed: !input.invoiceAlreadyProcessed, detail: input.invoiceAlreadyProcessed ? "Invoice has already been processed" : "Invoice reference is unique" },
    { rule: "active_session", passed: input.sessionActive && !input.sessionExpired && !input.sessionRevoked, detail: input.sessionActive && !input.sessionExpired && !input.sessionRevoked ? "Delegated session is active" : "Delegated session is unavailable" },
  ];
  const rejected = checks.filter((check) => !check.passed);
  let decision: PurchaseDecision = "APPROVED";
  if (rejected.length) decision = "REJECTED";
  else if (input.manualApprovalRequired) decision = "NEEDS_HUMAN_APPROVAL";
  return { decision, policyVersion: "3", evaluatedAt: new Date().toISOString(), checks, reasons: rejected.map((check) => check.detail) };
}
