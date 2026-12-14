// Set published:false to hide a project from the portfolio and case-study navigation.
// Add a real local image path to enable a screenshot.
window.PROFILE = {
  "name": "Ihor Prudkyi",
  "role": "Data Analyst",
  "tagline": "I turn raw data into decisions: pipelines, statistics and dashboards that people actually use.",
  "location": "Kyiv, Ukraine",
  "cv": "assets/Ihor_Prudkyi_Data_Analyst_CV.pdf",
  "links": {
    "github": "https://github.com/prutkih86-oss",
    "linkedin": "https://linkedin.com/in/ihor-prudkyi",
    "telegram": "https://t.me/prutkih"
  },
  "skills": [
    "SQL",
    "Python",
    "Power BI",
    "Tableau",
    "Excel",
    "Google Sheets",
    "Databricks",
    "PySpark",
    "BigQuery",
    "Statistics",
    "A/B Testing"
  ]
};
window.PROJECTS = [
  {
    "id": "apple-revenue-powerbi",
    "title": "Apple Revenue Intelligence",
    "short": "Apple Revenue",
    "kicker": "Financial analytics",
    "category": "BI & dashboards",
    "featured": true,
    "image": "assets/projects/apple-revenue-powerbi.png",
    "metric": {
      "value": "$478.83B",
      "label": "FY2026 revenue analysed"
    },
    "summary": "Executive financial intelligence for FY2023–FY2026, with historical FY2022 baseline data, product and regional revenue analysis, interactive period selection and contextual business insights.",
    "stack": [
      "Power BI",
      "DAX",
      "Deneb",
      "Vega / Vega-Lite",
      "Financial analysis"
    ],
    "links": [
      {
        "type": "github",
        "url": "https://github.com/prutkih86-oss/Apple-Revenue-Intelligence"
      }
    ],
    "case": {
      "problem": "How can executives understand Apple’s revenue growth, diversification, regional performance and strategic risks across four fiscal years without navigating multiple reports?",
      "approach": [
        "Structured product and regional revenue datasets from official financial disclosures, with FY2022 as the historical baseline.",
        "Fact constellation model: two revenue fact tables, a shared fiscal period dimension and seven disconnected supporting tables.",
        "Dynamic DAX calculations, fiscal-year filtering and two Revenue Trend modes: quarterly results within a year or same-quarter comparison across years.",
        "Eight Deneb visuals and a custom iPhone-inspired interface with three contextual business insights per year. Dedicated Analytics QA page supports validation."
      ],
      "findings": [
        "FY2026 revenue reached $478.83B (+15.1% YoY) in the project dataset.",
        "iPhone accounted for 71% of net annual revenue growth; revenue beyond iPhone reached $224.74B.",
        "Greater China recorded the strongest regional percentage growth (+28.0%), while the Americas led absolute growth.",
        "Public repository includes four annual dashboard views, quarter-mode demonstration, model screenshot and both financial datasets. PBIX remains private; live demonstration available on request."
      ]
    }
  },
  {
    "id": "nyc-taxi-databricks",
    "title": "NYC Taxi Medallion Pipeline",
    "short": "NYC Taxi",
    "kicker": "Data engineering",
    "category": "Data engineering",
    "featured": true,
    "image": "",
    "metric": {
      "value": "21.9K",
      "label": "historical taxi trips validated"
    },
    "summary": "End-to-end Databricks pipeline with incremental ingestion, data-quality controls and analytical transformations feeding BI.",
    "stack": [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "SQL"
    ],
    "links": [
      {
        "type": "github",
        "url": "https://github.com/prutkih86-oss/nyc-taxi-medallion-pipeline"
      }
    ],
    "case": {
      "problem": "Raw taxi trip data requires consistent ingestion, validation and transformation before it can support business reporting.",
      "approach": [
        "Automated Bronze → Silver → Gold Medallion pipeline with a four-task Databricks Workflow.",
        "PySpark transformations and Delta Lake MERGE.",
        "Data-quality checks with quarantine for invalid records.",
        "AI/BI dashboard for trip and demand analysis."
      ],
      "findings": [
        "108 invalid records quarantined; 99.51% valid records.",
        "AI/BI dashboard revealed an 81.3% day-over-day decline in trips during Blizzard Jonas."
      ],
      "pipeline": [
        "Bronze",
        "Silver",
        "Gold"
      ]
    }
  },
  {
    "id": "beauty-ai-powerbi",
    "title": "Beauty AI – Power BI Analytics",
    "short": "Beauty AI",
    "kicker": "Business intelligence",
    "category": "BI & dashboards",
    "featured": true,
    "image": "",
    "metric": {
      "value": "66.88%",
      "label": "AI recommendation acceptance"
    },
    "summary": "Revenue, customer behaviour and GA4 analytics for a beauty-services booking platform, including retention and AI recommendation adoption.",
    "stack": [
      "Power BI",
      "DAX",
      "BigQuery",
      "GA4"
    ],
    "links": [
      {
        "type": "github",
        "url": "https://github.com/prutkih86-oss/Beauty-AI-PowerBI"
      }
    ],
    "case": {
      "problem": "A booking marketplace needs one view of revenue, retention and how much customers trust AI recommendations.",
      "approach": [
        "Star schema on top of the platform database.",
        "Executive business-performance page plus drill-downs.",
        "GA4 behaviour data joined with bookings."
      ],
      "findings": [
        "Two thirds of AI recommendations are accepted by customers.",
        "Platform revenue and booking value are tracked side by side."
      ]
    }
  },
  {
    "id": "ab-testing",
    "title": "A/B Testing — Statistical Analysis",
    "short": "A/B Testing",
    "kicker": "Experimentation",
    "category": "Experimentation",
    "featured": true,
    "image": "assets/projects/ab-testing.png",
    "metric": {
      "value": "800K+",
      "label": "user events analysed"
    },
    "summary": "Statistical evaluation of A/B experiments with conversion rates, relative lift, significance testing and segment analysis.",
    "stack": [
      "Python",
      "Statistics",
      "Z-test",
      "Tableau"
    ],
    "links": [
      {
        "type": "dashboard",
        "url": "https://public.tableau.com/views/ABTestingAnalysis_17850804481790/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
      },
      {
        "type": "other",
        "label": "Colab",
        "url": "https://colab.research.google.com/drive/1WAMq8exuOHQtcFJdfP37v7G9Dj23IsGx?usp=sharing"
      }
    ],
    "case": {
      "problem": "Is a new variant really better, or is the difference noise? Experiment results need statistically defensible interpretation.",
      "approach": [
        "Two-proportion z-tests.",
        "Conversion rates, lift and p-values.",
        "Segmentation and interactive Tableau visualisation."
      ],
      "findings": [
        "Analysed 800K+ user events.",
        "Provided recommendations based on statistically significant findings."
      ]
    }
  },
  {
    "id": "ecommerce-sales",
    "title": "E-commerce Sales Analytics",
    "short": "E-commerce",
    "kicker": "End-to-end analytics",
    "category": "BI & dashboards",
    "image": "assets/projects/ecommerce-sales.png",
    "metric": {
      "value": "2",
      "label": "interactive Tableau dashboards"
    },
    "summary": "Sales and engagement analysis combining BigQuery data preparation, Python exploration and interactive Tableau reporting.",
    "stack": [
      "BigQuery",
      "SQL",
      "Python",
      "Tableau"
    ],
    "links": [
      {
        "type": "dashboard",
        "url": "https://public.tableau.com/views/E-commerceSalesAnalytics_17850731402860/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
      },
      {
        "type": "other",
        "label": "Colab",
        "url": "https://colab.research.google.com/drive/1eFkfPcgO2uLSQW4Abcbjp8ty9att6olt?usp=sharing"
      }
    ],
    "case": {
      "problem": "Sales and user-engagement data lives in separate tables and cannot answer business questions as it is.",
      "approach": [
        "SQL in BigQuery to build clean analytical tables.",
        "Python for exploration and validation.",
        "Tableau dashboards for sales and engagement."
      ],
      "findings": [
        "Sales and engagement are readable in two focused dashboards."
      ],
      "pipeline": [
        "BigQuery",
        "Python",
        "Tableau"
      ],
      "extraImage": "assets/projects/ecommerce-engagement.png"
    }
  },
  {
    "id": "sales-performance",
    "title": "Sales Performance Analysis",
    "short": "Sales Performance",
    "kicker": "Business intelligence",
    "category": "BI & dashboards",
    "image": "",
    "metric": {
      "value": "1,328",
      "label": "orders across 45 countries"
    },
    "summary": "Global sales and profitability reporting with KPI visualizations, category analysis and geographic segmentation of revenue.",
    "stack": [
      "Google Sheets",
      "Pivot tables",
      "ABC analysis"
    ],
    "links": [
      {
        "type": "other",
        "label": "Google Sheets",
        "url": "#"
      }
    ],
    "case": {
      "problem": "Which categories and countries actually drive revenue and profit between 2010 and 2017?",
      "approach": [
        "Pivot tables per category and country.",
        "ABC analysis to rank contribution to revenue.",
        "KPI dashboard on top."
      ],
      "findings": [
        "ABC analysis separates the few categories that carry most revenue from the long tail."
      ]
    },
    "published": false
  },
  {
    "id": "beauty-ai-platform",
    "title": "Beauty AI — Platform Development",
    "short": "Beauty AI Platform",
    "kicker": "Product development",
    "category": "Product development",
    "image": "",
    "metric": {
      "value": "2",
      "label": "apps: customer frontend + admin"
    },
    "summary": "Team leadership, responsive frontend and operational admin panel with API integration for an AI-powered booking product.",
    "stack": [
      "React",
      "TypeScript",
      "Python",
      "NiceGUI",
      "REST API"
    ],
    "links": [
      {
        "type": "other",
        "label": "Frontend GitHub",
        "url": "https://github.com/prutkih86-oss/beauty-ai-frontend"
      },
      {
        "type": "other",
        "label": "Admin GitHub",
        "url": "https://github.com/prutkih86-oss/beauty-ai-admin"
      }
    ],
    "case": {
      "problem": "A booking marketplace needs a customer-facing product and an operations back office.",
      "approach": [
        "React + TypeScript responsive frontend.",
        "Python / NiceGUI admin panel on a FastAPI backend.",
        "REST API between the layers."
      ],
      "findings": [
        "Shows I can work with the product side that produces the data I analyse."
      ]
    }
  },
  {
    "id": "restaurant-sales",
    "title": "Restaurant Sales Analytics",
    "short": "Restaurant Sales",
    "kicker": "Business intelligence",
    "category": "BI & dashboards",
    "image": "",
    "metric": {
      "value": "$445K",
      "label": "total revenue analysed"
    },
    "summary": "Python-based sales analysis covering revenue, order volume, popular menu items and demand by day and hour.",
    "stack": [
      "Python",
      "Pandas",
      "Matplotlib",
      "Google Colab"
    ],
    "links": [],
    "case": {
      "problem": "When is demand highest and which menu items drive the revenue?",
      "approach": [
        "Pandas for cleaning and aggregation.",
        "Matplotlib charts for day and hour patterns."
      ],
      "findings": [
        "13,397 unique orders analysed.",
        "Peak demand at 6 PM, Saturday is the top day."
      ]
    },
    "published": false
  }
];
