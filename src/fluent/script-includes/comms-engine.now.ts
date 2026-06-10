import { ScriptInclude } from "@servicenow/sdk/core";

export const ASIACommsEngine = ScriptInclude({
  $id: "asia_comms_engine",
  name: "ASIACommsEngine",
  script: /* javascript */ `
var ASIACommsEngine = Class.create();
ASIACommsEngine.prototype = {
  initialize: function() {},

  draftStakeholderUpdate: function(incidentSysId, description, category, slaRisk) {
    try {
      var inc = new GlideRecord('incident');
      if (!inc.get(incidentSysId)) return;

      var incNumber = inc.getValue('number');
      var priority = inc.getValue('priority');
      var priorityLabel = this._priorityLabel(priority);

      var subject = '[' + priorityLabel + '] Incident ' + incNumber + ' - ' + (description || 'Service Issue').substring(0, 60);

      var body = 'Dear Stakeholders,\n\n';
      body += 'This is an automated status notification for Incident ' + incNumber + '.\n\n';
      body += 'Summary: ' + (description || 'Service disruption reported') + '\n';
      body += 'Category: ' + category + '\n';
      body += 'Priority: ' + priorityLabel + '\n';
      body += 'SLA Breach Risk: ' + slaRisk + '%\n\n';

      if (slaRisk > 70) {
        body += 'ATTENTION: This incident has a HIGH risk of SLA breach. Escalation may be required.\n\n';
      }

      body += 'Our team is actively investigating. We will provide updates every 30 minutes until resolution.\n\n';
      body += 'Regards,\nIT Service Desk (ASIA Automated Notification)';

      var comms = new GlideRecord('x_1921274_ai_sma_0_comms_log');
      comms.newRecord();
      comms.setValue('incident', incidentSysId);
      comms.setValue('comm_type', 'stakeholder_email');
      comms.setValue('recipient', 'stakeholders');
      comms.setValue('subject', subject);
      comms.setValue('body', body);
      comms.setValue('send_status', 'draft');
      comms.setValue('ai_generated', true);
      comms.insert();
    } catch(e) {
      gs.error('ASIACommsEngine error: ' + e.message);
    }
  },

  _priorityLabel: function(p) {
    var labels = { '1': 'P1-Critical', '2': 'P2-High', '3': 'P3-Medium', '4': 'P4-Low', '5': 'P5-Planning' };
    return labels[p] || 'P3-Medium';
  },

  type: 'ASIACommsEngine'
};
  `
});
