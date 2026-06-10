import { Table, StringColumn, ReferenceColumn, BooleanColumn, DecimalColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_ai_decision = Table({
  name: "x_1921274_ai_sma_0_ai_decision",
  label: "ASIA AI Decision",
  createAccessControls: true,
  schema: {
    incident: ReferenceColumn({ label: "Incident", referenceTable: "incident" }),
    decision_type: StringColumn({ label: "Decision Type", maxLength: 80 }),
    ai_recommendation: StringColumn({ label: "AI Recommendation", maxLength: 500 }),
    confidence_score: DecimalColumn({ label: "Confidence Score" }),
    human_required: BooleanColumn({ label: "Human Required" }),
    approval_status: StringColumn({ label: "Approval Status", maxLength: 40 }),
    approved_by: ReferenceColumn({ label: "Approved By", referenceTable: "sys_user" }),
    actual_outcome: StringColumn({ label: "Actual Outcome", maxLength: 500 }),
    feedback_score: DecimalColumn({ label: "Feedback Score" }),
    applied: BooleanColumn({ label: "Applied" }),
  }
});
