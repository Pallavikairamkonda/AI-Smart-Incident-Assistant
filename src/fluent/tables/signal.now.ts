import { Table, StringColumn, ReferenceColumn, BooleanColumn, DecimalColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_signal = Table({
  name: "x_1921274_ai_sma_0_signal",
  label: "ASIA Signal",
  createAccessControls: true,
  schema: {
    signal_type: StringColumn({ label: "Signal Type", maxLength: 80 }),
    source: StringColumn({ label: "Source", maxLength: 200 }),
    description: StringColumn({ label: "Description", maxLength: 1000 }),
    severity: StringColumn({ label: "Severity", maxLength: 40 }),
    sentiment_score: DecimalColumn({ label: "Sentiment Score" }),
    processed: BooleanColumn({ label: "Processed" }),
    related_incident: ReferenceColumn({ label: "Related Incident", referenceTable: "incident" }),
  }
});
