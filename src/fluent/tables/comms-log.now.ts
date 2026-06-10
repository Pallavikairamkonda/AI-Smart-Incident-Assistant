import { Table, StringColumn, ReferenceColumn, BooleanColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_comms_log = Table({
  name: "x_1921274_ai_sma_0_comms_log",
  label: "ASIA Communications Log",
  createAccessControls: true,
  schema: {
    incident: ReferenceColumn({ label: "Incident", referenceTable: "incident" }),
    comm_type: StringColumn({ label: "Communication Type", maxLength: 80 }),
    recipient: StringColumn({ label: "Recipient", maxLength: 200 }),
    subject: StringColumn({ label: "Subject", maxLength: 300 }),
    body: StringColumn({ label: "Body", maxLength: 4000 }),
    send_status: StringColumn({ label: "Send Status", maxLength: 40 }),
    sent_at: DateTimeColumn({ label: "Sent At" }),
    ai_generated: BooleanColumn({ label: "AI Generated" }),
  }
});
