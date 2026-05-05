// Real-ish content. Java-first senior backend, distributed systems focus.

const BIO = {
  name: "Yaroslav Kladko",
  role: "Senior Backend Engineer",
  location: "Europe · CET",
  years: 8,
  email: "yarik.haker@gmail.com",
  blurb: "This is where I write about the parts of backend engineering nobody puts in talks — the awkward retries, the hot partitions, the migrations that have to happen on a Tuesday at 03:00. Java-first, distributed-by-default, opinionated about idempotency.",
  status: "available · Q2 2026",
  stack: ["Java 21", "Kotlin", "Spring Boot", "Kafka", "PostgreSQL", "Kubernetes", "AWS", "Redis", "gRPC", "Terraform", "Debezium", "GitLab CI/CD"],
};

const ON_THE_DESK = [
  { label: "writing", value: "Hot partitions: how Kafka silently betrayed us" },
  { label: "reading", value: "DDIA, ch. 9 (consensus), again" },
  { label: "tinkering", value: "deterministic simulation testing" },
];

const POSTS = [
  {
    slug: "real-cases-microservices",
    title: "Real Cases — Microservices From the Field, with Code",
    excerpt: "Eight years of distributed-systems scars condensed into the patterns I actually reach for, with the working code I'd ship on a Tuesday morning.",
    date: "2026-04-08",
    readMins: 22,
    topic: "Distributed Systems",
    tags: ["Distributed", "Java", "Kafka"],
    featured: true,
  },
  { slug: "hot-partitions-kafka", title: "Hot partitions: how Kafka silently betrayed us", excerpt: "A consumer lag dashboard that lied for three weeks, a partition key that aged badly, and what I'd do differently next time.", date: "2026-03-18", readMins: 11, topic: "Distributed Systems", tags: ["Kafka", "Postmortem"] },
  { slug: "idempotency-keys-everywhere", title: "Idempotency keys everywhere, or: how to sleep at night", excerpt: "On treating idempotency as a first-class API contract instead of an afterthought you bolt on after the first incident.", date: "2026-02-02", readMins: 9, topic: "Microservices Patterns", tags: ["API", "Reliability"] },
  { slug: "saga-or-2pc", title: "Saga, or two-phase commit, or just don't", excerpt: "A field guide to choosing between distributed transactions, sagas, and the third option nobody admits to: redesigning the boundary.", date: "2025-12-14", readMins: 14, topic: "Microservices Patterns", tags: ["Architecture", "Sagas"] },
  { slug: "postgres-is-the-answer", title: "Postgres is the answer. What was the question?", excerpt: "On resisting the urge to reach for a new database every time a feature gets weird. JSONB, LISTEN/NOTIFY, partial indexes.", date: "2025-11-03", readMins: 14, topic: "Databases & Storage", tags: ["Postgres", "Databases"] },
  { slug: "code-review-slow-is-smooth", title: "Slow is smooth: on code review pace", excerpt: "A small manifesto for senior engineers who want to raise the bar without becoming the bottleneck.", date: "2025-09-21", readMins: 6, topic: "Engineering Craft", tags: ["Team", "Craft"] },
  { slug: "kafka-is-not-a-database", title: "Kafka is not a database (but you can pretend)", excerpt: "Event-sourcing patterns that work, the ones that don't, and how to tell them apart before your CTO notices.", date: "2025-08-10", readMins: 12, topic: "Distributed Systems", tags: ["Kafka", "Event Sourcing"] },
  { slug: "virtual-threads-year", title: "A year of virtual threads in production", excerpt: "Honest notes from running Loom on a real payments platform: where it saved us, where it surprised us, and the bug that ate a weekend.", date: "2025-06-12", readMins: 9, topic: "Java & JVM", tags: ["Java", "Concurrency"] },
  { slug: "outbox-pattern-real", title: "The outbox pattern, but actually", excerpt: "Every architecture diagram says \"outbox\". Here's what mine actually looks like in production, including the parts the diagrams skip.", date: "2025-04-04", readMins: 13, topic: "Microservices Patterns", tags: ["Patterns", "Reliability"] },
];

const TOPICS = [
  { id: "distributed",  title: "Distributed Systems",     desc: "Consensus, partitions, eventual consistency, the parts that bite." },
  { id: "microservices",title: "Microservices Patterns",  desc: "Sagas, outboxes, idempotency — patterns I'd defend in a code review." },
  { id: "databases",    title: "Databases & Storage",     desc: "Postgres mostly. Indexes, transactions, when to reach for something else." },
  { id: "java-jvm",     title: "Java & JVM",              desc: "Modern Java, the runtime, and what Loom changed about how I write services." },
  { id: "craft",        title: "Engineering Craft",       desc: "Reviews, design docs, the slow craft of keeping a senior team senior." },
];

const PINNED = POSTS.filter(p => p.featured);
const ARCHIVE = POSTS.filter(p => !p.featured);

Object.assign(window, { BIO, ON_THE_DESK, POSTS, TOPICS, PINNED, ARCHIVE });
