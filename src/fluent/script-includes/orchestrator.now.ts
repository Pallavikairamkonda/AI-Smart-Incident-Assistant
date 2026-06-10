import { ScriptInclude } from "@servicenow/sdk/core";

export const ASIAOrchestrator = ScriptInclude({
  $id: "asia_orchestrator",
  name: "ASIAOrchestrator",
  script: /* javascript */ `
var ASIAOrchestrator = Class.create();
ASIAOrchestrator.prototype = {
  initialize: function() {},

  processIncident: function(incidentSysId) {
    try {
      var inc = new GlideRecord('incident');
      if (!inc.get(incidentSysId)) {
        gs.error('ASIA: Incident not found - ' + incidentSysId);
        return;
      }

      var description = inc.getValue('short_description') || '';
      var longDesc = inc.getValue('description') || '';
      var fullText = description + ' ' + longDesc;

      // Step 1: Sentiment analysis
      var sentiment = new ASIASentimentAnalyzer();
      var sentimentResult = sentiment.analyze(fullText);

      // Step 2: Classify category
      var category = this._classifyCategory(fullText);

      // Step 3: Calculate SLA breach probability
      var slaScore = this._calculateSLARisk(sentimentResult, inc.getValue('priority'));

      // Step 4: Auto-set priority if sentiment is urgent
      var suggestedPriority = this._suggestPriority(sentimentResult, inc.getValue('priority'));

      // Step 5: Find best agent
      var router = new ASIASkillRouter();
      var agentResult = router.findBestAgent(category, inc.getValue('priority'));

      // Step 6: Log all decisions
      this._logDecision(incidentSysId, 'sentiment_analysis',
        'Sentiment score: ' + sentimentResult.score + ' / Urgency: ' + sentimentResult.urgency,
        sentimentResult.confidence, false);

      this._logDecision(incidentSysId, 'category_classification',
        'Category: ' + category,
        0.85, false);

      this._logDecision(incidentSysId, 'sla_prediction',
        'SLA breach probability: ' + slaScore + '%',
        0.78, slaScore > 70);

      if (suggestedPriority && suggestedPriority !== inc.getValue('priority')) {
        this._logDecision(incidentSysId, 'priority_upgrade',
          'Upgrade priority from ' + inc.getValue('priority') + ' to ' + suggestedPriority + ' based on urgency signals',
          sentimentResult.confidence, false);

        // Apply priority upgrade
        var incUpdate = new GlideRecord('incident');
        if (incUpdate.get(incidentSysId)) {
          incUpdate.setValue('priority', suggestedPriority);
          incUpdate.update();
        }
      }

      if (agentResult.found) {
        this._logDecision(incidentSysId, 'agent_routing',
          'Route to ' + agentResult.agentName + ' (skills: ' + agentResult.skills + ', load: ' + agentResult.load + '/' + agentResult.capacity + ')',
          agentResult.confidence, false);

        // Apply routing
        var incRoute = new GlideRecord('incident');
        if (incRoute.get(incidentSysId)) {
          incRoute.setValue('assigned_to', agentResult.agentSysId);
          incRoute.update();
        }

        // Update agent load
        var agentProfile = new GlideRecord('x_1921274_ai_sma_0_agent_profile');
        if (agentProfile.get(agentResult.profileSysId)) {
          var currentLoad = parseInt(agentProfile.getValue('current_load') || '0');
          agentProfile.setValue('current_load', currentLoad + 1);
          agentProfile.update();
        }
      } else {
        this._logDecision(incidentSysId, 'agent_routing',
          'No available agent found matching category: ' + category + '. Manual assignment required.',
          0.4, true);
      }

      // Step 7: Generate communication draft
      var comms = new ASIACommsEngine();
      comms.draftStakeholderUpdate(incidentSysId, description, category, slaScore);

      gs.info('ASIA: Successfully processed incident ' + incidentSysId);
    } catch(e) {
      gs.error('ASIA Orchestrator error for ' + incidentSysId + ': ' + e.message);
    }
  },

  _classifyCategory: function(text) {
    var t = text.toLowerCase();
    if (t.indexOf('vpn') !== -1 || t.indexOf('network') !== -1 || t.indexOf('wifi') !== -1 || t.indexOf('connect') !== -1) return 'network';
    if (t.indexOf('password') !== -1 || t.indexOf('login') !== -1 || t.indexOf('access') !== -1 || t.indexOf('locked') !== -1) return 'access';
    if (t.indexOf('email') !== -1 || t.indexOf('outlook') !== -1 || t.indexOf('mail') !== -1) return 'email';
    if (t.indexOf('server') !== -1 || t.indexOf('database') !== -1 || t.indexOf('service') !== -1 || t.indexOf('down') !== -1) return 'infrastructure';
    if (t.indexOf('laptop') !== -1 || t.indexOf('computer') !== -1 || t.indexOf('hardware') !== -1 || t.indexOf('printer') !== -1) return 'hardware';
    return 'software';
  },

  _calculateSLARisk: function(sentiment, priority) {
    var base = 30;
    if (priority === '1') base = 80;
    else if (priority === '2') base = 60;
    else if (priority === '3') base = 40;
    if (sentiment.urgency === 'critical') base = Math.min(base + 30, 98);
    else if (sentiment.urgency === 'high') base = Math.min(base + 15, 95);
    return base;
  },

  _suggestPriority: function(sentiment, currentPriority) {
    if (sentiment.urgency === 'critical' && currentPriority !== '1') return '1';
    if (sentiment.urgency === 'high' && (currentPriority === '3' || currentPriority === '4' || currentPriority === '5')) return '2';
    return null;
  },

  _logDecision: function(incidentSysId, decisionType, recommendation, confidence, humanRequired) {
    var decision = new GlideRecord('x_1921274_ai_sma_0_ai_decision');
    decision.newRecord();
    decision.setValue('incident', incidentSysId);
    decision.setValue('decision_type', decisionType);
    decision.setValue('ai_recommendation', recommendation);
    decision.setValue('confidence_score', confidence);
    decision.setValue('human_required', humanRequired);
    decision.setValue('approval_status', humanRequired ? 'pending' : 'auto_approved');
    decision.setValue('applied', !humanRequired);
    var sysId = decision.insert();
    if (!sysId) {
      gs.error('ASIA: Failed to insert decision record for ' + incidentSysId + ' type ' + decisionType);
    }
  },

  type: 'ASIAOrchestrator'
};
  `
});
