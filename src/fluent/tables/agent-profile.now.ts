import { Table, StringColumn, ReferenceColumn, BooleanColumn, DecimalColumn, IntegerColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_1921274_ai_sma_0_agent_profile = Table({
  name: "x_1921274_ai_sma_0_agent_profile",
  label: "ASIA Agent Profile",
  createAccessControls: true,
  schema: {
    agent: ReferenceColumn({ label: "Agent", referenceTable: "sys_user" }),
    skill_tags: StringColumn({ label: "Skill Tags", maxLength: 500 }),
    primary_category: StringColumn({ label: "Primary Category", maxLength: 80 }),
    current_load: IntegerColumn({ label: "Current Load" }),
    max_capacity: IntegerColumn({ label: "Max Capacity" }),
    resolution_success_rate: DecimalColumn({ label: "Resolution Success Rate" }),
    available: BooleanColumn({ label: "Available" }),
    last_assigned: DateTimeColumn({ label: "Last Assigned" }),
  }
});
