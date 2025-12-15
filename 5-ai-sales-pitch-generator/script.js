const INDUSTRY_TEMPLATES = {
      banking: {
        pains: [
          "Fragmented customer data across legacy systems and cloud platforms",
          "Manual review processes slowing down credit and risk decisions",
          "Increasing regulatory pressure around model governance and explainability"
        ],
        value: "Use watsonx to build governed, explainable AI workflows for credit decisioning, KYC, and fraud detection while keeping sensitive data under strict control."
      },
      retail: {
        pains: [
          "Inconsistent customer experiences across online and in-store channels",
          "Inventory decisions made on stale or incomplete data",
          "Limited personalization in marketing campaigns"
        ],
        value: "Apply foundation models to power more accurate demand forecasting, real-time personalization, and smarter inventory allocation."
      },
      public: {
        pains: [
          "Legacy systems and siloed data making it difficult to respond quickly to citizens’ needs",
          "Manual processing of high-volume documents and forms",
          "Strict security and compliance requirements for any AI deployment"
        ],
        value: "Use watsonx to safely modernize document-heavy workflows and deploy AI inside a secure hybrid cloud environment."
      }
    };
    function randomLatency() {
      return Math.floor(Math.random() * 250) + 140;
    }
    function buildPitch(industryKey, problem) {
      const tpl = INDUSTRY_TEMPLATES[industryKey] || INDUSTRY_TEMPLATES.public;
      const base = tpl;
      const painsBullets = base.pains.map(p => "• " + p).join("\n");
      const customProblem = problem && problem.trim()
        ? `We heard from you that a top priority is: “${problem.trim()}”.`
        : "We typically hear similar patterns from clients in your industry.";
      return (
`Opening (30 seconds)
Hi, thank you for meeting with us today. I’m part of IBM’s Client Engineering team, and our role is to co-create AI pilots with you — not just talk slides, but show working prototypes that address your real challenges.

Context (60 seconds)
${customProblem}
In ${industryKey} organizations, three common friction points we see are:
${painsBullets}

Value Proposition (60 seconds)
With watsonx, we can help you move from exploratory AI experiments to governed, production-ready workflows. ${base.value}

Pilot Proposal (60–90 seconds)
For a first 4–6 week pilot, we’d propose:
• Week 1–2: Discovery and data/architecture deep-dive
• Week 2–3: Configure a watsonx environment and integrate a representative dataset
• Week 3–4: Build a minimum lovable prototype focused on one high-impact journey
• Week 4–6: Iterate with your users, measure impact, and define the path to production

Call to Action (15–30 seconds)
If this direction resonates, our next step would be a half-day design session with your business, data, and IT stakeholders. From there, we commit to coming back with a concrete pilot plan grounded in your priorities.`
      );
    }
    window.addEventListener("DOMContentLoaded", () => {
      const input = document.getElementById("mainInput");
      const sampleBtn = document.getElementById("sampleBtn");
      const clearBtn = document.getElementById("clearBtn");
      const runBtn = document.getElementById("runBtn");
      const extraControls = document.getElementById("extraControls");
      const outputPanel = document.getElementById("outputPanel");
      const outputBody = document.getElementById("outputBody");
      const metricConfidence = document.getElementById("metricConfidence");
      const metricLatency = document.getElementById("metricLatency");
      const metricPattern = document.getElementById("metricPattern");
      extraControls.innerHTML = `
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <div class="field" style="flex:1;">
            <label for="industrySelect">Client industry</label>
            <select id="industrySelect">
              <option value="banking">Banking</option>
              <option value="retail">Retail</option>
              <option value="public">Public Sector</option>
            </select>
          </div>
          <div class="field" style="flex:2;">
            <label for="persona">Persona (for your notes only)</label>
            <input id="persona" placeholder="e.g., CIO, Head of Operations, Chief Data Officer" />
          </div>
        </div>
      `;
      const industrySelect = document.getElementById("industrySelect");
      sampleBtn.addEventListener("click", () => {
        input.value = "We struggle to turn all of our unstructured documents and reports into something searchable and actionable for our teams.";
      });
      clearBtn.addEventListener("click", () => {
        input.value = "";
        outputBody.innerHTML = "<p>Describe a client's top business problem and click <strong>Run AI Analysis</strong> to generate a structured sales pitch script.</p>";
        outputPanel.querySelector(".output-header").innerHTML = '<span>Awaiting input...</span><span class="chip">No run yet</span>';
        metricConfidence.textContent = "-";
        metricLatency.textContent = "-";
        metricPattern.textContent = "-";
      });
      runBtn.addEventListener("click", () => {
        const industryKey = industrySelect.value;
        const problem = input.value;
        const script = buildPitch(industryKey, problem);
        const latency = randomLatency();
        outputPanel.querySelector(".output-header").innerHTML =
          '<span>Pitch script generated (simulated)</span><span class="chip">Discovery & Pilot framing</span>';
        outputBody.innerHTML = "<pre style='white-space:pre-wrap; font-size:0.78rem; margin:0;'>" +
          script.replace(/</g, "&lt;") +
          "</pre>";
        metricConfidence.textContent = "N/A (template-driven)";
        metricLatency.textContent = latency.toString();
        metricPattern.textContent = "Sales • watsonx Pitch Script";
      });
    });