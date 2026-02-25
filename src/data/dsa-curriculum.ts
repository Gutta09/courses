// Complete DSA Curriculum aligned with college syllabi and TakeUForward
// Cross-referenced with MIT OCW 6.006, Stanford CS161, CMU 15-451, UC Berkeley CS170
// and TakeUForward (https://takeuforward.org) for industry interview alignment

export const dsaCurriculum = {
  title: 'Complete Data Structures & Algorithms Curriculum',
  source: 'Aligned with MIT, Stanford, CMU, UC Berkeley CS curricula & TakeUForward',
  totalEstimatedTime: '150-200 hours',
  referenceLinks: [
    { name: 'TakeUForward', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2' },
    { name: 'MIT OCW 6.006', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/' },
    { name: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap' },
  ],
  
  chapters: [
    // ============================================================
    // STEP 1: FUNDAMENTALS (TakeUForward Step 1)
    // ============================================================
    {
      number: 1,
      title: 'Introduction to Programming & DSA Fundamentals',
      lessons: [
        'What are Data Structures & Algorithms?',
        'Programming Basics & Syntax',
        'Problem-Solving Approach & Thinking',
        'Input/Output Operations',
      ],
      estimatedTime: '4-5 hours',
      realWorld: 'Foundation for all software development and technical interviews',
      takeUForwardRef: 'Step 1.1 - Basics of Programming',
      universityRef: 'MIT 6.006 Lecture 1, Stanford CS106A',
    },
    {
      number: 2,
      title: 'Big O Notation & Complexity Analysis',
      lessons: [
        'Understanding Big O Notation',
        'Time Complexity Analysis',
        'Space Complexity Analysis',
        'Best, Average, and Worst Case',
        'Amortized Analysis Introduction',
      ],
      estimatedTime: '5-6 hours',
      realWorld: 'Critical for technical interviews and system design decisions',
      takeUForwardRef: 'Step 1.2 - Time & Space Complexity',
      universityRef: 'MIT 6.006 Lecture 2-3, CMU 15-451 Week 1',
    },
    {
      number: 3,
      title: 'Mathematics for DSA',
      lessons: [
        'Number Theory Basics (GCD, LCM, Primes)',
        'Modular Arithmetic',
        'Combinatorics & Counting',
        'Bit Manipulation Fundamentals',
        'Mathematical Proofs for Algorithms',
      ],
      estimatedTime: '6-8 hours',
      realWorld: 'Cryptography, computer graphics, game development, scientific computing',
      takeUForwardRef: 'Step 1.4 - Basic Maths',
      universityRef: 'MIT 6.042J Mathematics for Computer Science',
    },
    {
      number: 4,
      title: 'Recursion & Backtracking',
      lessons: [
        'Recursion Fundamentals & Call Stack',
        'Recursive Problem Solving Patterns',
        'Backtracking Introduction',
        'Subset, Permutation & Combination Problems',
        'N-Queens, Sudoku Solver & Other Classics',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'Compiler design, game AI, puzzle solvers, search algorithms',
      takeUForwardRef: 'Step 1.5 - Recursion',
      universityRef: 'Stanford CS106B Recursion Module',
    },
    // ============================================================
    // STEP 2: SORTING & SEARCHING (TakeUForward Step 2)
    // ============================================================
    {
      number: 5,
      title: 'Sorting Algorithms',
      lessons: [
        'Selection Sort, Bubble Sort, Insertion Sort',
        'Merge Sort - Divide & Conquer',
        'Quick Sort & Randomized Quick Sort',
        'Heap Sort & Counting Sort',
        'Radix Sort & Bucket Sort',
        'Sorting Algorithm Analysis & Comparison',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'Database operations, data visualization, file systems, analytics',
      takeUForwardRef: 'Step 2 - Sorting',
      universityRef: 'MIT 6.006 Lectures 5-7, Stanford CS161',
    },
    {
      number: 6,
      title: 'Binary Search & Searching Algorithms',
      lessons: [
        'Binary Search Fundamentals',
        'Binary Search on Answer Space',
        'Search in Rotated Sorted Array',
        'Finding Peak Elements',
        'Binary Search on 2D Arrays',
        'Ternary Search Introduction',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Database queries, autocomplete systems, game leaderboards',
      takeUForwardRef: 'Step 4 - Binary Search',
      universityRef: 'MIT 6.006 Lecture 9',
    },
    // ============================================================
    // STEP 3: ARRAYS & STRINGS (TakeUForward Step 3)
    // ============================================================
    {
      number: 7,
      title: 'Arrays - Fundamentals to Advanced',
      lessons: [
        'Array Basics & Operations',
        'Two Pointers Technique',
        'Sliding Window Patterns',
        'Kadane\'s Algorithm (Max Subarray)',
        'Dutch National Flag Algorithm',
        'Array Rotation & Rearrangement',
        'Prefix Sum & Difference Arrays',
      ],
      estimatedTime: '12-15 hours',
      realWorld: 'Image processing, signal processing, financial analysis, data pipelines',
      takeUForwardRef: 'Step 3 - Arrays',
      universityRef: 'MIT 6.006 Lecture 4',
    },
    {
      number: 8,
      title: 'Strings - Pattern Matching & Manipulation',
      lessons: [
        'String Basics & Operations',
        'Pattern Matching - Brute Force',
        'KMP Algorithm',
        'Rabin-Karp Algorithm',
        'Z-Algorithm',
        'Longest Palindromic Substring',
        'String Compression & Encoding',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'Text editors, search engines, DNA sequencing, data compression',
      takeUForwardRef: 'Step 5 - Strings',
      universityRef: 'Stanford CS166, MIT 6.006 Lecture 10',
    },
    // ============================================================
    // STEP 4: LINKED LISTS (TakeUForward Step 6)
    // ============================================================
    {
      number: 9,
      title: 'Linked Lists',
      lessons: [
        'Singly Linked List Implementation',
        'Doubly Linked List Implementation',
        'Circular Linked Lists',
        'Fast & Slow Pointer (Floyd\'s Cycle Detection)',
        'Reversing Linked Lists',
        'Merge & Sort Linked Lists',
        'LRU Cache Implementation',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Memory allocation, browser history, music playlists, undo systems',
      takeUForwardRef: 'Step 6 - Linked Lists',
      universityRef: 'MIT 6.006 Lecture 8',
    },
    // ============================================================
    // STEP 5: STACKS & QUEUES (TakeUForward Step 9)
    // ============================================================
    {
      number: 10,
      title: 'Stacks & Queues',
      lessons: [
        'Stack Implementation & Applications',
        'Queue Implementation & Variations',
        'Deque (Double-Ended Queue)',
        'Monotonic Stack',
        'Monotonic Queue',
        'Expression Evaluation & Parsing',
        'Next Greater/Smaller Element',
        'Sliding Window Maximum',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Browser navigation, expression parsers, task schedulers, undo/redo',
      takeUForwardRef: 'Step 9 - Stack & Queue',
      universityRef: 'MIT 6.006 Data Structures Module',
    },
    // ============================================================
    // STEP 6: HASHING (TakeUForward Step 7)
    // ============================================================
    {
      number: 11,
      title: 'Hash Tables & Hashing',
      lessons: [
        'Hash Function Design',
        'Collision Resolution - Chaining',
        'Collision Resolution - Open Addressing',
        'Hash Map Implementation',
        'Hash Set Implementation',
        'Two Sum & Related Problems',
        'Subarray Sum Problems with Hashing',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Databases, caching (Redis, Memcached), password storage, deduplication',
      takeUForwardRef: 'Step 7 - Hashing',
      universityRef: 'MIT 6.006 Lecture 8-9',
    },
    // ============================================================
    // STEP 7: TREES (TakeUForward Step 13)
    // ============================================================
    {
      number: 12,
      title: 'Binary Trees',
      lessons: [
        'Tree Terminology & Representations',
        'Tree Traversals (Preorder, Inorder, Postorder)',
        'Level Order Traversal (BFS on Trees)',
        'Tree Construction from Traversals',
        'Tree Diameter, Height & Depth',
        'Lowest Common Ancestor',
        'Path Sum Problems',
        'Binary Tree Views (Left, Right, Top, Bottom)',
      ],
      estimatedTime: '12-15 hours',
      realWorld: 'File systems, DOM, decision trees, compiler AST',
      takeUForwardRef: 'Step 13 - Binary Trees',
      universityRef: 'MIT 6.006 Lecture 11',
    },
    {
      number: 13,
      title: 'Binary Search Trees',
      lessons: [
        'BST Properties & Operations',
        'BST Insertion & Deletion',
        'BST Search & Validation',
        'Inorder Successor & Predecessor',
        'Kth Smallest/Largest in BST',
        'BST to Balanced BST',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Database indexing, symbol tables, autocomplete systems',
      takeUForwardRef: 'Step 13 - BST',
      universityRef: 'MIT 6.006 Lecture 11-12',
    },
    {
      number: 14,
      title: 'Balanced Trees & Advanced Trees',
      lessons: [
        'AVL Trees - Self Balancing',
        'Red-Black Trees',
        'B-Trees & B+ Trees',
        'Segment Trees',
        'Fenwick Trees (Binary Indexed Trees)',
        'Suffix Trees & Arrays',
      ],
      estimatedTime: '12-15 hours',
      realWorld: 'Databases (B-trees), memory allocators, range queries, text search',
      takeUForwardRef: 'Advanced Data Structures',
      universityRef: 'MIT 6.851 Advanced Data Structures',
    },
    // ============================================================
    // STEP 8: HEAPS (TakeUForward Step 11)
    // ============================================================
    {
      number: 15,
      title: 'Heaps & Priority Queues',
      lessons: [
        'Heap Data Structure & Properties',
        'Min Heap & Max Heap Implementation',
        'Heap Operations (Insert, Delete, Heapify)',
        'Priority Queue Applications',
        'Top K Problems',
        'Merge K Sorted Lists/Arrays',
        'Median in Data Stream',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Task schedulers (OS), Dijkstra\'s algorithm, event systems, streaming analytics',
      takeUForwardRef: 'Step 11 - Heaps',
      universityRef: 'MIT 6.006 Lecture 4',
    },
    // ============================================================
    // STEP 9: GRAPHS (TakeUForward Step 14)
    // ============================================================
    {
      number: 16,
      title: 'Graph Fundamentals & Traversal',
      lessons: [
        'Graph Representations (Adjacency List/Matrix)',
        'Breadth-First Search (BFS)',
        'Depth-First Search (DFS)',
        'Connected Components',
        'Cycle Detection',
        'Bipartite Graph Check',
        'Flood Fill & Island Problems',
      ],
      estimatedTime: '12-15 hours',
      realWorld: 'Social networks, maps, recommendation systems, network analysis',
      takeUForwardRef: 'Step 14 - Graphs',
      universityRef: 'MIT 6.006 Lecture 13-14',
    },
    {
      number: 17,
      title: 'Shortest Path Algorithms',
      lessons: [
        'Dijkstra\'s Algorithm',
        'Bellman-Ford Algorithm',
        'Floyd-Warshall Algorithm',
        'A* Search Algorithm',
        '0-1 BFS',
        'Shortest Path in Grid/Maze',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'GPS navigation, network routing, game pathfinding',
      takeUForwardRef: 'Step 14 - Shortest Path',
      universityRef: 'MIT 6.006 Lecture 15-17',
    },
    {
      number: 18,
      title: 'Advanced Graph Algorithms',
      lessons: [
        'Topological Sort (Kahn\'s & DFS)',
        'Minimum Spanning Tree (Prim\'s & Kruskal\'s)',
        'Union-Find (Disjoint Set Union)',
        'Strongly Connected Components (Kosaraju, Tarjan)',
        'Bridges & Articulation Points',
        'Network Flow Introduction',
      ],
      estimatedTime: '12-15 hours',
      realWorld: 'Project scheduling, network design, clustering, dependency resolution',
      takeUForwardRef: 'Step 14 - Advanced Graph',
      universityRef: 'MIT 6.006 Lecture 18-20, CMU 15-451',
    },
    // ============================================================
    // STEP 10: DYNAMIC PROGRAMMING (TakeUForward Step 16)
    // ============================================================
    {
      number: 19,
      title: 'Dynamic Programming - Fundamentals',
      lessons: [
        'Introduction to DP & Memoization',
        'Top-Down vs Bottom-Up',
        'Fibonacci & Climbing Stairs',
        '1D DP Problems',
        'DP State Design Principles',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'Resource optimization, route planning, financial modeling',
      takeUForwardRef: 'Step 16 - DP Introduction',
      universityRef: 'MIT 6.006 Lecture 19-21',
    },
    {
      number: 20,
      title: 'Dynamic Programming - Intermediate',
      lessons: [
        '2D DP & Grid Problems',
        '0/1 Knapsack Problem',
        'Unbounded Knapsack',
        'Longest Common Subsequence (LCS)',
        'Longest Increasing Subsequence (LIS)',
        'Edit Distance',
        'Coin Change Problems',
      ],
      estimatedTime: '15-18 hours',
      realWorld: 'Bioinformatics (DNA alignment), spell checkers, resource allocation',
      takeUForwardRef: 'Step 16 - DP on Subsequences & Strings',
      universityRef: 'MIT 6.006 Lecture 22',
    },
    {
      number: 21,
      title: 'Dynamic Programming - Advanced',
      lessons: [
        'DP on Trees',
        'DP with Bitmasks',
        'Digit DP',
        'DP on Intervals',
        'Matrix Chain Multiplication',
        'Partition DP',
        'DP Optimization Techniques',
      ],
      estimatedTime: '15-20 hours',
      realWorld: 'Compiler optimization, scheduling, game theory, computational biology',
      takeUForwardRef: 'Step 16 - Advanced DP',
      universityRef: 'Stanford CS161 Advanced DP',
    },
    // ============================================================
    // STEP 11: GREEDY ALGORITHMS (TakeUForward Step 12)
    // ============================================================
    {
      number: 22,
      title: 'Greedy Algorithms',
      lessons: [
        'Greedy Algorithm Paradigm',
        'Activity Selection Problem',
        'Fractional Knapsack',
        'Job Sequencing',
        'Huffman Coding',
        'Interval Scheduling & Merging',
        'Minimum Platforms',
      ],
      estimatedTime: '8-10 hours',
      realWorld: 'Data compression, scheduling systems, network optimization',
      takeUForwardRef: 'Step 12 - Greedy Algorithms',
      universityRef: 'MIT 6.046J Lecture 3',
    },
    // ============================================================
    // STEP 12: TRIES (TakeUForward Step 15)
    // ============================================================
    {
      number: 23,
      title: 'Tries',
      lessons: [
        'Trie Data Structure',
        'Trie Implementation',
        'Prefix Search & Autocomplete',
        'Word Search in Grid',
        'XOR Problems with Trie',
      ],
      estimatedTime: '6-8 hours',
      realWorld: 'Autocomplete, spell checkers, IP routing, dictionary applications',
      takeUForwardRef: 'Step 15 - Tries',
      universityRef: 'Stanford CS166 Tries',
    },
    // ============================================================
    // STEP 13: POINTERS & MEMORY (Systems Programming)
    // ============================================================
    {
      number: 24,
      title: 'Pointers & Memory Management',
      lessons: [
        'Pointer Fundamentals & Declaration',
        'Memory Management & Dereferencing',
        'Advanced Pointer Patterns & Smart Pointers',
      ],
      estimatedTime: '3-4 hours',
      realWorld: 'Systems programming, game engines, embedded systems, performance optimization',
      takeUForwardRef: 'C++ Basics',
      universityRef: 'CMU 15-213 Introduction to Computer Systems',
    },
    // ============================================================
    // STEP 14: BIT MANIPULATION (TakeUForward Step 8)
    // ============================================================
    {
      number: 25,
      title: 'Bit Manipulation',
      lessons: [
        'Bitwise Operators',
        'Common Bit Manipulation Tricks',
        'Single Number Problems',
        'Counting Bits',
        'Power of Two & Subset Generation',
        'XOR Properties & Applications',
      ],
      estimatedTime: '6-8 hours',
      realWorld: 'Cryptography, compression, graphics programming, network protocols',
      takeUForwardRef: 'Step 8 - Bit Manipulation',
      universityRef: 'CMU 15-213 Bits & Bytes',
    },
    // ============================================================
    // STEP 15: ADVANCED TOPICS
    // ============================================================
    {
      number: 26,
      title: 'Advanced Data Structures',
      lessons: [
        'Sparse Tables',
        'Heavy-Light Decomposition',
        'Centroid Decomposition',
        'Mo\'s Algorithm',
        'Persistent Data Structures',
      ],
      estimatedTime: '10-15 hours',
      realWorld: 'Competitive programming, query optimization, advanced database systems',
      takeUForwardRef: 'Advanced Topics',
      universityRef: 'MIT 6.851 Advanced Data Structures',
    },
    {
      number: 27,
      title: 'System Design Foundations',
      lessons: [
        'Scalability & Load Balancing',
        'Caching Strategies',
        'Database Sharding & Replication',
        'Rate Limiting Algorithms',
        'Consistent Hashing',
      ],
      estimatedTime: '10-12 hours',
      realWorld: 'Distributed systems, cloud architecture, backend engineering',
      takeUForwardRef: 'System Design Basics',
      universityRef: 'MIT 6.824 Distributed Systems',
    },
  ],
  
  totalLessons: 120,
  totalChapters: 27,
  languages: [
    'C++', 'Python', 'JavaScript', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'C',
    'Swift', 'Kotlin', 'Ruby', 'TypeScript', 'Scala', 'Haskell', 'Elixir',
    'R', 'MATLAB', 'Lua', 'Perl', 'Groovy', 'Clojure', 'Erlang', 'F#',
    'OCaml', 'Scheme', 'Dart', 'Julia'
  ],
};

// AI Workflow for generating DSA courses
export const dsaAIWorkflow = {
  overview: `This workflow enables AI-powered generation of complete DSA courses
  with multi-language code examples, real-world applications, and assessments.
  Aligned with TakeUForward curriculum structure and college CS syllabi.`,
  
  steps: [
    {
      step: 1,
      title: 'Research College Curriculum & TakeUForward Alignment',
      tool: 'ChatGPT-4 / Claude',
      prompt: `Research and list the standard Data Structures & Algorithms topics covered in computer science undergraduate curricula from top universities (MIT, Stanford, Carnegie Mellon, UC Berkeley, Harvard, Princeton, etc.) and cross-reference with the curriculum structure from https://takeuforward.org to ensure alignment with industry-recognized DSA learning sequences.

Organize these topics chapter-wise from foundational to advanced, including:
- Basic data structures (arrays, linked lists, stacks, queues)
- Trees (binary trees, BSTs, AVL trees, heaps)
- Graphs (traversal, shortest path, minimum spanning trees)
- Sorting algorithms
- Searching algorithms
- Dynamic programming
- Advanced topics (tries, segment trees, union-find)

For each chapter, list:
1. Core concepts with learning objectives
2. Typical progression from beginner to expert level
3. Real-world applications where professional developers use this concept in production systems (e.g., where heaps are used in real databases, graphs in social networks, dynamic programming in financial systems)
4. Realistic learning time estimate accounting for concept complexity and practice time
5. Common pitfalls and debugging challenges learners encounter
6. Related TakeUForward step reference for interview preparation alignment

Ensure the structure covers every essential DSA topic from scratch to advanced applications and matches the sequencing from established DSA learning platforms.`,
    },
    {
      step: 2,
      title: 'Generate Lesson Content',
      tool: 'ChatGPT-4 / Claude',
      prompt: `Create detailed lesson content for [DSA TOPIC] aligned with learning objective: [OBJECTIVE].

Include:
1. Clear explanation suitable for complete beginners with zero programming knowledge
2. Visual diagrams or ASCII representations where helpful
3. Step-by-step algorithm walkthrough with complexity analysis
4. Time and space complexity analysis with mathematical justification
5. Real-world applications with specific company examples
6. Common pitfalls, bugs, and how to avoid them
7. Connection to previous and next topics in the curriculum
8. Practice problem recommendations from LeetCode/HackerRank

Format with markdown headers, code blocks, and tables where appropriate.
Ensure content aligns with TakeUForward explanations while adding unique value.`,
    },
    {
      step: 3,
      title: 'Generate Multi-Language Code Examples',
      tool: 'ChatGPT-4 / Claude / GitHub Copilot',
      prompt: `Generate code examples for [DSA CONCEPT] in the following programming languages:

PRIMARY (full examples with detailed comments):
C++, Python, JavaScript, Java, C#, Go, Rust, TypeScript

SECONDARY (working implementations with basic comments):
PHP, C, Swift, Kotlin, Ruby, Scala

ADDITIONAL (functional implementations):
Haskell, Elixir, F#, OCaml, Scheme, Clojure, Erlang

SCIENTIFIC (where applicable):
R, MATLAB, Julia, Lua, Perl, Groovy, Dart

For each language:
1. Provide complete, runnable, tested code
2. Include inline comments explaining key operations
3. Follow idiomatic conventions for that language
4. Show time/space complexity in comments
5. Include both correct implementation AND common mistakes with explanations
6. Add a brief note on language-specific considerations

Ensure all code is syntactically correct and follows each language's best practices.`,
    },
    {
      step: 4,
      title: 'Curate YouTube Videos',
      tool: 'ChatGPT-4 with browsing / Manual Search',
      prompt: `Find 3-5 high-quality YouTube videos teaching [DSA CONCEPT] that cover learning objective: [OBJECTIVE].

For each video, identify:
1. Video title, channel name, language, URL, duration
2. Why it's relevant to the learning objective
3. Whether it includes real-world application examples
4. Level of depth (beginner/intermediate/advanced)
5. Recommended timestamps for specific concepts
6. Teaching style (visual/theoretical/hands-on)

Prioritize reputable educational channels in this order:
- Academic: MIT OpenCourseWare, Stanford Online, Harvard CS50
- Popular Educators: Abdul Bari, mycodeschool, NeetCode, take U forward
- Platforms: freeCodeCamp, CS Dojo, The Cherno, Computerphile
- Language-specific: Corey Schafer (Python), Traversy Media (JS)

Ensure videos are suitable for both complete beginners and computer science undergraduates.
Include at least one video in a language other than English if available.`,
    },
    {
      step: 5,
      title: 'Generate Quiz Questions',
      tool: 'ChatGPT-4 / Claude',
      prompt: `Create 8-10 quiz questions for [DSA TOPIC] that test understanding of [CONCEPT] from zero knowledge to expert level.

Question distribution:
- 2 multiple-choice questions testing basic comprehension (beginner)
- 2 multiple-choice questions testing deeper understanding (intermediate)
- 2 code-based questions requiring analysis or completion (intermediate)
- 2 real-world scenario questions (advanced) - e.g., "A social media platform needs to implement friend suggestions. Which data structure and algorithm would you use?"

For each question:
1. Clear, unambiguous question text
2. 4 plausible options for multiple-choice (one correct, three reasonable distractors)
3. Correct answer index (0-3)
4. Detailed explanation that:
   - References specific video timestamps when applicable
   - Includes code examples in at least 4 programming languages
   - Explains why wrong answers are wrong
   - Connects to real-world scenarios
5. Difficulty level (beginner/intermediate/advanced)
6. Question type (multiple-choice/code-based/real-world-scenario)

Ensure questions:
- Are accessible to complete beginners
- Challenge computer science undergraduates
- Test both theoretical understanding and practical application
- Include common mistake scenarios learners encounter`,
    },
    {
      step: 6,
      title: 'Quality Assurance & Validation',
      tool: 'ChatGPT-4 / Claude + Manual Review',
      prompt: `Review these quiz questions for [TOPIC]. Perform comprehensive validation:

1. LEARNING OBJECTIVE ALIGNMENT
   - Does each question test the stated objective: [OBJECTIVE]?
   - Is there coverage across Bloom's taxonomy levels?

2. CODE CORRECTNESS
   - Are all code examples syntactically correct in: C++, Python, JavaScript, Java, C#, Go, Rust, PHP, C, Swift, Kotlin, Ruby, TypeScript?
   - Do code examples compile/run without errors?
   - Are they idiomatic for each language?

3. REAL-WORLD ACCURACY
   - Do scenario questions reflect actual professional practices?
   - Are company/technology references accurate and current?

4. DIFFICULTY CALIBRATION
   - Are beginner questions truly accessible to those with zero programming knowledge?
   - Are advanced questions challenging for CS undergraduates?
   - Is the progression logical?

5. CURRICULUM ALIGNMENT
   - Does content align with college DSA standards?
   - Does it match TakeUForward sequencing?
   - Are prerequisites properly addressed?

6. TIME ESTIMATES
   - Are learning time estimates realistic?
   - Do they account for practice and debugging time?

Flag and suggest improvements for:
- Ambiguous questions
- Incorrect code
- Inappropriate difficulty
- Missing real-world context
- Gaps in curriculum coverage`,
    },
    {
      step: 7,
      title: 'Generate Real-World Applications',
      tool: 'ChatGPT-4 / Claude',
      prompt: `For [DSA CONCEPT], provide 3-5 detailed real-world applications:

For each application, include:
1. Industry (e.g., E-commerce, Social Media, Finance, Gaming)
2. Specific Use Case
3. Detailed Description (2-3 sentences)
4. Companies that use this (verified, current examples)
5. How the DSA concept is specifically applied
6. Scale/performance considerations
7. Alternative approaches and trade-offs

Example format:
{
  "industry": "Social Media",
  "useCase": "Friend Recommendation System",
  "description": "Facebook uses graph algorithms like BFS and collaborative filtering to suggest friends by analyzing the social graph of 2.9 billion users.",
  "companies": ["Meta", "LinkedIn", "Twitter"],
  "dsaApplication": "Graph traversal (BFS) to find users within 2-3 degrees of connection, combined with heap for top-K recommendations",
  "scale": "Billions of edges, must complete in <100ms",
  "alternatives": "Matrix factorization for cold-start users"
}

Focus on applications that will resonate with:
- Students understanding why DSA matters
- Interview candidates connecting concepts to real systems
- Professionals seeing production patterns`,
    },
  ],
  
  platforms: [
    {
      name: 'Teachable',
      bestFor: 'Selling courses to individuals',
      features: 'Video hosting, quizzes, certificates, payment processing, affiliate programs',
      limitations: 'Limited quiz types, no code execution',
    },
    {
      name: 'Moodle',
      bestFor: 'Academic institutions and universities',
      features: 'Full LMS capabilities, quiz engine, gradebook, open-source, SCORM support',
      limitations: 'Complex setup, requires hosting',
    },
    {
      name: 'Notion + Typeform',
      bestFor: 'Lightweight, quick deployment for small teams',
      features: 'Easy content editing, embedded quizzes, shareable, good UX',
      limitations: 'Not a true LMS, no tracking, no certificates',
    },
    {
      name: 'Custom Next.js (This App)',
      bestFor: 'Full customization, developer experience, open-source',
      features: 'Multi-language code blocks, interactive quizzes, dark theme, embedded YouTube, Font Awesome icons',
      limitations: 'Requires development effort, self-hosted',
    },
    {
      name: 'Udemy/Coursera (for publishing)',
      bestFor: 'Reaching large audiences with built-in marketing',
      features: 'Large user base, mobile apps, certificates, revenue share',
      limitations: 'Less control, platform takes large cut, pricing restrictions',
    },
  ],
  
  validation: {
    videos: 'Verify all YouTube links are accessible and content matches description',
    code: 'Test all code examples in respective language compilers/interpreters',
    quiz: 'Have subject matter expert review questions for accuracy',
    time: 'Pilot with real learners to validate time estimates',
    curriculum: 'Cross-reference with university syllabi and TakeUForward for completeness',
    accessibility: 'Ensure content is understandable for complete beginners',
    realWorld: 'Verify company examples and use cases are current and accurate',
    multiLanguage: 'Confirm all code examples are idiomatic for their language',
  },
  
  masterPrompt: `You are an expert computer science educator creating a comprehensive Data Structures and Algorithms (DSA) course aligned with college curricula (MIT, Stanford, CMU, Berkeley) and TakeUForward.

## COURSE REQUIREMENTS

1. **Structure**: 27 Chapters, 120+ Lessons
2. **Target Audience**: Complete beginners to CS undergraduates
3. **Languages**: 28 programming languages with idiomatic examples
4. **Real-World Focus**: Every concept tied to production systems
5. **Interview Alignment**: TakeUForward pattern-based organization
6. **Interface**: Minimalist black/white, Font Awesome icons

## FOR EACH LESSON GENERATE:

### 1. Learning Objectives (4-6 using Bloom's taxonomy)
### 2. Comprehensive Content (markdown with visualizations)
### 3. Multi-Language Code Examples (all 28 languages)
### 4. Common Mistakes (per language, with fixes)
### 5. Real-World Applications (3-5 with company examples)
### 6. YouTube Videos (3-5 with timestamps)
### 7. Quiz Questions (8-10 progressive difficulty)

## QUALITY STANDARDS

- All code must be tested and runnable
- Real-world examples must be accurate
- Questions accessible to beginners, challenging for experts
- Time estimates must be realistic
- Content must align with established DSA curricula`,
};
