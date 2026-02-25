import { DSACourse } from '@/types/dsa-course';
import { pointersChapter } from './pointers-chapter';

export const dsaCompleteCourse: DSACourse = {
  id: 'dsa-complete-course',
  title: 'Complete Data Structures & Algorithms Course',
  description: 'A comprehensive, college-aligned DSA course covering every topic from foundational concepts to advanced applications. Includes multi-language code examples, real-world scenarios, and production-grade patterns used by professional developers. Aligned with TakeUForward curriculum and top university CS programs.',
  totalChapters: 27,
  totalLessons: 120,
  totalEstimatedTime: '200-250 hours',
  targetAudience: [
    'Complete beginners with zero programming experience',
    'Computer Science undergraduates',
    'Self-taught programmers preparing for technical interviews',
    'Professional developers seeking to strengthen fundamentals',
  ],
  prerequisites: ['None - course starts from absolute basics'],
  createdAt: new Date().toISOString(),
  chapters: [
    // ============================================================
    // CHAPTER 1: INTRODUCTION TO PROGRAMMING & DSA
    // ============================================================
    {
      id: 'chapter-1',
      number: 1,
      title: 'Introduction to Programming & DSA Fundamentals',
      description: 'Build a solid foundation in programming concepts and understand why Data Structures & Algorithms matter in software development.',
      totalEstimatedTime: '4-5 hours',
      prerequisites: ['None'],
      realWorldOverview: 'Every software application—from mobile apps to enterprise systems—relies on efficient data organization and algorithms. Understanding DSA fundamentals is essential for writing code that scales from hundreds to millions of users.',
      lessons: [
        {
          id: 'ch1-lesson1',
          title: 'What are Data Structures & Algorithms?',
          description: 'Understand the core concepts of DSA and why they are fundamental to computer science and software engineering.',
          objectives: [
            'Define data structures and algorithms in simple terms',
            'Understand why DSA knowledge is essential for software development',
            'Recognize how DSA impacts application performance',
            'Identify real-world applications of DSA in everyday technology',
          ],
          realWorldContext: 'Every Google search, Netflix recommendation, and social media feed relies on sophisticated DSA. Companies like Google, Amazon, and Meta interview candidates extensively on DSA because it directly impacts product performance and user experience.',
          estimatedTime: {
            video: '15-20 minutes',
            practice: '20-30 minutes',
            total: '45-60 minutes',
          },
          content: `# What are Data Structures & Algorithms?

## Introduction

**Data Structures** are ways of organizing and storing data so it can be accessed and modified efficiently. Think of them as containers that hold your data in specific arrangements.

**Algorithms** are step-by-step procedures for solving problems or performing tasks. They are the recipes that tell us how to work with data.

---

## Why DSA Matters

### 1. Performance
The difference between a good and bad algorithm can mean:
- A search taking 1 second vs 1 hour
- An app using 100MB vs 10GB of memory
- A website handling 100 vs 10 million users

### 2. Problem-Solving Skills
DSA teaches you to:
- Break down complex problems into smaller parts
- Choose the right tools for each situation
- Think systematically about efficiency

### 3. Career Opportunities
- Technical interviews at top companies focus heavily on DSA
- Senior engineering roles require DSA knowledge for system design
- Open-source contributions often involve algorithm optimization

---

## Real-World Examples

| Application | Data Structure Used | Why |
|-------------|---------------------|-----|
| Google Maps | Graphs | Finding shortest routes between locations |
| Social Media Feed | Heaps/Priority Queues | Showing most relevant content first |
| Spell Checker | Tries | Fast word lookup and suggestions |
| Database Indexes | B-Trees | Efficient data retrieval |
| Undo Feature | Stacks | Last action reversed first |

---

## The Big Picture

\`\`\`
Problem → Choose Data Structure → Apply Algorithm → Efficient Solution
\`\`\`

Throughout this course, you'll learn to:
1. Identify problem patterns
2. Select appropriate data structures
3. Apply proven algorithms
4. Analyze and optimize solutions`,
          codeExamples: [
            {
              language: 'Python',
              code: `# Simple example: Finding an element in a list
# This demonstrates why algorithm choice matters

# Method 1: Linear Search - O(n)
def linear_search(arr, target):
    """Check each element one by one"""
    for i, element in enumerate(arr):
        if element == target:
            return i
    return -1

# Method 2: Binary Search - O(log n) [requires sorted array]
def binary_search(arr, target):
    """Divide and conquer approach"""
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# Test with 1 million elements
import time
large_list = list(range(1000000))
target = 999999

# Linear search
start = time.time()
linear_search(large_list, target)
print(f"Linear Search: {time.time() - start:.4f} seconds")

# Binary search
start = time.time()
binary_search(large_list, target)
print(f"Binary Search: {time.time() - start:.6f} seconds")

# Output shows binary search is ~100,000x faster!`,
              explanation: 'This example demonstrates why algorithm choice matters. Binary search is exponentially faster than linear search for large datasets.',
            },
            {
              language: 'JavaScript',
              code: `// Simple example: Finding an element in an array
// Demonstrates why algorithm choice matters

// Method 1: Linear Search - O(n)
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

// Method 2: Binary Search - O(log n)
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Performance comparison
const largeArray = Array.from({length: 1000000}, (_, i) => i);
const target = 999999;

console.time('Linear Search');
linearSearch(largeArray, target);
console.timeEnd('Linear Search');

console.time('Binary Search');
binarySearch(largeArray, target);
console.timeEnd('Binary Search');`,
              explanation: 'JavaScript implementation showing the dramatic performance difference between O(n) and O(log n) algorithms.',
            },
            {
              language: 'Java',
              code: `public class SearchComparison {
    // Method 1: Linear Search - O(n)
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
    
    // Method 2: Binary Search - O(log n)
    public static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
    
    public static void main(String[] args) {
        int[] arr = new int[1000000];
        for (int i = 0; i < arr.length; i++) arr[i] = i;
        
        long start = System.nanoTime();
        linearSearch(arr, 999999);
        System.out.println("Linear: " + (System.nanoTime() - start) / 1e6 + "ms");
        
        start = System.nanoTime();
        binarySearch(arr, 999999);
        System.out.println("Binary: " + (System.nanoTime() - start) / 1e6 + "ms");
    }
}`,
              explanation: 'Java implementation with precise timing using System.nanoTime() to demonstrate algorithm efficiency.',
            },
            {
              language: 'C++',
              code: `#include <iostream>
#include <vector>
#include <chrono>
using namespace std;
using namespace chrono;

// Method 1: Linear Search - O(n)
int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

// Method 2: Binary Search - O(log n)
int binarySearch(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> arr(1000000);
    for (int i = 0; i < 1000000; i++) arr[i] = i;
    
    auto start = high_resolution_clock::now();
    linearSearch(arr, 999999);
    auto end = high_resolution_clock::now();
    cout << "Linear: " << duration_cast<microseconds>(end - start).count() << "μs" << endl;
    
    start = high_resolution_clock::now();
    binarySearch(arr, 999999);
    end = high_resolution_clock::now();
    cout << "Binary: " << duration_cast<microseconds>(end - start).count() << "μs" << endl;
    
    return 0;
}`,
              explanation: 'C++ implementation using chrono for high-precision timing. Demonstrates low-level performance characteristics.',
            },
            {
              language: 'Go',
              code: `package main

import (
    "fmt"
    "time"
)

// Linear Search - O(n)
func linearSearch(arr []int, target int) int {
    for i, v := range arr {
        if v == target {
            return i
        }
    }
    return -1
}

// Binary Search - O(log n)
func binarySearch(arr []int, target int) int {
    left, right := 0, len(arr)-1
    for left <= right {
        mid := left + (right-left)/2
        if arr[mid] == target {
            return mid
        } else if arr[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }
    return -1
}

func main() {
    arr := make([]int, 1000000)
    for i := range arr {
        arr[i] = i
    }
    
    start := time.Now()
    linearSearch(arr, 999999)
    fmt.Printf("Linear: %v\\n", time.Since(start))
    
    start = time.Now()
    binarySearch(arr, 999999)
    fmt.Printf("Binary: %v\\n", time.Since(start))
}`,
              explanation: 'Go implementation showing idiomatic Go patterns with built-in timing using time package.',
            },
            {
              language: 'Rust',
              code: `use std::time::Instant;

// Linear Search - O(n)
fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    arr.iter().position(|&x| x == target)
}

// Binary Search - O(log n)
fn binary_search(arr: &[i32], target: i32) -> Option<usize> {
    let mut left = 0;
    let mut right = arr.len();
    while left < right {
        let mid = left + (right - left) / 2;
        if arr[mid] == target {
            return Some(mid);
        } else if arr[mid] < target {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    None
}

fn main() {
    let arr: Vec<i32> = (0..1000000).collect();
    
    let start = Instant::now();
    linear_search(&arr, 999999);
    println!("Linear: {:?}", start.elapsed());
    
    let start = Instant::now();
    binary_search(&arr, 999999);
    println!("Binary: {:?}", start.elapsed());
}`,
              explanation: 'Rust implementation demonstrating memory-safe search algorithms with Option return type.',
            },
          ],
          commonMistakes: [
            {
              language: 'Python',
              wrongCode: `# WRONG: Using linear search on sorted data
def find_user(users, user_id):
    for user in users:  # O(n) - slow for large datasets
        if user.id == user_id:
            return user
    return None`,
              correctCode: `# CORRECT: Use binary search or hash map for sorted/indexed data
def find_user(users_dict, user_id):
    return users_dict.get(user_id)  # O(1) with hash map

# Or with binary search on sorted list
import bisect
def find_user_binary(sorted_users, user_id):
    idx = bisect.bisect_left(sorted_users, user_id, key=lambda u: u.id)
    if idx < len(sorted_users) and sorted_users[idx].id == user_id:
        return sorted_users[idx]
    return None`,
              explanation: 'Choosing the wrong data structure or algorithm can make your code 100,000x slower. Always consider the size of your data when choosing an approach.',
            },
          ],
          realWorldApplications: [
            {
              industry: 'E-Commerce',
              useCase: 'Product Search',
              description: 'Amazon processes millions of product searches per second. Using efficient search algorithms and data structures (like inverted indexes) enables sub-second response times.',
              companies: ['Amazon', 'eBay', 'Shopify'],
            },
            {
              industry: 'Social Media',
              useCase: 'Friend Recommendations',
              description: 'Facebook/Meta uses graph algorithms to suggest friends by analyzing connection patterns among billions of users.',
              companies: ['Meta', 'LinkedIn', 'Twitter'],
            },
            {
              industry: 'Navigation',
              useCase: 'Route Finding',
              description: 'Google Maps uses Dijkstra and A* algorithms to find optimal routes among millions of road segments in real-time.',
              companies: ['Google', 'Apple', 'Uber'],
            },
          ],
          youtubeVideos: [
            {
              videoId: '8hly31xKli0',
              title: 'Data Structures Easy to Advanced Course - Full Tutorial',
              description: 'Comprehensive introduction to data structures from freeCodeCamp, covering fundamentals to advanced topics.',
              thumbnail: 'https://i.ytimg.com/vi/8hly31xKli0/mqdefault.jpg',
              channelTitle: 'freeCodeCamp.org',
              language: 'English',
              duration: '8 hours (watch first 30 min)',
              level: 'beginner',
              timestamps: [
                { time: '0:00', topic: 'Introduction to Data Structures' },
                { time: '8:25', topic: 'What is a Data Structure?' },
                { time: '14:40', topic: 'Abstract Data Types' },
              ],
            },
            {
              videoId: 'BBpAmxU_NQo',
              title: 'Data Structures & Algorithms - CS Dojo',
              description: 'Beginner-friendly introduction explaining why DSA matters and how to approach learning them.',
              thumbnail: 'https://i.ytimg.com/vi/BBpAmxU_NQo/mqdefault.jpg',
              channelTitle: 'CS Dojo',
              language: 'English',
              duration: '15 minutes',
              level: 'beginner',
            },
            {
              videoId: 'bum_19loj9A',
              title: 'What Are Data Structures?',
              description: 'Visual and intuitive explanation of data structures with real-world analogies.',
              thumbnail: 'https://i.ytimg.com/vi/bum_19loj9A/mqdefault.jpg',
              channelTitle: 'Computerphile',
              language: 'English',
              duration: '10 minutes',
              level: 'beginner',
            },
          ],
          quiz: [
            {
              id: 'ch1-l1-q1',
              question: 'What is a data structure?',
              options: [
                'A programming language',
                'A way to organize and store data for efficient access',
                'A type of computer hardware',
                'A software application',
              ],
              correctAnswer: 1,
              explanation: 'A data structure is a way to organize and store data so it can be accessed and modified efficiently. Different data structures are suited for different kinds of applications.',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch1-l1-q2',
              question: 'What is an algorithm?',
              options: [
                'A type of data structure',
                'A step-by-step procedure for solving a problem',
                'A programming language',
                'A computer virus',
              ],
              correctAnswer: 1,
              explanation: 'An algorithm is a step-by-step procedure or set of rules for solving a problem or accomplishing a task. Algorithms work with data structures to process information.',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch1-l1-q3',
              question: 'Why is algorithm efficiency important in real-world applications?',
              options: [
                'It only matters for academic purposes',
                'Efficient algorithms save time, memory, and can handle larger datasets',
                'Algorithm efficiency does not affect user experience',
                'All algorithms perform the same regardless of implementation',
              ],
              correctAnswer: 1,
              explanation: 'Algorithm efficiency directly impacts application performance. An inefficient algorithm might take hours to process data that an efficient one handles in seconds. This affects user experience, infrastructure costs, and scalability.',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch1-l1-q4',
              question: 'A company needs to store user data where each user has a unique ID and they need instant O(1) lookup by ID. Which data structure would be most appropriate?',
              options: [
                'Array/List',
                'Hash Map/Dictionary',
                'Linked List',
                'Binary Tree',
              ],
              correctAnswer: 1,
              explanation: 'A Hash Map (Dictionary) provides O(1) average-case lookup by key, making it ideal for instant access by unique ID. Arrays require O(n) search, linked lists require O(n) traversal, and binary trees require O(log n) search.',
              difficulty: 'intermediate',
              type: 'real-world-scenario',
            },
            {
              id: 'ch1-l1-q5',
              question: 'Google Maps needs to find the shortest route between two locations. Which algorithmic approach is most suitable?',
              options: [
                'Linear search through all possible routes',
                'Graph traversal with shortest path algorithms (Dijkstra/A*)',
                'Sorting all locations alphabetically',
                'Using a stack to store locations',
              ],
              correctAnswer: 1,
              explanation: 'Maps are represented as graphs where locations are nodes and roads are edges. Dijkstra\'s algorithm and A* are designed specifically for finding shortest paths in graphs, which is why navigation apps use these algorithms.',
              difficulty: 'intermediate',
              type: 'real-world-scenario',
            },
            {
              id: 'ch1-l1-q6',
              question: 'If binary search is O(log n) and linear search is O(n), how many comparisons would binary search need for a sorted array of 1,000,000 elements in the worst case?',
              options: [
                '1,000,000',
                '500,000',
                'About 20',
                'About 100',
              ],
              correctAnswer: 2,
              explanation: 'Binary search has O(log n) complexity. log₂(1,000,000) ≈ 20. So binary search needs at most about 20 comparisons, while linear search might need all 1,000,000 comparisons.',
              difficulty: 'intermediate',
              type: 'multiple-choice',
            },
            {
              id: 'ch1-l1-q7',
              question: 'Write a function that finds the maximum element in an array. What is the minimum time complexity possible for this problem?',
              options: [
                'O(1) - constant time',
                'O(log n) - logarithmic time',
                'O(n) - linear time',
                'O(n²) - quadratic time',
              ],
              correctAnswer: 2,
              explanation: 'To find the maximum, you must examine every element at least once (what if the max is the last element?). Therefore, the minimum time complexity is O(n). You cannot do better because you need to see all elements.',
              difficulty: 'advanced',
              type: 'code-based',
              codeExamples: [
                {
                  language: 'Python',
                  code: `def find_max(arr):
    if not arr:
        return None
    maximum = arr[0]
    for num in arr:  # Must check every element - O(n)
        if num > maximum:
            maximum = num
    return maximum`,
                  explanation: 'We must iterate through all elements to guarantee finding the maximum.',
                },
              ],
            },
          ],
        },
      ],
    },

    // ============================================================
    // CHAPTER 2: BIG O NOTATION & COMPLEXITY ANALYSIS
    // ============================================================
    {
      id: 'chapter-2',
      number: 2,
      title: 'Big O Notation & Complexity Analysis',
      description: 'Learn to analyze algorithm efficiency using Big O notation - the universal language for describing algorithm performance.',
      totalEstimatedTime: '5-6 hours',
      prerequisites: ['Chapter 1: Introduction to DSA'],
      realWorldOverview: 'Technical interviews at top companies always test Big O understanding. Professional developers use complexity analysis to make architectural decisions, choose between algorithms, and identify performance bottlenecks in production systems.',
      lessons: [
        {
          id: 'ch2-lesson1',
          title: 'Understanding Big O Notation',
          description: 'Master the fundamentals of Big O notation and learn to analyze time and space complexity.',
          objectives: [
            'Understand what Big O notation represents',
            'Identify common complexity classes (O(1), O(log n), O(n), O(n²), etc.)',
            'Analyze simple algorithms for time complexity',
            'Understand space complexity and memory usage',
          ],
          realWorldContext: 'When your database query takes 30 seconds instead of 30 milliseconds, understanding Big O helps you diagnose whether the problem is algorithmic (fixable with code changes) or requires infrastructure scaling.',
          estimatedTime: {
            video: '20-25 minutes',
            practice: '30-40 minutes',
            total: '60-75 minutes',
          },
          content: `# Understanding Big O Notation

## What is Big O?

**Big O notation** describes the upper bound of an algorithm's growth rate. It tells us how the runtime or space requirements grow as the input size increases.

Think of it as answering: "In the worst case, how does performance scale?"

---

## Why "Big O" and Not Exact Time?

Exact time depends on:
- CPU speed
- Programming language
- Operating system
- Current system load

Big O abstracts these away to focus on **how the algorithm scales**.

---

## Common Complexity Classes

| Notation | Name | Example | 1,000 items | 1,000,000 items |
|----------|------|---------|-------------|-----------------|
| O(1) | Constant | Array access | 1 op | 1 op |
| O(log n) | Logarithmic | Binary search | ~10 ops | ~20 ops |
| O(n) | Linear | Linear search | 1,000 ops | 1,000,000 ops |
| O(n log n) | Linearithmic | Merge sort | ~10,000 ops | ~20,000,000 ops |
| O(n²) | Quadratic | Nested loops | 1,000,000 ops | 1,000,000,000,000 ops |
| O(2ⁿ) | Exponential | Recursive fibonacci | Impractical | Impossible |

---

## Analyzing Code

### O(1) - Constant Time
\`\`\`python
def get_first(arr):
    return arr[0]  # Always one operation
\`\`\`

### O(n) - Linear Time
\`\`\`python
def find_sum(arr):
    total = 0
    for num in arr:  # n iterations
        total += num
    return total
\`\`\`

### O(n²) - Quadratic Time
\`\`\`python
def print_pairs(arr):
    for i in arr:      # n iterations
        for j in arr:  # × n iterations = n²
            print(i, j)
\`\`\`

---

## Rules for Calculating Big O

1. **Drop constants**: O(2n) → O(n)
2. **Drop lower-order terms**: O(n² + n) → O(n²)
3. **Consider worst case**: Array search = O(n) even if found early
4. **Different inputs = different variables**: O(n + m), not O(n)

---

## Space Complexity

Space complexity measures memory usage as input grows.

\`\`\`python
# O(1) space - only uses fixed variables
def sum_array(arr):
    total = 0  # One variable regardless of input size
    for num in arr:
        total += num
    return total

# O(n) space - creates array proportional to input
def double_array(arr):
    result = []  # New array that grows with input
    for num in arr:
        result.append(num * 2)
    return result
\`\`\``,
          codeExamples: [
            {
              language: 'Python',
              code: `# Big O Complexity Examples

# O(1) - Constant Time
def constant_time(arr):
    """Accessing by index is always O(1)"""
    if len(arr) > 0:
        return arr[0]
    return None

# O(log n) - Logarithmic Time
def logarithmic_time(arr, target):
    """Binary search halves the search space each step"""
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# O(n) - Linear Time
def linear_time(arr, target):
    """Must potentially check every element"""
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

# O(n log n) - Linearithmic Time
def merge_sort(arr):
    """Divide and conquer: log n levels, n work per level"""
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result

# O(n²) - Quadratic Time
def quadratic_time(arr):
    """Nested loops over same array"""
    pairs = []
    for i in range(len(arr)):
        for j in range(len(arr)):
            pairs.append((arr[i], arr[j]))
    return pairs

# O(2^n) - Exponential Time
def fibonacci_exponential(n):
    """Each call spawns 2 more calls - very slow!"""
    if n <= 1:
        return n
    return fibonacci_exponential(n-1) + fibonacci_exponential(n-2)

# O(n) - Linear Time (efficient fibonacci)
def fibonacci_linear(n):
    """Using dynamic programming - much faster!"""
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
              explanation: 'Complete examples of each common complexity class in Python with explanations.',
            },
            {
              language: 'JavaScript',
              code: `// Big O Complexity Examples

// O(1) - Constant Time
function constantTime(arr) {
    return arr.length > 0 ? arr[0] : null;
}

// O(log n) - Logarithmic Time
function logarithmicTime(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// O(n) - Linear Time
function linearTime(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

// O(n log n) - Linearithmic Time
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    return [...result, ...left.slice(i), ...right.slice(j)];
}

// O(n²) - Quadratic Time
function quadraticTime(arr) {
    const pairs = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            pairs.push([arr[i], arr[j]]);
        }
    }
    return pairs;
}`,
              explanation: 'JavaScript implementations of common complexity patterns.',
            },
            {
              language: 'Java',
              code: `import java.util.*;

public class BigOExamples {
    // O(1) - Constant Time
    public static Integer constantTime(int[] arr) {
        return arr.length > 0 ? arr[0] : null;
    }
    
    // O(log n) - Logarithmic Time
    public static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
    
    // O(n) - Linear Time
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
    
    // O(n²) - Quadratic Time
    public static List<int[]> findPairs(int[] arr) {
        List<int[]> pairs = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            for (int j = 0; j < arr.length; j++) {
                pairs.add(new int[]{arr[i], arr[j]});
            }
        }
        return pairs;
    }
}`,
              explanation: 'Java implementations showing different complexity classes with proper typing.',
            },
          ],
          commonMistakes: [
            {
              language: 'Python',
              wrongCode: `# WRONG: Confusing O(n) with O(n²)
def find_duplicates(arr):
    duplicates = []
    for i in range(len(arr)):
        if arr[i] in duplicates:  # 'in' on list is O(n)!
            continue
        for j in range(i + 1, len(arr)):
            if arr[i] == arr[j]:
                duplicates.append(arr[i])
                break
    return duplicates
# This is actually O(n²) due to the 'in' check on list!`,
              correctCode: `# CORRECT: Using set for O(1) lookups
def find_duplicates(arr):
    seen = set()
    duplicates = set()
    for num in arr:  # O(n)
        if num in seen:  # O(1) for set lookup
            duplicates.add(num)
        seen.add(num)
    return list(duplicates)
# This is O(n) - much better!`,
              explanation: 'The "in" operator is O(n) for lists but O(1) for sets. This hidden complexity can make your O(n) algorithm actually O(n²).',
            },
          ],
          realWorldApplications: [
            {
              industry: 'Database Systems',
              useCase: 'Query Optimization',
              description: 'Database query planners analyze Big O complexity of different execution plans to choose the most efficient one for each query.',
              companies: ['PostgreSQL', 'MySQL', 'MongoDB'],
            },
            {
              industry: 'Technical Interviews',
              useCase: 'Algorithm Evaluation',
              description: 'FAANG companies evaluate candidates on their ability to analyze and optimize algorithm complexity during coding interviews.',
              companies: ['Google', 'Amazon', 'Meta', 'Apple'],
            },
          ],
          youtubeVideos: [
            {
              videoId: 'v4cd1O4zkGw',
              title: 'Big-O Notation - For Coding Interviews',
              description: 'Clear explanation of Big O with interview-focused examples.',
              thumbnail: 'https://i.ytimg.com/vi/v4cd1O4zkGw/mqdefault.jpg',
              channelTitle: 'NeetCode',
              language: 'English',
              duration: '12 minutes',
              level: 'beginner',
            },
            {
              videoId: 'BgLTDT03QtU',
              title: 'Big O Notation - Full Course',
              description: 'Comprehensive Big O tutorial from freeCodeCamp.',
              thumbnail: 'https://i.ytimg.com/vi/BgLTDT03QtU/mqdefault.jpg',
              channelTitle: 'freeCodeCamp.org',
              language: 'English',
              duration: '24 minutes',
              level: 'beginner',
            },
            {
              videoId: 'Mo4vesaut8g',
              title: 'Big O Notation - CS50',
              description: 'Harvard CS50 lecture on algorithmic complexity.',
              thumbnail: 'https://i.ytimg.com/vi/Mo4vesaut8g/mqdefault.jpg',
              channelTitle: 'CS50',
              language: 'English',
              duration: '18 minutes',
              level: 'intermediate',
            },
          ],
          quiz: [
            {
              id: 'ch2-l1-q1',
              question: 'What does O(n) mean?',
              options: [
                'The algorithm always takes n seconds',
                'The runtime grows linearly with input size',
                'The algorithm uses n bytes of memory',
                'The algorithm has n lines of code',
              ],
              correctAnswer: 1,
              explanation: 'O(n) means the algorithm\'s runtime grows linearly with the input size. If the input doubles, the runtime approximately doubles.',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch2-l1-q2',
              question: 'What is the time complexity of accessing an array element by index (arr[5])?',
              options: [
                'O(n)',
                'O(log n)',
                'O(1)',
                'O(n²)',
              ],
              correctAnswer: 2,
              explanation: 'Array access by index is O(1) because arrays are stored in contiguous memory. The computer can calculate the exact memory address using: base_address + (index × element_size).',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch2-l1-q3',
              question: 'What is the time complexity of this code?\n\nfor i in range(n):\n    for j in range(n):\n        print(i, j)',
              options: [
                'O(n)',
                'O(2n)',
                'O(n²)',
                'O(log n)',
              ],
              correctAnswer: 2,
              explanation: 'Nested loops that both iterate n times result in O(n × n) = O(n²). The inner loop runs n times for each of the n iterations of the outer loop.',
              difficulty: 'intermediate',
              type: 'code-based',
            },
            {
              id: 'ch2-l1-q4',
              question: 'Which is more efficient for large datasets?',
              options: [
                'O(n²) algorithm',
                'O(n log n) algorithm',
                'They are the same',
                'Depends on the constants',
              ],
              correctAnswer: 1,
              explanation: 'O(n log n) is more efficient than O(n²) for large datasets. For n = 1,000,000: O(n²) = 10¹² operations, while O(n log n) ≈ 20 million operations.',
              difficulty: 'intermediate',
              type: 'multiple-choice',
            },
            {
              id: 'ch2-l1-q5',
              question: 'A database needs to search through 1 billion records. The current linear search takes 10 minutes. If you switch to binary search (on sorted data), approximately how long would it take?',
              options: [
                '5 minutes (half)',
                'About 30 comparisons (fraction of a second)',
                '1 minute',
                'The same time',
              ],
              correctAnswer: 1,
              explanation: 'Binary search is O(log n). log₂(1 billion) ≈ 30. So binary search needs only about 30 comparisons instead of 1 billion, reducing time from minutes to milliseconds.',
              difficulty: 'advanced',
              type: 'real-world-scenario',
            },
          ],
        },
      ],
    },

    // ============================================================
    // CHAPTER 3: ARRAYS & STRINGS
    // ============================================================
    {
      id: 'chapter-3',
      number: 3,
      title: 'Arrays & Strings',
      description: 'Master the most fundamental data structures - arrays and strings - and learn essential manipulation techniques.',
      totalEstimatedTime: '8-10 hours',
      prerequisites: ['Chapter 1-2'],
      realWorldOverview: 'Arrays are the backbone of data processing. From image pixels to user lists to time-series data, arrays appear everywhere. String manipulation is essential for text processing, data validation, and user input handling.',
      lessons: [
        {
          id: 'ch3-lesson1',
          title: 'Array Fundamentals & Operations',
          description: 'Learn array basics, common operations, and their time complexities.',
          objectives: [
            'Understand array memory layout and access patterns',
            'Master common array operations (insert, delete, search)',
            'Analyze time complexity of array operations',
            'Implement array-based problem solutions',
          ],
          realWorldContext: 'Arrays store everything from user lists in applications to pixel data in images. Understanding array operations is essential for efficient data processing.',
          estimatedTime: {
            video: '20 minutes',
            practice: '40 minutes',
            total: '60-70 minutes',
          },
          content: `# Array Fundamentals & Operations

## What is an Array?

An **array** is a collection of elements stored in contiguous memory locations. Each element can be accessed directly using its index.

\`\`\`
Index:    0     1     2     3     4
Values: [10]  [20]  [30]  [40]  [50]
Memory: 1000  1004  1008  1012  1016  (addresses for int)
\`\`\`

---

## Why Arrays Matter

1. **O(1) Random Access**: Access any element instantly by index
2. **Cache Efficiency**: Contiguous memory = better CPU cache performance
3. **Foundation**: Most data structures (strings, lists, matrices) use arrays internally

---

## Time Complexity of Array Operations

| Operation | Time Complexity | Notes |
|-----------|-----------------|-------|
| Access by index | O(1) | Constant time |
| Search (unsorted) | O(n) | Must check each element |
| Search (sorted) | O(log n) | Binary search |
| Insert at end | O(1) | Amortized for dynamic arrays |
| Insert at beginning | O(n) | Must shift all elements |
| Delete from end | O(1) | Simple |
| Delete from beginning | O(n) | Must shift all elements |

---

## Dynamic vs Static Arrays

### Static Arrays (C, C++)
- Fixed size declared at compile time
- Cannot grow or shrink
- More memory efficient

### Dynamic Arrays (Python list, JavaScript array, Java ArrayList)
- Can grow and shrink
- Automatic resizing (typically 2x when full)
- Slight overhead for flexibility`,
          codeExamples: [
            {
              language: 'Python',
              code: `# Array Operations in Python (using lists)

# Creation
arr = [1, 2, 3, 4, 5]
arr_empty = []
arr_sized = [0] * 10  # [0, 0, 0, ..., 0]

# Access - O(1)
first = arr[0]      # 1
last = arr[-1]      # 5
middle = arr[2]     # 3

# Modification - O(1)
arr[0] = 100        # [100, 2, 3, 4, 5]

# Append - O(1) amortized
arr.append(6)       # [100, 2, 3, 4, 5, 6]

# Insert at index - O(n)
arr.insert(0, 0)    # [0, 100, 2, 3, 4, 5, 6]

# Delete - O(n) for beginning/middle, O(1) for end
arr.pop()           # Removes last - O(1)
arr.pop(0)          # Removes first - O(n)
arr.remove(3)       # Removes first occurrence of 3 - O(n)

# Search - O(n)
index = arr.index(4) if 4 in arr else -1

# Slicing - O(k) where k is slice size
sub = arr[1:4]      # Elements from index 1 to 3

# Length - O(1)
size = len(arr)

# Iteration - O(n)
for element in arr:
    print(element)

# Common patterns
# Two pointers
def reverse_array(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1
    return arr

# Sliding window
def max_sum_subarray(arr, k):
    """Find max sum of k consecutive elements"""
    if len(arr) < k:
        return None
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum`,
              explanation: 'Comprehensive Python array operations with complexity annotations.',
            },
            {
              language: 'JavaScript',
              code: `// Array Operations in JavaScript

// Creation
const arr = [1, 2, 3, 4, 5];
const arrEmpty = [];
const arrSized = new Array(10).fill(0);

// Access - O(1)
const first = arr[0];       // 1
const last = arr[arr.length - 1];  // 5

// Modification - O(1)
arr[0] = 100;

// Push (append) - O(1) amortized
arr.push(6);

// Unshift (insert at beginning) - O(n)
arr.unshift(0);

// Pop (remove last) - O(1)
arr.pop();

// Shift (remove first) - O(n)
arr.shift();

// Splice (insert/delete at index) - O(n)
arr.splice(2, 1);     // Remove 1 element at index 2
arr.splice(1, 0, 99); // Insert 99 at index 1

// Search - O(n)
const index = arr.indexOf(4);
const found = arr.includes(4);  // boolean

// Find with condition - O(n)
const even = arr.find(x => x % 2 === 0);
const evenIndex = arr.findIndex(x => x % 2 === 0);

// Slice - O(k)
const sub = arr.slice(1, 4);

// Common patterns
function reverseArray(arr) {
    let left = 0, right = arr.length - 1;
    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
    return arr;
}

function maxSumSubarray(arr, k) {
    if (arr.length < k) return null;
    let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
    let maxSum = windowSum;
    for (let i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`,
              explanation: 'JavaScript array operations with ES6+ syntax and patterns.',
            },
            {
              language: 'C++',
              code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // Static array
    int staticArr[5] = {1, 2, 3, 4, 5};
    
    // Dynamic array (vector)
    vector<int> arr = {1, 2, 3, 4, 5};
    vector<int> arrEmpty;
    vector<int> arrSized(10, 0);  // 10 zeros
    
    // Access - O(1)
    int first = arr[0];
    int last = arr.back();
    int atIndex = arr.at(2);  // Bounds-checked
    
    // Modification - O(1)
    arr[0] = 100;
    
    // Push back - O(1) amortized
    arr.push_back(6);
    
    // Insert at position - O(n)
    arr.insert(arr.begin(), 0);  // Insert at beginning
    arr.insert(arr.begin() + 2, 99);  // Insert at index 2
    
    // Pop back - O(1)
    arr.pop_back();
    
    // Erase - O(n)
    arr.erase(arr.begin());  // Remove first
    arr.erase(arr.begin() + 2);  // Remove at index 2
    
    // Search - O(n)
    auto it = find(arr.begin(), arr.end(), 4);
    int index = (it != arr.end()) ? distance(arr.begin(), it) : -1;
    
    // Size - O(1)
    int size = arr.size();
    
    // Iteration
    for (int& x : arr) {
        cout << x << " ";
    }
    
    // Two pointers - reverse
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
    
    return 0;
}`,
              explanation: 'C++ array operations using both static arrays and vectors.',
            },
            {
              language: 'Java',
              code: `import java.util.*;

public class ArrayOperations {
    public static void main(String[] args) {
        // Static array
        int[] staticArr = {1, 2, 3, 4, 5};
        int[] staticSized = new int[10];
        
        // Dynamic array (ArrayList)
        ArrayList<Integer> arr = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));
        ArrayList<Integer> arrEmpty = new ArrayList<>();
        
        // Access - O(1)
        int first = arr.get(0);
        int last = arr.get(arr.size() - 1);
        
        // Modification - O(1)
        arr.set(0, 100);
        
        // Add at end - O(1) amortized
        arr.add(6);
        
        // Add at index - O(n)
        arr.add(0, 0);  // Insert at beginning
        
        // Remove - O(n)
        arr.remove(0);  // Remove at index 0
        arr.remove(Integer.valueOf(3));  // Remove first occurrence of 3
        
        // Search - O(n)
        int index = arr.indexOf(4);
        boolean contains = arr.contains(4);
        
        // Size - O(1)
        int size = arr.size();
        
        // Iteration
        for (int x : arr) {
            System.out.println(x);
        }
        
        // Convert to array
        Integer[] asArray = arr.toArray(new Integer[0]);
        
        // Sort - O(n log n)
        Collections.sort(arr);
    }
    
    // Two pointers - reverse
    public static void reverse(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }
}`,
              explanation: 'Java array operations using both primitive arrays and ArrayList.',
            },
            {
              language: 'Go',
              code: `package main

import (
    "fmt"
    "sort"
)

func main() {
    // Array (fixed size)
    var staticArr [5]int = [5]int{1, 2, 3, 4, 5}
    
    // Slice (dynamic array)
    arr := []int{1, 2, 3, 4, 5}
    arrEmpty := []int{}
    arrSized := make([]int, 10)  // 10 zeros
    
    // Access - O(1)
    first := arr[0]
    last := arr[len(arr)-1]
    
    // Modification - O(1)
    arr[0] = 100
    
    // Append - O(1) amortized
    arr = append(arr, 6)
    
    // Insert at index - O(n)
    insertAt := func(a []int, index int, value int) []int {
        a = append(a, 0)
        copy(a[index+1:], a[index:])
        a[index] = value
        return a
    }
    arr = insertAt(arr, 0, 0)
    
    // Delete at index - O(n)
    deleteAt := func(a []int, index int) []int {
        return append(a[:index], a[index+1:]...)
    }
    arr = deleteAt(arr, 0)
    
    // Search - O(n)
    indexOf := func(a []int, target int) int {
        for i, v := range a {
            if v == target {
                return i
            }
        }
        return -1
    }
    idx := indexOf(arr, 4)
    
    // Length - O(1)
    size := len(arr)
    
    // Iteration
    for i, v := range arr {
        fmt.Printf("Index %d: %d\\n", i, v)
    }
    
    // Sort - O(n log n)
    sort.Ints(arr)
    
    fmt.Println(staticArr, arrEmpty, arrSized, first, last, idx, size)
}

// Two pointers - reverse
func reverse(arr []int) {
    left, right := 0, len(arr)-1
    for left < right {
        arr[left], arr[right] = arr[right], arr[left]
        left++
        right--
    }
}`,
              explanation: 'Go array and slice operations with idiomatic patterns.',
            },
            {
              language: 'Rust',
              code: `fn main() {
    // Array (fixed size, stack allocated)
    let static_arr: [i32; 5] = [1, 2, 3, 4, 5];
    
    // Vector (dynamic array, heap allocated)
    let mut arr = vec![1, 2, 3, 4, 5];
    let arr_empty: Vec<i32> = Vec::new();
    let arr_sized = vec![0; 10];  // 10 zeros
    
    // Access - O(1)
    let first = arr[0];
    let last = arr[arr.len() - 1];
    let safe_access = arr.get(2);  // Returns Option<&i32>
    
    // Modification - O(1)
    arr[0] = 100;
    
    // Push - O(1) amortized
    arr.push(6);
    
    // Insert at index - O(n)
    arr.insert(0, 0);
    
    // Pop - O(1)
    let popped = arr.pop();  // Returns Option<i32>
    
    // Remove at index - O(n)
    let removed = arr.remove(0);
    
    // Search - O(n)
    let index = arr.iter().position(|&x| x == 4);
    let contains = arr.contains(&4);
    
    // Length - O(1)
    let size = arr.len();
    
    // Iteration
    for (i, &value) in arr.iter().enumerate() {
        println!("Index {}: {}", i, value);
    }
    
    // Sort - O(n log n)
    arr.sort();
    
    println!("{:?} {:?} {:?}", static_arr, arr_empty, arr_sized);
    println!("{} {} {:?} {:?} {:?} {}", first, last, safe_access, index, contains, size);
}

// Two pointers - reverse
fn reverse<T>(arr: &mut [T]) {
    let (mut left, mut right) = (0, arr.len().saturating_sub(1));
    while left < right {
        arr.swap(left, right);
        left += 1;
        right -= 1;
    }
}`,
              explanation: 'Rust array and vector operations with memory-safe patterns.',
            },
          ],
          commonMistakes: [
            {
              language: 'Python',
              wrongCode: `# WRONG: Modifying list while iterating
def remove_evens(arr):
    for num in arr:
        if num % 2 == 0:
            arr.remove(num)  # Skips elements!
    return arr

# Test: [1, 2, 3, 4, 5, 6] → Expected: [1, 3, 5]
# Actual: [1, 3, 5] sometimes, but unreliable!`,
              correctCode: `# CORRECT: Create new list or iterate backwards
def remove_evens(arr):
    return [num for num in arr if num % 2 != 0]

# Or iterate backwards if modifying in place
def remove_evens_inplace(arr):
    for i in range(len(arr) - 1, -1, -1):
        if arr[i] % 2 == 0:
            arr.pop(i)
    return arr`,
              explanation: 'Modifying a list while iterating forward causes index shifting, leading to skipped elements. Use list comprehension or iterate backwards.',
            },
          ],
          realWorldApplications: [
            {
              industry: 'Image Processing',
              useCase: 'Pixel Data Storage',
              description: 'Images are stored as 2D arrays of pixels. Each pixel\'s RGB values are accessed by [row][column] indexing for manipulation.',
              companies: ['Adobe', 'Canva', 'Figma'],
            },
            {
              industry: 'Finance',
              useCase: 'Time Series Data',
              description: 'Stock prices, transaction logs, and financial metrics are stored in arrays indexed by time for efficient historical analysis.',
              companies: ['Bloomberg', 'Robinhood', 'Stripe'],
            },
          ],
          youtubeVideos: [
            {
              videoId: 'QJNwK2uJyGs',
              title: 'Arrays Data Structure - Full Course',
              description: 'Comprehensive array tutorial covering all operations.',
              thumbnail: 'https://i.ytimg.com/vi/QJNwK2uJyGs/mqdefault.jpg',
              channelTitle: 'freeCodeCamp.org',
              language: 'English',
              duration: '45 minutes',
              level: 'beginner',
            },
            {
              videoId: 'eNo4WbtpL7Q',
              title: 'Array Operations in Different Languages',
              description: 'Comparison of array operations across programming languages.',
              thumbnail: 'https://i.ytimg.com/vi/eNo4WbtpL7Q/mqdefault.jpg',
              channelTitle: 'Tech With Tim',
              language: 'English',
              duration: '20 minutes',
              level: 'beginner',
            },
          ],
          quiz: [
            {
              id: 'ch3-l1-q1',
              question: 'What is the time complexity of accessing arr[100] in an array?',
              options: ['O(100)', 'O(n)', 'O(1)', 'O(log n)'],
              correctAnswer: 2,
              explanation: 'Array access by index is always O(1) because the memory address is calculated directly: base_address + (index × element_size). The index value doesn\'t affect the time.',
              difficulty: 'beginner',
              type: 'multiple-choice',
            },
            {
              id: 'ch3-l1-q2',
              question: 'Why is inserting at the beginning of an array O(n)?',
              options: [
                'The computer needs to find the beginning',
                'All existing elements must be shifted right',
                'Memory needs to be reallocated',
                'The index must be calculated',
              ],
              correctAnswer: 1,
              explanation: 'To insert at index 0, every existing element must move one position to the right to make space. This requires n shift operations, hence O(n).',
              difficulty: 'intermediate',
              type: 'multiple-choice',
            },
            {
              id: 'ch3-l1-q3',
              question: 'A web application stores user sessions in an array and needs to frequently add/remove sessions at both ends. What\'s the performance concern?',
              options: [
                'No concern - arrays handle this well',
                'Adding at the end is slow',
                'Removing from the beginning is O(n), causing slowdowns',
                'Memory usage is too high',
              ],
              correctAnswer: 2,
              explanation: 'While adding at the end is O(1), removing from the beginning is O(n) because all elements shift. For frequent operations at both ends, a deque (double-ended queue) would be more efficient.',
              difficulty: 'advanced',
              type: 'real-world-scenario',
            },
          ],
        },
      ],
    },
    // Include Pointers & Memory Management chapter
    pointersChapter,
  ],
};
