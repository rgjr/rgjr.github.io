export type TopicKey =
  | 'integrations'
  | 'backend'
  | 'frontend'
  | 'industry'
  | 'leadership'
  | 'legacy';

export interface Evidence {
  where: string;
  what: string;
}

export interface Topic {
  key: TopicKey;
  name: string;
  answer: string;
  evidence: Evidence[];
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  codeUrl: string;
  demoUrl?: string;
  published: boolean;
}

export const topics: Topic[] = [
  {
    key: 'integrations',
    name: 'Integrations',
    answer: 'It’s most of what I do.',
    evidence: [
      {
        where: 'WeStack',
        what: 'Integrating payment vendors, including Stripe, Moonpay, and Plaid'
      },
      {
        where: 'OneRail',
        what: 'Oversaw integration services for last-mile delivery and carriers'
      },
      {
        where: 'Improving',
        what: 'Designed real-time order sync between merchant platforms, using webhooks and AWS Lambda'
      }
    ]
  },
  {
    key: 'backend',
    name: 'Backend',
    answer: 'I’ve built backends for 9+ years.',
    evidence: [
      {
        where: 'WeStack',
        what: 'Founding backend engineer, working in Node.js, TypeScript, and PostgreSQL'
      },
      {
        where: 'UpKeep',
        what: 'Replaced REST endpoints with GraphQL, and helped run the AWS environments'
      },
      {
        where: 'Optima Tax Relief',
        what: 'Built public API endpoints and the AWS infrastructure behind them'
      },
      {
        where: 'Hart',
        what: 'Designed and built a pipeline that processed product usage data'
      }
    ]
  },
  {
    key: 'frontend',
    name: 'Frontend',
    answer: 'I build the screens too.',
    evidence: [
      {
        where: 'codeSpark',
        what: 'Built internal and customer tools with React, Node.js, and GraphQL'
      },
      {
        where: 'Verys',
        what: 'Rebuilt the Tespa Compete front end'
      },
      {
        where: 'This page',
        what: 'React and TypeScript, with the source on GitHub'
      }
    ]
  },
  {
    key: 'industry',
    name: 'Industry experience',
    answer: 'I’ve worked in fintech, logistics, and healthcare.',
    evidence: [
      {
        where: 'Fintech',
        what: 'WeStack: building the backend, with Stripe, Moonpay, and Plaid'
      },
      {
        where: 'Logistics',
        what: 'OneRail: led work on last-mile delivery, supply chain, and carrier integrations'
      },
      {
        where: 'Healthcare',
        what: 'Hart: maintained HIPAA-covered patient records and live vitals from Bluetooth heart and blood pressure monitors in a custom CRM'
      },
      {
        where: 'E-commerce',
        what: 'Improving: synced customer orders between merchant platforms in real time'
      }
    ]
  },
  {
    key: 'leadership',
    name: 'Team leadership',
    answer: 'I’ve led two engineering teams.',
    evidence: [
      {
        where: 'OneRail',
        what: 'Led two different cross-functional teams, each with six to eight developers'
      },
      {
        where: 'Day to day',
        what: 'One-on-ones, mentoring, code reviews, planning, and pair programming'
      },
      {
        where: 'codeSpark',
        what: 'Led the rebuild of legacy servers in Node.js'
      }
    ]
  },
  {
    key: 'legacy',
    name: 'Legacy systems',
    answer: 'I replace old systems, and keep them running until then.',
    evidence: [
      {
        where: 'UpKeep',
        what: 'Replaced legacy REST endpoints with GraphQL'
      },
      {
        where: 'codeSpark',
        what: 'Led the rebuild of legacy servers in Node.js'
      },
      {
        where: 'Verys',
        what: 'Overhauled the Blizzard Tespa Compete esports site, front end and back end'
      },
      {
        where: 'Hart',
        what: 'Solely responsible for maintaining and improving a legacy health records system'
      }
    ]
  }
];

export const intro =
  'I’m a full-stack engineer with 9+ years in fintech, logistics, healthcare, and SaaS.';

export const links = {
  resume: '/raul-gutierrez-resume.pdf',
  github: 'https://github.com/rgjr',
  linkedin: 'https://www.linkedin.com/in/rgutierrez',
  email: 'rdgutierrez@gmail.com'
};

export const projects: Project[] = [
  {
    slug: 'control-tower',
    name: 'Control Tower',
    summary:
      'A live dashboard that turns updates from three unreliable carriers into one picture, and flags deliveries going wrong. Start a storm and watch it cope.',
    codeUrl: 'https://github.com/rgjr/control-tower',
    demoUrl: 'https://rgjr.github.io/control-tower/',
    published: false
  },
  {
    slug: 'payment-split',
    name: 'Payment Split',
    summary:
      'Where does the $100 go? See how a marketplace divides one payment, and what a refund really costs.',
    codeUrl: 'https://github.com/rgjr/payment-split',
    demoUrl: 'https://rgjr.github.io/payment-split/',
    published: false
  },
  {
    slug: 'multi-docker',
    name: 'Multi-Docker',
    summary:
      'Six containers working as one app, with a router, a queue, a worker, and automated image builds.',
    codeUrl: 'https://github.com/rgjr/multi-docker',
    published: true
  }
];
