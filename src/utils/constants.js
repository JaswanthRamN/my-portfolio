// Personal Information
export const PERSONAL_INFO = {
  name: 'Jaswanth Ram Nagabhyrava',
  title: 'Data Analyst',
  location: 'Baltimore, MD',
  email: 'jrnagabhy@gmail.com',
  phone: '+1(443)540-4434',
  linkedin: 'https://www.linkedin.com/in/jaswanth-ram-nagabhyrava-0740151b3/',
  github: 'https://github.com/JaswanthRamN',
};

// Hero Section
export const HERO = {
  headline: 'Turning data into decisions that drive business outcomes',
  subheadline: 'Data Analyst with 3+ years building analytics systems that reduce reporting overhead, improve forecast accuracy, and deliver measurable cost savings.',
  impactStats: [
    { value: '45%', label: 'reduction in manual reporting time' },
    { value: '500K+', label: 'records processed monthly' },
    { value: '6+', label: 'production dashboards deployed' },
  ],
};

// Featured Projects
export const PROJECTS = [
  {
    id: 'supply-chain-digital-twin',
    title: 'AI-Powered Supply Chain Digital Twin',
    tagline: 'Simulating disruptions across a multi-warehouse network before they happen',
    context: 'Operations teams need to see how supplier shutdowns, demand spikes, and transfer delays ripple through inventory and fill rates before committing to a response.',
    approach: 'Built a deterministic simulation of 3 warehouses, 30 SKUs, and 5 suppliers with run-scoped KPI tables in PostgreSQL, a FastAPI service, and a Streamlit Operations Control Tower for baseline-vs-scenario comparison.',
    impact: [
      'Disruption scenarios (supplier shutdown, demand spike, transfer delay) compared against preserved baseline runs',
      'Control Tower with fill-rate trends, SKU stockout heatmaps, supplier performance, and low-stock alerts',
      'Immutable simulation run history with recovery-time analysis, tested in CI',
    ],
    metrics: { network: '3 warehouses · 30 SKUs', suppliers: '5 modeled' },
    stack: ['Python', 'PostgreSQL', 'FastAPI', 'Streamlit', 'Docker'],
    github: 'https://github.com/JaswanthRamN/supply-chain-digital-twin',
    highlights: ['Scenario analysis', 'Operations KPIs', 'Control tower dashboard'],
  },
  {
    id: 'automotive-ops',
    title: 'Automotive Sales & Service Operations Analytics',
    tagline: 'A dealership analytics platform from raw data to executive Power BI report',
    context: 'Multi-branch dealerships need one trusted view of vehicle sales, inventory, and service performance instead of disconnected spreadsheets.',
    approach: 'Modeled eight related synthetic datasets into a PostgreSQL star schema, orchestrated a quality-gated Airflow ETL, exposed read-only FastAPI endpoints, and built a three-page Power BI report.',
    impact: [
      'Star schema with 6 dimensions and 3 fact tables, constraints, and indexes',
      'Retryable Airflow DAG with data-quality gates and 14 API routes',
      'Executive, Sales & Inventory, and Service & Customer pages with vehicle/model drill-through',
    ],
    metrics: { model: '6 dims · 3 facts', api: '14 endpoints' },
    stack: ['Python', 'PostgreSQL', 'Airflow', 'FastAPI', 'Power BI', 'DAX'],
    github: 'https://github.com/JaswanthRamN/Automotive-Sales-and-Service-Operations-Analytics-Platform',
    highlights: ['Dimensional modeling', 'ETL orchestration', 'BI reporting'],
  },
  {
    id: 'support-sla',
    title: 'Customer Support Performance & SLA Compliance',
    tagline: 'Governed support metrics that don’t double-count or distort',
    context: 'Support leaders track SLA risk, backlog, and CSAT, but one-to-many assignment records and unresolved tickets easily inflate counts and skew averages.',
    approach: 'Designed grain-safe SQL views with explicit denominators on synthetic ticket data, reconciled results independently in Python and SQL, and served them through FastAPI and Django REST with Airflow orchestration and a Power BI model.',
    impact: [
      'Response and resolution SLA compliance measured on explicitly eligible populations',
      'Backlog aging, overdue, and approaching-deadline views for operational risk',
      'Reassignment, reopen, and CSAT analysis kept descriptive, without causal claims',
    ],
    metrics: { validation: 'Python ↔ SQL reconciled', delivery: 'Power BI-ready' },
    stack: ['SQL', 'Python', 'PostgreSQL', 'Airflow', 'FastAPI', 'Power BI'],
    github: 'https://github.com/JaswanthRamN/Customer-Support-Performance-and-SLA-Compliance-Analytics-System',
    highlights: ['Metric governance', 'SLA analytics', 'Reconciliation'],
  },
  {
    id: 'sales-performance',
    title: 'Sales Performance & Revenue Analytics Dashboard',
    tagline: 'Revenue, product, region, and customer-lifecycle insight in one report',
    context: 'Retail leadership needs a consistent view of revenue drivers, customer retention, and churn across products and regions.',
    approach: 'Built a Python pipeline for synthetic retail data (quality assessment, cleaning, SQLite load), wrote SQL for revenue and customer-lifecycle analysis, and delivered a five-page Power BI project.',
    impact: [
      'Executive, Customer, Retention & Churn, Product, and Regional report pages',
      'Repeatable rebuild of every analytical asset from the command line',
      'Business requirements, data dictionary, and leadership presentation outline',
    ],
    metrics: { report: '5 Power BI pages', pipeline: 'End-to-end reproducible' },
    stack: ['Python', 'Pandas', 'SQLite', 'SQL', 'Power BI', 'DAX'],
    github: 'https://github.com/JaswanthRamN/Sales-Performance-Revenue-Analytics-Dashboard',
    highlights: ['Revenue analytics', 'Churn analysis', 'Executive reporting'],
  },
  {
    id: 'data-quality',
    title: 'Data Quality Validation Framework',
    tagline: 'Catching bad data before it reaches a dashboard',
    context: 'Analytics teams need a repeatable way to validate incoming datasets and flag anomalies instead of discovering issues after reports ship.',
    approach: 'Built a FastAPI service with JWT authentication and role-based access that ingests CSV, JSON, Parquet, and Excel files and runs Z-score, IQR, and custom-rule validation, with Redis caching and a JavaScript frontend.',
    impact: [
      'Multiple validation methods with anomaly detection and data reconciliation',
      'Per-user dataset ownership and validation history with role-based access',
      'Structured logging and audit trail for authentication events',
    ],
    metrics: { formats: 'CSV · JSON · Parquet · Excel', methods: 'Z-score · IQR · rules' },
    stack: ['Python', 'FastAPI', 'Redis', 'JWT', 'JavaScript'],
    github: 'https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_backend',
    highlights: ['Data validation', 'Anomaly detection', 'API design'],
  },
  {
    id: 'baltimore-crime',
    title: 'Baltimore Crime Analysis',
    tagline: 'Supporting resource allocation with granular incident insights',
    context: 'Public safety agencies need to understand where and when incidents occur to optimize patrol deployment and resource planning.',
    approach: 'Analyzed 1M+ emergency call records using Python and SQL to surface geographic and temporal patterns across districts and call types.',
    impact: [
      'Reduced weekly report generation from hours to minutes with automated Tableau dashboards',
      'Enabled drill-down analysis by district, time, and incident category for data-driven staffing decisions',
      'Automated refresh pipelines to support ongoing tracking without manual intervention',
    ],
    metrics: { efficiency: '90% faster reporting', scale: '1M+ records analyzed' },
    stack: ['Python', 'SQL', 'Tableau', 'Data Pipelines'],
    github: 'https://github.com/JaswanthRamN/Baltimore-Crime-Analysis',
    highlights: ['Geographic pattern detection', 'Temporal trend analysis', 'Automated reporting'],
  },
  {
    id: 'f1-prediction',
    title: 'Formula 1 Lap Time Prediction',
    tagline: 'Forecasting race performance with telemetry and engineered features',
    context: 'Motorsport teams rely on historical telemetry to forecast lap times and inform strategy during sessions.',
    approach: 'Built a regression model using FastF1 telemetry data with engineered features like tire compound, track conditions, and driver history. Achieved 93% R² and 0.42 MAE.',
    impact: [
      'Enabled multi-driver, multi-session comparative analysis',
      'Reduced per-session analysis turnaround from 30 minutes to under 5 minutes',
      'Generated automated visualizations for session review and strategy planning',
    ],
    metrics: { accuracy: '93% R²', efficiency: '6x faster analysis' },
    stack: ['Python', 'scikit-learn', 'FastF1 API', 'Feature Engineering'],
    github: 'https://github.com/JaswanthRamN/Predicting-F1-Lap-Times-using-FastF1-and-Machine-Learning-2025-Season-',
    highlights: ['Regression modeling', 'Telemetry analysis', 'Automated visualization'],
  },
  {
    id: 'behavior-prediction',
    title: 'Off-Task Behavior Prediction',
    tagline: 'Classifying engagement patterns with ML and real-time dashboards',
    context: 'Educational platforms need to detect disengagement signals early to support intervention strategies.',
    approach: 'Analyzed 27K+ behavioral records and trained classification models with feature engineering and hyperparameter tuning, improving F1-score by 12%.',
    impact: [
      'Built Flask application with integrated dashboards to visualize predictions in real time',
      'Improved engagement-monitoring accuracy by 20% through feature optimization',
      'Delivered actionable classification scores for proactive intervention planning',
    ],
    metrics: { accuracy: '+12% F1-score', impact: '20% better detection' },
    stack: ['Python', 'scikit-learn', 'Flask', 'Dashboards'],
    github: 'https://github.com/JaswanthRamN/Off-task-Behavior-in-the-classrooms',
    highlights: ['Classification models', 'Real-time inference', 'Interactive dashboards'],
  },
];

// Skills organized by analytics workflow
export const SKILLS = {
  'Data Analysis & Reporting': [
    'SQL (Advanced)',
    'Python (pandas, numpy)',
    'Power BI',
    'Tableau',
    'Advanced Excel',
    'KPI Development',
  ],
  'Data Engineering': [
    'ETL/ELT Pipelines',
    'dbt',
    'Apache Airflow',
    'Data Quality Checks',
    'Workflow Automation',
  ],
  'Databases & Platforms': [
    'Snowflake',
    'Redshift',
    'PostgreSQL',
    'SQL Server',
    'MySQL',
    'AWS (S3, Lambda)',
  ],
  'Statistical Methods': [
    'Time Series Analysis',
    'Regression',
    'Forecasting',
    'Hypothesis Testing',
    'A/B Testing',
  ],
  'Machine Learning': [
    'Random Forest',
    'Gradient Boosting',
    'SVM',
    'Model Evaluation',
    'Feature Engineering',
  ],
};

// Professional Experience (without company-specific metrics that need tailoring)
export const EXPERIENCE = [
  {
    role: 'Data Analyst',
    organization: 'Nimbus Labs LLC',
    location: 'Baltimore, MD',
    period: 'Mar 2024 – Present',
    responsibilities: [
      'Built and automated Power BI dashboards used by stakeholders across the organization, owning end-to-end delivery from requirements and data validation to refresh SLAs',
      'Designed SQL pipelines integrating multiple data sources to consolidate reporting and improve data accuracy',
      'Developed Python-based ETL pipelines for data cleaning, validation, and transformation',
      'Deployed scheduled workflows with data quality checks supporting daily dashboard refresh requirements',
      'Delivered ad-hoc analyses and stakeholder-ready insights for cost optimization and performance initiatives',
    ],
  },
  {
    role: 'Data Analyst',
    organization: 'Pioneer Auto World Pvt Ltd',
    location: 'Guntur, India',
    period: 'Aug 2021 – Dec 2022',
    responsibilities: [
      'Built SQL and Excel pipelines consolidating sales, service, and inventory records across multiple branches',
      'Developed Tableau dashboards tracking technician efficiency, service throughput, and inventory turnover',
      'Applied time-series forecasting for demand planning, improving inventory and staffing accuracy',
      'Automated monthly reporting using SQL and Excel macros, reducing preparation time significantly',
      'Delivered analytics-driven procurement insights contributing to measurable cost savings',
    ],
  },
  {
    role: 'Data Analyst Intern',
    organization: 'Pioneer Auto World Pvt Ltd',
    location: 'Guntur, India',
    period: 'Jun 2020 – Jul 2021',
    responsibilities: [
      'Cleaned and validated multi-branch datasets using Excel, Google Sheets, and SQL to support operational reporting',
      'Built pivot-table dashboards and tracking models to monitor performance and identify bottlenecks',
      'Supported demand and preventive maintenance analysis to improve service completion rates',
    ],
  },
];

// Education
export const EDUCATION = [
  {
    degree: 'Master of Science in Information Systems',
    institution: 'University of Maryland, Baltimore County (UMBC)',
    location: 'Baltimore, MD',
  },
  {
    degree: 'Bachelor of Technology in Automobile Engineering',
    institution: 'Hindustan Institute of Technology and Science',
    location: 'Chennai, India',
  },
];

// Site Metadata
export const SITE_NAME = 'Jaswanth Ram Nagabhyrava';
export const SITE_DESCRIPTION = 'Data Analyst specializing in SQL, Python, Power BI, and ETL pipelines';
