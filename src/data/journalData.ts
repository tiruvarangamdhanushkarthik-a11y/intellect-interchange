export type JournalEntryType = 'article' | 'announcement';

export interface JournalEntry {
  id: string;
  title: string;
  slug: string;
  type: JournalEntryType;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  author: {
    name: string;
    role: string;
  };
}

export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'dispatch-01',
    title: 'From Syllabus to First-Principles: Building Sovereign Software',
    slug: 'from-syllabus-to-first-principles',
    type: 'article',
    summary:
      'Standardized curricula prioritize passive memorization over active code execution. Here is how 2ND COLLEGE re-engineers student learning around autonomous software creation.',
    content: `Standardized examinations have long functioned as an artificial bottleneck on human intellect. When students are conditioned to optimize for static answer keys, the innate drive to build, experiment, and question foundational premises is systematically dulled.

At **2ND COLLEGE**, we operate on a fundamentally different premise: true mastery is forged through creation, not passive consumption. 

### 1. The Autonomous Builder Paradigm
When a student designs an autonomous system—whether it is a concept synthesizer like StudyMate AI or a personal AI companion like L.U.C.A.S—they are forced to grapple with real runtime constraints, API latency, and state machines. Theory ceases to be an abstraction and transforms into an instrument.

### 2. Peer-to-Peer Intellectual Culture
By rejecting credential gatekeeping in favor of verified code execution, 2ND COLLEGE provides an intellectual sanctuary where builders learn directly from first principles, deploy live systems, and turn knowledge into immediate action.`,
    category: 'Engineering',
    tags: ['Education', 'First Principles', 'Autonomous Systems'],
    publishedAt: '2026-11-29',
    readTime: '4 min read',
    featured: true,
    author: {
      name: 'T. Dhanush Karthik',
      role: 'Founder, 2ND COLLEGE',
    },
  },
  {
    id: 'dispatch-02',
    title: 'Introducing L.U.C.A.S — The Architecture of a Personal AI Companion',
    slug: 'introducing-lucas-personal-ai-companion',
    type: 'announcement',
    summary:
      'Announcing L.U.C.A.S, a personal AI assistant project created and independently developed by T. Dhanush Karthik, engineered with natural and familiar communication.',
    content: `We are pleased to introduce **L.U.C.A.S**, a personal AI assistant project created and independently developed by **T. Dhanush Karthik**.

### Natural, Familiar Communication
Most commercial assistants speak with sterile, algorithmic detachment. L.U.C.A.S is designed with a natural, familiar conversational cadence—adapting to personal nuances, recalling recurring workflows, and functioning as a genuine companion for engineering and everyday reflection.

### Key Milestones:
- **Phase 01**: Speech synthesis and natural acoustic tone calibration.
- **Phase 02**: Personalized memory retrieval and context awareness.
- **Phase 03**: OS-level companion integration and hands-free developer orchestration.

Developed independently at 2ND COLLEGE.`,
    category: 'Autonomous Systems',
    tags: ['L.U.C.A.S', 'Personal AI', 'Engineering'],
    publishedAt: '2026-11-28',
    readTime: '3 min read',
    featured: true,
    author: {
      name: 'T. Dhanush Karthik',
      role: 'Founder, 2ND COLLEGE',
    },
  },
  {
    id: 'dispatch-03',
    title: 'First-Principles Engineering & Sovereign Tech',
    slug: 'first-principles-engineering-and-sovereign-tech',
    type: 'article',
    summary:
      'A deep-dive dispatch examining how independent creators can design autonomous intelligence tools from scratch without relying on closed institutional platforms.',
    content: `True independence begins with the ability to build foundational systems from scratch.

When builders rely entirely on pre-packaged abstractions, they inherit all the systemic limitations, hidden guardrails, and algorithmic dependencies embedded within those systems.

### Building Sovereign Software
At 2ND COLLEGE, we focus on engineering sovereign technology:
1. Understanding underlying computing substrates and runtime mechanics.
2. Developing purpose-built autonomous intelligence tools like StudyMate AI and L.U.C.A.S.
3. Cultivating the mental discipline required to question conventional technical consensus.

By stripping problems down to first principles, we build software that is durable, transparent, and completely aligned with human intellect.`,
    category: 'Engineering',
    tags: ['First Principles', 'Sovereign Tech', 'Engineering'],
    publishedAt: '2026-11-27',
    readTime: '5 min read',
    featured: false,
    author: {
      name: 'T. Dhanush Karthik',
      role: 'Founder, 2ND COLLEGE',
    },
  },
  {
    id: 'dispatch-04',
    title: 'Think Beyond Books: The Philosophy of 2ND COLLEGE',
    slug: 'think-beyond-books-philosophy',
    type: 'article',
    summary:
      'Why absorbing books is only the first step. Turning knowledge into action is the only definitive test of understanding.',
    content: `> *"Think beyond books. Turn knowledge into action."*

Reading without implementation produces an illusion of competence. In academic institutions, students often memorize complex equations without ever constructing a functioning circuit or deploying a single script.

At 2ND COLLEGE, every theoretical concept must culminate in a working artifact. If you understand neural networks, train one. If you understand robotics, write the telemetry daemon. The world does not reward what you passively retain—it responds to what you build.`,
    category: 'Philosophy',
    tags: ['Philosophy', 'Action', 'Mindset'],
    publishedAt: '2026-11-25',
    readTime: '3 min read',
    featured: false,
    author: {
      name: 'T. Dhanush Karthik',
      role: 'Founder, 2ND COLLEGE',
    },
  },
];

const STORAGE_KEY = '2ndcollege_journal_entries_v2';

export const getStoredJournalEntries = (): JournalEntry[] => {
  if (typeof window === 'undefined') return INITIAL_JOURNAL_ENTRIES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_JOURNAL_ENTRIES));
      return INITIAL_JOURNAL_ENTRIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_JOURNAL_ENTRIES;
  } catch (err) {
    console.warn('Failed to parse stored journal entries:', err);
    return INITIAL_JOURNAL_ENTRIES;
  }
};

export const saveJournalEntries = (entries: JournalEntry[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (err) {
    console.error('Failed to save journal entries to storage:', err);
  }
};
