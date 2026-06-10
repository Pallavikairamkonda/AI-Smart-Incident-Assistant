import { Table, StringColumn, ReferenceColumn, BooleanColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_postmortem = Table({
  name: "x_1921274_ai_sma_0_postmortem",
  label: "ASIA Postmortem",
  createAccessControls: true,
  schema: {
    incident: ReferenceColumn({ label: "Incident", referenceTable: "incident" }),
    root_cause: StringColumn({ label: "Root Cause", maxLength: 2000 }),
    timeline: StringColumn({ label: "Timeline", maxLength: 2000 }),
    impact_summary: StringColumn({ label: "Impact Summary", maxLength: 1000 }),
    action_items: StringColumn({ label: "Action Items", maxLength: 2000 }),
    prevention_steps: StringColumn({ label: "Prevention Steps", maxLength: 2000 }),
    ai_generated: BooleanColumn({ label: "AI Generated" }),
    reviewed: BooleanColumn({ label: "Reviewed" }),
  }
});
