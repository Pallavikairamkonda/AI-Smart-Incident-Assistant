import { Table, StringColumn, BooleanColumn, DecimalColumn, IntegerColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_resolution_pattern = Table({
  name: "x_1921274_ai_sma_0_resolution_pattern",
  label: "ASIA Resolution Pattern",
  createAccessControls: true,
  schema: {
    pattern_name: StringColumn({ label: "Pattern Name", maxLength: 200 }),
    category: StringColumn({ label: "Category", maxLength: 80 }),
    keywords: StringColumn({ label: "Keywords", maxLength: 500 }),
    suggested_runbook: StringColumn({ label: "Suggested Runbook", maxLength: 2000 }),
    avg_resolution_minutes: IntegerColumn({ label: "Avg Resolution Minutes" }),
    occurrence_count: IntegerColumn({ label: "Occurrence Count" }),
    success_rate: DecimalColumn({ label: "Success Rate" }),
    active: BooleanColumn({ label: "Active" }),
  }
});
