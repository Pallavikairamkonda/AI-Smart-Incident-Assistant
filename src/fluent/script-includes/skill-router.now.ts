import { ScriptInclude } from "@servicenow/sdk/core";

export const ASIASkillRouter = ScriptInclude({
  $id: "asia_skill_router",
  name: "ASIASkillRouter",
  script: /* javascript */ `
var ASIASkillRouter = Class.create();
ASIASkillRouter.prototype = {
  initialize: function() {},

  findBestAgent: function(category, priority) {
    var result = { found: false };
    try {
      var profile = new GlideRecord('x_1921274_ai_sma_0_agent_profile');
      profile.addQuery('available', true);
      profile.addQuery('active', true);
      profile.query();

      var bestProfile = null;
      var bestScore = -1;

      while (profile.next()) {
        var skills = (profile.getValue('skill_tags') || '').toLowerCase();
        var load = parseInt(profile.getValue('current_load') || '0');
        var capacity = parseInt(profile.getValue('max_capacity') || '10');
        var successRate = parseFloat(profile.getValue('resolution_success_rate') || '0.8');

        if (load >= capacity) continue;

        var skillMatch = skills.indexOf(category) !== -1 ? 1.0 : 0.3;
        var loadFactor = 1 - (load / capacity);
        var score = (skillMatch * 0.5) + (loadFactor * 0.3) + (successRate * 0.2);

        if (score > bestScore) {
          bestScore = score;
          bestProfile = profile;
        }
      }

      if (bestProfile) {
        result.found = true;
        result.agentSysId = bestProfile.getValue('agent');
        result.profileSysId = bestProfile.getUniqueValue();
        result.agentName = bestProfile.getDisplayValue('agent');
        result.skills = bestProfile.getValue('skill_tags');
        result.load = bestProfile.getValue('current_load');
        result.capacity = bestProfile.getValue('max_capacity');
        result.confidence = Math.min(bestScore, 0.95);
      }
    } catch(e) {
      gs.error('ASIASkillRouter error: ' + e.message);
    }
    return result;
  },

  type: 'ASIASkillRouter'
};
  `
});
