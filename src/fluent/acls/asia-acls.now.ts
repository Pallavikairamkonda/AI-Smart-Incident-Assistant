import { Acl } from "@servicenow/sdk/core";

export const asiaDecisionRead = Acl({
  $id: "asia_decision_read",
  type: "record",
  table: "x_1921274_ai_sma_0_ai_decision",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});

export const asiaDecisionWrite = Acl({
  $id: "asia_decision_write",
  type: "record",
  table: "x_1921274_ai_sma_0_ai_decision",
  operation: "write",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "itil"]
});

export const asiaDecisionCreate = Acl({
  $id: "asia_decision_create",
  type: "record",
  table: "x_1921274_ai_sma_0_ai_decision",
  operation: "create",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "itil"]
});

export const asiaAgentProfileRead = Acl({
  $id: "asia_agent_profile_read",
  type: "record",
  table: "x_1921274_ai_sma_0_agent_profile",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});

export const asiaAgentProfileWrite = Acl({
  $id: "asia_agent_profile_write",
  type: "record",
  table: "x_1921274_ai_sma_0_agent_profile",
  operation: "write",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin"]
});

export const asiaAgentProfileCreate = Acl({
  $id: "asia_agent_profile_create",
  type: "record",
  table: "x_1921274_ai_sma_0_agent_profile",
  operation: "create",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin"]
});

export const asiaCommsRead = Acl({
  $id: "asia_comms_read",
  type: "record",
  table: "x_1921274_ai_sma_0_comms_log",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});

export const asiaCommsCreate = Acl({
  $id: "asia_comms_create",
  type: "record",
  table: "x_1921274_ai_sma_0_comms_log",
  operation: "create",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "itil"]
});

export const asiaPostmortemRead = Acl({
  $id: "asia_postmortem_read",
  type: "record",
  table: "x_1921274_ai_sma_0_postmortem",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});

export const asiaPostmortemCreate = Acl({
  $id: "asia_postmortem_create",
  type: "record",
  table: "x_1921274_ai_sma_0_postmortem",
  operation: "create",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "itil"]
});

export const asiaSignalRead = Acl({
  $id: "asia_signal_read",
  type: "record",
  table: "x_1921274_ai_sma_0_signal",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});

export const asiaPatternRead = Acl({
  $id: "asia_pattern_read",
  type: "record",
  table: "x_1921274_ai_sma_0_resolution_pattern",
  operation: "read",
  active: true,
  roles: ["x_1921274_ai_sma_0.admin", "x_1921274_ai_sma_0.user", "itil"]
});
