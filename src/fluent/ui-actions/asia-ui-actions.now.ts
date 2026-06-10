import { UiAction } from "@servicenow/sdk/core";

export const asiaApproveDecision = UiAction({
  $id: "asia_approve_decision",
  name: "ASIA Approve AI Decision",
  actionName: "asia_approve_decision",
  table: "x_1921274_ai_sma_0_ai_decision",
  active: true,
  form: { showButton: true },
  script: /* javascript */ `
(function() {
  var decision = new GlideRecord('x_1921274_ai_sma_0_ai_decision');
  if (decision.get(current.getUniqueValue())) {
    decision.setValue('approval_status', 'approved');
    decision.setValue('approved_by', gs.getUserID());
    decision.setValue('applied', true);
    decision.update();
    gs.addInfoMessage('AI Decision approved and applied.');
  }
})();
  `
});

export const asiaRejectDecision = UiAction({
  $id: "asia_reject_decision",
  name: "ASIA Reject AI Decision",
  actionName: "asia_reject_decision",
  table: "x_1921274_ai_sma_0_ai_decision",
  active: true,
  form: { showButton: true },
  script: /* javascript */ `
(function() {
  var decision = new GlideRecord('x_1921274_ai_sma_0_ai_decision');
  if (decision.get(current.getUniqueValue())) {
    decision.setValue('approval_status', 'rejected');
    decision.setValue('applied', false);
    decision.update();
    gs.addInfoMessage('AI Decision rejected.');
  }
})();
  `
});

export const asiaRerunAnalysis = UiAction({
  $id: "asia_rerun_analysis",
  name: "ASIA Re-run Analysis",
  actionName: "asia_rerun_analysis",
  table: "incident",
  active: true,
  form: { showButton: true },
  script: /* javascript */ `
(function() {
  try {
    var orchestrator = new ASIAOrchestrator();
    orchestrator.processIncident(current.getUniqueValue());
    gs.addInfoMessage('ASIA analysis complete. Check the AI Decisions tab below.');
  } catch(e) {
    gs.addErrorMessage('ASIA error: ' + e.message);
  }
})();
  `
});
