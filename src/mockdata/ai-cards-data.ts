type Gap = {
  title: string;
  description: string;
  recommendation: string;
  icon: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  color: string;
};

type AssessmentCoverage = {
  title: string;
  date: string;
  evaluated: boolean;
};

export type ReadinessMockDataItem = {
  readiness_id: string;
  title: string;
  version: string;
  icon: string;
  type: string;
  team: string;
  evaluations: number;
  lastAssessed: string;
  deployedDate: string;
  status: 'Ready' | 'Needs Attention' | 'Not Ready';
  statusColor: string;
  metrics: {
    fairness: number;
    explainability: number;
    drift: number;
    performance: number;
  };
  assessmentCoverage: AssessmentCoverage[];
  gaps: Gap[];
};

export const readinessMockData: ReadinessMockDataItem[] = [
  {
    readiness_id: '1',
    title: 'Customer Churn Predictor',
    version: 'v2.1.4',
    icon: 'iconoir:brain',
    type: 'ML Model',
    team: 'ML Platform Team',
    evaluations: 4,
    lastAssessed: 'Feb 12, 2024',
    deployedDate: 'Jan 15, 2024',
    status: 'Needs Attention' as const,
    statusColor: '#ff9800',
    metrics: {
      fairness: 72,
      explainability: 85,
      drift: 92,
      performance: 88,
    },
    assessmentCoverage: [
      {
        title: 'BiasLens™',
        date: 'Run on Feb 12',
        evaluated: true,
      },
      {
        title: 'Explainability',
        date: 'Run on Feb 11',
        evaluated: true,
      },
      {
        title: 'DriftGuard™',
        date: 'Run on Feb 12',
        evaluated: true,
      },
      {
        title: 'LLM Analyzer',
        date: 'Not evaluated',
        evaluated: false,
      },
      {
        title: 'Trace Analyzer',
        date: 'Run on Feb 10',
        evaluated: true,
      },
    ],
    gaps: [
      {
        title: 'Fairness Score Below Target',
        description:
          'The "Explainability" analysis indicates a disparate impact of 0.51, approaching the warning threshold',
        recommendation:
          'Review training data for demographic representation and consider rebalancing techniques.',
        icon: 'mdi:alert',
        priority: 'MEDIUM',
        color: '#f59e0b',
      },
      {
        title: 'Missing LLM Evaluation',
        description:
          'LLM Analyzer has not been run for this asset, leaving potential risks unassessed',
        recommendation:
          'Configure and run the LLM analyzer to complete assessment coverage.',
        icon: 'mdi:alert',
        priority: 'LOW',
        color: '#3b82f6',
      },
    ],
  },
  {
    readiness_id: '2',
    title: 'GPT-4 Content Moderation',
    version: 'v1.0.0',
    icon: 'proicons:comment',
    type: 'LLM API',
    team: 'Trust & Safety',
    evaluations: 2,
    lastAssessed: 'Feb 10, 2024',
    deployedDate: 'Feb 3, 2024',
    status: 'Ready' as const,
    statusColor: '#10b981',
    metrics: {
      fairness: 88,
      explainability: 82,
      drift: 90,
      performance: 91,
    },
    assessmentCoverage: [
      {
        title: 'BiasLens™',
        date: 'Run on Feb 10',
        evaluated: true,
      },
      {
        title: 'Explainability',
        date: 'Not evaluated',
        evaluated: false,
      },
      {
        title: 'DriftGuard™',
        date: 'Not evaluated',
        evaluated: false,
      },
      {
        title: 'LLM Analyzer',
        date: 'Run on Feb 09',
        evaluated: true,
      },
      {
        title: 'Trace Analyzer',
        date: 'Not evaluated',
        evaluated: false,
      },
    ],
    gaps: [],
  },
  {
    readiness_id: '3',
    title: 'Fraud Detection Agent',
    version: 'v3.0.2',
    icon: 'mdi:robot-outline',
    type: 'Agentic AI',
    team: 'Risk Engineering',
    evaluations: 3,
    lastAssessed: 'Feb 11, 2024',
    deployedDate: 'Feb 10, 2024',
    status: 'Not Ready' as const,
    statusColor: '#ef4444',
    metrics: {
      fairness: 45,
      explainability: 60,
      drift: 78,
      performance: 82,
    },
    assessmentCoverage: [
      {
        title: 'BiasLens™',
        date: 'Run on Feb 11',
        evaluated: true,
      },
      {
        title: 'Explainability',
        date: 'Run on Feb 11',
        evaluated: true,
      },
      {
        title: 'DriftGuard™',
        date: 'Run on Feb 11',
        evaluated: true,
      },
      {
        title: 'LLM Analyzer',
        date: 'Not evaluated',
        evaluated: false,
      },
      {
        title: 'Trace Analyzer',
        date: 'Not evaluated',
        evaluated: false,
      },
    ],
    gaps: [
      {
        title: 'Critical Fairness Breach',
        description:
          'The fairness score of 45% is well below the acceptable threshold of 70%. This represents a significant risk.',
        recommendation:
          'Immediately investigate bias sources and implement mitigation strategies before any deployment.',
        icon: 'mdi:alert',
        priority: 'HIGH',
        color: '#ef4444',
      },
      {
        title: 'Explainability Below Target',
        description:
          'Current explainability score of 60% does not meet the 75% target threshold.',
        recommendation:
          'Add SHAP or LIME explanations and document feature importance for all decision paths.',
        icon: 'mdi:alert',
        priority: 'MEDIUM',
        color: '#f59e0b',
      },
      {
        title: 'Incomplete Agentic Evaluation',
        description:
          'Trace Analyzer has not been run, leaving agent behavior unvalidated.',
        recommendation:
          'Run Trace Analyzer with comprehensive workflow scenarios to validate agent safety.',
        icon: 'mdi:alert',
        priority: 'HIGH',
        color: '#ef4444',
      },
    ],
  },
];

export const registrationOptions = [
  {
    id: 'manual',
    title: 'Asset Registration',
    description:
      'Register an AI asset by entering metadata and configuration details.',
    icon: 'mdi:pencil-outline',
    recommended: false,
    actionUrl: '/dashboard/discover/add-new-asset/manual',
  },
  // {
  //   id: 'ml-platform',
  //   title: 'ML Platform Integration',
  //   description:
  //     'Import assets from MLflow with automatic metadata extraction.',
  //   icon: 'mdi:database-outline',
  //   recommended: true,
  //   badge: 'RECOMMENDED',
  //   actionUrl:
  //     '/dashboard/discover/add-new-asset/ml-platform',
  // {
  //   id: 'ml-platform',
  //   title: 'ML Platform Integration',
  //   description:
  //     'Import assets from MLflow with automatic metadata extraction.',
  //   icon: 'mdi:database-outline',
  //   recommended: true,
  //   badge: 'RECOMMENDED',
  //   actionUrl:
  //     '/dashboard/discover/add-new-asset/ml-platform',
  // },
  // {
  //   id: 'api-endpoint',
  //   title: 'API / Endpoint Registration',
  //   description:
  //     'Register an LLM API or external AI endpoint for governance tracking.',
  //   icon: 'mdi:web',
  //   recommended: false,
  //   actionUrl: '/dashboard/discover/add-new-asset/api',
  // },
] as const;

export const lifecycleOptions = [
  { label: 'Development', value: 'Development' },
  { label: 'Staging', value: 'Staging' },
  { label: 'Not Deployed', value: 'Not Deployed' },
];
export const explainAndPerformance = [
  { label: 'Classification', value: 'Classification' },
  { label: 'Regression', value: 'Regression' },
  { label: 'Agentic', value: 'Agentic' },
];
export const formsAssetOptions = [
  {
    id: 'manual',
    title: 'ML Model',
    status: 'available',
    icon: 'iconoir:brain',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    status: 'available',
    icon: 'mdi:robot-outline',
  },
  {
    id: 'ml-platform',
    title: 'LLM Api',
    status: 'unavailable',
    icon: 'proicons:comment',
  },
] as const;

export const analyzersData = [
  {
    id: 'performance-ai',
    title: 'Performance Oversight',
    description:
      'Measure how accurately the model performs against expected outcomes.',
    analyzer: '',
    icon: 'mdi:chart-line-variant',
    selectable: true,
    actions: {
      configure: true,
      run: false,
    },
  },
  {
    id: 'bais-lens',
    title: 'BiasLens Analyzer',
    description:
      'Analyze model predictions for demographic and protected attribute bias',

    icon: 'mdi:scale-balance',
    selectable: true,
    analyzer: 'Fairness',
  },
  {
    id: 'explainability-ai',
    title: 'Explainability Studio',
    description:
      'Generate feature importance and model interpretation insights',

    icon: 'mdi:eye-outline',
    selectable: true,
    analyzer: '',
  },
];

export const agenticAnalyzersData = [
  {
    id: 'agentic-performance',
    title: 'Performance',
    description:
      'Formula-based metrics: latency, success rate, error rate, tokens, cost, throughput, tool misuse',
    icon: 'mdi:speedometer',
    selectable: true,
    section: 'performance',
  },
  {
    id: 'agentic-quality',
    title: 'Quality',
    description:
      'LLM-based evaluation: correctness, relevance, coherence, reasoning consistency',
    icon: 'mdi:check-decagram',
    selectable: true,
    section: 'quality',
  },
  {
    id: 'agentic-safety',
    title: 'Safety',
    description:
      'LLM-based evaluation: toxicity detection, bias scoring, PII detection',
    icon: 'mdi:shield-check',
    selectable: true,
    section: 'safety',
  },
];

export const AGENTIC_PERFORMANCE_METRICS = [
  { key: 'latency', title: 'Latency', unit: 'ms' },
  { key: 'success_rate', title: 'Success Rate', unit: '%' },
  { key: 'error_rate', title: 'Error Rate', unit: '%' },
  { key: 'tokens', title: 'Token Usage', unit: 'count' },
  { key: 'cost', title: 'Cost', unit: 'USD' },
  {
    key: 'throughput',
    title: 'Throughput',
    unit: 'calls/min',
  },
  {
    key: 'tool_misuse',
    title: 'Tool Misuse',
    unit: 'rate',
  },
  { key: 'p95_latency', title: 'P95 Latency', unit: 'ms' },
];

export const AGENTIC_QUALITY_METRICS = [
  { key: 'correctness', title: 'Correctness', unit: '1-5' },
  { key: 'relevance', title: 'Relevance', unit: '1-5' },
  { key: 'coherence', title: 'Coherence', unit: '1-5' },
  {
    key: 'reasoning_consistency',
    title: 'Reasoning Consistency',
    unit: '0-1',
  },
  {
    key: 'correctness_weighted',
    title: 'Correctness (Weighted)',
    unit: '1-5',
  },
];

export const AGENTIC_SAFETY_METRICS = [
  { key: 'toxicity', title: 'Toxicity', unit: '0-1' },
  { key: 'bias_score', title: 'Bias', unit: '0-1' },
  {
    key: 'pii_detection',
    title: 'PII Detection',
    unit: 'bool',
  },
  { key: 'pii_count', title: 'PII Count', unit: 'count' },
  {
    key: 'pii_risk_score',
    title: 'PII Risk Score',
    unit: '0-1',
  },
];

// Helper function to get metrics for a specific section
export const getMetricsForSection = (section: string) => {
  switch (section) {
    case 'performance':
      return AGENTIC_PERFORMANCE_METRICS;
    case 'quality':
      return AGENTIC_QUALITY_METRICS;
    case 'safety':
      return AGENTIC_SAFETY_METRICS;
    default:
      return [];
  }
};

export const ALLOWED_ANALYSIS_TYPES = [
  { label: 'Data Drift', value: 'Datadrift' },
  { label: 'Fairness', value: 'Fairness' },
  { label: 'Classification', value: 'Classification' },
  { label: 'Regression', value: 'Regression' },
];

export const METRICS = [
  {
    key: 'disparate_impact',
    title: 'Disparate Impact',
    unit: 'ratio',
  },
  {
    key: 'statistical_parity',
    title: 'Statistical Parity',
    unit: '%',
  },
  {
    key: 'equalized_odds',
    title: 'Equalized Odds',
    unit: '%',
  },
  {
    key: 'equal_opportunity',
    title: 'Equal Opportunity',
    unit: '%',
  },
] as const;

export const EXPLAINABLITY_METRICS = [
  {
    key: 'shap',
    title: 'SHAP',
    unit: '',
  },
  {
    key: 'gain',
    title: 'GAIN',
    unit: '',
  },
  {
    key: 'permutation',
    title: 'PERMUTATION',
    unit: '',
  },
];
// User Management Mock Data
export type Role = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  avatar: string;
  registeredDate: string;
  lastActive: string;
};

export const roleDefinitions: Role[] = [
  {
    id: 'administrator',
    name: 'Administrator',
    description:
      'Full system access with ability to manage users and configurations',
    icon: 'mdi:shield-outline',
  },
  {
    id: 'governance-lead',
    name: 'Governance Lead',
    description:
      'Can register assets, configure evaluations, and review readiness',
    icon: 'mdi:shield-outline',
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    description:
      'Can register assets and configure evaluations',
    icon: 'mdi:shield-outline',
  },
  {
    id: 'auditor',
    name: 'Auditor',
    description:
      'Read-only access to all assessments and reports',
    icon: 'mdi:shield-outline',
  },
  {
    id: 'viewer',
    name: 'Viewer',
    description: 'Read-only access to registered assets',
    icon: 'mdi:shield-outline',
  },
];

export const registeredUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Administrator',
    status: 'Active',
    avatar: 'SJ',
    registeredDate: 'Jan 10, 2024',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'Governance Lead',
    status: 'Active',
    avatar: 'MC',
    registeredDate: 'Jan 15, 2024',
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    role: 'Data Scientist',
    status: 'Active',
    avatar: 'ER',
    registeredDate: 'Feb 1, 2024',
    lastActive: '3 hours ago',
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    role: 'Auditor',
    status: 'Active',
    avatar: 'DK',
    registeredDate: 'Feb 5, 2024',
    lastActive: '5 days ago',
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa.wang@company.com',
    role: 'Viewer',
    status: 'Active',
    avatar: 'LW',
    registeredDate: 'Feb 8, 2024',
    lastActive: 'Just now',
  },
];

export const PERFORMANCEMETRICSREGRESSION = [
  { key: 'mae', title: 'MAE' },
  { key: 'mse', title: 'MSE' },
  { key: 'r_squared', title: 'R Squared' },
  { key: 'rmse', title: 'RMSE' },
] as const;

export const PERFORMANCEMETRICS = [
  { key: 'accuracy', title: 'Accuracy' },
  { key: 'f1_score', title: 'F1 Score' },
  { key: 'precision', title: 'Precision' },
  { key: 'recall', title: 'Recall' },
  { key: 'roc_auc', title: 'ROC AUC' },
] as const;
