/* ==========================================================================
   MURTHY MEDURI — PORTFOLIO DATA FILE (EDIT ONLY THIS FILE TO UPDATE SITE)
   ==========================================================================
   Whenever you add or edit a project in `projects: [...]` below, all slides
   and pages (Projects, Tools, Timeline, Gantt Chart, and Impact) update
   automatically when you refresh index.html.

   COPY-PASTE TEMPLATE FOR A NEW PROJECT:
   {
     id: 'unique-project-id',
     title: 'Project Title',
     client: 'Client Name',
     timeline: 'Domain / Phase',
     role: 'Your Role',
     problem: 'Business problem...',
     approach: 'Your approach...',
     outcome: 'Measurable outcome...',
     achievementPercent: '40%',
     achievementLabel: 'Short Metric Label',
     methodologies: ['Agile', 'Scrum'], // Agile, Scrum, Waterfall, SAFe
     frameworks: ['Scrum Board'],       // Scrum Board, Kanban Board
     tools: ['Jira', 'BPMN', 'basic SQL'],
     visualSlot: 'Replaceable Graphic: ...',
     isPlaceholder: false,
     includeInCharts: false,
     chartMetric: null, // Optional: { shortLabel: 'Metric', value: 40 }
     gantt: {
       startYear: 2024.0,
       endYear: 2025.5,
       color: 'blue', // 'blue', 'green', 'amber', 'cyan', or 'slate'
       deliverables: [
         { task: 'Discovery & BRD', startQ: 13, endQ: 15 },
         { task: 'UAT & Rollout', startQ: 15, endQ: 18 }
       ]
     }
   },
   ========================================================================== */

const PORTFOLIO_DATA = {
  // 1. RESUME FILE PATH (Place PDF inside the ./resume/ folder)
  resumePath: './resume/Murthy Meduri - 5 years.pdf',

  // 2. CURRENT COMPANY (Displayed on Home Hero back card & Experience)
  currentCompany: {
    name: 'Turning Cloud Solutions Pvt Ltd',
    role: 'Business Analyst / IT Transformation',
    tenure: 'Present · Hyderabad, India'
  },

  // 3. HEADLINE CHART METRICS (4 Resume-Backed Outcomes — Labeled by Project)
  chartMetrics: [
    {
      id: 'manual-replenishment',
      label: 'Manual Replenishment Effort Reduced',
      shortLabel: 'Supplymint\nSaaS',
      value: 95,
      sourceProject: 'Supplymint SaaS Platform Delivery'
    },
    {
      id: 'po-time',
      label: 'PO Processing Effort Reduced',
      shortLabel: 'UiPath\nRPA & OCR',
      value: 90,
      sourceProject: 'UiPath RPA & OCR Automation'
    },
    {
      id: 'support-effort',
      label: 'Workflow Support Effort Reduced (~85%)',
      shortLabel: 'SAP & Genisys\nERP',
      value: 85,
      sourceProject: 'SAP & Genisys ERP Integrations'
    },
    {
      id: 'false-positives',
      label: 'False-Positive Fraud Alerts Reduced',
      shortLabel: 'Wells Fargo\nFraud',
      value: 12,
      sourceProject: 'Wells Fargo Workflow Analysis'
    }
  ],

  // 4. PROJECTS / USE CASES (SINGLE SOURCE OF TRUTH FOR ALL PAGES)
  projects: [
    {
      id: 'supplymint-saas',
      title: 'Supplymint SaaS Platform Delivery',
      client: 'Style Union, Style Bazaar, Valuezone & RS Brothers',
      timeline: 'Enterprise Retail & Supply Chain',
      role: 'Lead Business Analyst & Delivery Coordinator',
      problem: 'Multi-store retail and supply-chain clients relied on fragmented manual replenishment spreadsheets, causing stockouts, overstocking, and slow merchandising cycles.',
      approach: 'Conducted stakeholder discovery workshops, authored BRDs/FRDs, mapped end-to-end replenishment workflows in BPMN/Visio, and governed SaaS rollout milestones in Jira and MS Project.',
      outcome: '95% reduction in manual replenishment effort across retail and supply-chain operations.',
      achievementPercent: '95%',
      achievementLabel: 'Manual Replenishment Reduction',
      methodologies: ['Agile', 'Scrum'],
      frameworks: ['Scrum Board'],
      tools: ['Jira', 'Confluence', 'MS Project', 'BPMN', 'Visio', 'Advanced Excel'],
      visualSlot: 'Replaceable Graphic: Retail Replenishment Flow & SaaS Dashboard Screenshot',
      isPlaceholder: false,
      includeInCharts: true,
      gantt: {
        startYear: 2021.0,
        endYear: 2023.4,
        color: 'blue',
        deliverables: [
          { task: 'Stakeholder Discovery & BRD Sign-off', startQ: 1, endQ: 3 },
          { task: 'BPMN Replenishment Mapping & UAT', startQ: 3, endQ: 7 },
          { task: 'SaaS Rollout & Adoption Governance', startQ: 6, endQ: 10 }
        ]
      }
    },
    {
      id: 'uipath-rpa-ocr',
      title: 'UiPath RPA & OCR PO and Lorry-Receipt Processing',
      client: 'Enterprise Supply Chain & Logistics',
      timeline: 'Intelligent Automation Initiative',
      role: 'Business Analyst — Automation & Process Design',
      problem: 'High-volume purchase orders (POs) and lorry receipts (LRs) required manual data entry and verification, creating bottlenecks, delays, and support escalations.',
      approach: 'Mapped as-is vs. to-be document workflows in Draw.io, defined OCR extraction rules and exception-handling acceptance criteria, and collaborated with UiPath developers through UAT.',
      outcome: '90% reduction in purchase-order processing time and ~85% less support effort through automated workflows.',
      achievementPercent: '90%',
      achievementLabel: 'PO Processing Time Reduction',
      methodologies: ['Agile', 'Scrum'],
      frameworks: ['Kanban Board'],
      tools: ['UiPath', 'Draw.io', 'BPMN', 'Jira', 'Confluence', 'Advanced Excel'],
      visualSlot: 'Replaceable Graphic: OCR-to-ERP Exception Handling Process Map',
      isPlaceholder: false,
      includeInCharts: true,
      gantt: {
        startYear: 2023.1,
        endYear: 2025.2,
        color: 'amber',
        deliverables: [
          { task: 'As-Is / To-Be PO & LR Process Design', startQ: 9, endQ: 12 },
          { task: 'OCR Extraction Rules & Bot UAT Rollout', startQ: 12, endQ: 17 }
        ]
      }
    },
    {
      id: 'sap-genisys-erp',
      title: 'SAP & Genisys ERP Integrations',
      client: 'Enterprise Retail & Distribution',
      timeline: 'Core Systems Integration',
      role: 'Business Analyst — ERP Integration & Data Mapping',
      problem: 'Disconnected data silos between SAP ERP, Genisys ERP, and downstream SaaS applications led to reconciliation discrepancies and delayed financial/inventory reporting.',
      approach: 'Executed field-level data mapping using SQL queries and Excel, documented API/flat-file integration specs (FRDs), and managed cross-vendor testing and RAID logs.',
      outcome: 'Seamless bidirectional ERP synchronization, eliminating manual reconciliation bottlenecks and supporting ~85% lower workflow support effort.',
      achievementPercent: '~85%',
      achievementLabel: 'Support Effort Reduction',
      methodologies: ['Waterfall', 'Agile'],
      frameworks: ['Kanban Board'],
      tools: ['SAP ERP', 'Genisys ERP', 'basic SQL', 'Advanced Excel', 'Confluence', 'Visio'],
      visualSlot: 'Replaceable Graphic: SAP <-> Genisys Integration Architecture Diagram',
      isPlaceholder: false,
      includeInCharts: true,
      gantt: {
        startYear: 2022.2,
        endYear: 2024.3,
        color: 'green',
        deliverables: [
          { task: 'SQL Field Mapping & Integration FRDs', startQ: 5, endQ: 9 },
          { task: 'Bidirectional Sync, Testing & RAID Logs', startQ: 9, endQ: 14 }
        ]
      }
    },
    {
      id: 'wells-fargo-fraud',
      title: 'Wells Fargo Auto-Chargeback & Fraud Workflow Analysis',
      client: 'Wells Fargo (Banking & Financial Services)',
      timeline: 'Risk & Operations Transformation',
      role: 'Business Analyst — Workflow & Process Mapping',
      problem: 'High false-positive fraud alert volumes and manual stop-payment/chargeback reviews strained investigation teams and slowed customer dispute resolution.',
      approach: 'Analyzed auto-chargeback and stop-payment decision trees, mapped fraud-investigation workflows in PEGA 2.0 and BPMN, and refined rule thresholds with risk stakeholders.',
      outcome: '12% reduction in false-positive fraud alerts alongside clearer, auditable investigation workflows.',
      achievementPercent: '12%',
      achievementLabel: 'Fewer False-Positive Fraud Alerts',
      methodologies: ['SAFe', 'Agile', 'Scrum'],
      frameworks: ['Scrum Board'],
      tools: ['PEGA 2.0', 'BPMN', 'Visio', 'Jira', 'basic SQL'],
      visualSlot: 'Replaceable Graphic: Fraud Investigation Swimlane & Decision Tree',
      isPlaceholder: false,
      includeInCharts: true,
      gantt: {
        startYear: 2024.0,
        endYear: 2026.0,
        color: 'cyan',
        deliverables: [
          { task: 'Auto-Chargeback & Stop-Payment Analysis', startQ: 13, endQ: 17 },
          { task: 'Fraud Investigation Threshold Tuning', startQ: 16, endQ: 20 }
        ]
      }
    },
    {
      id: 'placeholder-omnichannel',
      title: 'Omnichannel Order Management Modernization',
      client: 'Placeholder Client — Apparel Retail Group',
      timeline: 'Placeholder Timeline (e.g., Q3 2023 – Q1 2024)',
      role: 'Placeholder Role — Senior Business Analyst',
      problem: 'Placeholder problem: Inventory visibility across online and physical stores lacked real-time synchronization, leading to order cancellations.',
      approach: 'Placeholder approach: Replace with your actual discovery, user stories, UAT coordination, and stakeholder alignment details.',
      outcome: 'Placeholder outcome (Excluded from charts): e.g., 28% faster order fulfillment and improved inventory accuracy.',
      achievementPercent: '28%*',
      achievementLabel: 'Placeholder Fulfillment Gain',
      methodologies: ['Agile', 'Scrum'],
      frameworks: ['Scrum Board'],
      tools: ['Jira', 'Confluence', 'Draw.io', 'SAP ERP', 'basic SQL'],
      visualSlot: 'Replaceable Graphic: Placeholder OMS Wireframe / Architecture',
      isPlaceholder: true,
      includeInCharts: false,
      chartMetric: null,
      gantt: {
        startYear: 2024.8,
        endYear: 2025.9,
        color: 'slate',
        deliverables: [
          { task: 'Omnichannel OMS Discovery & Wireframes', startQ: 16, endQ: 19 }
        ]
      }
    },
    {
      id: 'placeholder-pmo-dashboard',
      title: 'Enterprise PMO Governance & Portfolio Reporting',
      client: 'Placeholder Client — Multi-Region IT Program',
      timeline: 'Placeholder Timeline (e.g., 2024)',
      role: 'Placeholder Role — PMO Business Analyst',
      problem: 'Placeholder problem: Executive leadership lacked standardized visibility into cross-project milestones, dependencies, and delivery risks.',
      approach: 'Placeholder approach: Replace with your actual PMO governance framework, RAID log cadence, and executive reporting setup.',
      outcome: 'Placeholder outcome (Excluded from charts): e.g., 100% weekly milestone visibility across 8 concurrent workstreams.',
      achievementPercent: '100%*',
      achievementLabel: 'Placeholder PMO Visibility',
      methodologies: ['SAFe', 'Waterfall'],
      frameworks: ['Kanban Board'],
      tools: ['MS Project', 'Jira', 'Confluence', 'Advanced Excel'],
      visualSlot: 'Replaceable Graphic: Placeholder Executive PMO KPI Dashboard',
      isPlaceholder: true,
      includeInCharts: false,
      chartMetric: null,
      gantt: {
        startYear: 2025.0,
        endYear: 2026.0,
        color: 'slate',
        deliverables: [
          { task: 'Enterprise PMO Portfolio Reporting Setup', startQ: 17, endQ: 20 }
        ]
      }
    }
  ],

  // 5. TOOLS SHOWCASE (12 Named Tools across 5 Categories)
  toolCategories: [
    {
      category: 'Delivery & Project Management',
      tools: [
        { name: 'Jira', icon: 'kanban' },
        { name: 'Confluence', icon: 'book' },
        { name: 'MS Project', icon: 'calendar' }
      ]
    },
    {
      category: 'Process Modeling',
      tools: [
        { name: 'Visio', icon: 'flow' },
        { name: 'Draw.io', icon: 'diagram' },
        { name: 'BPMN', icon: 'nodes' }
      ]
    },
    {
      category: 'Automation',
      tools: [
        { name: 'UiPath', icon: 'bot' },
        { name: 'PEGA 2.0', icon: 'workflow' }
      ]
    },
    {
      category: 'Data & Reporting',
      tools: [
        { name: 'Advanced Excel', icon: 'table' },
        { name: 'basic SQL', icon: 'database' }
      ]
    },
    {
      category: 'ERP Platforms',
      tools: [
        { name: 'SAP ERP', icon: 'layers' },
        { name: 'Genisys ERP', icon: 'server' }
      ]
    },
    {
      category: 'Methodologies',
      tools: [
        { name: 'Agile', icon: 'workflow' },
        { name: 'Scrum', icon: 'nodes' },
        { name: 'Waterfall', icon: 'flow' },
        { name: 'SAFe', icon: 'shield' }
      ]
    },
    {
      category: 'Frameworks',
      tools: [
        { name: 'Scrum Board', icon: 'kanban' },
        { name: 'Kanban Board', icon: 'layout' }
      ]
    }
  ],

  // 6. DOCUMENTATION TOOLS & DELIVERABLES
  documentationArtifacts: [
    {
      title: 'Project Plan',
      description: 'End-to-end delivery schedules, milestone baselines, workstream dependencies, and resource allocation.',
      stage: 'Planning & Execution',
      icon: 'calendar'
    },
    {
      title: 'BRDs (Business Requirements Documents)',
      description: 'Executive-ready scope, business objectives, ROI rationale, and high-level capability requirements.',
      stage: 'Discovery & Sign-off',
      icon: 'doc'
    },
    {
      title: 'FRDs (Functional Requirements Documents)',
      description: 'Detailed system behavior, API/ERP field mappings, business rules, and exception handling.',
      stage: 'Solution Design',
      icon: 'code'
    },
    {
      title: 'User Stories',
      description: 'INVEST-compliant Agile backlog items structured by persona, intent, and measurable value.',
      stage: 'Backlog & Sprints',
      icon: 'list'
    },
    {
      title: 'Acceptance Criteria',
      description: 'Testable Given/When/Then scenarios ensuring zero ambiguity between BA, dev, and QA/UAT.',
      stage: 'QA & UAT Readiness',
      icon: 'check'
    },
    {
      title: 'Process Maps',
      description: 'As-Is and To-Be swimlane diagrams (BPMN, Visio, Draw.io) exposing handoffs and automation targets.',
      stage: 'Process Optimization',
      icon: 'flow'
    },
    {
      title: 'Wireframes',
      description: 'Low-to-mid fidelity UI/UX mockups validating screen flows and data fields with stakeholders early.',
      stage: 'UX Alignment',
      icon: 'layout'
    },
    {
      title: 'RAID Logs',
      description: 'Proactive tracking of Risks, Assumptions, Issues, and Dependencies for predictable PMO delivery.',
      stage: 'PMO Governance',
      icon: 'shield'
    }
  ]
};
