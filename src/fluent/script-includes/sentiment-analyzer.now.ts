import { ScriptInclude } from "@servicenow/sdk/core";

export const ASIASentimentAnalyzer = ScriptInclude({
  $id: "asia_sentiment_analyzer",
  name: "ASIASentimentAnalyzer",
  script: /* javascript */ `
var ASIASentimentAnalyzer = Class.create();
ASIASentimentAnalyzer.prototype = {
  initialize: function() {
    this.criticalWords = ['critical','emergency','urgent','outage','down','blocked','cannot','broken','failed','disaster','crisis','immediately','asap','production'];
    this.highWords = ['issue','problem','error','not working','slow','intermittent','degraded','affected','impacted'];
    this.negativeWords = ['frustrated','angry','upset','terrible','horrible','awful','unacceptable','ridiculous'];
  },

  analyze: function(text) {
    if (!text) return { score: 0.5, urgency: 'medium', confidence: 0.5 };
    var t = text.toLowerCase();
    var criticalCount = 0;
    var highCount = 0;
    var negCount = 0;

    for (var i = 0; i < this.criticalWords.length; i++) {
      if (t.indexOf(this.criticalWords[i]) !== -1) criticalCount++;
    }
    for (var j = 0; j < this.highWords.length; j++) {
      if (t.indexOf(this.highWords[j]) !== -1) highCount++;
    }
    for (var k = 0; k < this.negativeWords.length; k++) {
      if (t.indexOf(this.negativeWords[k]) !== -1) negCount++;
    }

    var totalSignals = criticalCount + highCount + negCount;
    var score, urgency, confidence;

    if (criticalCount >= 2 || (criticalCount >= 1 && negCount >= 1)) {
      score = 0.9;
      urgency = 'critical';
      confidence = 0.88;
    } else if (criticalCount === 1 || highCount >= 2) {
      score = 0.7;
      urgency = 'high';
      confidence = 0.80;
    } else if (highCount === 1 || negCount >= 1) {
      score = 0.5;
      urgency = 'medium';
      confidence = 0.70;
    } else {
      score = 0.2;
      urgency = 'low';
      confidence = 0.65;
    }

    // Check for number of users affected
    var userMatch = t.match(/(\d+)\s*user/);
    if (userMatch && parseInt(userMatch[1]) > 10) {
      if (urgency !== 'critical') {
        urgency = 'critical';
        score = Math.min(score + 0.2, 1.0);
      }
    }

    return { score: score, urgency: urgency, confidence: confidence, signals: totalSignals };
  },

  type: 'ASIASentimentAnalyzer'
};
  `
});
