import { Course } from '@/types/course';

export const cppPointersCourse: Course = {
  id: 'cpp-pointers-complete',
  title: 'Complete C++ Pointers Course',
  topic: 'C++ Pointers',
  description: 'A comprehensive 3-lesson course covering C++ pointers from fundamentals to advanced applications. Designed for complete beginners and computer science undergraduates, this course provides structured learning with embedded videos from top educators and integrated assessments.',
  difficulty: 'beginner',
  estimatedDuration: '45-60 minutes',
  createdAt: new Date().toISOString(),
  lessons: [
    // ==================== LESSON 1: BASICS ====================
    {
      id: 'lesson-1',
      title: 'Lesson 1: Introduction to Pointers & Declaration Syntax',
      description: 'Understand what pointers are, why they matter in C++, and how to declare them correctly.',
      objectives: [
        'Understand what pointers are and why they are essential in C++',
        'Learn pointer declaration syntax and the * operator',
        'Differentiate between a variable, its address, and a pointer',
        'Declare and initialize pointers to different data types',
      ],
      content: `# Lesson 1: Introduction to Pointers & Declaration Syntax

## Learning Objective
**"Understand what pointers are and how to declare them in C++"**

---

## What is a Pointer?

A **pointer** is a variable that stores the **memory address** of another variable. Instead of holding a direct value like \`42\` or \`"hello"\`, a pointer holds the location in memory where that value is stored.

Think of it like this:
- A regular variable is like a house (it contains something)
- A pointer is like the address of that house (it tells you where to find it)

### Why Do We Need Pointers?

1. **Efficient Memory Usage** - Pass large data without copying
2. **Dynamic Memory Allocation** - Create variables at runtime
3. **Data Structures** - Build linked lists, trees, graphs
4. **Function Parameters** - Modify original variables in functions

---

## Pointer Declaration Syntax

\`\`\`cpp
// Basic syntax: dataType* pointerName;
int* ptr;        // Pointer to an integer
double* dPtr;    // Pointer to a double
char* cPtr;      // Pointer to a character

// The * can be placed in different positions (all equivalent):
int* ptr1;       // Style 1: Emphasizes "pointer to int"
int *ptr2;       // Style 2: Traditional C style
int * ptr3;      // Style 3: Spaced (less common)
\`\`\`

---

## Getting a Variable's Address: The & Operator

The **address-of operator** (\`&\`) returns the memory address of a variable:

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    int number = 42;
    
    cout << "Value of number: " << number << endl;
    cout << "Address of number: " << &number << endl;
    
    // Store the address in a pointer
    int* ptr = &number;
    
    cout << "Value stored in ptr: " << ptr << endl;
    cout << "ptr points to value: " << *ptr << endl;
    
    return 0;
}
\`\`\`

**Output:**
\`\`\`
Value of number: 42
Address of number: 0x7ffd5e8e3a4c
Value stored in ptr: 0x7ffd5e8e3a4c
ptr points to value: 42
\`\`\`

---

## Key Terminology

| Term | Symbol | Meaning |
|------|--------|---------|
| Pointer Declaration | \`int* ptr\` | Creates a pointer variable |
| Address-of Operator | \`&variable\` | Gets the memory address |
| Dereference Operator | \`*ptr\` | Gets the value at the address |
| Null Pointer | \`nullptr\` | Pointer pointing to nothing |

---

## Common Beginner Mistakes

\`\`\`cpp
// ❌ WRONG: Uninitialized pointer (dangerous!)
int* ptr;
*ptr = 10;  // Undefined behavior!

// ✅ CORRECT: Initialize pointer before use
int value = 10;
int* ptr = &value;

// ✅ CORRECT: Initialize to nullptr if not ready
int* ptr = nullptr;
\`\`\`

---

## Summary

- A pointer stores a memory address, not a direct value
- Use \`*\` to declare a pointer: \`int* ptr;\`
- Use \`&\` to get a variable's address: \`ptr = &variable;\`
- Use \`*\` to dereference (get value): \`*ptr\`
- Always initialize pointers before use

**Estimated Time:** 15-20 minutes (content + videos + quiz)`,
      youtubeVideos: [
        {
          videoId: 'DTxHyVn0ODg',
          title: 'Pointers in C++',
          description: 'The Cherno explains pointers from the ground up - what they are, why we use them, and how to declare them. Perfect for beginners.',
          thumbnail: 'https://i.ytimg.com/vi/DTxHyVn0ODg/mqdefault.jpg',
          channelTitle: 'The Cherno',
        },
        {
          videoId: 'h-HBipu_1P0',
          title: 'Introduction to Pointers in C++',
          description: 'Neso Academy provides a clear, academic introduction to pointers with visual memory diagrams. Ideal for CS undergraduates.',
          thumbnail: 'https://i.ytimg.com/vi/h-HBipu_1P0/mqdefault.jpg',
          channelTitle: 'Neso Academy',
        },
        {
          videoId: 'zuegQmMdy8M',
          title: 'Pointers in C / C++ [Full Course]',
          description: 'Comprehensive freeCodeCamp course covering all pointer fundamentals. Watch first 15 minutes for Lesson 1 content.',
          thumbnail: 'https://i.ytimg.com/vi/zuegQmMdy8M/mqdefault.jpg',
          channelTitle: 'freeCodeCamp.org',
        },
      ],
      quiz: [
        // Multiple Choice Questions (3)
        {
          id: 'l1-q1',
          question: 'What does a pointer store?',
          options: [
            'The actual value of a variable',
            'The memory address of a variable',
            'The name of a variable',
            'The data type of a variable',
          ],
          correctAnswer: 1,
          explanation: 'A pointer stores the memory address (location in RAM) where a variable\'s value is stored, not the value itself. This is the fundamental concept explained in The Cherno\'s video at 2:30.',
        },
        {
          id: 'l1-q2',
          question: 'Which operator is used to get the memory address of a variable?',
          options: [
            '* (asterisk)',
            '& (ampersand)',
            '@ (at sign)',
            '# (hash)',
          ],
          correctAnswer: 1,
          explanation: 'The & (address-of) operator returns the memory address of a variable. For example, &number gives the address where number is stored. See Neso Academy video at 5:15.',
        },
        {
          id: 'l1-q3',
          question: 'What is the correct way to declare a pointer to an integer in C++?',
          options: [
            'pointer int ptr;',
            'int ptr*;',
            'int* ptr;',
            '*int ptr;',
          ],
          correctAnswer: 2,
          explanation: 'The correct syntax is int* ptr; where int* indicates "pointer to int" and ptr is the variable name. The * comes after the data type.',
        },
        // Short Answer Questions (2)
        {
          id: 'l1-q4',
          question: 'In your own words, explain why we would use a pointer instead of just using the variable directly. Give one specific use case.',
          options: [
            'To pass large data to functions without copying (efficiency)',
            'To create dynamic arrays at runtime',
            'To implement data structures like linked lists',
            'Any of the above answers is correct',
          ],
          correctAnswer: 3,
          explanation: 'Pointers enable: (1) efficient parameter passing without copying large data, (2) dynamic memory allocation for runtime-sized data, and (3) building complex data structures. All are valid use cases.',
        },
        {
          id: 'l1-q5',
          question: 'What happens if you try to dereference an uninitialized pointer?',
          options: [
            'The program prints 0',
            'Undefined behavior - the program may crash',
            'The compiler automatically initializes it',
            'Nothing happens',
          ],
          correctAnswer: 1,
          explanation: 'Dereferencing an uninitialized pointer causes undefined behavior because it points to a random memory location. This can crash your program or cause unpredictable results. Always initialize pointers!',
        },
        // Code-Based Questions (2)
        {
          id: 'l1-q6',
          question: 'What will this code output?\n\nint x = 10;\nint* ptr = &x;\ncout << *ptr;',
          options: [
            'The memory address of x',
            '10',
            'ptr',
            'Compilation error',
          ],
          correctAnswer: 1,
          explanation: 'The code outputs 10. ptr stores the address of x, and *ptr dereferences the pointer to get the value at that address, which is 10.',
        },
        {
          id: 'l1-q7',
          question: 'Which line contains an error?\n\n1: int num = 25;\n2: int* ptr;\n3: ptr = num;\n4: cout << *ptr;',
          options: [
            'Line 1',
            'Line 2',
            'Line 3 - should be ptr = &num;',
            'Line 4',
          ],
          correctAnswer: 2,
          explanation: 'Line 3 is incorrect. You cannot assign an int value directly to a pointer. You need to assign the address: ptr = &num; (using the & operator).',
        },
      ],
    },

    // ==================== LESSON 2: MEMORY MANAGEMENT ====================
    {
      id: 'lesson-2',
      title: 'Lesson 2: Pointer Operations & Memory Management',
      description: 'Master dereferencing, pointer arithmetic, and understand how memory allocation works with new and delete.',
      objectives: [
        'Master the dereference operator (*) to read and modify values',
        'Understand pointer arithmetic and array relationships',
        'Learn dynamic memory allocation with new and delete',
        'Recognize and prevent memory leaks',
      ],
      content: `# Lesson 2: Pointer Operations & Memory Management

## Learning Objective
**"Master pointer operations and understand memory management fundamentals"**

---

## The Dereference Operator (*)

The **dereference operator** \`*\` accesses the value stored at the address a pointer holds:

\`\`\`cpp
int value = 100;
int* ptr = &value;

// Reading via dereference
cout << *ptr << endl;  // Outputs: 100

// Writing via dereference
*ptr = 200;
cout << value << endl; // Outputs: 200 (original changed!)
\`\`\`

**Key insight:** Dereferencing lets you modify the original variable through the pointer!

---

## Pointer Arithmetic

Pointers support arithmetic operations, which is especially useful with arrays:

\`\`\`cpp
int arr[] = {10, 20, 30, 40, 50};
int* ptr = arr;  // Points to first element

cout << *ptr << endl;       // 10 (arr[0])
cout << *(ptr + 1) << endl; // 20 (arr[1])
cout << *(ptr + 2) << endl; // 30 (arr[2])

ptr++;  // Move to next element
cout << *ptr << endl;       // 20
\`\`\`

**Important:** \`ptr + 1\` moves by \`sizeof(int)\` bytes, not 1 byte!

---

## Dynamic Memory Allocation

### Stack vs Heap Memory

| Stack | Heap |
|-------|------|
| Automatic allocation | Manual allocation |
| Fixed size at compile time | Flexible size at runtime |
| Fast access | Slightly slower |
| Auto-deallocated | Must manually free |

### Using new and delete

\`\`\`cpp
// Allocate single variable on heap
int* ptr = new int;
*ptr = 42;
cout << *ptr << endl;  // 42

// IMPORTANT: Free the memory when done!
delete ptr;
ptr = nullptr;  // Good practice

// Allocate array on heap
int* arr = new int[5];
arr[0] = 10;
arr[1] = 20;

// Free array memory (note the [])
delete[] arr;
arr = nullptr;
\`\`\`

---

## Memory Leaks

A **memory leak** occurs when you allocate memory but never free it:

\`\`\`cpp
// ❌ MEMORY LEAK
void badFunction() {
    int* ptr = new int(100);
    // Function ends without delete!
    // Memory is lost forever
}

// ✅ CORRECT
void goodFunction() {
    int* ptr = new int(100);
    // ... use the memory ...
    delete ptr;  // Clean up!
}
\`\`\`

---

## Null Pointer Checks

Always check if a pointer is valid before dereferencing:

\`\`\`cpp
int* ptr = nullptr;

// ❌ DANGEROUS
// cout << *ptr;  // CRASH!

// ✅ SAFE
if (ptr != nullptr) {
    cout << *ptr << endl;
} else {
    cout << "Pointer is null" << endl;
}
\`\`\`

---

## Summary

- Use \`*ptr\` to read/write the value at an address
- Pointer arithmetic moves by the size of the data type
- \`new\` allocates heap memory, \`delete\` frees it
- Always \`delete\` what you \`new\` to prevent memory leaks
- Use \`delete[]\` for arrays allocated with \`new[]\`
- Check for nullptr before dereferencing

**Estimated Time:** 15-20 minutes (content + videos + quiz)`,
      youtubeVideos: [
        {
          videoId: 'sxTtxRvQ40g',
          title: 'References in C++',
          description: 'The Cherno covers dereferencing and how pointers relate to references. Essential for understanding memory access patterns.',
          thumbnail: 'https://i.ytimg.com/vi/sxTtxRvQ40g/mqdefault.jpg',
          channelTitle: 'The Cherno',
        },
        {
          videoId: 'CSVRA4_xOkw',
          title: 'new Keyword in C++',
          description: 'The Cherno explains dynamic memory allocation with new - how heap allocation works and when to use it.',
          thumbnail: 'https://i.ytimg.com/vi/CSVRA4_xOkw/mqdefault.jpg',
          channelTitle: 'The Cherno',
        },
        {
          videoId: 'MvnFr4xjPJA',
          title: 'Pointers and Dynamic Memory in C++',
          description: 'Caleb Curry provides a beginner-friendly walkthrough of dynamic memory, new/delete, and avoiding memory leaks.',
          thumbnail: 'https://i.ytimg.com/vi/MvnFr4xjPJA/mqdefault.jpg',
          channelTitle: 'Caleb Curry',
        },
      ],
      quiz: [
        // Multiple Choice Questions (3)
        {
          id: 'l2-q1',
          question: 'What does the dereference operator (*) do when used with a pointer?',
          options: [
            'Returns the memory address stored in the pointer',
            'Returns the value stored at the memory address the pointer holds',
            'Multiplies the pointer by a number',
            'Declares a new pointer',
          ],
          correctAnswer: 1,
          explanation: 'The dereference operator (*) accesses the value stored at the memory address that the pointer contains. It "follows" the pointer to get the actual data.',
        },
        {
          id: 'l2-q2',
          question: 'If int* ptr points to an array, what does (ptr + 2) point to?',
          options: [
            '2 bytes after ptr',
            'The third element of the array',
            'The second element of the array',
            'An invalid memory location',
          ],
          correctAnswer: 1,
          explanation: 'Pointer arithmetic accounts for the data type size. (ptr + 2) moves 2 * sizeof(int) bytes forward, pointing to the third element (index 2) of the array.',
        },
        {
          id: 'l2-q3',
          question: 'Which keyword is used to deallocate memory that was allocated with "new"?',
          options: [
            'free',
            'remove',
            'delete',
            'deallocate',
          ],
          correctAnswer: 2,
          explanation: 'In C++, "delete" is used to free memory allocated with "new". The "free" function is used in C with malloc, but "delete" is the C++ way.',
        },
        // Short Answer Questions (2)
        {
          id: 'l2-q4',
          question: 'What is a memory leak and why is it problematic?',
          options: [
            'When allocated memory is never freed, causing the program to consume more and more memory over time',
            'When a pointer is set to null',
            'When you access memory out of bounds',
            'When the stack overflows',
          ],
          correctAnswer: 0,
          explanation: 'A memory leak occurs when dynamically allocated memory (using new) is never deallocated (using delete). This causes the program to consume increasing amounts of memory, potentially crashing the system.',
        },
        {
          id: 'l2-q5',
          question: 'What is the difference between stack and heap memory allocation?',
          options: [
            'Stack is automatic and fast; heap requires manual allocation with new/delete',
            'Stack is slower than heap',
            'Heap memory is automatically freed',
            'There is no difference',
          ],
          correctAnswer: 0,
          explanation: 'Stack memory is automatically managed, allocated at compile time, and very fast. Heap memory is manually managed with new/delete, allocated at runtime, and provides flexibility for dynamic sizing.',
        },
        // Code-Based Questions (3)
        {
          id: 'l2-q6',
          question: 'What value will be printed?\n\nint x = 5;\nint* ptr = &x;\n*ptr = *ptr + 10;\ncout << x;',
          options: [
            '5',
            '10',
            '15',
            'Memory address',
          ],
          correctAnswer: 2,
          explanation: 'The code modifies x through the pointer. *ptr gets the value 5, adds 10 to get 15, and stores it back at x\'s location. So x becomes 15.',
        },
        {
          id: 'l2-q7',
          question: 'What is wrong with this code?\n\nint* ptr = new int(50);\nptr = new int(100);',
          options: [
            'You cannot assign new twice',
            'Memory leak - the first allocation (50) was never deleted',
            'Syntax error',
            'Nothing is wrong',
          ],
          correctAnswer: 1,
          explanation: 'This creates a memory leak. The first allocation (new int(50)) is lost when ptr is reassigned. You should delete ptr before reassigning: delete ptr; ptr = new int(100);',
        },
        {
          id: 'l2-q8',
          question: 'Complete the code to properly free the dynamically allocated array:\n\nint* arr = new int[10];\n// ... use array ...\n???',
          options: [
            'delete arr;',
            'delete[] arr;',
            'free(arr);',
            'arr = nullptr;',
          ],
          correctAnswer: 1,
          explanation: 'Arrays allocated with new[] must be freed with delete[]. Using just delete would cause undefined behavior. delete[] arr; is the correct way to free the entire array.',
        },
        {
          id: 'l2-q9',
          question: 'What will this code output?\n\nint arr[] = {5, 10, 15, 20};\nint* p = arr;\np++;\ncout << *p;',
          options: [
            '5',
            '6',
            '10',
            '15',
          ],
          correctAnswer: 2,
          explanation: 'p initially points to arr[0] which is 5. After p++, it points to arr[1] which is 10. So *p outputs 10.',
        },
      ],
    },

    // ==================== LESSON 3: ADVANCED PRACTICAL ====================
    {
      id: 'lesson-3',
      title: 'Lesson 3: Practical Pointer Applications & Best Practices',
      description: 'Apply pointers in real-world scenarios: passing to functions, working with arrays, and following modern C++ best practices.',
      objectives: [
        'Pass pointers to functions for efficient parameter handling',
        'Use pointers effectively with arrays and strings',
        'Apply smart pointers for automatic memory management',
        'Follow modern C++ best practices for pointer safety',
      ],
      content: `# Lesson 3: Practical Pointer Applications & Best Practices

## Learning Objective
**"Apply pointers effectively in real-world C++ programs"**

---

## Passing Pointers to Functions

### Pass by Pointer vs Pass by Value

\`\`\`cpp
// Pass by value - creates a COPY
void incrementValue(int num) {
    num++;  // Only changes local copy
}

// Pass by pointer - modifies ORIGINAL
void incrementPointer(int* numPtr) {
    (*numPtr)++;  // Changes original variable!
}

int main() {
    int x = 10;
    
    incrementValue(x);
    cout << x << endl;  // Still 10!
    
    incrementPointer(&x);
    cout << x << endl;  // Now 11!
    
    return 0;
}
\`\`\`

### When to Use Pointers in Functions

1. **Modify the original variable** (as shown above)
2. **Avoid copying large objects** (efficiency)
3. **Return multiple values** from a function
4. **Work with dynamic arrays**

---

## Pointers and Arrays

Arrays and pointers are closely related in C++:

\`\`\`cpp
int arr[5] = {1, 2, 3, 4, 5};

// Array name is essentially a pointer to first element
int* ptr = arr;  // Same as: int* ptr = &arr[0];

// These are equivalent:
cout << arr[2] << endl;      // 3
cout << *(arr + 2) << endl;  // 3
cout << ptr[2] << endl;      // 3
cout << *(ptr + 2) << endl;  // 3

// Passing array to function (always passes as pointer)
void printArray(int* arr, int size) {
    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }
}
\`\`\`

---

## Common Pointer Patterns

### Swap Function

\`\`\`cpp
void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 5, y = 10;
    swap(&x, &y);
    cout << x << " " << y;  // 10 5
}
\`\`\`

### Function Returning Multiple Values

\`\`\`cpp
void getMinMax(int arr[], int size, int* min, int* max) {
    *min = *max = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] < *min) *min = arr[i];
        if (arr[i] > *max) *max = arr[i];
    }
}

int main() {
    int nums[] = {3, 1, 4, 1, 5, 9};
    int minimum, maximum;
    getMinMax(nums, 6, &minimum, &maximum);
    cout << "Min: " << minimum << ", Max: " << maximum;
}
\`\`\`

---

## Smart Pointers (Modern C++)

Modern C++ provides **smart pointers** that automatically manage memory:

\`\`\`cpp
#include <memory>

// unique_ptr - single ownership, auto-deletes
unique_ptr<int> ptr1 = make_unique<int>(42);
cout << *ptr1 << endl;  // 42
// No need for delete! Automatically freed.

// shared_ptr - multiple ownership
shared_ptr<int> ptr2 = make_shared<int>(100);
shared_ptr<int> ptr3 = ptr2;  // Both point to same memory
// Memory freed when ALL shared_ptrs are done.
\`\`\`

---

## Best Practices

### ✅ DO:
1. **Initialize pointers** - Always set to nullptr or valid address
2. **Use smart pointers** - Prefer unique_ptr/shared_ptr over raw pointers
3. **Check for nullptr** - Before dereferencing
4. **Set to nullptr after delete** - Prevents dangling pointer use
5. **Match new/delete** - new → delete, new[] → delete[]

### ❌ DON'T:
1. **Don't dereference uninitialized pointers**
2. **Don't forget to delete** heap-allocated memory
3. **Don't return pointers to local variables**
4. **Don't delete the same pointer twice**

\`\`\`cpp
// ❌ DANGEROUS: Returning pointer to local variable
int* badFunction() {
    int local = 42;
    return &local;  // local is destroyed when function ends!
}

// ✅ SAFE: Return heap-allocated memory (caller must delete)
int* goodFunction() {
    int* ptr = new int(42);
    return ptr;  // Caller is responsible for delete
}

// ✅ BEST: Use smart pointers
unique_ptr<int> bestFunction() {
    return make_unique<int>(42);  // Auto-managed!
}
\`\`\`

---

## Summary

- Pass pointers to functions to modify original variables
- Arrays decay to pointers when passed to functions
- Use common patterns: swap, returning multiple values
- Prefer smart pointers (unique_ptr, shared_ptr) in modern C++
- Follow best practices to avoid crashes and memory leaks

**Estimated Time:** 15-20 minutes (content + videos + quiz)`,
      youtubeVideos: [
        {
          videoId: '7arYWVQ_0lo',
          title: 'Passing Pointers to Functions in C++',
          description: 'Clear explanation of how to pass pointers as function parameters and why this is useful for modifying original values.',
          thumbnail: 'https://i.ytimg.com/vi/7arYWVQ_0lo/mqdefault.jpg',
          channelTitle: 'Neso Academy',
        },
        {
          videoId: 'UOB7-B2MfwA',
          title: 'Smart Pointers in C++',
          description: 'The Cherno explains modern C++ smart pointers (unique_ptr, shared_ptr) and why they\'re preferred over raw pointers.',
          thumbnail: 'https://i.ytimg.com/vi/UOB7-B2MfwA/mqdefault.jpg',
          channelTitle: 'The Cherno',
        },
        {
          videoId: 'kiUGf_Z08RQ',
          title: 'C++ Arrays and Pointers Relationship',
          description: 'Deep dive into how arrays and pointers relate, with practical examples of array manipulation using pointers.',
          thumbnail: 'https://i.ytimg.com/vi/kiUGf_Z08RQ/mqdefault.jpg',
          channelTitle: 'Portfolio Courses',
        },
      ],
      quiz: [
        // Multiple Choice Questions (3)
        {
          id: 'l3-q1',
          question: 'Why would you pass a pointer to a function instead of passing by value?',
          options: [
            'To make the code more confusing',
            'To modify the original variable and/or avoid copying large data',
            'Because C++ requires it',
            'To slow down the program',
          ],
          correctAnswer: 1,
          explanation: 'Passing pointers allows the function to modify the original variable (not a copy) and avoids the overhead of copying large objects, improving efficiency.',
        },
        {
          id: 'l3-q2',
          question: 'What is the relationship between arrays and pointers in C++?',
          options: [
            'They are completely unrelated',
            'An array name acts as a pointer to its first element',
            'Pointers cannot be used with arrays',
            'Arrays are always on the heap',
          ],
          correctAnswer: 1,
          explanation: 'In C++, an array name decays to a pointer to its first element. This is why arr[i] and *(arr+i) are equivalent.',
        },
        {
          id: 'l3-q3',
          question: 'What is the main advantage of using smart pointers (unique_ptr, shared_ptr)?',
          options: [
            'They are faster than raw pointers',
            'They automatically manage memory, preventing leaks',
            'They use less memory',
            'They work with older C++ compilers',
          ],
          correctAnswer: 1,
          explanation: 'Smart pointers automatically delete the memory they manage when they go out of scope, preventing memory leaks without requiring manual delete calls.',
        },
        // Short Answer Questions (2)
        {
          id: 'l3-q4',
          question: 'Why is it dangerous to return a pointer to a local variable from a function?',
          options: [
            'Local variables are destroyed when the function ends, leaving a dangling pointer',
            'It causes a syntax error',
            'Local variables cannot have pointers',
            'It is not dangerous',
          ],
          correctAnswer: 0,
          explanation: 'Local variables are allocated on the stack and destroyed when the function returns. Returning a pointer to them creates a dangling pointer that points to invalid memory.',
        },
        {
          id: 'l3-q5',
          question: 'What is the difference between unique_ptr and shared_ptr?',
          options: [
            'unique_ptr has single ownership; shared_ptr allows multiple owners',
            'They are identical',
            'shared_ptr is faster',
            'unique_ptr does not auto-delete',
          ],
          correctAnswer: 0,
          explanation: 'unique_ptr enforces single ownership (only one pointer can own the memory), while shared_ptr allows multiple pointers to share ownership with reference counting.',
        },
        // Code-Based Questions (4)
        {
          id: 'l3-q6',
          question: 'What will be the values of x and y after this code runs?\n\nvoid swap(int* a, int* b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint x = 3, y = 7;\nswap(&x, &y);',
          options: [
            'x = 3, y = 7',
            'x = 7, y = 3',
            'x = 7, y = 7',
            'x = 3, y = 3',
          ],
          correctAnswer: 1,
          explanation: 'The swap function exchanges values through pointers. After execution, x becomes 7 and y becomes 3. The pointers allow modification of the original variables.',
        },
        {
          id: 'l3-q7',
          question: 'Which modern C++ feature should you use instead of raw "new" for single object allocation?',
          options: [
            'malloc()',
            'make_unique<T>()',
            'calloc()',
            'new T()',
          ],
          correctAnswer: 1,
          explanation: 'make_unique<T>() creates a unique_ptr that automatically manages memory. It\'s safer than raw new because you cannot forget to delete.',
        },
        {
          id: 'l3-q8',
          question: 'What is printed by this code?\n\nvoid addTen(int* num) {\n    *num += 10;\n}\nint value = 5;\naddTen(&value);\ncout << value;',
          options: [
            '5',
            '10',
            '15',
            'Error',
          ],
          correctAnswer: 2,
          explanation: 'The function receives a pointer to value and adds 10 to it through dereferencing (*num += 10). Since it modifies the original variable, value becomes 15.',
        },
        {
          id: 'l3-q9',
          question: 'Which statement correctly creates a shared_ptr to an integer with value 42?',
          options: [
            'shared_ptr<int> ptr = new int(42);',
            'shared_ptr<int> ptr = make_shared<int>(42);',
            'shared_ptr ptr = 42;',
            'int* ptr = make_shared(42);',
          ],
          correctAnswer: 1,
          explanation: 'make_shared<int>(42) is the correct and preferred way to create a shared_ptr. It\'s more efficient and safer than using new directly.',
        },
        {
          id: 'l3-q10',
          question: 'What best practice should you follow immediately after calling "delete ptr;"?',
          options: [
            'Call delete again to be safe',
            'Set ptr = nullptr;',
            'Print the pointer value',
            'Nothing special is needed',
          ],
          correctAnswer: 1,
          explanation: 'Setting a pointer to nullptr after delete prevents accidental use of the dangling pointer. This is a safety best practice to avoid undefined behavior.',
        },
      ],
    },
  ],
};

// AI Workflow prompts for generating similar courses
export const aiWorkflowPrompts = {
  step1_courseStructure: `You are an expert instructional designer. Create a 3-lesson progressive course structure for [TOPIC].

For each lesson, provide:
1. Lesson title
2. Learning objective (one clear, measurable statement)
3. 4-5 specific concepts to cover
4. Estimated duration (15-20 minutes)

Ensure the lessons build progressively from fundamentals to practical application.
The course should be accessible to complete beginners while remaining academically rigorous for computer science undergraduates.

Format as JSON.`,

  step2_videoSearch: `Find 2-3 YouTube videos teaching [SPECIFIC CONCEPT FROM LESSON].

Requirements:
- Videos must directly teach: [LEARNING OBJECTIVE]
- Prioritize channels: The Cherno, freeCodeCamp, Neso Academy, Traversy Media
- Videos should be 5-15 minutes each
- Must be suitable for both complete beginners AND CS undergraduates

For each video provide:
- Video title
- Channel name  
- Video URL
- Duration
- Why it's relevant to the learning objective
- Suggested timestamp ranges for the specific concept`,

  step3_quizGeneration: `Create 7 quiz questions for [LESSON TOPIC] testing understanding of [LEARNING OBJECTIVE].

Include:
- 3 multiple-choice questions (4 options each)
- 2 short-answer/conceptual questions  
- 2 code-based questions (predict output or identify errors)

Requirements:
- Questions must reference concepts from these videos: [VIDEO TITLES]
- Progress from basic recall (for beginners) to application (for undergraduates)
- Provide answer keys with detailed explanations
- Include video timestamp references in explanations where applicable

Format as JSON with: question, options (for MC), correctAnswer, explanation.`,

  step4_qualityCheck: `Review these quiz questions for [TOPIC]:

[PASTE QUESTIONS]

Verify:
1. Each question tests the learning objective: [OBJECTIVE]
2. Code syntax is correct and runnable
3. No ambiguous or trick questions
4. Difficulty progression from beginner to advanced
5. Explanations are clear and educational

Identify any issues and suggest specific improvements.
Flag questions that may be too difficult for complete beginners.`,

  step5_videoValidation: `For each YouTube video URL provided, verify:
1. The video is still available and loads correctly
2. The content matches the described topic
3. Video quality and production value is acceptable
4. No outdated information (check upload date)

Videos to validate:
[PASTE VIDEO URLs]

For any unavailable videos, suggest alternatives from the same channels.`,
};
