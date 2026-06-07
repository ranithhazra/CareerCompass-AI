export interface BaseQuestion {
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  answerGuidelines: string;
  tips: string;
}

export const TECHNICAL_QUESTIONS_LIBRARY: Record<string, BaseQuestion[]> = {
  'Frontend Developer': [
    {
      question: 'Explain the Virtual DOM in React and how reconciliation works.',
      difficulty: 'Medium',
      answerGuidelines: 'Detail how React creates an in-memory lightweight representation of the real DOM. When state changes, a new Virtual DOM tree is generated, diffed with the previous tree using a heuristic O(N) algorithm, and changes are batch-updated to the real DOM (reconciliation).',
      tips: 'Mention the significance of the "key" prop in lists and why direct DOM manipulations should be avoided in React.'
    },
    {
      question: 'What is the difference between client-side rendering (CSR) and server-side rendering (SSR), and when would you use Next.js?',
      difficulty: 'Medium',
      answerGuidelines: 'Explain that CSR loads a minimal HTML shell and fetches bundles and data via JS in the browser, while SSR pre-renders fully populated HTML on the server for each request. Next.js supports SSR, SSG (Static Site Generation), and ISR (Incremental Static Regeneration). Use SSR/Next.js for better SEO, faster First Contentful Paint (FCP), and content-heavy sites.',
      tips: 'Compare CSR (Create React App) vs SSR (Next.js) and discuss performance implications like TTFB (Time to First Byte).'
    },
    {
      question: 'How does TypeScript improve code quality and developer experience compared to Vanilla JavaScript?',
      difficulty: 'Easy',
      answerGuidelines: 'Discuss static type checking, early bug detection during development/compile-time instead of runtime, self-documenting code via interfaces and types, and robust autocomplete and refactoring support in IDEs.',
      tips: 'Mention that TypeScript transpiles down to Vanilla JS, meaning it does not add overhead at runtime.'
    }
  ],
  'Backend Developer': [
    {
      question: 'What is the purpose of database indexing, and how does a B-Tree index speed up query performance?',
      difficulty: 'Medium',
      answerGuidelines: 'Explain that indexing is a data structure technique that speeds up data retrieval operations at the cost of slower writes (INSERT/UPDATE/DELETE) and extra storage. B-Trees maintain sorted data and allow searches, sequential access, insertions, and deletions in logarithmic time (O(log N)).',
      tips: 'Warn about the dangers of over-indexing tables and discuss composite index column ordering.'
    },
    {
      question: 'Explain the difference between SQL (relational) and NoSQL (document-oriented) databases, and when you would use PostgreSQL vs MongoDB.',
      difficulty: 'Easy',
      answerGuidelines: 'Compare SQL (structured tables, fixed schema, ACID compliance, relations, vertical scaling) vs NoSQL (unstructured/document data, dynamic schema, horizontal scaling/sharding, eventual consistency). Use PostgreSQL for structured transactional data requiring strict constraints (e.g. finance), and MongoDB for hierarchical, unstructured, or rapidly changing JSON-like datasets (e.g. content feeds).',
      tips: 'Reference ACID properties for SQL and CAP theorem for NoSQL scaling.'
    },
    {
      question: 'What is connection pooling and why is it important in high-concurrency Node.js or Python backend servers?',
      difficulty: 'Hard',
      answerGuidelines: 'Define connection pooling as a cache of database connections maintained so that connections can be reused when queries are executed. Creating database connections is expensive (TCP handshake, auth, process setup). Pooling limits resource overhead and prevents backend systems from crashing due to connection limits under high load.',
      tips: 'Discuss pool configuration properties like min/max connections and connection timeouts.'
    }
  ],
  'Full Stack Developer': [
    {
      question: 'How do you secure user authentication and authorization in a full stack React and Node.js application?',
      difficulty: 'Hard',
      answerGuidelines: 'Explain JWT (JSON Web Tokens) or session cookies. Front-end stores tokens in HTTP-only cookies to prevent XSS attacks. Back-end validates tokens on protected routes using middleware. Implement CORS (Cross-Origin Resource Sharing) restrictions, hash passwords using bcrypt before saving, and implement HTTPS.',
      tips: 'Clearly distinguish Authentication (Who are you?) from Authorization (What can you do?).'
    },
    {
      question: 'Explain REST APIs vs GraphQL and when you would use each in web architecture.',
      difficulty: 'Medium',
      answerGuidelines: 'Compare REST (endpoints map to HTTP resources, can lead to over-fetching or under-fetching) vs GraphQL (single endpoint where client specifies exact fields wanted). GraphQL is excellent for complex queries and mobile clients with limited bandwidth, while REST is simpler to cache and set up for standard CRUD setups.',
      tips: 'Discuss API versioning in REST vs schema evolution in GraphQL.'
    },
    {
      question: 'How does client-side state (e.g., Redux or Context API) coordinate with server-side database state in a full stack flow?',
      difficulty: 'Medium',
      answerGuidelines: 'Explain that client-side state is a temporary client-side cache of data fetched from backend REST/GraphQL endpoints. Coordinate updates via optimistic UI updates (updating state immediately before server response) or pessimistic updates (waiting for server success, then dispatching state modifications). Use Redux for global shared state and Context for theme/language preferences.',
      tips: 'Discuss cache validation strategies like stale-while-revalidate or Redux Toolkit Query (RTK Query).'
    }
  ],
  'Data Analyst': [
    {
      question: 'What is the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN in SQL?',
      difficulty: 'Easy',
      answerGuidelines: 'Define INNER JOIN (matches rows in both tables), LEFT JOIN (all rows from left table + matching from right), RIGHT JOIN (all rows from right table + matching from left), and FULL OUTER JOIN (all rows from both tables, with NULLs where keys do not match).',
      tips: 'Use Venn diagrams as a conceptual reference and mention how NULL handling affects aggregates.'
    },
    {
      question: 'How do you handle missing or duplicate values when preparing a dataset for analysis in Python using Pandas?',
      difficulty: 'Medium',
      answerGuidelines: 'For missing values: identify using `.isnull().sum()`, handle by dropping rows/columns (`.dropna()`) or imputing/filling values (`.fillna()` with mean/median/mode or backward/forward fill). For duplicates: identify using `.duplicated()` and drop them using `.drop_duplicates()`.',
      tips: 'Explain that the choice of imputation depends on the domain context; dropping data can introduce bias.'
    },
    {
      question: 'Explain how you would choose between a line chart, bar chart, and scatter plot to present analysis insights.',
      difficulty: 'Easy',
      answerGuidelines: 'Use a line chart to show trends over time. Use a bar chart to compare discrete categories. Use a scatter plot to show the relationship/correlation between two numeric variables.',
      tips: 'Discuss clutter reduction and why selecting the right visualization depends on the target audience (technical vs business).'
    }
  ],
  'Data Scientist': [
    {
      question: 'Explain the bias-variance tradeoff and how regularization (L1/L2) helps prevent overfitting.',
      difficulty: 'Hard',
      answerGuidelines: 'Bias represents error from simplistic assumptions (underfitting). Variance represents error from high sensitivity to training set fluctuations (overfitting). Regularization adds a penalty to the loss function based on coefficient size. L1 (Lasso) adds absolute values (forces coefficients to zero, does feature selection). L2 (Ridge) adds squared values (shrinks coefficients, handles collinearity).',
      tips: 'Explain that the goal is to find the sweet spot that minimizes total error.'
    },
    {
      question: 'What is the purpose of splitting a dataset into training, validation, and test sets, and how does cross-validation work?',
      difficulty: 'Medium',
      answerGuidelines: 'Training set fits the model. Validation set tunes hyperparameters and prevents overfitting during iteration. Test set evaluates final model performance on unseen data. K-Fold Cross-Validation splits the dataset into K folds, trains on K-1 folds, and validates on the remaining fold, repeating K times to ensure evaluation robustness.',
      tips: 'Warn against data leakage, where information from validation/test sets leaks into training.'
    },
    {
      question: 'What metrics would you use to evaluate a classification model (e.g. for spam detection) and why is Accuracy alone insufficient?',
      difficulty: 'Medium',
      answerGuidelines: 'Accuracy is misleading for highly imbalanced datasets (e.g. 99% non-spam). Evaluate using: Precision (out of predicted spam, how many were spam), Recall/Sensitivity (out of actual spam, how many were caught), F1-Score (harmonic mean of precision and recall), and ROC-AUC curve.',
      tips: 'Relate the choice of metric to the business cost of false positives vs false negatives.'
    }
  ],
  'UI/UX Designer': [
    {
      question: 'What is the difference between wireframing, prototyping, and visual design in UI/UX workflows?',
      difficulty: 'Easy',
      answerGuidelines: 'Wireframing outlines page layout structure, information hierarchy, and basic content positioning (low-fidelity, grayscale). Prototyping adds interactive flows, clickability, and transitions to simulate user journeys. Visual design adds branding, styling, colors, typography, and polish (high-fidelity mockups).',
      tips: 'Emphasize that wireframes are for solving functional problems, while visual design is for brand aesthetics and emotional resonance.'
    },
    {
      question: 'How do you conduct user research and implement user testing feedback in a mockup iteration?',
      difficulty: 'Medium',
      answerGuidelines: 'Conduct research using surveys, user interviews, and competitor analysis. Implement user testing by asking users to complete specific tasks in a prototype while thinking out loud. Document friction points, analyze usability metrics (task completion time, errors), and iterate on mockups to resolve user obstacles.',
      tips: 'Highlight that "you are not the user" and testing validates layout assumptions.'
    },
    {
      question: 'Explain the principles of typography and color hierarchy when designing for a responsive layout.',
      difficulty: 'Medium',
      answerGuidelines: 'Typography hierarchy uses font weight, size, and line height to establish reading priority (H1, H2, body text). Color hierarchy uses contrast (60-30-10 rule: 60% dominant theme color, 30% secondary structural color, 10% call-to-action accent color) and ensures accessibility standards (WCAG contrast ratios of at least 4.5:1).',
      tips: 'Mention mobile accessibility, tap targets (minimum 48x48px), and readable line length (50-75 characters).'
    }
  ],
  'Cybersecurity Analyst': [
    {
      question: 'What is the difference between symmetric and asymmetric cryptography, and how does HTTPS use both?',
      difficulty: 'Hard',
      answerGuidelines: 'Symmetric cryptography uses a single shared key for both encryption and decryption (fast, good for large data). Asymmetric cryptography uses a public key for encryption and a private key for decryption (slower, good for key exchanges). HTTPS uses asymmetric cryptography during the initial SSL/TLS handshake to authenticate certificates and exchange a symmetric session key, which encrypts subsequent traffic.',
      tips: 'Mention RSA or Elliptic Curve for asymmetric, and AES for symmetric encryption.'
    },
    {
      question: 'Explain what the OWASP Top 10 is and how you would prevent SQL Injection (SQLi) and Cross-Site Scripting (XSS).',
      difficulty: 'Medium',
      answerGuidelines: 'OWASP Top 10 is a standard awareness document outlining the most critical security risks to web applications. Prevent SQLi by using parameterized queries / prepared statements (never concatenate raw user input in SQL queries). Prevent XSS by sanitizing and escaping all user input before rendering it in the DOM, and implementing Content Security Policy (CSP) headers.',
      tips: 'Reference modern ORMs (like Hibernate or Prisma) which parameterize queries by default.'
    },
    {
      question: 'What is multi-factor authentication (MFA) and how does it protect against identity theft and credential stuffing?',
      difficulty: 'Easy',
      answerGuidelines: 'MFA adds security layers beyond passwords. It requires factors from at least two categories: Something you know (password), Something you have (authenticator token, SMS, key), or Something you are (biometrics). If password databases are breached, hackers cannot log in without the secondary factor.',
      tips: 'Mention that SMS-based MFA is vulnerable to SIM-swapping, making app-based TOTP (e.g. Google Authenticator) or hardware keys (YubiKey) preferred.'
    }
  ],
  'Cloud Engineer': [
    {
      question: 'What is the difference between serverless computing (e.g. AWS Lambda) and containerized hosting (e.g. ECS/EKS)?',
      difficulty: 'Medium',
      answerGuidelines: 'Serverless (AWS Lambda) runs code in response to events, scales automatically to zero, and you pay per millisecond of execution (zero host management). Containers (ECS/EKS) run persistent application instances in docker images, scale based on resource metrics, and require setting up cluster nodes. Use serverless for short-lived, event-driven, or variable traffic tasks, and containers for long-running, legacy, or highly predictable stateful workloads.',
      tips: 'Discuss the "cold start" latency issue in serverless platforms.'
    },
    {
      question: 'What is Infrastructure as Code (IaC) and how does Terraform manage cloud resources?',
      difficulty: 'Medium',
      answerGuidelines: 'Infrastructure as Code (IaC) manages cloud infrastructure using configuration files instead of manual console clicks. Terraform uses declarative configuration files (HCL) to define desired resource states. It generates an execution plan, showing what resources will be created/modified/destroyed, and applies it while maintaining state in a `terraform.tfstate` file.',
      tips: 'Emphasize state management, collaboration, and drift detection as core IaC benefits.'
    },
    {
      question: 'Explain the difference between public, private, and hybrid subnets in a cloud virtual network (VPC) and how routing works.',
      difficulty: 'Hard',
      answerGuidelines: 'A public subnet has a route to an Internet Gateway, allowing resources to receive traffic from the internet. A private subnet does not route to the internet directly; resources (e.g. databases) route outbound traffic through a NAT Gateway in a public subnet for security. A hybrid subnet connects to on-premise servers via VPN or Direct Connect.',
      tips: 'Mention Route Tables, Security Groups, and Network Access Control Lists (NACLs) as VPC filtering layers.'
    }
  ],
  'DevOps Engineer': [
    {
      question: 'What is the difference between continuous integration (CI) and continuous deployment (CD), and what does a standard pipeline look like?',
      difficulty: 'Easy',
      answerGuidelines: 'CI is the practice of automated merging, building, and running tests whenever code changes are pushed to code repositories. CD extends this by automatically deploying verified builds to staging or production environments. A standard pipeline: Push Code -> Trigger Linter -> Run Unit Tests -> Build Docker Image -> Scan for Vulnerabilities -> Push to Registry -> Deploy to Kubernetes Node.',
      tips: 'Mention tools like GitHub Actions, Jenkins, or GitLab CI/CD.'
    },
    {
      question: 'What is the difference between a Docker image and a container, and why are containers lightweight compared to virtual machines (VMs)?',
      difficulty: 'Easy',
      answerGuidelines: 'A Docker image is a read-only template containing the application code, libraries, and runtime environment. A container is a runnable instance of an image. VMs package a full guest operating system, virtual drivers, and applications, running on a hypervisor. Containers share the host OS kernel, namespaces, and cgroups, running as isolated processes with minimal overhead.',
      tips: 'Discuss namespace isolation (PID, Network, Mount) and cgroups resource limits.'
    },
    {
      question: 'How does Kubernetes manage container orchestration, and what is the difference between a Pod, Deployment, and Service?',
      difficulty: 'Hard',
      answerGuidelines: 'Kubernetes automates scaling, scheduling, and healing container clusters. A Pod is the smallest deployable unit (holds one or more tightly coupled containers). A Deployment manages declarative updates for Pods (defines replica counts, rolling updates). A Service defines logical policy access (ports, routing, load balancing) to a group of Pods, enabling internal or external communication.',
      tips: 'Explain how Services resolve the dynamic IP problem of short-lived Pods using selectors.'
    }
  ]
};
