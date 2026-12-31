import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  LayoutDashboard,
  Map,
  BrainCircuit,
  History,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Target,
  TrendingUp,
  Plus,
  Play,
  RotateCcw,
  Download,
  AlertCircle,
  Sparkles,
  Award,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Check,
  X,
  Bell,
  ExternalLink,
  Link2,
  Filter,
  Calendar,
  Eye,
} from 'lucide-react';

// ==========================================
// CONSTANTS & VERIFIED 45-RESOURCE ROADMAP
// ==========================================
const STORAGE_KEY = 'pm_sql_transition_tracker_v2';

const DOMAIN_COLORS = {
  'pm-fundamentals': '#6366f1', // Indigo
  'pm-strategy': '#8b5cf6',     // Violet
  'sql-analytics': '#10b981',   // Emerald
  'tech-ai': '#0ea5e9',         // Sky
  'interview-prd': '#f59e0b',   // Amber
};

const INITIAL_ROADMAP = [
  {
    id: 'pm-fundamentals',
    title: 'PM Fundamentals',
    description: 'Product lifecycle, discovery, prioritization frameworks, and writing crisp PRDs.',
    color: DOMAIN_COLORS['pm-fundamentals'],
    topics: [
      {
        id: 'pf-1',
        title: 'Product Lifecycle, Vision & Discovery',
        hours: 3,
        completed: true,
        resources: [
          {
            id: 'r-pf1-1',
            title: 'SVPG Product Articles',
            url: 'https://www.svpg.com/insights/product-articles/',
            completed: true,
            visited: true,
          },
          {
            id: 'r-pf1-2',
            title: 'Simplilearn Free PM Course',
            url: 'https://www.simplilearn.com/free-product-management-course-skillup',
            completed: true,
            visited: true,
          },
          {
            id: 'r-pf1-3',
            title: 'Atlassian Agile Product Management Guide',
            url: 'https://www.atlassian.com/agile/product-management',
            completed: true,
            visited: true,
          },
        ],
      },
      {
        id: 'pf-2',
        title: 'Prioritization Frameworks (RICE, MoSCoW, Kano)',
        hours: 3,
        completed: false,
        resources: [
          {
            id: 'r-pf2-1',
            title: 'Masai School PM Frameworks Guide',
            url: 'https://www.masaischool.com/resources/product-management',
            completed: true,
            visited: true,
          },
          {
            id: 'r-pf2-2',
            title: 'Atlassian Prioritization Frameworks',
            url: 'https://www.atlassian.com/agile/product-management/prioritization-framework',
            completed: false,
            visited: false,
          },
          {
            id: 'r-pf2-3',
            title: 'Intercom RICE Prioritization Guide',
            url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'pf-3',
        title: 'Writing PRDs & User Stories',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-pf3-1',
            title: 'Atlassian Product Requirements Guide',
            url: 'https://www.atlassian.com/agile/product-management/requirements',
            completed: false,
            visited: false,
          },
          {
            id: 'r-pf3-2',
            title: 'The Official Scrum Guide',
            url: 'https://scrumguides.org/scrum-guide.html',
            completed: false,
            visited: false,
          },
          {
            id: 'r-pf3-3',
            title: 'Product School Free PM Resources',
            url: 'https://productschool.com/resources',
            completed: false,
            visited: false,
          },
        ],
      },
    ],
  },
  {
    id: 'pm-strategy',
    title: 'Product Strategy & Metrics',
    description: 'North Star metrics, funnels, retention cohorts, and A/B experimentation.',
    color: DOMAIN_COLORS['pm-strategy'],
    topics: [
      {
        id: 'ps-1',
        title: 'North Star Metric & KPI Trees',
        hours: 3,
        completed: false,
        resources: [
          {
            id: 'r-ps1-1',
            title: 'Amplitude North Star Playbook Blog',
            url: 'https://amplitude.com/blog/my-journey-to-find-the-north-star',
            completed: true,
            visited: true,
          },
          {
            id: 'r-ps1-2',
            title: 'Mixpanel Guide to Product Metrics',
            url: 'https://mixpanel.com/blog/guide-to-product-metrics/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ps1-3',
            title: 'Masai School PM Metrics Path',
            url: 'https://www.masaischool.com/resources/product-management',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ps-2',
        title: 'Funnels, Cohorts & Retention',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-ps2-1',
            title: 'Amplitude Product Analytics Blog',
            url: 'https://amplitude.com/blog',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ps2-2',
            title: 'PostHog Product Analytics Docs',
            url: 'https://posthog.com/docs/product-analytics',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ps2-3',
            title: 'Reforge Free Strategy Articles',
            url: 'https://www.reforge.com/blog',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ps-3',
        title: 'A/B Testing & Experimentation',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-ps3-1',
            title: 'Optimizely A/B Testing Guide',
            url: 'https://www.optimizely.com/optimization-glossary/ab-testing/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ps3-2',
            title: 'Evan Miller Sample Size Calculator',
            url: 'https://www.evanmiller.org/ab-testing/sample-size.html',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ps3-3',
            title: 'GrowthBook Experimentation Docs',
            url: 'https://docs.growthbook.io/',
            completed: false,
            visited: false,
          },
        ],
      },
    ],
  },
  {
    id: 'sql-analytics',
    title: 'SQL for PMs',
    description: 'Core querying, multi-table JOINs, CTEs, Window Functions, and product analytics SQL.',
    color: DOMAIN_COLORS['sql-analytics'],
    topics: [
      {
        id: 'sq-1',
        title: 'Core SQL (SELECT, WHERE, GROUP BY)',
        hours: 3,
        completed: true,
        resources: [
          {
            id: 'r-sq1-1',
            title: 'SQLBolt Interactive Lessons',
            url: 'https://sqlbolt.com/',
            completed: true,
            visited: true,
          },
          {
            id: 'r-sq1-2',
            title: 'The Product Space: Free SQL for PMs Course',
            url: 'https://theproductspace.in/free-courses/sql-for-product-manager',
            completed: true,
            visited: true,
          },
          {
            id: 'r-sq1-3',
            title: 'W3Schools SQL Tutorial',
            url: 'https://www.w3schools.com/sql/',
            completed: true,
            visited: true,
          },
        ],
      },
      {
        id: 'sq-2',
        title: 'JOINs & Subqueries',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-sq2-1',
            title: 'SQLZoo JOIN Tutorial',
            url: 'https://sqlzoo.net/wiki/The_JOIN_operation',
            completed: true,
            visited: true,
          },
          {
            id: 'r-sq2-2',
            title: 'PostgreSQL Exercises (PgExercises)',
            url: 'https://pgexercises.com/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-sq2-3',
            title: 'Select Star SQL Interactive Book',
            url: 'https://selectstarsql.com/',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'sq-3',
        title: 'Window Functions, CTEs & Product Analytics SQL',
        hours: 5,
        completed: false,
        resources: [
          {
            id: 'r-sq3-1',
            title: 'Mode SQL Analytics Tutorial',
            url: 'https://mode.com/sql-tutorial/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-sq3-2',
            title: 'DataLemur Free SQL Questions',
            url: 'https://datalemur.com/questions',
            completed: false,
            visited: false,
          },
          {
            id: 'r-sq3-3',
            title: 'LeetCode SQL 50 Study Plan',
            url: 'https://leetcode.com/studyplan/top-sql-50/',
            completed: false,
            visited: false,
          },
        ],
      },
    ],
  },
  {
    id: 'tech-ai',
    title: 'Tech & AI for PMs',
    description: 'APIs, system design basics, LLM product fundamentals, RAG, and AI evaluations.',
    color: DOMAIN_COLORS['tech-ai'],
    topics: [
      {
        id: 'ta-1',
        title: 'APIs, System Architecture & Web Basics',
        hours: 3,
        completed: false,
        resources: [
          {
            id: 'r-ta1-1',
            title: 'MDN Web Docs: HTTP & APIs',
            url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
            completed: true,
            visited: true,
          },
          {
            id: 'r-ta1-2',
            title: 'Postman Learning Center',
            url: 'https://learning.postman.com/docs/introduction/overview/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ta1-3',
            title: 'System Design Primer on GitHub',
            url: 'https://github.com/donnemartin/system-design-primer',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ta-2',
        title: 'AI & LLM Fundamentals for PMs',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-ta2-1',
            title: 'HelloPM Free AI PM Course',
            url: 'https://hellopm.co/free-ai-pm-course/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ta2-2',
            title: 'Google PAIR People + AI Guidebook',
            url: 'https://pair.withgoogle.com/guidebook/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ta2-3',
            title: 'Hugging Face Free LLM Course',
            url: 'https://huggingface.co/learn/llm-course/chapter1/1',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ta-3',
        title: 'Responsible AI, Evals & RAG',
        hours: 3.5,
        completed: false,
        resources: [
          {
            id: 'r-ta3-1',
            title: 'Google Responsible AI Practices',
            url: 'https://ai.google/responsibility/responsible-ai-practices/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ta3-2',
            title: 'Anthropic Prompt Engineering Docs',
            url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ta3-3',
            title: 'Institute of PM Free AI Resources Hub',
            url: 'https://www.institutepm.com/knowledge-hub/ai-pm-free-resources',
            completed: false,
            visited: false,
          },
        ],
      },
    ],
  },
  {
    id: 'interview-prd',
    title: 'Interview Prep',
    description: 'Product sense, root cause analysis (RCA), execution, and behavioral STAR stories.',
    color: DOMAIN_COLORS['interview-prd'],
    topics: [
      {
        id: 'ip-1',
        title: 'Product Sense & Design Interviews',
        hours: 4,
        completed: false,
        resources: [
          {
            id: 'r-ip1-1',
            title: 'Aced (Exponent) Free PM Questions',
            url: 'https://www.tryexponent.com/questions?role=pm',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip1-2',
            title: 'Lewis Lin PM Interview Blog',
            url: 'https://www.lewis-lin.com/blog',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip1-3',
            title: 'Simplilearn PM Interview Prep',
            url: 'https://www.simplilearn.com/free-product-management-course-skillup',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ip-2',
        title: 'Root Cause Analysis (RCA) & Execution',
        hours: 4,
        completed: false,
        resources: [
          {
            id: 'r-ip2-1',
            title: 'Exponent Execution & Analytical Questions',
            url: 'https://www.tryexponent.com/questions?page=2&role=pm',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip2-2',
            title: 'StellarPeers Free PM Case Studies',
            url: 'https://stellarpeers.com/',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip2-3',
            title: 'PM Exercises Free Question Bank',
            url: 'https://www.productmanagementexercises.com/interview-questions',
            completed: false,
            visited: false,
          },
        ],
      },
      {
        id: 'ip-3',
        title: 'Behavioral & STAR Method',
        hours: 3,
        completed: false,
        resources: [
          {
            id: 'r-ip3-1',
            title: 'Amazon Leadership Principles',
            url: 'https://www.aboutamazon.com/about-us/leadership-principles',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip3-2',
            title: 'Exponent Behavioral PM Questions',
            url: 'https://www.tryexponent.com/questions?role=pm',
            completed: false,
            visited: false,
          },
          {
            id: 'r-ip3-3',
            title: 'IGotAnOffer Free PM Guides',
            url: 'https://igotanoffer.com/blogs/product-manager',
            completed: false,
            visited: false,
          },
        ],
      },
    ],
  },
];

const INITIAL_WEEKLY_LOGS = [
  { week: 'W1', hours: 5.0 },
  { week: 'W2', hours: 6.5 },
  { week: 'W3', hours: 7.2 },
  { week: 'W4', hours: 8.0 },
  { week: 'W5', hours: 7.5 },
  { week: 'W6', hours: 9.0 },
];

const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'resource',
    title: 'Completed Resource: SQLZoo JOIN Tutorial',
    domain: 'SQL for PMs',
    hours: 1.0,
    timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'act-2',
    type: 'quiz',
    title: 'Completed Quick Quiz: PM Fundamentals (4/5)',
    domain: 'PM Fundamentals',
    score: 80,
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'act-3',
    type: 'topic',
    title: 'Completed Topic: Core SQL (SELECT, WHERE, GROUP BY)',
    domain: 'SQL for PMs',
    hours: 3.0,
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];

const QUIZ_BANK = [
  {
    id: 'q1',
    domainId: 'pm-fundamentals',
    domainLabel: 'PM Fundamentals',
    question: 'In the RICE prioritization framework, what is the exact formula?',
    options: [
      '(Reach × Impact × Confidence) / Effort',
      '(Revenue × Impact × Cost) / Effort',
      '(Reach + Impact) / (Confidence × Effort)',
      '(Reach × Impact) / (Complexity × Effort)',
    ],
    correctIndex: 0,
    explanation: 'RICE multiplies Reach, Impact, and Confidence, then divides by Effort to score initiatives per unit of team time.',
  },
  {
    id: 'q2',
    domainId: 'pm-fundamentals',
    domainLabel: 'PM Fundamentals',
    question: 'What is the primary purpose of a PRD (Product Requirements Document)?',
    options: [
      'To dictate the exact database schema and code syntax',
      'To align stakeholders on the problem, user value, goals, scope, and success metrics',
      'To serve as a marketing brochure for customers',
      'To replace QA test cases completely',
    ],
    correctIndex: 1,
    explanation: 'A crisp PRD focuses on the "Why" and "What" so engineering and design can collaborate effectively on the "How".',
  },
  {
    id: 'q3',
    domainId: 'pm-strategy',
    domainLabel: 'Product Strategy & Metrics',
    question: 'What makes a strong North Star Metric (NSM)?',
    options: [
      'It only measures total registered accounts',
      'It captures core customer value delivered and predicts long-term business growth',
      'It changes every sprint based on engineering velocity',
      'It is solely based on internal server uptime',
    ],
    correctIndex: 1,
    explanation: 'An effective NSM connects customer value with sustainable business outcomes (e.g., Airbnb’s "Nights Booked").',
  },
  {
    id: 'q4',
    domainId: 'pm-strategy',
    domainLabel: 'Product Strategy & Metrics',
    question: 'When running an A/B test, why do PMs define "Guardrail Metrics"?',
    options: [
      'To speed up deployment time',
      'To ensure optimizing the primary metric doesn’t accidentally harm latency, refunds, or churn',
      'To increase sample size automatically',
      'To replace the hypothesis statement',
    ],
    correctIndex: 1,
    explanation: 'Guardrail metrics act as safety nets so a conversion win doesn’t silently spike support tickets or cancellations.',
  },
  {
    id: 'q5',
    domainId: 'sql-analytics',
    domainLabel: 'SQL for PMs',
    question: 'What is the key difference between WHERE and HAVING in SQL?',
    options: [
      'WHERE filters rows before aggregation; HAVING filters grouped results after GROUP BY',
      'HAVING is faster than WHERE for string matching',
      'WHERE can only be used with JOINs',
      'There is no difference; they are aliases',
    ],
    correctIndex: 0,
    explanation: 'WHERE filters individual rows prior to grouping. HAVING filters aggregated groups produced by GROUP BY.',
  },
  {
    id: 'q6',
    domainId: 'sql-analytics',
    domainLabel: 'SQL for PMs',
    question: 'Which JOIN returns all rows from the left table and matched rows from the right table (with NULLs where no match exists)?',
    options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'NATURAL JOIN'],
    correctIndex: 1,
    explanation: 'LEFT JOIN preserves every record from the left table—ideal for finding signed-up users who have NOT placed an order.',
  },
  {
    id: 'q7',
    domainId: 'sql-analytics',
    domainLabel: 'SQL for PMs',
    question: 'Which SQL Window Function lets you compare a user’s current order date with their previous order date?',
    options: ['ROW_NUMBER()', 'LAG()', 'SUM()', 'COUNT(DISTINCT)'],
    correctIndex: 1,
    explanation: 'LAG(order_date) OVER (PARTITION BY user_id ORDER BY order_date) retrieves the previous row’s value within each user partition.',
  },
  {
    id: 'q8',
    domainId: 'sql-analytics',
    domainLabel: 'SQL for PMs',
    question: 'Why are CTEs (WITH clauses) widely preferred over deeply nested subqueries in product analytics?',
    options: [
      'They automatically create database indexes',
      'They improve readability, make multi-step logic modular, and are easier to debug',
      'They allow bypassing SELECT permissions',
      'They only work on Oracle databases',
    ],
    correctIndex: 1,
    explanation: 'CTEs break complex funnel or retention queries into named, readable steps that teammates can easily audit.',
  },
  {
    id: 'q9',
    domainId: 'tech-ai',
    domainLabel: 'Tech & AI for PMs',
    question: 'In an LLM-powered product, what does RAG (Retrieval-Augmented Generation) help solve?',
    options: [
      'Reducing model hallucinations by grounding answers in up-to-date external documents/data',
      'Eliminating the need for APIs completely',
      'Encrypting user passwords automatically',
      'Replacing all SQL databases with spreadsheets',
    ],
    correctIndex: 0,
    explanation: 'RAG retrieves relevant factual context from a knowledge base at query time so the LLM generates grounded, accurate responses.',
  },
  {
    id: 'q10',
    domainId: 'interview-prd',
    domainLabel: 'Interview Prep',
    question: 'When answering a "Metrics dropped 15% yesterday" RCA interview question, what should be your FIRST step?',
    options: [
      'Immediately blame the latest frontend release',
      'Clarify the metric definition, timeframe, and rule out logging/data pipeline bugs',
      'Propose a complete redesign of the homepage',
      'Ask the interviewer for the answer',
    ],
    correctIndex: 1,
    explanation: 'Always validate data integrity and clarify scope first—many real-world metric drops are caused by broken tracking events.',
  },
];

function loadInitialState() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Could not read localStorage:', e);
  }
  return {
    roadmap: INITIAL_ROADMAP,
    weeklyLogs: INITIAL_WEEKLY_LOGS,
    activities: INITIAL_ACTIVITIES,
    quizScores: {
      'pm-fundamentals': [80],
      'sql-analytics': [75],
    },
    lastQuizDate: new Date(Date.now() - 86400000 * 3).toISOString(),
    streakDays: 6,
    dailyStudyHours: 1.5,
    quizReminderEnabled: true,
  };
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | roadmap | quiz | history
  const [resourceFilter, setResourceFilter] = useState('all'); // all | remaining | completed
  const [expandedDomains, setExpandedDomains] = useState({
    'pm-fundamentals': true,
    'pm-strategy': true,
    'sql-analytics': true,
    'tech-ai': true,
    'interview-prd': true,
  });
  const [toast, setToast] = useState(null);

  // Custom Resource Modal State
  const [addResModal, setAddResModal] = useState({ open: false, domainId: '', topicId: '', topicTitle: '' });
  const [newResource, setNewResource] = useState({ title: '', url: '' });

  // Quick Study Log Modal State
  const [showQuickLog, setShowQuickLog] = useState(false);
  const [quickLog, setQuickLog] = useState({
    domainId: 'pm-fundamentals',
    title: '',
    hours: '1.5',
  });

  // Quiz Engine State
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizTopicFilter, setQuizTopicFilter] = useState('all');

  // Auto-save to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to persist state:', e);
    }
  }, [state]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // ==========================================
  // ANALYTICS & REMAINING EFFORT CALCULATIONS
  // ==========================================
  const analytics = useMemo(() => {
    let totalTopics = 0;
    let completedTopics = 0;
    let totalResources = 0;
    let completedResources = 0;
    let totalHours = 0;
    let completedHours = 0;

    let firstRemainingResource = null;

    const domainBreakdown = state.roadmap.map((domain) => {
      let dResTotal = 0;
      let dResDone = 0;
      let dHoursTotal = 0;
      let dHoursDone = 0;

      domain.topics.forEach((topic) => {
        totalTopics += 1;
        if (topic.completed) completedTopics += 1;

        const tResTotal = topic.resources.length;
        const tResDone = topic.resources.filter((r) => r.completed).length;

        dResTotal += tResTotal;
        dResDone += tResDone;
        totalResources += tResTotal;
        completedResources += tResDone;

        dHoursTotal += topic.hours;
        // Credit hours proportionally to completed resources, or full if topic checked
        const topicHourCredit = topic.completed
          ? topic.hours
          : tResTotal > 0
          ? (tResDone / tResTotal) * topic.hours
          : 0;
        dHoursDone += topicHourCredit;

        if (!firstRemainingResource) {
          const nextRes = topic.resources.find((r) => !r.completed);
          if (nextRes) {
            firstRemainingResource = {
              resource: nextRes,
              topicTitle: topic.title,
              domainTitle: domain.title,
            };
          }
        }
      });

      totalHours += dHoursTotal;
      completedHours += dHoursDone;

      const scores = state.quizScores[domain.id] || [];
      const avgQuiz = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

      return {
        id: domain.id,
        name: domain.title,
        completionPct: dResTotal > 0 ? Math.round((dResDone / dResTotal) * 100) : 0,
        resourcesDone: dResDone,
        resourcesTotal: dResTotal,
        hoursDone: Number(dHoursDone.toFixed(1)),
        hoursRemaining: Number(Math.max(0, dHoursTotal - dHoursDone).toFixed(1)),
        avgQuiz,
        color: domain.color,
        nextTopic: domain.topics.find((t) => !t.completed) || null,
      };
    });

    const overallPct = totalResources > 0 ? Math.round((completedResources / totalResources) * 100) : 0;
    const remainingHours = Math.max(0, Number((totalHours - completedHours).toFixed(1)));
    const dailyHrs = Math.max(0.5, Number(state.dailyStudyHours) || 1.5);
    const estDaysRemaining = remainingHours > 0 ? Math.ceil(remainingHours / dailyHrs) : 0;

    const projectedDateObj = new Date(Date.now() + estDaysRemaining * 86400000);
    const projectedDateStr =
      estDaysRemaining === 0
        ? 'Goal Reached!'
        : projectedDateObj.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          });

    const allScores = Object.values(state.quizScores).flat();
    const avgQuizScore =
      allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;

    const scoredDomains = domainBreakdown.filter((d) => d.avgQuiz !== null);
    const weakestByQuiz =
      scoredDomains.length > 0 ? [...scoredDomains].sort((a, b) => a.avgQuiz - b.avgQuiz)[0] : null;

    const priorityDomain =
      weakestByQuiz && weakestByQuiz.avgQuiz < 75 && weakestByQuiz.nextTopic
        ? weakestByQuiz
        : [...domainBreakdown]
            .filter((d) => d.nextTopic)
            .sort((a, b) => a.completionPct - b.completionPct)[0] || null;

    const daysSinceLastQuiz = state.lastQuizDate
      ? Math.floor((Date.now() - new Date(state.lastQuizDate).getTime()) / 86400000)
      : 99;
    const quizDue = state.quizReminderEnabled && daysSinceLastQuiz >= 2;

    return {
      totalTopics,
      completedTopics,
      totalResources,
      completedResources,
      remainingResources: totalResources - completedResources,
      totalHours: Number(totalHours.toFixed(1)),
      completedHours: Number(completedHours.toFixed(1)),
      remainingHours,
      overallPct,
      estDaysRemaining,
      projectedDateStr,
      avgQuizScore,
      totalQuizzesTaken: allScores.length,
      domainBreakdown,
      weakestByQuiz,
      priorityDomain,
      firstRemainingResource,
      daysSinceLastQuiz,
      quizDue,
    };
  }, [state]);

  // ==========================================
  // HANDLERS: RESOURCE & TOPIC TRACKING
  // ==========================================
  const toggleResource = (domainId, topicId, resourceId) => {
    setState((prev) => {
      let toggledRes = null;
      let domainTitle = '';
      let autoCompletedTopicTitle = null;
      let hourCredit = 0;

      const updatedRoadmap = prev.roadmap.map((domain) => {
        if (domain.id !== domainId) return domain;
        domainTitle = domain.title;
        return {
          ...domain,
          topics: domain.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            const updatedResources = topic.resources.map((res) => {
              if (res.id !== resourceId) return res;
              toggledRes = { ...res, completed: !res.completed, visited: true };
              return toggledRes;
            });

            const allDone = updatedResources.length > 0 && updatedResources.every((r) => r.completed);
            if (allDone && !topic.completed) {
              autoCompletedTopicTitle = topic.title;
            }
            hourCredit = Number((topic.hours / Math.max(1, updatedResources.length)).toFixed(1));

            return {
              ...topic,
              resources: updatedResources,
              completed: allDone ? true : topic.completed && toggledRes?.completed ? true : allDone,
            };
          }),
        };
      });

      const newActivities = [...prev.activities];
      const newWeeklyLogs = [...prev.weeklyLogs];

      if (toggledRes && toggledRes.completed) {
        newActivities.unshift({
          id: `act-${Date.now()}`,
          type: 'resource',
          title: `Completed Resource: ${toggledRes.title}`,
          domain: domainTitle,
          hours: hourCredit,
          timestamp: new Date().toISOString(),
        });
        if (autoCompletedTopicTitle) {
          newActivities.unshift({
            id: `act-${Date.now() + 1}`,
            type: 'topic',
            title: `Auto-Completed Topic: ${autoCompletedTopicTitle}`,
            domain: domainTitle,
            hours: 0,
            timestamp: new Date().toISOString(),
          });
        }
        if (newWeeklyLogs.length > 0) {
          const lastIdx = newWeeklyLogs.length - 1;
          newWeeklyLogs[lastIdx] = {
            ...newWeeklyLogs[lastIdx],
            hours: Number((newWeeklyLogs[lastIdx].hours + hourCredit).toFixed(1)),
          };
        }
        showToast(
          autoCompletedTopicTitle
            ? `Topic completed! (+${hourCredit}h logged)`
            : `Resource checked off (+${hourCredit}h logged)`
        );
      } else {
        showToast('Resource marked as remaining');
      }

      return {
        ...prev,
        roadmap: updatedRoadmap,
        activities: newActivities,
        weeklyLogs: newWeeklyLogs,
      };
    });
  };

  const markResourceVisited = (domainId, topicId, resourceId) => {
    setState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((d) =>
        d.id !== domainId
          ? d
          : {
              ...d,
              topics: d.topics.map((t) =>
                t.id !== topicId
                  ? t
                  : {
                      ...t,
                      resources: t.resources.map((r) =>
                        r.id === resourceId ? { ...r, visited: true } : r
                      ),
                    }
              ),
            }
      ),
    }));
  };

  const toggleTopic = (domainId, topicId) => {
    setState((prev) => {
      let toggledTopic = null;
      let domainTitle = '';

      const updatedRoadmap = prev.roadmap.map((domain) => {
        if (domain.id !== domainId) return domain;
        domainTitle = domain.title;
        return {
          ...domain,
          topics: domain.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            const nextCompleted = !topic.completed;
            toggledTopic = {
              ...topic,
              completed: nextCompleted,
              resources: topic.resources.map((r) => ({
                ...r,
                completed: nextCompleted,
                visited: nextCompleted ? true : r.visited,
              })),
            };
            return toggledTopic;
          }),
        };
      });

      const newActivities = [...prev.activities];
      const newWeeklyLogs = [...prev.weeklyLogs];

      if (toggledTopic && toggledTopic.completed) {
        newActivities.unshift({
          id: `act-${Date.now()}`,
          type: 'topic',
          title: `Completed Topic: ${toggledTopic.title}`,
          domain: domainTitle,
          hours: toggledTopic.hours,
          timestamp: new Date().toISOString(),
        });
        if (newWeeklyLogs.length > 0) {
          const lastIdx = newWeeklyLogs.length - 1;
          newWeeklyLogs[lastIdx] = {
            ...newWeeklyLogs[lastIdx],
            hours: Number((newWeeklyLogs[lastIdx].hours + toggledTopic.hours).toFixed(1)),
          };
        }
        showToast(`Topic & all resources completed (+${toggledTopic.hours}h)`);
      } else {
        showToast('Topic marked as remaining');
      }

      return {
        ...prev,
        roadmap: updatedRoadmap,
        activities: newActivities,
        weeklyLogs: newWeeklyLogs,
      };
    });
  };

  const handleAddCustomResource = (e) => {
    e.preventDefault();
    if (!newResource.title.trim() || !newResource.url.trim()) return;
    let formattedUrl = newResource.url.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = `https://${formattedUrl}`;
    }

    setState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((d) =>
        d.id !== addResModal.domainId
          ? d
          : {
              ...d,
              topics: d.topics.map((t) =>
                t.id !== addResModal.topicId
                  ? t
                  : {
                      ...t,
                      completed: false,
                      resources: [
                        ...t.resources,
                        {
                          id: `r-custom-${Date.now()}`,
                          title: newResource.title.trim(),
                          url: formattedUrl,
                          completed: false,
                          visited: false,
                        },
                      ],
                    }
              ),
            }
      ),
    }));

    setNewResource({ title: '', url: '' });
    setAddResModal({ open: false, domainId: '', topicId: '', topicTitle: '' });
    showToast('Custom free resource added');
  };

  const handleQuickLogSubmit = (e) => {
    e.preventDefault();
    if (!quickLog.title.trim()) return;
    const hrs = Math.max(0.25, parseFloat(quickLog.hours) || 1);
    const domainObj = state.roadmap.find((d) => d.id === quickLog.domainId);

    setState((prev) => {
      const updatedWeekly = [...prev.weeklyLogs];
      if (updatedWeekly.length > 0) {
        const lastIdx = updatedWeekly.length - 1;
        updatedWeekly[lastIdx] = {
          ...updatedWeekly[lastIdx],
          hours: Number((updatedWeekly[lastIdx].hours + hrs).toFixed(1)),
        };
      }
      return {
        ...prev,
        weeklyLogs: updatedWeekly,
        activities: [
          {
            id: `act-${Date.now()}`,
            type: 'study',
            title: `Study Session: ${quickLog.title.trim()}`,
            domain: domainObj ? domainObj.title : 'General',
            hours: hrs,
            timestamp: new Date().toISOString(),
          },
          ...prev.activities,
        ],
      };
    });

    setQuickLog({ domainId: 'pm-fundamentals', title: '', hours: '1.5' });
    setShowQuickLog(false);
    showToast(`Logged ${hrs}h study session`);
  };

  // ==========================================
  // HANDLERS: QUIZ ENGINE
  // ==========================================
  const startQuiz = (topic = 'all') => {
    setQuizTopicFilter(topic);
    let pool = topic === 'all' ? [...QUIZ_BANK] : QUIZ_BANK.filter((q) => q.domainId === topic);
    pool = pool.sort(() => Math.random() - 0.5).slice(0, topic === 'all' ? 5 : pool.length);

    setQuizQuestions(pool);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setQuizAnswers([]);
    setQuizFinished(false);
    setQuizActive(true);
    setActiveTab('quiz');
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const q = quizQuestions[currentQIndex];
    const isCorrect = idx === q.correctIndex;
    setQuizAnswers((prev) => [...prev, { question: q, selected: idx, isCorrect }]);
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < quizQuestions.length) {
      setCurrentQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      const correctCount = quizAnswers.filter((a) => a.isCorrect).length;
      const totalQ = quizQuestions.length;
      const pct = Math.round((correctCount / totalQ) * 100);

      setState((prev) => {
        const updatedScores = { ...prev.quizScores };
        const grouped = {};
        quizAnswers.forEach((ans) => {
          const dId = ans.question.domainId;
          if (!grouped[dId]) grouped[dId] = { correct: 0, total: 0 };
          grouped[dId].total += 1;
          if (ans.isCorrect) grouped[dId].correct += 1;
        });

        Object.entries(grouped).forEach(([dId, res]) => {
          const dScore = Math.round((res.correct / res.total) * 100);
          updatedScores[dId] = [...(updatedScores[dId] || []), dScore];
        });

        const topicLabel =
          quizTopicFilter === 'all'
            ? 'Mixed Quick Quiz'
            : QUIZ_BANK.find((q) => q.domainId === quizTopicFilter)?.domainLabel || 'Topic Quiz';

        return {
          ...prev,
          quizScores: updatedScores,
          lastQuizDate: new Date().toISOString(),
          activities: [
            {
              id: `act-${Date.now()}`,
              type: 'quiz',
              title: `Completed ${topicLabel} (${correctCount}/${totalQ})`,
              domain: topicLabel,
              score: pct,
              timestamp: new Date().toISOString(),
            },
            ...prev.activities,
          ],
        };
      });

      setQuizFinished(true);
      showToast(`Quiz saved! Score: ${pct}%`);
    }
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pm-sql-transition-tracker-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Learning data exported as JSON');
  };

  const handleResetData = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState({
      roadmap: INITIAL_ROADMAP,
      weeklyLogs: INITIAL_WEEKLY_LOGS,
      activities: INITIAL_ACTIVITIES,
      quizScores: { 'pm-fundamentals': [80], 'sql-analytics': [75] },
      lastQuizDate: new Date(Date.now() - 86400000 * 3).toISOString(),
      streakDays: 6,
      dailyStudyHours: 1.5,
      quizReminderEnabled: true,
    });
    showToast('Tracker reset to default 45-resource roadmap');
  };

  const workloadPieData = [
    { name: 'Completed', value: analytics.completedHours, color: '#10b981' },
    { name: 'Remaining', value: analytics.remainingHours, color: '#334155' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-slate-900 border border-indigo-500/40 text-slate-100 px-4 py-3 rounded-xl shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-none">
                PM & SQL Transition Tracker
              </h1>
              <p className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                15 Topics • {analytics.completedResources}/{analytics.totalResources} Free Resources Tracked
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowQuickLog(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition"
            >
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              Log Study
            </button>
            <button
              onClick={() => startQuiz('all')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-lg shadow-indigo-600/20"
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              Quick Quiz
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto">
          <nav className="flex items-center gap-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              {
                id: 'roadmap',
                label: `Roadmap & Resources (${analytics.completedResources}/${analytics.totalResources})`,
                icon: Map,
              },
              { id: 'quiz', label: 'Quiz Center', icon: BrainCircuit },
              { id: 'history', label: 'Activity History', icon: History },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    active
                      ? 'border-indigo-500 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-indigo-400' : ''}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 pb-1">
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1 hover:text-slate-200 transition px-2 py-1 rounded"
              title="Export learning data as JSON"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button
              onClick={handleResetData}
              className="flex items-center gap-1 hover:text-rose-400 transition px-2 py-1 rounded"
              title="Reset to default roadmap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Quiz Due Reminder Banner */}
        {analytics.quizDue && activeTab !== 'quiz' && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-slate-900 border border-amber-500/30">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 mt-0.5">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-amber-200">Periodic Review Quiz Due</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  It’s been {analytics.daysSinceLastQuiz} days since your last quiz. Take a 5-question check to lock in retention.
                </p>
              </div>
            </div>
            <button
              onClick={() => startQuiz(analytics.weakestByQuiz?.id || 'all')}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition shrink-0"
            >
              Start Pop-Quiz
            </button>
          </div>
        )}

        {/* ==========================================
            TAB 1: DASHBOARD & REMAINING ANALYTICS
           ========================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Top 4 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Overall Progress</span>
                  <Target className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">{analytics.overallPct}%</span>
                  <span className="text-xs text-slate-400">
                    {analytics.completedTopics}/{analytics.totalTopics} topics
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${analytics.overallPct}%` }}
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Resources Completed</span>
                  <Link2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">
                    {analytics.completedResources}
                  </span>
                  <span className="text-sm text-slate-400">/ {analytics.totalResources}</span>
                </div>
                <button
                  onClick={() => {
                    setResourceFilter('remaining');
                    setActiveTab('roadmap');
                  }}
                  className="text-xs text-emerald-400 hover:underline"
                >
                  {analytics.remainingResources} free resources remaining →
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Hours Left & Target Date</span>
                  <Calendar className="w-4 h-4 text-amber-400" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">{analytics.remainingHours}h</span>
                  <span className="text-xs text-slate-400">({analytics.estDaysRemaining}d)</span>
                </div>
                <p className="text-xs text-amber-300 font-medium">
                  Est. Finish: {analytics.projectedDateStr}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Quiz Average Score</span>
                  <Award className="w-4 h-4 text-sky-400" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">{analytics.avgQuizScore}%</span>
                  <span className="text-xs text-slate-400">
                    {analytics.totalQuizzesTaken} quizzes
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {state.streakDays}-day active learning streak
                </p>
              </div>
            </div>

            {/* Domain Progress Bar + Smart Remaining Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div>
                  <h2 className="text-base font-semibold text-white">Domain Progress Breakdown</h2>
                  <p className="text-xs text-slate-400">
                    Completion % across all 5 transition domains based on tracked resources
                  </p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analytics.domainBreakdown}
                      layout="vertical"
                      margin={{ top: 5, right: 24, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                      <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={12} unit="%" />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={135}
                        stroke="#cbd5e1"
                        fontSize={12}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '0.75rem',
                          color: '#f1f5f9',
                        }}
                        formatter={(val) => [`${val}%`, 'Completed']}
                      />
                      <Bar dataKey="completionPct" radius={[0, 6, 6, 0]} barSize={22}>
                        {analytics.domainBreakdown.map((entry) => (
                          <Cell key={entry.id} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Smart Remaining Analysis + Donut */}
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Remaining Analysis
                  </div>
                  <h2 className="text-base font-semibold text-white mt-1">Workload Split</h2>
                </div>

                <div className="h-40 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={workloadPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={68}
                        paddingAngle={3}
                        dataKey="value"
                        stroke="none"
                      >
                        {workloadPieData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '0.75rem',
                          color: '#f1f5f9',
                        }}
                        formatter={(v) => [`${v} hrs`]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-white">{analytics.remainingHours}h</span>
                    <span className="text-[11px] text-slate-400">left</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800">
                  {analytics.firstRemainingResource ? (
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <p className="text-[11px] text-indigo-400 font-semibold uppercase">
                        Next Priority Resource
                      </p>
                      <a
                        href={analytics.firstRemainingResource.resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white hover:text-indigo-300 flex items-center gap-1.5"
                      >
                        <span className="truncate">
                          {analytics.firstRemainingResource.resource.title}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
                      </a>
                      <p className="text-[11px] text-slate-400">
                        {analytics.firstRemainingResource.topicTitle}
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                      All 45 free resources completed!
                    </div>
                  )}

                  {analytics.weakestByQuiz && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                        Lowest Quiz Domain:
                      </span>
                      <button
                        onClick={() => startQuiz(analytics.weakestByQuiz.id)}
                        className="font-medium text-amber-300 hover:underline"
                      >
                        {analytics.weakestByQuiz.name} ({analytics.weakestByQuiz.avgQuiz}%)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Weekly Velocity + Adjustable Daily Study Hours */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">Weekly Study Velocity</h2>
                  <p className="text-xs text-slate-400">
                    Adjust your daily study hours to recalculate your projected completion date
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span>Daily study pace:</span>
                  <select
                    value={state.dailyStudyHours}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, dailyStudyHours: Number(e.target.value) }))
                    }
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value={0.5}>0.5 hrs / day</option>
                    <option value={1}>1.0 hr / day</option>
                    <option value={1.5}>1.5 hrs / day</option>
                    <option value={2}>2.0 hrs / day</option>
                    <option value={3}>3.0 hrs / day</option>
                  </select>
                </div>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={state.weeklyLogs} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="week" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} unit="h" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#f1f5f9',
                      }}
                      formatter={(val) => [`${val} hours`, 'Logged']}
                    />
                    <Area
                      type="monotone"
                      dataKey="hours"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#velocityGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: ROADMAP & TOP 3 FREE RESOURCES
           ========================================== */}
        {activeTab === 'roadmap' && (
          <div className="space-y-5">
            {/* Resource Hub Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  Learning Roadmap & Free Resource Hub
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {analytics.completedResources} / {analytics.totalResources} Done
                  </span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Every topic includes 3 curated free-to-access resources. Check them off as you go to auto-log progress.
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start md:self-auto">
                <Filter className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" />
                {[
                  { id: 'all', label: 'All Resources' },
                  { id: 'remaining', label: `Remaining (${analytics.remainingResources})` },
                  { id: 'completed', label: `Completed (${analytics.completedResources})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setResourceFilter(f.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                      resourceFilter === f.id
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Domains & Topics */}
            <div className="space-y-5">
              {state.roadmap.map((domain) => {
                const isExpanded = !!expandedDomains[domain.id];
                const dResTotal = domain.topics.reduce((a, t) => a + t.resources.length, 0);
                const dResDone = domain.topics.reduce(
                  (a, t) => a + t.resources.filter((r) => r.completed).length,
                  0
                );
                const dPct = dResTotal > 0 ? Math.round((dResDone / dResTotal) * 100) : 0;

                return (
                  <div
                    key={domain.id}
                    className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setExpandedDomains((prev) => ({ ...prev, [domain.id]: !prev[domain.id] }))
                      }
                      className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-800/40 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: domain.color }}
                        />
                        <div>
                          <h3 className="text-base font-bold text-white">{domain.title}</h3>
                          <p className="text-xs text-slate-400 mt-0.5">{domain.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="hidden sm:block text-right">
                          <div className="text-xs font-semibold text-white">
                            {dResDone}/{dResTotal} resources ({dPct}%)
                          </div>
                          <div className="w-28 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                            <div
                              className="h-full transition-all duration-300"
                              style={{ width: `${dPct}%`, backgroundColor: domain.color }}
                            />
                          </div>
                        </div>
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-slate-800 divide-y divide-slate-800/70">
                        {domain.topics.map((topic) => {
                          const tResDone = topic.resources.filter((r) => r.completed).length;
                          const tResTotal = topic.resources.length;

                          const visibleResources = topic.resources.filter((r) => {
                            if (resourceFilter === 'remaining') return !r.completed;
                            if (resourceFilter === 'completed') return r.completed;
                            return true;
                          });

                          if (resourceFilter !== 'all' && visibleResources.length === 0) {
                            return null;
                          }

                          return (
                            <div key={topic.id} className="p-5 space-y-4">
                              {/* Topic Header Row */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <button
                                  onClick={() => toggleTopic(domain.id, topic.id)}
                                  className="flex items-center gap-3 text-left group"
                                >
                                  {topic.completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                  ) : (
                                    <Circle className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 shrink-0 transition" />
                                  )}
                                  <div>
                                    <h4
                                      className={`text-sm sm:text-base font-semibold ${
                                        topic.completed
                                          ? 'text-slate-400 line-through'
                                          : 'text-white'
                                      }`}
                                    >
                                      {topic.title}
                                    </h4>
                                  </div>
                                </button>

                                <div className="flex items-center gap-2 pl-8 sm:pl-0">
                                  <span
                                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                                      tResDone === tResTotal
                                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                        : 'bg-slate-800 text-slate-300 border-slate-700'
                                    }`}
                                  >
                                    {tResDone}/{tResTotal} resources done
                                  </span>
                                  <span className="text-xs font-medium px-2 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800">
                                    {topic.hours}h
                                  </span>
                                  <button
                                    onClick={() =>
                                      setAddResModal({
                                        open: true,
                                        domainId: domain.id,
                                        topicId: topic.id,
                                        topicTitle: topic.title,
                                      })
                                    }
                                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition"
                                    title="Add custom free resource to this topic"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Top 3 Free Resource Links List */}
                              <div className="pl-0 sm:pl-8 space-y-2">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                  Top Free Resources
                                </p>
                                <div className="grid grid-cols-1 gap-2">
                                  {visibleResources.map((res) => (
                                    <div
                                      key={res.id}
                                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border transition ${
                                        res.completed
                                          ? 'bg-emerald-950/20 border-emerald-500/25'
                                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                                      }`}
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        <input
                                          type="checkbox"
                                          checked={res.completed}
                                          onChange={() =>
                                            toggleResource(domain.id, topic.id, res.id)
                                          }
                                          className="w-4 h-4 rounded bg-slate-900 border-slate-600 text-emerald-500 focus:ring-emerald-500 cursor-pointer shrink-0"
                                        />
                                        <div className="min-w-0">
                                          <a
                                            href={res.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() =>
                                              markResourceVisited(domain.id, topic.id, res.id)
                                            }
                                            className={`text-sm font-medium hover:text-indigo-300 transition block truncate ${
                                              res.completed
                                                ? 'text-slate-400 line-through'
                                                : 'text-slate-100'
                                            }`}
                                          >
                                            {res.title}
                                          </a>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                                        {res.visited && !res.completed && (
                                          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300">
                                            <Eye className="w-3 h-3" />
                                            Visited
                                          </span>
                                        )}
                                        <a
                                          href={res.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={() =>
                                            markResourceVisited(domain.id, topic.id, res.id)
                                          }
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white transition"
                                        >
                                          Open
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        <div className="p-3 bg-slate-950/40 flex justify-end">
                          <button
                            onClick={() => startQuiz(domain.id)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 px-3 py-1.5 rounded-lg hover:bg-indigo-500/10 transition"
                          >
                            <BrainCircuit className="w-3.5 h-3.5" />
                            Quiz {domain.title}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 3: QUIZ CENTER
           ========================================== */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {!quizActive ? (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-white">Interactive Quiz Engine</h2>
                      <p className="text-sm text-slate-300 mt-1">
                        Test your PM, SQL, AI, and RCA mastery. Scores auto-log and highlight weak domains.
                      </p>
                    </div>
                    <BrainCircuit className="w-10 h-10 text-indigo-400 hidden sm:block" />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => startQuiz('all')}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-600/20"
                    >
                      <Play className="w-4 h-4" />
                      Start Quick Quiz (5 Qs)
                    </button>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer ml-2">
                      <input
                        type="checkbox"
                        checked={state.quizReminderEnabled}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, quizReminderEnabled: e.target.checked }))
                        }
                        className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
                      />
                      Enable periodic pop-quiz reminders
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-300 mb-3">
                    Topic-Specific Mastery Quizzes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {analytics.domainBreakdown.map((d) => (
                      <div
                        key={d.id}
                        className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: d.color }}
                            />
                            <span className="text-xs font-semibold text-slate-300">
                              {d.avgQuiz !== null ? `Mastery: ${d.avgQuiz}%` : 'Not attempted'}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-white mt-2">{d.name}</h4>
                        </div>
                        <button
                          onClick={() => startQuiz(d.id)}
                          className="w-full py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 transition"
                        >
                          Practice {d.name}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : !quizFinished ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-indigo-400">
                    Question {currentQIndex + 1} of {quizQuestions.length}
                  </span>
                  <span>{quizQuestions[currentQIndex]?.domainLabel}</span>
                </div>

                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${((currentQIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                <h3 className="text-lg font-semibold text-white leading-snug">
                  {quizQuestions[currentQIndex]?.question}
                </h3>

                <div className="space-y-3">
                  {quizQuestions[currentQIndex]?.options.map((opt, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isCorrect = idx === quizQuestions[currentQIndex].correctIndex;
                    const isPicked = idx === selectedOption;

                    let style = 'bg-slate-950 border-slate-800 hover:border-indigo-500/60 text-slate-200';
                    if (isAnswered) {
                      if (isCorrect) style = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                      else if (isPicked) style = 'bg-rose-500/15 border-rose-500 text-rose-200';
                      else style = 'bg-slate-950/60 border-slate-800/60 text-slate-500';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswered}
                        className={`w-full p-4 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-3 transition ${style}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {isAnswered && isPicked && !isCorrect && <X className="w-4 h-4 text-rose-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        selectedOption === quizQuestions[currentQIndex].correctIndex
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {selectedOption === quizQuestions[currentQIndex].correctIndex
                        ? 'Correct!'
                        : 'Not quite'}
                    </p>
                    <p className="text-sm text-slate-300">
                      {quizQuestions[currentQIndex].explanation}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setQuizActive(false)}
                    className="text-xs text-slate-400 hover:text-slate-200"
                  >
                    Exit Quiz
                  </button>
                  <button
                    onClick={handleNextQuestion}
                    disabled={selectedOption === null}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition"
                  >
                    {currentQIndex + 1 === quizQuestions.length ? 'Finish & Save Score' : 'Next Question'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Quiz Complete!</h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Your score has been automatically recorded to your mastery profile & activity log.
                  </p>
                </div>
                <div className="text-4xl font-extrabold text-indigo-400">
                  {Math.round(
                    (quizAnswers.filter((a) => a.isCorrect).length / quizQuestions.length) * 100
                  )}
                  %
                </div>
                <p className="text-sm text-slate-300">
                  You answered {quizAnswers.filter((a) => a.isCorrect).length} out of{' '}
                  {quizQuestions.length} correctly.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setQuizActive(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition"
                  >
                    Back to Quiz Center
                  </button>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
                  >
                    View Updated Analytics
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            TAB 4: ACTIVITY HISTORY
           ========================================== */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Automatic Activity History</h2>
                <p className="text-xs text-slate-400">
                  Logs completed resource links, completed topics, manual study sessions, and quizzes.
                </p>
              </div>
              <button
                onClick={() => setShowQuickLog(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Log Session
              </button>
            </div>

            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 divide-y divide-slate-800/70">
              {state.activities.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  No activity logged yet. Check off a free resource or take a quiz to see your timeline!
                </div>
              ) : (
                state.activities.map((act) => (
                  <div key={act.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl ${
                          act.type === 'quiz'
                            ? 'bg-indigo-500/15 text-indigo-400'
                            : act.type === 'resource'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : act.type === 'topic'
                            ? 'bg-amber-500/15 text-amber-400'
                            : 'bg-sky-500/15 text-sky-400'
                        }`}
                      >
                        {act.type === 'quiz' ? (
                          <BrainCircuit className="w-4 h-4" />
                        ) : act.type === 'resource' ? (
                          <Link2 className="w-4 h-4" />
                        ) : act.type === 'topic' ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <BookOpen className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{act.title}</p>
                        <p className="text-xs text-slate-400">
                          {act.domain} • {new Date(act.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {act.type === 'quiz' ? (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300">
                          {act.score}%
                        </span>
                      ) : act.hours > 0 ? (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                          +{act.hours}h
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal: Add Custom Free Resource */}
      {addResModal.open && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Add Custom Resource Link</h3>
                <p className="text-xs text-slate-400 mt-0.5">{addResModal.topicTitle}</p>
              </div>
              <button
                onClick={() =>
                  setAddResModal({ open: false, domainId: '', topicId: '', topicTitle: '' })
                }
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddCustomResource} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Resource Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lenny's Newsletter Free Guide"
                  value={newResource.title}
                  onChange={(e) => setNewResource((p) => ({ ...p, title: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={newResource.url}
                  onChange={(e) => setNewResource((p) => ({ ...p, url: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setAddResModal({ open: false, domainId: '', topicId: '', topicTitle: '' })
                  }
                  className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Add Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Quick Study Log */}
      {showQuickLog && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Log Study Session</h3>
              <button
                onClick={() => setShowQuickLog(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleQuickLogSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Domain</label>
                <select
                  value={quickLog.domainId}
                  onChange={(e) => setQuickLog((p) => ({ ...p, domainId: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
                >
                  {state.roadmap.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  What did you study?
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Solved 4 DataLemur SQL Window Function problems"
                  value={quickLog.title}
                  onChange={(e) => setQuickLog((p) => ({ ...p, title: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Hours Spent</label>
                <input
                  type="number"
                  step="0.25"
                  min="0.25"
                  required
                  value={quickLog.hours}
                  onChange={(e) => setQuickLog((p) => ({ ...p, hours: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowQuickLog(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Log Hours
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
