import { BusinessRule } from "@servicenow/sdk/core";

export const asiaEnrichOnInsert = BusinessRule({
  $id: "asia_enrich_on_insert",
  name: "ASIA - Process New Incident",
  table: "incident",
  active: true,
  action: ["insert"],
  when: "after",
  script: /* javascript */ `
(function executeRule(current, previous) {
  try {
    var orchestrator = new ASIAOrchestrator();
    orchestrator.processIncident(current.getUniqueValue());
  } catch(e) {
    gs.error('ASIA business rule error: ' + e.message);
  }
})(current, previous);
  `
});
