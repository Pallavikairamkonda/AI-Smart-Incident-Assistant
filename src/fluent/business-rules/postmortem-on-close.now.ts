import { BusinessRule } from "@servicenow/sdk/core";

export const asiaPostmortemOnClose = BusinessRule({
  $id: "asia_postmortem_on_close",
  name: "ASIA - Generate Postmortem on Close",
  table: "incident",
  active: true,
  action: ["update"],
  when: "after",
  condition: "current.state == 6 && previous.state != 6",
  script: /* javascript */ `
(function executeRule(current, previous) {
  try {
    var generator = new ASIAPostmortemGenerator();
    generator.generate(current.getUniqueValue());
  } catch(e) {
    gs.error('ASIA postmortem rule error: ' + e.message);
  }
})(current, previous);
  `
});
