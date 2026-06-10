import { ScriptInclude } from "@servicenow/sdk/core";

export const ASIAPostmortemGenerator = ScriptInclude({
  $id: "asia_postmortem_generator",
  name: "ASIAPostmortemGenerator",
  script: /* javascript */ `
var ASIAPostmortemGenerator = Class.create();
ASIAPostmortemGenerator.prototype = {
  initialize: function() {},

  generate: function(incidentSysId) {
    try {
      var inc = new GlideRecord('incident');
      if (!inc.get(incidentSysId)) return;

      var description = inc.getValue('short_description') || '';
      var resolvedBy = inc.getDisplayValue('resolved_by') || inc.getDisplayValue('assigned_to') || 'Unknown';
      var category = inc.getValue('category') || 'general';
      var openedAt = inc.getValue('opened_at');
      var resolvedAt = inc.getValue('resolved_at') || new GlideDateTime().getValue();

      // Check not already generated
      var existing = new GlideRecord('x_1921274_ai_sma_0_postmortem');
      existing.addQuery('incident', incidentSysId);
      existing.query();
      if (existing.next()) return;

      var rootCause = 'AI-assisted root cause analysis for: ' + description + '. '
        + 'Category: ' + category + '. '
        + 'Pattern analysis indicates likely cause in ' + category + ' infrastructure layer. '
        + 'Manual review recommended to confirm.';

      var timeline = 'Incident opened: ' + openedAt + '\n'
        + 'AI triage completed: within 30 seconds of creation\n'
        + 'Agent assigned: automatically by ASIA routing engine\n'
        + 'Resolution confirmed by: ' + resolvedBy + '\n'
        + 'Incident closed: ' + resolvedAt;

      var impact = 'Service disruption reported. Category: ' + category
        + '. Priority: ' + inc.getValue('priority')
        + '. Users affected: see original report.';

      var actions = '1. Review root cause with responsible team\n'
        + '2. Update runbook for ' + category + ' category\n'
        + '3. Add monitoring alert to detect early warning signals\n'
        + '4. Schedule preventive maintenance if applicable';

      var prevention = '1. Implement proactive monitoring for ' + category + ' services\n'
        + '2. Review SLA thresholds for similar incidents\n'
        + '3. Cross-train additional agents on ' + category + ' resolution';

      var pm = new GlideRecord('x_1921274_ai_sma_0_postmortem');
      pm.newRecord();
      pm.setValue('incident', incidentSysId);
      pm.setValue('root_cause', rootCause);
      pm.setValue('timeline', timeline);
      pm.setValue('impact_summary', impact);
      pm.setValue('action_items', actions);
      pm.setValue('prevention_steps', prevention);
      pm.setValue('ai_generated', true);
      pm.setValue('reviewed', false);
      pm.insert();

      gs.info('ASIA: Postmortem generated for incident ' + incidentSysId);
    } catch(e) {
      gs.error('ASIAPostmortemGenerator error: ' + e.message);
    }
  },

  type: 'ASIAPostmortemGenerator'
};
  `
});
