(function () {
  "use strict";

  // ── Strategy Data ──
  // All context derived from TeraWatt Testing's renewable energy business
  var strategies = {
    "market-expansion": {
      title: "Market Expansion",
      description:
        "<p>Expand TeraWatt Testing's geographic footprint beyond the current operational area in India. " +
        "With the government's target of 100 GW solar capacity, there is enormous demand for accredited " +
        "testing laboratories across multiple states.</p>" +
        "<p><strong>Key opportunity:</strong> Many states lack ISO/IEC-17025 accredited labs for solar equipment " +
        "testing, creating a first-mover advantage for TeraWatt in underserved regions like Rajasthan, " +
        "Gujarat, Tamil Nadu, and Andhra Pradesh.</p>",
      tasks: [
        { text: "Identify top 5 target states by solar installation volume", priority: "high", done: false },
        { text: "Research local competition and accreditation gaps in each state", priority: "high", done: false },
        { text: "Prepare capital investment estimates for satellite lab setup", priority: "medium", done: false },
        { text: "Develop state-specific go-to-market proposal", priority: "medium", done: false },
        { text: "Establish contacts with state renewable energy development agencies", priority: "high", done: false },
        { text: "Create timeline for first satellite lab launch", priority: "low", done: false }
      ],
      metrics: [
        { label: "Target States", value: "5", target: "Rajasthan, Gujarat, TN, AP, MP" },
        { label: "Market Size", value: "100 GW", target: "National solar target" },
        { label: "Revenue Goal", value: "+40%", target: "Within 18 months of expansion" },
        { label: "Labs Planned", value: "3", target: "Satellite facilities" }
      ]
    },
    "service-diversification": {
      title: "Service Diversification",
      description:
        "<p>Broaden TeraWatt's service portfolio beyond current offerings. With decentralized solar plants up to " +
        "2 MW being connected to 33/11 kV substations, there's growing demand for substation-level testing, " +
        "grid integration validation, and solar pump testing.</p>" +
        "<p><strong>Key opportunity:</strong> Over 30 million agricultural pumps exist in India, with 10 million being " +
        "diesel-based and targeted for solar replacement. This represents a massive testing and certification market.</p>",
      tasks: [
        { text: "Audit current service capabilities vs. market demand", priority: "high", done: false },
        { text: "Develop solar water pump testing protocols per BIS standards", priority: "high", done: false },
        { text: "Add grid integration compliance testing service", priority: "medium", done: false },
        { text: "Create training programs for DISCOM engineers", priority: "medium", done: false },
        { text: "Launch energy performance audit service for operating plants", priority: "low", done: false },
        { text: "Offer predictive maintenance diagnostics service", priority: "low", done: false }
      ],
      metrics: [
        { label: "Solar Pumps Market", value: "10M+", target: "Diesel pumps to be replaced" },
        { label: "New Services", value: "4", target: "Planned additions" },
        { label: "Revenue per Service", value: "+15%", target: "Per new service line" },
        { label: "Training Revenue", value: "New", target: "B2B training programs" }
      ]
    },
    "digital-presence": {
      title: "Digital Presence",
      description:
        "<p>Build a strong online presence to generate leads and establish thought leadership in India's " +
        "renewable energy testing sector. The current website is informational but lacks lead generation, " +
        "SEO optimization, and content marketing capabilities.</p>" +
        "<p><strong>Key opportunity:</strong> Position TeraWatt as the go-to knowledge hub for solar testing " +
        "standards, compliance requirements, and industry best practices.</p>",
      tasks: [
        { text: "Redesign website with lead capture forms and CTAs", priority: "high", done: false },
        { text: "Implement SEO strategy targeting solar testing keywords", priority: "high", done: false },
        { text: "Create monthly blog on testing standards and compliance updates", priority: "medium", done: false },
        { text: "Launch LinkedIn company page with weekly industry insights", priority: "medium", done: false },
        { text: "Develop downloadable whitepapers on IEC-17025 compliance", priority: "low", done: false },
        { text: "Set up Google Analytics and lead tracking dashboard", priority: "high", done: false }
      ],
      metrics: [
        { label: "Monthly Visitors", value: "500", target: "Target: 5,000 in 6 months" },
        { label: "Lead Conversion", value: "2%", target: "Target: 8% conversion rate" },
        { label: "SEO Rankings", value: "N/A", target: "Target: Top 5 for key terms" },
        { label: "Content Pieces", value: "0", target: "Target: 4/month" }
      ]
    },
    partnerships: {
      title: "Strategic Partnerships",
      description:
        "<p>Form alliances with key stakeholders in the renewable energy ecosystem: DISCOMs (Distribution " +
        "Companies), EPC contractors, solar module manufacturers, and financial institutions providing " +
        "project finance.</p>" +
        "<p><strong>Key opportunity:</strong> DISCOMs need third-party validation for decentralized renewable plants " +
        "connecting to their substations. Becoming a preferred testing partner gives TeraWatt recurring revenue.</p>",
      tasks: [
        { text: "Identify top 10 DISCOMs by renewable energy portfolio", priority: "high", done: false },
        { text: "Draft partnership proposals with preferred-vendor terms", priority: "high", done: false },
        { text: "Engage with top 5 EPC contractors for testing MoUs", priority: "medium", done: false },
        { text: "Partner with solar module manufacturers for type-testing", priority: "medium", done: false },
        { text: "Connect with NABCB for expanded accreditation scope", priority: "high", done: false },
        { text: "Join MNRE and SECI industry working groups", priority: "low", done: false }
      ],
      metrics: [
        { label: "DISCOM Partners", value: "0", target: "Target: 5 MoUs signed" },
        { label: "EPC Partners", value: "0", target: "Target: 3 active contracts" },
        { label: "Recurring Revenue", value: "0%", target: "Target: 30% of revenue" },
        { label: "Industry Groups", value: "0", target: "Target: 3 memberships" }
      ]
    },
    "farmer-outreach": {
      title: "Farmer Outreach Program",
      description:
        "<p>Support the government's initiative to help farmers monetize barren land through solar " +
        "installations and replace diesel pumps with solar water pumps. TeraWatt can position itself " +
        "as the trusted testing partner ensuring quality and safety of farmer-owned solar assets.</p>" +
        "<p><strong>Key opportunity:</strong> Farmers need assurance that solar equipment meets quality standards. " +
        "TeraWatt can offer affordable testing packages and quality certification programs for small-scale " +
        "solar installations (up to 2 MW).</p>",
      tasks: [
        { text: "Design affordable testing packages for small-scale solar (<2 MW)", priority: "high", done: false },
        { text: "Create farmer-friendly guides on solar equipment quality standards", priority: "medium", done: false },
        { text: "Partner with agricultural cooperatives for outreach", priority: "high", done: false },
        { text: "Develop mobile testing unit for on-site inspections", priority: "medium", done: false },
        { text: "Launch awareness workshops in high-potential agricultural districts", priority: "low", done: false },
        { text: "Build referral program with solar pump installers", priority: "low", done: false }
      ],
      metrics: [
        { label: "Target Farmers", value: "10M", target: "Diesel pump owners in India" },
        { label: "Testing Packages", value: "0", target: "Target: 3 tier pricing" },
        { label: "Districts Covered", value: "0", target: "Target: 20 districts" },
        { label: "Mobile Units", value: "0", target: "Target: 2 units deployed" }
      ]
    },
    "govt-compliance": {
      title: "Govt Policy & Compliance",
      description:
        "<p>Align TeraWatt's services with evolving government renewable energy policies and compliance " +
        "requirements. As India pushes for 100 GW solar and the PM-KUSUM scheme rolls out, " +
        "regulatory requirements for testing and certification will intensify.</p>" +
        "<p><strong>Key opportunity:</strong> Proactively align with MNRE, SECI, and BIS standards to become " +
        "the default compliance testing partner for new solar projects seeking government subsidies.</p>",
      tasks: [
        { text: "Map all current MNRE and BIS testing requirements", priority: "high", done: false },
        { text: "Get accreditation for PM-KUSUM scheme testing requirements", priority: "high", done: false },
        { text: "Monitor upcoming policy changes through MNRE advisories", priority: "medium", done: false },
        { text: "Prepare compliance checklists for project developers", priority: "medium", done: false },
        { text: "Offer pre-submission compliance review service", priority: "low", done: false },
        { text: "Publish quarterly policy impact analysis reports", priority: "low", done: false }
      ],
      metrics: [
        { label: "Accreditations", value: "1", target: "Target: 4 scheme-aligned" },
        { label: "Policy Coverage", value: "Partial", target: "Target: Full MNRE alignment" },
        { label: "Compliance Services", value: "0", target: "Target: 3 new services" },
        { label: "Govt Projects", value: "0", target: "Target: 10 projects/quarter" }
      ]
    }
  };

  // ── Agent Knowledge Base ──
  var knowledgeBase = {
    "market": "TeraWatt Testing should focus on states with highest solar installation targets: Rajasthan (30 GW potential), Gujarat (25 GW), Tamil Nadu (15 GW), Andhra Pradesh (10 GW), and Madhya Pradesh (8 GW). Setting up satellite labs in these states gives first-mover advantage since most lack ISO/IEC-17025 accredited testing facilities for solar equipment.",
    "expansion": "Geographic expansion requires 3 phases: Phase 1 - partner with existing labs for sample collection, Phase 2 - establish mobile testing units, Phase 3 - build full satellite laboratories. Each satellite lab costs approximately INR 2-5 crore depending on scope.",
    "services": "Current services include Project Development Support, Asset Management, Due Diligence, Certification, Testing & Inspection, and Commercial Laboratory Services. New services to add: solar water pump testing (10M+ diesel pumps being replaced), grid integration compliance (for 2 MW decentralized plants), DISCOM engineer training, and predictive maintenance diagnostics.",
    "digital": "Digital growth strategy should focus on: SEO for keywords like 'solar panel testing India', 'IEC 17025 lab India', 'solar certification services'. Content marketing through technical blogs and whitepapers. LinkedIn for B2B lead generation. Target: 5,000 monthly website visitors and 8% lead conversion within 6 months.",
    "partnership": "Key partners: DISCOMs (they need third-party validation for grid-connected solar plants), EPC contractors (need testing during commissioning), solar manufacturers (need type-testing and certification), financial institutions (need independent engineering reports for project finance).",
    "farmer": "India has 30M+ agricultural pumps, 10M diesel-based. PM-KUSUM scheme supports solar pump installation. Farmers using barren land for solar plants (up to 2 MW connected to 33/11 kV substations) need quality testing. Create affordable testing tiers and mobile testing units for remote areas.",
    "government": "Key policies: National Solar Mission (100 GW target), PM-KUSUM (solar pumps + decentralized solar), MNRE guidelines, BIS standards. TeraWatt should align accreditations with all government subsidy schemes to become the default testing partner for funded projects.",
    "revenue": "Revenue diversification strategy: 40% from testing services (core), 25% from certification programs, 20% from consulting/due diligence, 15% from training programs. Target 30% recurring revenue through DISCOM and EPC partnership contracts.",
    "competition": "TeraWatt's competitive advantage: ISO/IEC-17025 accreditation, state-of-art laboratory with latest equipment, expertise in solar project lifecycle from development to asset management. Differentiate through comprehensive service portfolio and rapid turnaround times.",
    "solar": "India's solar sector is booming: 100 GW target, decentralized plants up to 2 MW connecting to distribution substations, 17% of electricity consumed by agricultural pumps being targeted for solarization. This creates massive demand for testing, certification, and quality assurance services.",
    "pump": "Over 30 million agricultural pumps in India. 10 million are diesel-based and targeted for solar replacement. 20 million grid-connected pumps consume 17% of national electricity. Solarizing these pumps is a government priority. Testing solar pumps is a huge market opportunity for TeraWatt.",
    "training": "Technical training is a high-margin service line. Offer ISO/IEC-17025 compliance training, solar equipment testing procedures, safety standards for renewable installations, and DISCOM engineer certification programs. Target INR 50-100K per training batch.",
    "pricing": "Competitive pricing strategy: Premium pricing for expedited testing (48-hour turnaround), standard pricing for regular testing (5-7 days), volume discounts for EPC contractors and manufacturers with ongoing contracts. Farmer-tier pricing at 40% discount for small-scale installations."
  };

  // ── DOM References ──
  var strategyList = document.getElementById("strategyList");
  var detailTitle = document.getElementById("detailTitle");
  var detailBody = document.getElementById("detailBody");
  var statusBadge = document.getElementById("statusBadge");
  var taskListEl = document.getElementById("taskList");
  var metricsGrid = document.getElementById("metricsGrid");
  var progressBar = document.getElementById("progressBar");
  var progressLabel = document.getElementById("progressLabel");
  var chatMessages = document.getElementById("chatMessages");
  var chatInput = document.getElementById("chatInput");
  var sendBtn = document.getElementById("sendBtn");

  var currentStrategy = "market-expansion";

  // ── Render Strategy Detail ──
  function renderStrategy(key) {
    var s = strategies[key];
    if (!s) return;

    currentStrategy = key;

    // Update sidebar active state
    var items = strategyList.querySelectorAll("li");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", items[i].getAttribute("data-strategy") === key);
    }

    detailTitle.textContent = s.title;
    detailBody.innerHTML = s.description;

    // Status
    var completedCount = 0;
    for (var j = 0; j < s.tasks.length; j++) {
      if (s.tasks[j].done) completedCount++;
    }
    if (completedCount === 0) {
      statusBadge.textContent = "Not Started";
      statusBadge.className = "status-badge";
    } else if (completedCount === s.tasks.length) {
      statusBadge.textContent = "Completed";
      statusBadge.className = "status-badge completed";
    } else {
      statusBadge.textContent = "In Progress";
      statusBadge.className = "status-badge in-progress";
    }

    // Tasks
    taskListEl.innerHTML = "";
    for (var k = 0; k < s.tasks.length; k++) {
      var task = s.tasks[k];
      var item = document.createElement("div");
      item.className = "task-item" + (task.done ? " done" : "");
      item.setAttribute("data-index", k);

      var checkbox = document.createElement("div");
      checkbox.className = "task-checkbox";
      checkbox.textContent = task.done ? "\u2713" : "";

      var text = document.createElement("span");
      text.className = "task-text";
      text.textContent = task.text;

      var priority = document.createElement("span");
      priority.className = "task-priority " + task.priority;
      priority.textContent = task.priority;

      item.appendChild(checkbox);
      item.appendChild(text);
      item.appendChild(priority);
      taskListEl.appendChild(item);

      (function (idx) {
        item.addEventListener("click", function () {
          s.tasks[idx].done = !s.tasks[idx].done;
          renderStrategy(currentStrategy);
          updateProgress();
        });
      })(k);
    }

    // Metrics
    metricsGrid.innerHTML = "";
    for (var m = 0; m < s.metrics.length; m++) {
      var metric = s.metrics[m];
      var card = document.createElement("div");
      card.className = "metric-card";
      card.innerHTML =
        '<div class="metric-label">' + metric.label + "</div>" +
        '<div class="metric-value">' + metric.value + "</div>" +
        '<div class="metric-target">' + metric.target + "</div>";
      metricsGrid.appendChild(card);
    }
  }

  // ── Progress Tracking ──
  function updateProgress() {
    var total = 0;
    var done = 0;
    var keys = Object.keys(strategies);
    for (var i = 0; i < keys.length; i++) {
      var tasks = strategies[keys[i]].tasks;
      for (var j = 0; j < tasks.length; j++) {
        total++;
        if (tasks[j].done) done++;
      }
    }
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    progressBar.style.width = pct + "%";
    progressLabel.textContent = done + " / " + total + " tasks completed";
  }

  // ── Chat Agent ──
  function findBestResponse(query) {
    var q = query.toLowerCase();
    var bestKey = null;
    var bestScore = 0;

    var keys = Object.keys(knowledgeBase);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      // Check if query contains the key or vice versa
      if (q.indexOf(key) !== -1) {
        var score = key.length;
        if (score > bestScore) {
          bestScore = score;
          bestKey = key;
        }
      }
    }

    // Also check for strategy-related queries
    var strategyKeys = Object.keys(strategies);
    for (var j = 0; j < strategyKeys.length; j++) {
      var sKey = strategyKeys[j];
      var sTitle = strategies[sKey].title.toLowerCase();
      if (q.indexOf(sTitle) !== -1 || q.indexOf(sKey.replace("-", " ")) !== -1) {
        var s = strategies[sKey];
        var taskSummary = "";
        for (var k = 0; k < s.tasks.length; k++) {
          var prefix = s.tasks[k].done ? "[DONE] " : "[ ] ";
          taskSummary += prefix + s.tasks[k].text + "\n";
        }
        return (
          "Here's the current status of the <strong>" + s.title + "</strong> strategy:\n\n" +
          s.description.replace(/<[^>]*>/g, "") + "\n\n" +
          "<strong>Tasks:</strong>\n" + taskSummary
        );
      }
    }

    if (bestKey) {
      return knowledgeBase[bestKey];
    }

    // Fallback responses based on common question patterns
    if (q.indexOf("how") !== -1 && q.indexOf("start") !== -1) {
      return "To get started with TeraWatt's growth strategy, I recommend these immediate actions:\n\n" +
        "1. <strong>Market Expansion</strong> - Identify the top 5 states by solar installation volume\n" +
        "2. <strong>Partnerships</strong> - Begin outreach to DISCOMs in your current operating region\n" +
        "3. <strong>Digital Presence</strong> - Redesign the website with lead capture forms\n\n" +
        "Select any strategy from the sidebar to see the full action plan with tasks you can track.";
    }

    if (q.indexOf("priority") !== -1 || q.indexOf("first") !== -1 || q.indexOf("most important") !== -1) {
      return "Based on TeraWatt's current position, the highest priority strategies are:\n\n" +
        "1. <strong>Strategic Partnerships</strong> (with DISCOMs) - creates recurring revenue\n" +
        "2. <strong>Govt Policy & Compliance</strong> - aligns with PM-KUSUM subsidies for guaranteed demand\n" +
        "3. <strong>Service Diversification</strong> - solar pump testing addresses 10M+ unit market\n\n" +
        "These three strategies combined target the largest addressable market with the lowest acquisition cost.";
    }

    if (q.indexOf("revenue") !== -1 || q.indexOf("money") !== -1 || q.indexOf("income") !== -1) {
      return knowledgeBase["revenue"];
    }

    if (q.indexOf("help") !== -1) {
      return "I can help you with:\n\n" +
        "- <strong>Strategy details</strong> - ask about any specific growth strategy\n" +
        "- <strong>Prioritization</strong> - which strategies to focus on first\n" +
        "- <strong>Market info</strong> - solar market data, policy updates, competition\n" +
        "- <strong>Implementation</strong> - how to execute specific action items\n" +
        "- <strong>Metrics</strong> - target KPIs and benchmarks\n\n" +
        "You can also click on strategies in the sidebar and check off tasks as you complete them.";
    }

    return "I can help with TeraWatt's growth strategy. Try asking about:\n\n" +
      "- Market expansion opportunities\n" +
      "- Service diversification (e.g., solar pump testing)\n" +
      "- Digital marketing strategy\n" +
      "- Partnership opportunities with DISCOMs\n" +
      "- Farmer outreach programs\n" +
      "- Government policy alignment\n" +
      "- Revenue targets and pricing\n\n" +
      "Or select a strategy from the sidebar to explore its action plan.";
  }

  function addMessage(text, type) {
    var msg = document.createElement("div");
    msg.className = "message " + type;

    var avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = type === "agent" ? "GA" : "You";

    var content = document.createElement("div");
    content.className = "message-content";
    // Convert newlines to <br> and wrap in paragraphs
    var paragraphs = text.split("\n\n");
    var html = "";
    for (var i = 0; i < paragraphs.length; i++) {
      if (paragraphs[i].trim()) {
        html += "<p>" + paragraphs[i].replace(/\n/g, "<br>") + "</p>";
      }
    }
    content.innerHTML = html || "<p>" + text + "</p>";

    msg.appendChild(avatar);
    msg.appendChild(content);
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleChat() {
    var query = chatInput.value.trim();
    if (!query) return;

    addMessage(query, "user");
    chatInput.value = "";

    // Simulate brief thinking delay
    setTimeout(function () {
      var response = findBestResponse(query);
      addMessage(response, "agent");
    }, 400);
  }

  // ── Event Listeners ──
  var sidebarItems = strategyList.querySelectorAll("li");
  for (var i = 0; i < sidebarItems.length; i++) {
    (function (item) {
      item.addEventListener("click", function () {
        var key = item.getAttribute("data-strategy");
        renderStrategy(key);
      });
    })(sidebarItems[i]);
  }

  sendBtn.addEventListener("click", handleChat);
  chatInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") handleChat();
  });

  // ── Initialize ──
  renderStrategy("market-expansion");
  updateProgress();
})();
