import { DSAChapter } from '@/types/dsa-course';

// Complete Pointers & Memory Management Chapter
// Aligned with college CS curricula and TakeUForward structure
export const pointersChapter: DSAChapter = {
  id: 'chapter-pointers',
  number: 16,
  title: 'Pointers & Memory Management',
  description: 'Master pointers, memory management, and low-level programming concepts essential for systems programming, embedded development, and performance-critical applications.',
  totalEstimatedTime: '3-4 hours',
  prerequisites: ['Basic programming knowledge', 'Understanding of variables and data types'],
  realWorldOverview: 'Memory management is critical in systems programming, embedded systems, game development, and performance-critical applications. Understanding pointers is essential for writing efficient C/C++ code in production environments, implementing custom data structures, and debugging memory-related issues that plague production systems.',
  lessons: [
    // ============================================================
    // LESSON 1: Pointer Basics
    // ============================================================
    {
      id: 'pointers-lesson1',
      title: 'Pointer Fundamentals & Declaration',
      description: 'Introduction to pointers, pointer declaration syntax, and fundamental concepts across all programming languages.',
      objectives: [
        'Understand what pointers are and how to declare them',
        'Comprehend memory addresses and how they relate to variables',
        'Learn pointer syntax in C, C++, and understand references in other languages',
        'Recognize why pointers matter in professional software development',
      ],
      realWorldContext: 'Pointers are fundamental to systems programming, OS development, embedded systems, game engines, and any performance-critical application. Companies like Google, Microsoft, Apple, and game studios require deep pointer knowledge for systems and engine development roles.',
      estimatedTime: {
        video: '15-20 minutes',
        practice: '20-30 minutes',
        total: '45-60 minutes',
      },
      content: `# Pointer Fundamentals & Declaration

## What is a Pointer?

A **pointer** is a variable that stores the memory address of another variable. Think of it as a reference or "pointing to" where data is stored in memory.

---

## Memory Model Basics

Every variable in your program is stored at a specific memory location:

\`\`\`
Memory Address    Value      Variable Name
0x7fff5fbff8ac    42         myNumber
0x7fff5fbff8b0    3.14       myFloat
0x7fff5fbff8b8    'A'        myChar
\`\`\`

A pointer stores these addresses, allowing indirect access to values.

---

## Pointer Declaration in C/C++

\`\`\`cpp
int number = 42;          // Regular variable
int* ptr = &number;       // Pointer to int, stores address of 'number'

// Reading the pointer
cout << ptr;              // Prints memory address (e.g., 0x7fff5fbff8ac)
cout << *ptr;             // Prints 42 (dereferencing - getting the value)
\`\`\`

### Key Operators
- \`&\` - **Address-of operator**: Gets the memory address of a variable
- \`*\` - **Dereference operator**: Gets the value at a memory address

---

## Why Do Pointers Matter?

| Use Case | Benefit |
|----------|---------|
| **Efficient data passing** | Pass large objects by reference, not by copy |
| **Dynamic memory** | Allocate memory at runtime |
| **Data structures** | Build linked lists, trees, graphs |
| **Hardware access** | Direct memory manipulation in embedded systems |
| **Callbacks** | Function pointers for event handling |

---

## Languages and Memory Management

| Language | Pointer Support | Notes |
|----------|-----------------|-------|
| C/C++ | Full pointers | Manual memory management |
| Rust | References + unsafe | Memory safety with borrowing |
| Go | Pointers (limited) | Garbage collected |
| Java | References only | No pointer arithmetic |
| Python | References only | Everything is an object reference |
| JavaScript | References only | Objects passed by reference |

---

## Visual Representation

\`\`\`
Variable: number = 42
Address:  0x1000

Pointer: ptr = 0x1000  ----→  [42]
         ↑                     ↑
    stores address        actual value
\`\`\`

---

## Common Pointer Declarations

\`\`\`cpp
int* p1;           // Pointer to int
double* p2;        // Pointer to double
char* p3;          // Pointer to char (often used for strings)
int** pp;          // Pointer to pointer (double pointer)
void* generic;     // Generic pointer (can point to any type)
const int* p4;     // Pointer to const int (can't modify value through pointer)
int* const p5;     // Const pointer to int (can't change what it points to)
\`\`\``,
      codeExamples: [
        {
          language: 'C++',
          code: `#include <iostream>
using namespace std;

int main() {
    // Basic pointer declaration and usage
    int number = 42;
    int* ptr = &number;  // ptr holds address of number
    
    cout << "Value of number: " << number << endl;
    cout << "Address of number: " << &number << endl;
    cout << "Value of ptr (address): " << ptr << endl;
    cout << "Value at ptr (dereferenced): " << *ptr << endl;
    
    // Modifying value through pointer
    *ptr = 100;
    cout << "After *ptr = 100, number is: " << number << endl;
    
    // Multiple pointers to same variable
    int* ptr2 = &number;
    cout << "ptr and ptr2 both point to: " << *ptr << endl;
    
    return 0;
}

/*
Output:
Value of number: 42
Address of number: 0x7fff5fbff8ac
Value of ptr (address): 0x7fff5fbff8ac
Value at ptr (dereferenced): 42
After *ptr = 100, number is: 100
ptr and ptr2 both point to: 100
*/`,
          explanation: 'C++ demonstrates direct pointer manipulation with the address-of (&) and dereference (*) operators. Pointers provide direct access to memory locations.',
        },
        {
          language: 'C',
          code: `#include <stdio.h>

int main() {
    // Basic pointer declaration and usage
    int number = 42;
    int* ptr = &number;  // ptr holds address of number
    
    printf("Value of number: %d\\n", number);
    printf("Address of number: %p\\n", (void*)&number);
    printf("Value of ptr (address): %p\\n", (void*)ptr);
    printf("Value at ptr (dereferenced): %d\\n", *ptr);
    
    // Modifying value through pointer
    *ptr = 100;
    printf("After *ptr = 100, number is: %d\\n", number);
    
    // Pointer to pointer
    int** pptr = &ptr;
    printf("Value through double pointer: %d\\n", **pptr);
    
    return 0;
}

/*
Output:
Value of number: 42
Address of number: 0x7fff5fbff8ac
Value of ptr (address): 0x7fff5fbff8ac
Value at ptr (dereferenced): 42
After *ptr = 100, number is: 100
Value through double pointer: 100
*/`,
          explanation: 'C is the foundation of pointer concepts. All pointer syntax in C++ originates from C.',
        },
        {
          language: 'Rust',
          code: `fn main() {
    // Rust uses references instead of raw pointers for safety
    let number: i32 = 42;
    let reference: &i32 = &number;  // Immutable reference
    
    println!("Value of number: {}", number);
    println!("Reference value: {}", reference);  // Auto-dereferences
    println!("Explicitly dereferenced: {}", *reference);
    
    // Mutable references
    let mut mutable_num: i32 = 42;
    let mut_ref: &mut i32 = &mut mutable_num;
    *mut_ref = 100;  // Modify through reference
    println!("After modification: {}", mutable_num);
    
    // Raw pointers (unsafe) - closer to C/C++
    let raw_ptr: *const i32 = &number;
    unsafe {
        println!("Raw pointer value: {}", *raw_ptr);
    }
}

/*
Output:
Value of number: 42
Reference value: 42
Explicitly dereferenced: 42
After modification: 100
Raw pointer value: 42
*/`,
          explanation: 'Rust provides memory safety through its borrow checker. References are safer than raw pointers, with raw pointers requiring unsafe blocks.',
        },
        {
          language: 'Go',
          code: `package main

import "fmt"

func main() {
    // Go has pointers but no pointer arithmetic
    number := 42
    ptr := &number  // ptr is *int
    
    fmt.Println("Value of number:", number)
    fmt.Println("Address of number:", &number)
    fmt.Println("Value of ptr (address):", ptr)
    fmt.Println("Value at ptr (dereferenced):", *ptr)
    
    // Modifying value through pointer
    *ptr = 100
    fmt.Println("After *ptr = 100, number is:", number)
    
    // new() allocates memory and returns pointer
    newPtr := new(int)
    *newPtr = 50
    fmt.Println("Value via new():", *newPtr)
}

/*
Output:
Value of number: 42
Address of number: 0xc0000b4008
Value of ptr (address): 0xc0000b4008
Value at ptr (dereferenced): 42
After *ptr = 100, number is: 100
Value via new(): 50
*/`,
          explanation: 'Go has pointers but is garbage-collected and disallows pointer arithmetic for safety.',
        },
        {
          language: 'Python',
          code: `# Python doesn't have explicit pointers
# Everything is an object reference internally

# Variables are references to objects
number = 42
ref = number  # Both point to same integer object

print(f"Value: {number}")
print(f"id (memory address): {id(number)}")
print(f"ref id: {id(ref)}")

# However, integers are immutable
ref = 100  # Creates new object, doesn't modify original
print(f"After ref = 100:")
print(f"number: {number}")  # Still 42
print(f"ref: {ref}")        # Now 100

# Lists are mutable - reference behavior
my_list = [1, 2, 3]
list_ref = my_list  # Both reference same list
list_ref.append(4)
print(f"my_list after appending via ref: {my_list}")  # [1, 2, 3, 4]

# Using ctypes for actual pointer-like behavior
import ctypes
x = ctypes.c_int(42)
ptr = ctypes.pointer(x)
print(f"Value via ctypes pointer: {ptr.contents.value}")

"""
Output:
Value: 42
id (memory address): 4300652112
ref id: 4300652112
After ref = 100:
number: 42
ref: 100
my_list after appending via ref: [1, 2, 3, 4]
Value via ctypes pointer: 42
"""`,
          explanation: 'Python abstracts pointers away. Variables are references to objects. Mutable objects (lists, dicts) exhibit reference-like behavior.',
        },
        {
          language: 'JavaScript',
          code: `// JavaScript uses references internally, no explicit pointers

// Primitives are passed by value
let number = 42;
let copy = number;
copy = 100;
console.log('number:', number);  // Still 42
console.log('copy:', copy);      // 100

// Objects are passed by reference
let obj = { value: 42 };
let objRef = obj;  // Both point to same object
objRef.value = 100;
console.log('obj.value:', obj.value);  // 100 (modified!)

// Arrays work similarly
let arr = [1, 2, 3];
let arrRef = arr;
arrRef.push(4);
console.log('arr:', arr);  // [1, 2, 3, 4]

// Functions receive object references
function modifyObject(o) {
    o.value = 999;
}
modifyObject(obj);
console.log('After function:', obj.value);  // 999

/*
Output:
number: 42
copy: 100
obj.value: 100
arr: [1, 2, 3, 4]
After function: 999
*/`,
          explanation: 'JavaScript hides pointer mechanics. Primitives are passed by value, objects by reference.',
        },
        {
          language: 'Java',
          code: `public class PointerConcepts {
    public static void main(String[] args) {
        // Java has references, not pointers
        // Primitives are passed by value
        int number = 42;
        int copy = number;
        copy = 100;
        System.out.println("number: " + number);  // 42
        System.out.println("copy: " + copy);      // 100
        
        // Objects are accessed via references
        int[] arr = {1, 2, 3};
        int[] arrRef = arr;  // Both reference same array
        arrRef[0] = 100;
        System.out.println("arr[0]: " + arr[0]);  // 100
        
        // StringBuilder is mutable
        StringBuilder sb = new StringBuilder("Hello");
        StringBuilder sbRef = sb;
        sbRef.append(" World");
        System.out.println("sb: " + sb);  // "Hello World"
    }
    
    // Demonstrating pass-by-value of references
    static void modifyArray(int[] arr) {
        arr[0] = 999;  // Modifies original
    }
    
    static void reassignArray(int[] arr) {
        arr = new int[]{100, 200};  // Only changes local reference
    }
}

/*
Output:
number: 42
copy: 100
arr[0]: 100
sb: Hello World
*/`,
          explanation: 'Java passes object references by value. You can modify objects through references but cannot make a reference point elsewhere.',
        },
        {
          language: 'C#',
          code: `using System;

class Program {
    static void Main() {
        // C# has references and supports unsafe pointers
        int number = 42;
        ref int refNum = ref number;  // Reference (like C++ reference)
        refNum = 100;
        Console.WriteLine($"number: {number}");  // 100
        
        // Objects are reference types
        int[] arr = {1, 2, 3};
        int[] arrRef = arr;
        arrRef[0] = 999;
        Console.WriteLine($"arr[0]: {arr[0]}");  // 999
        
        // Unsafe pointers (requires unsafe context)
        unsafe {
            int value = 42;
            int* ptr = &value;
            Console.WriteLine($"Address: {(long)ptr:X}");
            Console.WriteLine($"Value via pointer: {*ptr}");
            *ptr = 100;
            Console.WriteLine($"After modification: {value}");
        }
    }
}

/*
Output:
number: 100
arr[0]: 999
Address: 7FFE12345678
Value via pointer: 42
After modification: 100
*/`,
          explanation: 'C# has both references and unsafe pointers. References are safe; pointers require unsafe blocks and compilation flags.',
        },
        {
          language: 'Swift',
          code: `import Foundation

// Swift uses references for class instances
var number = 42
var copy = number
copy = 100
print("number: \\(number)")  // 42 (value type)
print("copy: \\(copy)")      // 100

// Classes are reference types
class Container {
    var value: Int
    init(_ v: Int) { value = v }
}

let obj = Container(42)
let objRef = obj  // Both reference same instance
objRef.value = 100
print("obj.value: \\(obj.value)")  // 100

// inout parameters for pass-by-reference semantics
func modifyValue(_ x: inout Int) {
    x = 999
}

var mutableNum = 42
modifyValue(&mutableNum)
print("After inout: \\(mutableNum)")  // 999

// UnsafePointer for C-style pointer access
var x = 42
withUnsafePointer(to: &x) { ptr in
    print("Address: \\(ptr)")
    print("Value: \\(ptr.pointee)")
}

/*
Output:
number: 42
copy: 100
obj.value: 100
After inout: 999
Address: 0x00007fff...
Value: 42
*/`,
          explanation: 'Swift uses value types (structs) and reference types (classes). UnsafePointer provides C-style pointer access when needed.',
        },
        {
          language: 'Kotlin',
          code: `fun main() {
    // Kotlin (like Java) uses references, not pointers
    var number = 42
    var copy = number
    copy = 100
    println("number: $number")  // 42
    println("copy: $copy")      // 100
    
    // Arrays and objects are reference types
    val arr = intArrayOf(1, 2, 3)
    val arrRef = arr
    arrRef[0] = 999
    println("arr[0]: \${arr[0]}")  // 999
    
    // Data classes demonstrate reference behavior
    data class Person(var name: String, var age: Int)
    
    val person = Person("Alice", 30)
    val personRef = person
    personRef.age = 31
    println("person.age: \${person.age}")  // 31
    
    // Copy creates new instance
    val personCopy = person.copy()
    personCopy.age = 40
    println("After copy modification:")
    println("person.age: \${person.age}")     // 31
    println("personCopy.age: \${personCopy.age}")  // 40
}

/*
Output:
number: 42
copy: 100
arr[0]: 999
person.age: 31
After copy modification:
person.age: 31
personCopy.age: 40
*/`,
          explanation: 'Kotlin follows Java semantics with improved syntax. Primitives are value types, objects are references.',
        },
        {
          language: 'TypeScript',
          code: `// TypeScript (like JavaScript) uses references internally

// Primitives are passed by value
let number: number = 42;
let copy: number = number;
copy = 100;
console.log('number:', number);  // 42
console.log('copy:', copy);      // 100

// Objects are passed by reference
interface MyObject {
    value: number;
}

const obj: MyObject = { value: 42 };
const objRef: MyObject = obj;
objRef.value = 100;
console.log('obj.value:', obj.value);  // 100

// Arrays work similarly
const arr: number[] = [1, 2, 3];
const arrRef: number[] = arr;
arrRef.push(4);
console.log('arr:', arr);  // [1, 2, 3, 4]

// Readonly prevents modification (compile-time only)
const readonlyArr: readonly number[] = [1, 2, 3];
// readonlyArr.push(4);  // Compile error!

/*
Output:
number: 42
copy: 100
obj.value: 100
arr: [1, 2, 3, 4]
*/`,
          explanation: 'TypeScript adds type safety to JavaScript reference semantics. readonly provides compile-time immutability.',
        },
        {
          language: 'Ruby',
          code: `# Ruby uses object references internally

# Variables reference objects
number = 42
ref = number
puts "Same object? #{number.object_id == ref.object_id}"  # true

# Integers are immutable in Ruby
ref = 100
puts "number: #{number}"  # 42
puts "ref: #{ref}"        # 100

# Arrays and other objects are mutable references
arr = [1, 2, 3]
arr_ref = arr
arr_ref << 4
puts "arr: #{arr.inspect}"  # [1, 2, 3, 4]

# Hash (dictionary) reference behavior
hash = { value: 42 }
hash_ref = hash
hash_ref[:value] = 100
puts "hash[:value]: #{hash[:value]}"  # 100

# Using dup/clone for true copies
original = [1, 2, 3]
copied = original.dup
copied << 4
puts "original: #{original.inspect}"  # [1, 2, 3]
puts "copied: #{copied.inspect}"      # [1, 2, 3, 4]

=begin
Output:
Same object? true
number: 42
ref: 100
arr: [1, 2, 3, 4]
hash[:value]: 100
original: [1, 2, 3]
copied: [1, 2, 3, 4]
=end`,
          explanation: 'Ruby treats everything as an object. Variables hold references to objects, with immutable numbers and mutable collections.',
        },
        {
          language: 'Scala',
          code: `object PointerConcepts {
  def main(args: Array[String]): Unit = {
    // Scala uses references (runs on JVM)
    var number = 42
    var copy = number
    copy = 100
    println(s"number: $number")  // 42
    println(s"copy: $copy")      // 100
    
    // Arrays are reference types
    val arr = Array(1, 2, 3)
    val arrRef = arr
    arrRef(0) = 999
    println(s"arr(0): \${arr(0)}")  // 999
    
    // Case classes with copy
    case class Person(name: String, var age: Int)
    
    val person = Person("Alice", 30)
    val personRef = person
    personRef.age = 31
    println(s"person.age: \${person.age}")  // 31
    
    // Immutable copy
    val personCopy = person.copy(age = 40)
    println(s"personCopy.age: \${personCopy.age}")  // 40
    println(s"person.age unchanged: \${person.age}")  // 31
  }
}

/*
Output:
number: 42
copy: 100
arr(0): 999
person.age: 31
personCopy.age: 40
person.age unchanged: 31
*/`,
          explanation: 'Scala runs on the JVM and inherits Java reference semantics with functional programming features.',
        },
        {
          language: 'Haskell',
          code: `-- Haskell is purely functional with immutable data
-- No pointers in the traditional sense

module Main where

import Data.IORef  -- For mutable references

main :: IO ()
main = do
    -- Immutable by default
    let number = 42
    let copy = number  -- Just another name for 42
    print $ "number: " ++ show number
    print $ "copy: " ++ show copy
    
    -- IORef for mutable references (impure)
    ref <- newIORef 42
    value1 <- readIORef ref
    print $ "Initial value: " ++ show value1
    
    writeIORef ref 100
    value2 <- readIORef ref
    print $ "After modification: " ++ show value2
    
    -- Modifying through reference
    modifyIORef ref (+1)
    value3 <- readIORef ref
    print $ "After increment: " ++ show value3

{-
Output:
"number: 42"
"copy: 42"
"Initial value: 42"
"After modification: 100"
"After increment: 101"
-}`,
          explanation: 'Haskell is purely functional with immutable values. IORef provides mutable references within the IO monad.',
        },
        {
          language: 'PHP',
          code: `<?php
// PHP uses references with the & operator

// Basic reference
$number = 42;
$ref = &$number;  // $ref is now a reference to $number
$ref = 100;
echo "number: $number\\n";  // 100 (modified through reference)

// Without &, it's a copy
$copy = $number;
$copy = 200;
echo "number after copy modification: $number\\n";  // Still 100

// Objects are always passed by reference in PHP 5+
class Container {
    public $value;
    public function __construct($v) { $this->value = $v; }
}

$obj = new Container(42);
$objRef = $obj;  // Both point to same object
$objRef->value = 999;
echo "obj->value: " . $obj->value . "\\n";  // 999

// Arrays are value types by default
$arr = [1, 2, 3];
$arrCopy = $arr;
$arrCopy[] = 4;
echo "arr: " . implode(', ', $arr) . "\\n";  // 1, 2, 3

// Array reference
$arrRef = &$arr;
$arrRef[] = 4;
echo "arr after ref push: " . implode(', ', $arr) . "\\n";  // 1, 2, 3, 4

/*
Output:
number: 100
number after copy modification: 100
obj->value: 999
arr: 1, 2, 3
arr after ref push: 1, 2, 3, 4
*/
?>`,
          explanation: 'PHP uses the & operator for explicit references. Objects are always references; arrays are copied by default.',
        },
      ],
      commonMistakes: [
        {
          language: 'C++',
          wrongCode: `// WRONG: Using uninitialized pointer
int* ptr;  // Not initialized!
*ptr = 42; // UNDEFINED BEHAVIOR - crashes or corrupts memory`,
          correctCode: `// CORRECT: Always initialize pointers
int* ptr = nullptr;  // Initialize to null
// OR
int value = 42;
int* ptr = &value;   // Point to valid memory
*ptr = 100;          // Now safe to use`,
          explanation: 'Uninitialized pointers contain garbage values. Dereferencing them causes undefined behavior, crashes, or security vulnerabilities.',
        },
        {
          language: 'C++',
          wrongCode: `// WRONG: Returning pointer to local variable
int* getNumber() {
    int local = 42;
    return &local;  // local is destroyed when function returns!
}
int* ptr = getNumber();
cout << *ptr;  // UNDEFINED BEHAVIOR - dangling pointer`,
          correctCode: `// CORRECT: Return value, use static, or dynamic allocation
int getNumber() {
    return 42;  // Return by value
}

// OR use dynamic allocation
int* getNumberPtr() {
    int* ptr = new int(42);
    return ptr;  // Caller must delete
}

// OR use smart pointers
#include <memory>
std::unique_ptr<int> getNumberSmart() {
    return std::make_unique<int>(42);
}`,
          explanation: 'Local variables are destroyed when the function returns. Returning their address creates a dangling pointer.',
        },
        {
          language: 'C',
          wrongCode: `// WRONG: Not checking malloc return
int* arr = malloc(1000 * sizeof(int));
arr[0] = 42;  // Crash if malloc failed!`,
          correctCode: `// CORRECT: Always check malloc return
int* arr = malloc(1000 * sizeof(int));
if (arr == NULL) {
    fprintf(stderr, "Memory allocation failed\\n");
    exit(1);
}
arr[0] = 42;  // Safe to use

// Don't forget to free!
free(arr);
arr = NULL;  // Prevent use-after-free`,
          explanation: 'malloc returns NULL on failure. Using NULL pointer causes segmentation fault.',
        },
      ],
      realWorldApplications: [
        {
          industry: 'Operating Systems',
          useCase: 'Kernel Development',
          description: 'OS kernels like Linux use pointers extensively for memory management, device drivers, and process scheduling.',
          companies: ['Microsoft', 'Apple', 'Linux Foundation', 'Google (Android)'],
        },
        {
          industry: 'Game Development',
          useCase: 'Game Engine Architecture',
          description: 'Game engines use pointers for efficient memory management, object pooling, and rendering pipelines.',
          companies: ['Epic Games (Unreal)', 'Unity Technologies', 'id Software', 'Valve'],
        },
        {
          industry: 'Embedded Systems',
          useCase: 'Hardware Interfaces',
          description: 'Embedded systems use memory-mapped I/O through pointers to interact directly with hardware registers.',
          companies: ['ARM', 'Texas Instruments', 'STMicroelectronics', 'Microchip'],
        },
        {
          industry: 'High-Frequency Trading',
          useCase: 'Low-Latency Systems',
          description: 'Trading systems use pointer-based data structures and memory pools to achieve microsecond latencies.',
          companies: ['Citadel', 'Two Sigma', 'Jane Street', 'Jump Trading'],
        },
      ],
      youtubeVideos: [
        {
          videoId: 'DTxHyVn0ODg',
          title: 'Pointers in C / C++ [Full Course]',
          description: 'Comprehensive tutorial on pointers from freeCodeCamp covering basics to advanced concepts.',
          thumbnail: 'https://i.ytimg.com/vi/DTxHyVn0ODg/mqdefault.jpg',
          channelTitle: 'freeCodeCamp.org',
          language: 'English',
          duration: '3.5 hours',
          level: 'beginner',
          timestamps: [
            { time: '0:00', topic: 'Introduction to Pointers' },
            { time: '5:20', topic: 'Pointer Declaration and Initialization' },
            { time: '15:30', topic: 'Dereferencing Pointers' },
            { time: '28:00', topic: 'Why Use Pointers?' },
          ],
        },
        {
          videoId: 'zuegQmMdy8M',
          title: 'Pointers in C++ | C++ Pointers',
          description: 'Clear explanation of C++ pointers with practical examples.',
          thumbnail: 'https://i.ytimg.com/vi/zuegQmMdy8M/mqdefault.jpg',
          channelTitle: 'The Cherno',
          language: 'English',
          duration: '15 minutes',
          level: 'beginner',
        },
        {
          videoId: 'h-HBipu_1P0',
          title: 'Pointers as Function Arguments',
          description: 'Understanding how pointers work with functions - call by reference.',
          thumbnail: 'https://i.ytimg.com/vi/h-HBipu_1P0/mqdefault.jpg',
          channelTitle: 'mycodeschool',
          language: 'English',
          duration: '12 minutes',
          level: 'beginner',
        },
      ],
      quiz: [
        {
          id: 'ptr-l1-q1',
          question: 'What does a pointer store?',
          options: [
            'The value of another variable',
            'The memory address of another variable',
            'The size of another variable',
            'The name of another variable',
          ],
          correctAnswer: 1,
          explanation: 'A pointer stores the memory address of another variable. Using this address, we can access and modify the value at that location.',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l1-q2',
          question: 'In C++, what does the & operator do when placed before a variable name?',
          options: [
            'Multiplies the variable by its address',
            'Returns the memory address of the variable',
            'Dereferences the pointer',
            'Creates a copy of the variable',
          ],
          correctAnswer: 1,
          explanation: 'The & (address-of) operator returns the memory address where a variable is stored. For example, &number gives the address of number.',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l1-q3',
          question: 'What is the output of this C++ code?\n\nint x = 10;\nint* ptr = &x;\n*ptr = 20;\ncout << x;',
          options: [
            '10',
            '20',
            'Memory address',
            'Compilation error',
          ],
          correctAnswer: 1,
          explanation: 'The pointer ptr points to x. When we dereference ptr (*ptr = 20), we modify the value at that address, which is x. So x becomes 20.',
          difficulty: 'beginner',
          type: 'code-based',
          codeExamples: [
            {
              language: 'C++',
              code: `int x = 10;
int* ptr = &x;  // ptr holds address of x
*ptr = 20;      // Modify value at address (x becomes 20)
cout << x;      // Output: 20`,
              explanation: 'Dereferencing a pointer with * allows us to modify the value at the memory address.',
            },
          ],
        },
        {
          id: 'ptr-l1-q4',
          question: 'Which programming language does NOT have explicit pointer support like C/C++?',
          options: [
            'Go',
            'Rust',
            'Python',
            'All of the above have explicit pointers',
          ],
          correctAnswer: 2,
          explanation: 'Python does not have explicit pointers. It uses object references internally. Go and Rust both have explicit pointer types, though Rust\'s are more restricted for safety.',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l1-q5',
          question: 'A systems programming team needs to interface with hardware registers at specific memory addresses. Which approach would they use?',
          options: [
            'Use Python dictionaries to map register names',
            'Use JavaScript objects with memory addresses as keys',
            'Use C/C++ pointers to directly access memory-mapped registers',
            'Use Java reflection to access memory',
          ],
          correctAnswer: 2,
          explanation: 'Hardware registers are accessed through memory-mapped I/O, requiring direct memory access. C/C++ pointers allow you to write to specific memory addresses that correspond to hardware registers.',
          difficulty: 'advanced',
          type: 'real-world-scenario',
        },
        {
          id: 'ptr-l1-q6',
          question: 'What is wrong with this code?\n\nint* ptr;\n*ptr = 42;',
          options: [
            'Nothing, the code is correct',
            'ptr is not initialized and points to garbage memory',
            'You cannot assign 42 to a pointer',
            'The * should be on the left side',
          ],
          correctAnswer: 1,
          explanation: 'The pointer ptr is declared but not initialized. It contains a garbage address. Dereferencing it (*ptr = 42) writes to random memory, causing undefined behavior - crashes, security vulnerabilities, or corrupted data.',
          difficulty: 'intermediate',
          type: 'code-based',
        },
        {
          id: 'ptr-l1-q7',
          question: 'In Rust, why do raw pointers require an unsafe block to dereference?',
          options: [
            'Raw pointers are slower than references',
            'Rust compiler cannot verify memory safety for raw pointers',
            'Raw pointers use more memory',
            'It is just a coding convention',
          ],
          correctAnswer: 1,
          explanation: 'Rust\'s safety guarantees (no null dereferences, no data races, no use-after-free) are enforced by the compiler for references. Raw pointers bypass these checks, so dereferencing them requires unsafe to acknowledge potential risks.',
          difficulty: 'advanced',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l1-q8',
          question: 'What is the correct way to declare a pointer to an integer in C++?',
          options: [
            'int ptr*;',
            'int *ptr; or int* ptr;',
            'pointer<int> ptr;',
            '*int ptr;',
          ],
          correctAnswer: 1,
          explanation: 'In C/C++, pointer declarations use the * symbol. Both "int *ptr" and "int* ptr" are valid and equivalent. The * can be placed next to either the type or the variable name.',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
      ],
    },
    // ============================================================
    // LESSON 2: Memory Management & Dereferencing
    // ============================================================
    {
      id: 'pointers-lesson2',
      title: 'Memory Management & Dereferencing',
      description: 'Pointer operations, dereferencing, memory addresses, heap allocation, stack vs. heap, and memory safety.',
      objectives: [
        'Master pointer dereferencing and arithmetic operations',
        'Understand the difference between stack and heap memory',
        'Learn dynamic memory allocation and deallocation',
        'Recognize memory safety issues like leaks and dangling pointers',
      ],
      realWorldContext: 'Memory leaks, buffer overflows, and dangling pointers cause security vulnerabilities and performance issues in production systems. The Heartbleed bug (2014) was a buffer over-read vulnerability. Professional developers must understand these concepts to write secure, efficient code.',
      estimatedTime: {
        video: '15-20 minutes',
        practice: '25-35 minutes',
        total: '50-65 minutes',
      },
      content: `# Memory Management & Dereferencing

## Stack vs. Heap Memory

Understanding where your data lives is crucial for efficient memory management.

---

### Stack Memory
- **Automatic allocation**: Variables created when function is called
- **Automatic deallocation**: Cleaned up when function returns
- **Fast access**: Direct memory addressing
- **Limited size**: Typically 1-8 MB
- **LIFO structure**: Last In, First Out

\`\`\`cpp
void function() {
    int local = 42;       // Stack allocation
    int arr[100];         // Stack allocation (100 ints)
}  // Both automatically freed here
\`\`\`

---

### Heap Memory
- **Manual allocation**: You request memory explicitly
- **Manual deallocation**: You must free it (or use smart pointers)
- **Slower access**: Indirect through pointers
- **Large capacity**: Limited by system RAM
- **Flexible**: Allocate any size at runtime

\`\`\`cpp
void function() {
    int* ptr = new int(42);     // Heap allocation
    int* arr = new int[1000];   // Heap array
    
    // Must explicitly free!
    delete ptr;
    delete[] arr;
}
\`\`\`

---

## Memory Layout

\`\`\`
High Memory
┌─────────────────────┐
│      STACK          │  ← Local variables, function calls
│  (grows downward)   │     Automatic management
├─────────────────────┤
│         ↓           │
│    Free Space       │
│         ↑           │
├─────────────────────┤
│       HEAP          │  ← Dynamic allocations (new, malloc)
│  (grows upward)     │     Manual management
├─────────────────────┤
│   Global/Static     │  ← Global variables, static data
├─────────────────────┤
│       Code          │  ← Program instructions
└─────────────────────┘
Low Memory
\`\`\`

---

## Dynamic Memory Allocation

### C Style (malloc/free)
\`\`\`c
int* ptr = (int*)malloc(sizeof(int));  // Allocate
if (ptr != NULL) {
    *ptr = 42;
    free(ptr);  // Deallocate
}
\`\`\`

### C++ Style (new/delete)
\`\`\`cpp
int* ptr = new int(42);     // Allocate and initialize
delete ptr;                 // Deallocate

int* arr = new int[100];    // Allocate array
delete[] arr;               // Deallocate array (note the [])
\`\`\`

---

## Memory Safety Issues

### 1. Memory Leak
Memory allocated but never freed.

\`\`\`cpp
void leak() {
    int* ptr = new int(42);
    // Function returns without delete
    // Memory is lost forever!
}
\`\`\`

### 2. Dangling Pointer
Pointer to memory that has been freed.

\`\`\`cpp
int* ptr = new int(42);
delete ptr;
*ptr = 100;  // DANGER! ptr is dangling
\`\`\`

### 3. Double Free
Freeing the same memory twice.

\`\`\`cpp
int* ptr = new int(42);
delete ptr;
delete ptr;  // CRASH! Already freed
\`\`\`

### 4. Buffer Overflow
Writing beyond allocated memory.

\`\`\`cpp
int* arr = new int[10];
arr[15] = 42;  // Writing to unallocated memory!
\`\`\`

---

## Best Practices

1. **Initialize pointers**: Always set to nullptr or valid address
2. **Set to nullptr after delete**: Prevents dangling pointer use
3. **Use smart pointers**: unique_ptr, shared_ptr handle cleanup
4. **RAII principle**: Resource Acquisition Is Initialization
5. **Check allocations**: Verify malloc/new succeeded`,
      codeExamples: [
        {
          language: 'C++',
          code: `#include <iostream>
using namespace std;

int main() {
    // Stack allocation
    int stackVar = 42;
    cout << "Stack variable: " << stackVar << endl;
    cout << "Stack address: " << &stackVar << endl;
    
    // Heap allocation with new
    int* heapVar = new int(100);
    cout << "Heap variable: " << *heapVar << endl;
    cout << "Heap address: " << heapVar << endl;
    
    // Dynamic array
    int size = 5;
    int* dynamicArr = new int[size];
    for (int i = 0; i < size; i++) {
        dynamicArr[i] = i * 10;
    }
    
    cout << "Dynamic array: ";
    for (int i = 0; i < size; i++) {
        cout << dynamicArr[i] << " ";
    }
    cout << endl;
    
    // Cleanup - CRITICAL!
    delete heapVar;
    delete[] dynamicArr;
    
    // Set to nullptr after delete (best practice)
    heapVar = nullptr;
    dynamicArr = nullptr;
    
    return 0;
}

/*
Output:
Stack variable: 42
Stack address: 0x7fff5fbff8ac
Heap variable: 100
Heap address: 0x7f9d4bc05920
Dynamic array: 0 10 20 30 40
*/`,
          explanation: 'Demonstrates stack vs heap allocation, dynamic arrays, and proper cleanup with delete.',
        },
        {
          language: 'C',
          code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    // malloc - allocate uninitialized memory
    int* ptr = (int*)malloc(sizeof(int));
    if (ptr == NULL) {
        fprintf(stderr, "malloc failed\\n");
        return 1;
    }
    *ptr = 42;
    printf("malloc value: %d\\n", *ptr);
    
    // calloc - allocate and zero-initialize
    int* arr = (int*)calloc(5, sizeof(int));
    if (arr == NULL) {
        fprintf(stderr, "calloc failed\\n");
        free(ptr);
        return 1;
    }
    printf("calloc values (should be 0): ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    // realloc - resize allocation
    arr = (int*)realloc(arr, 10 * sizeof(int));
    if (arr == NULL) {
        fprintf(stderr, "realloc failed\\n");
        free(ptr);
        return 1;
    }
    for (int i = 5; i < 10; i++) {
        arr[i] = i * 10;
    }
    printf("After realloc: ");
    for (int i = 0; i < 10; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    // Free all allocated memory
    free(ptr);
    free(arr);
    
    return 0;
}

/*
Output:
malloc value: 42
calloc values (should be 0): 0 0 0 0 0
After realloc: 0 0 0 0 0 50 60 70 80 90
*/`,
          explanation: 'C memory functions: malloc allocates, calloc zeros, realloc resizes. Always check for NULL and free when done.',
        },
        {
          language: 'Rust',
          code: `fn main() {
    // Rust manages memory through ownership system
    
    // Stack allocation (default)
    let stack_var = 42;
    println!("Stack: {}", stack_var);
    
    // Heap allocation with Box
    let heap_var = Box::new(100);
    println!("Heap (Box): {}", heap_var);
    // Automatically freed when heap_var goes out of scope
    
    // Vector - dynamic heap-allocated array
    let mut dynamic_vec: Vec<i32> = Vec::new();
    for i in 0..5 {
        dynamic_vec.push(i * 10);
    }
    println!("Vector: {:?}", dynamic_vec);
    
    // String - heap-allocated text
    let mut heap_string = String::from("Hello");
    heap_string.push_str(" World");
    println!("String: {}", heap_string);
    
    // Ownership prevents memory issues
    let original = Box::new(42);
    let moved = original;  // Ownership transferred
    // println!("{}", original);  // ERROR: value moved!
    println!("Moved value: {}", moved);
    
    // All memory automatically freed here
}

/*
Output:
Stack: 42
Heap (Box): 100
Vector: [0, 10, 20, 30, 40]
String: Hello World
Moved value: 42
*/`,
          explanation: 'Rust prevents memory issues at compile time through ownership. Box provides heap allocation with automatic cleanup.',
        },
        {
          language: 'Go',
          code: `package main

import (
    "fmt"
    "runtime"
)

func main() {
    // Go is garbage collected - no manual free needed
    
    // Stack vs heap determined by escape analysis
    localVar := 42  // May be stack
    fmt.Println("Local:", localVar)
    
    // new() allocates and returns pointer
    ptr := new(int)
    *ptr = 100
    fmt.Println("new() value:", *ptr)
    
    // make() for slices, maps, channels
    slice := make([]int, 5)
    for i := range slice {
        slice[i] = i * 10
    }
    fmt.Println("Slice:", slice)
    
    // Append grows slice as needed
    slice = append(slice, 50, 60)
    fmt.Println("After append:", slice)
    
    // Map allocation
    hashMap := make(map[string]int)
    hashMap["one"] = 1
    hashMap["two"] = 2
    fmt.Println("Map:", hashMap)
    
    // Force garbage collection (usually automatic)
    runtime.GC()
    
    var memStats runtime.MemStats
    runtime.ReadMemStats(&memStats)
    fmt.Printf("Heap allocated: %d KB\\n", memStats.HeapAlloc/1024)
}

/*
Output:
Local: 42
new() value: 100
Slice: [0 10 20 30 40]
After append: [0 10 20 30 40 50 60]
Map: map[one:1 two:2]
Heap allocated: 128 KB
*/`,
          explanation: 'Go is garbage collected. The runtime automatically frees unreachable memory.',
        },
        {
          language: 'Python',
          code: `import sys
import gc

# Python has automatic memory management

# Everything is an object with reference counting
x = 42
print(f"Value: {x}")
print(f"Reference count: {sys.getrefcount(x)}")  # Includes temp reference

# Lists grow dynamically
my_list = []
for i in range(5):
    my_list.append(i * 10)
print(f"List: {my_list}")
print(f"List size in bytes: {sys.getsizeof(my_list)}")

# Memory is freed when reference count reaches 0
def create_large_object():
    large = [0] * 1000000  # 1 million integers
    print(f"Inside function, large list size: {sys.getsizeof(large)} bytes")
    return  # large goes out of scope, memory freed

create_large_object()
gc.collect()  # Force garbage collection

# Circular references handled by garbage collector
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

a = Node(1)
b = Node(2)
a.next = b
b.next = a  # Circular reference!

# Python's GC can handle this
del a, b
gc.collect()
print(f"Garbage collected objects: {gc.get_count()}")

"""
Output:
Value: 42
Reference count: 4
List: [0, 10, 20, 30, 40]
List size in bytes: 120
Inside function, large list size: 8000056 bytes
Garbage collected objects: (700, 10, 10)
"""`,
          explanation: 'Python uses reference counting with a cycle-detecting garbage collector. Memory is managed automatically.',
        },
        {
          language: 'Java',
          code: `public class MemoryManagement {
    public static void main(String[] args) {
        // Java has automatic garbage collection
        
        // Primitives on stack
        int stackInt = 42;
        System.out.println("Stack int: " + stackInt);
        
        // Objects on heap
        Integer heapInt = new Integer(100);  // Boxed int on heap
        System.out.println("Heap Integer: " + heapInt);
        
        // Array allocation
        int[] arr = new int[5];
        for (int i = 0; i < arr.length; i++) {
            arr[i] = i * 10;
        }
        System.out.print("Array: ");
        for (int val : arr) System.out.print(val + " ");
        System.out.println();
        
        // Memory info
        Runtime runtime = Runtime.getRuntime();
        long usedMemory = (runtime.totalMemory() - runtime.freeMemory()) / 1024;
        System.out.println("Used memory: " + usedMemory + " KB");
        
        // Request garbage collection (not guaranteed to run)
        System.gc();
        
        // WeakReference allows GC to collect
        java.lang.ref.WeakReference<int[]> weakRef = 
            new java.lang.ref.WeakReference<>(new int[1000]);
        System.out.println("WeakRef before GC: " + (weakRef.get() != null));
        System.gc();
        System.out.println("WeakRef after GC: " + (weakRef.get() != null));
    }
}

/*
Output:
Stack int: 42
Heap Integer: 100
Array: 0 10 20 30 40
Used memory: 1234 KB
WeakRef before GC: true
WeakRef after GC: false
*/`,
          explanation: 'Java garbage collects automatically. WeakReference allows collection when no strong references exist.',
        },
        {
          language: 'C#',
          code: `using System;

class MemoryManagement {
    static void Main() {
        // C# has garbage collection with optional manual control
        
        // Value types on stack
        int stackInt = 42;
        Console.WriteLine($"Stack int: {stackInt}");
        
        // Reference types on heap
        int[] arr = new int[5];
        for (int i = 0; i < arr.Length; i++) {
            arr[i] = i * 10;
        }
        Console.WriteLine($"Array: [{string.Join(", ", arr)}]");
        
        // Span<T> for stack-allocated memory (safe)
        Span<int> stackSpan = stackalloc int[5];
        for (int i = 0; i < stackSpan.Length; i++) {
            stackSpan[i] = i * 100;
        }
        Console.Write("Stack span: ");
        foreach (var val in stackSpan) Console.Write($"{val} ");
        Console.WriteLine();
        
        // IDisposable pattern for resource cleanup
        using (var resource = new ManagedResource()) {
            resource.DoWork();
        }  // Dispose called automatically
        
        // Memory info
        long usedMemory = GC.GetTotalMemory(false) / 1024;
        Console.WriteLine($"Used memory: {usedMemory} KB");
        
        // Force collection (not recommended in production)
        GC.Collect();
    }
}

class ManagedResource : IDisposable {
    public void DoWork() => Console.WriteLine("Working...");
    
    public void Dispose() {
        Console.WriteLine("Resource disposed");
    }
}

/*
Output:
Stack int: 42
Array: [0, 10, 20, 30, 40]
Stack span: 0 100 200 300 400
Working...
Resource disposed
Used memory: 456 KB
*/`,
          explanation: 'C# combines garbage collection with IDisposable for deterministic cleanup. stackalloc provides stack allocation.',
        },
      ],
      commonMistakes: [
        {
          language: 'C++',
          wrongCode: `// WRONG: Memory leak
void processData() {
    int* data = new int[1000];
    // ... use data ...
    if (error) {
        return;  // LEAK! data not deleted
    }
    delete[] data;
}`,
          correctCode: `// CORRECT: Use smart pointers
#include <memory>

void processData() {
    auto data = std::make_unique<int[]>(1000);
    // ... use data ...
    if (error) {
        return;  // OK! unique_ptr automatically deletes
    }
    // Also automatically deleted here
}`,
          explanation: 'Smart pointers (unique_ptr, shared_ptr) automatically free memory when they go out of scope, even if an exception is thrown.',
        },
        {
          language: 'C++',
          wrongCode: `// WRONG: Use after free (dangling pointer)
int* createNumber() {
    int* ptr = new int(42);
    return ptr;
}

void useNumber() {
    int* num = createNumber();
    delete num;
    cout << *num;  // DANGER! Accessing freed memory
}`,
          correctCode: `// CORRECT: Set to nullptr after delete
void useNumber() {
    int* num = createNumber();
    delete num;
    num = nullptr;  // Mark as invalid
    
    if (num != nullptr) {
        cout << *num;  // Won't execute
    }
}

// BETTER: Use smart pointers
void useNumberSafe() {
    auto num = std::make_unique<int>(42);
    cout << *num;  // Safe
    // Automatically deleted, no dangling pointer possible
}`,
          explanation: 'After deleting a pointer, set it to nullptr to prevent accidental use. Smart pointers eliminate this issue entirely.',
        },
        {
          language: 'C',
          wrongCode: `// WRONG: Double free
void dangerous() {
    int* ptr = malloc(sizeof(int));
    *ptr = 42;
    free(ptr);
    // ... more code ...
    free(ptr);  // CRASH! Already freed
}`,
          correctCode: `// CORRECT: Set to NULL after free
void safe() {
    int* ptr = malloc(sizeof(int));
    *ptr = 42;
    free(ptr);
    ptr = NULL;  // Mark as freed
    
    // Safe to call free on NULL
    free(ptr);  // No-op, won't crash
}`,
          explanation: 'Double free corrupts heap memory. Setting to NULL after free prevents this - free(NULL) is safe.',
        },
      ],
      realWorldApplications: [
        {
          industry: 'Database Systems',
          useCase: 'Memory Pool Management',
          description: 'Databases like MySQL and PostgreSQL use custom memory allocators and pools for predictable performance and to minimize fragmentation.',
          companies: ['Oracle', 'Microsoft SQL Server', 'MongoDB', 'Redis'],
        },
        {
          industry: 'Web Browsers',
          useCase: 'DOM and JavaScript Memory',
          description: 'Chrome V8 and Firefox SpiderMonkey implement sophisticated garbage collectors to manage JavaScript object memory.',
          companies: ['Google (Chrome)', 'Mozilla (Firefox)', 'Apple (Safari)'],
        },
        {
          industry: 'Security',
          useCase: 'Exploit Prevention',
          description: 'Understanding memory management is crucial for security researchers finding vulnerabilities and developers preventing exploits.',
          companies: ['Google Project Zero', 'Microsoft Security', 'CrowdStrike'],
        },
      ],
      youtubeVideos: [
        {
          videoId: '_8-ht2AKyH4',
          title: 'Stack vs Heap Memory in C++',
          description: 'Clear explanation of stack and heap memory differences.',
          thumbnail: 'https://i.ytimg.com/vi/_8-ht2AKyH4/mqdefault.jpg',
          channelTitle: 'The Cherno',
          language: 'English',
          duration: '19 minutes',
          level: 'intermediate',
          timestamps: [
            { time: '0:00', topic: 'Introduction' },
            { time: '2:15', topic: 'Stack Memory Explained' },
            { time: '8:30', topic: 'Heap Memory Explained' },
            { time: '14:00', topic: 'When to Use Each' },
          ],
        },
        {
          videoId: 'CSVRA4_xOkw',
          title: 'Dynamic Memory Allocation in C',
          description: 'malloc, calloc, realloc, and free explained with examples.',
          thumbnail: 'https://i.ytimg.com/vi/CSVRA4_xOkw/mqdefault.jpg',
          channelTitle: 'mycodeschool',
          language: 'English',
          duration: '17 minutes',
          level: 'intermediate',
        },
        {
          videoId: 'UcZgWvs92Y4',
          title: 'Smart Pointers in C++',
          description: 'Modern C++ memory management with unique_ptr and shared_ptr.',
          thumbnail: 'https://i.ytimg.com/vi/UcZgWvs92Y4/mqdefault.jpg',
          channelTitle: 'The Cherno',
          language: 'English',
          duration: '18 minutes',
          level: 'advanced',
        },
      ],
      quiz: [
        {
          id: 'ptr-l2-q1',
          question: 'What is the main difference between stack and heap memory?',
          options: [
            'Stack is faster but heap has unlimited size',
            'Stack is automatically managed; heap requires manual allocation/deallocation',
            'Heap is only used in object-oriented languages',
            'Stack can only store integers',
          ],
          correctAnswer: 1,
          explanation: 'Stack memory is automatically allocated/deallocated as functions are called/return. Heap memory is manually managed - you must explicitly allocate (new/malloc) and deallocate (delete/free).',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l2-q2',
          question: 'What is a memory leak?',
          options: [
            'When memory is accessed before allocation',
            'When allocated memory is never freed and becomes unreachable',
            'When too many pointers point to the same memory',
            'When memory is freed too early',
          ],
          correctAnswer: 1,
          explanation: 'A memory leak occurs when dynamically allocated memory is no longer accessible (no pointer references it) but was never freed. This memory remains allocated until the program terminates.',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l2-q3',
          question: 'What happens after this C++ code executes?\n\nint* ptr = new int(42);\ndelete ptr;\ncout << *ptr;',
          options: [
            'Prints 42',
            'Prints 0',
            'Undefined behavior - accessing freed memory',
            'Compilation error',
          ],
          correctAnswer: 2,
          explanation: 'After delete, the memory is freed but ptr still contains the old address (dangling pointer). Accessing it is undefined behavior - it might print garbage, crash, or appear to work.',
          difficulty: 'intermediate',
          type: 'code-based',
        },
        {
          id: 'ptr-l2-q4',
          question: 'Which C++ smart pointer should be used when only one owner should exist for a resource?',
          options: [
            'shared_ptr',
            'weak_ptr',
            'unique_ptr',
            'auto_ptr',
          ],
          correctAnswer: 2,
          explanation: 'unique_ptr enforces single ownership - only one unique_ptr can own a resource at a time. When it goes out of scope, it deletes the resource. shared_ptr allows multiple owners.',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l2-q5',
          question: 'In C, what is the difference between malloc() and calloc()?',
          options: [
            'malloc is faster than calloc',
            'calloc initializes memory to zero, malloc does not',
            'malloc works on stack, calloc on heap',
            'There is no difference',
          ],
          correctAnswer: 1,
          explanation: 'calloc(n, size) allocates n*size bytes and initializes all bytes to zero. malloc(size) allocates size bytes without initialization - the memory contains garbage values.',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l2-q6',
          question: 'A server application is running out of memory over time even though it should be freeing all allocated resources. What is the most likely cause?',
          options: [
            'The CPU is too slow',
            'Memory leak - some allocations are not being freed',
            'The hard drive is full',
            'Too many network connections',
          ],
          correctAnswer: 1,
          explanation: 'Memory growing over time despite proper cleanup logic suggests a memory leak. Common causes: early returns before free, exceptions bypassing cleanup, circular references, or simply forgetting to free.',
          difficulty: 'advanced',
          type: 'real-world-scenario',
        },
        {
          id: 'ptr-l2-q7',
          question: 'Why do languages like Java and Python not have explicit pointer manipulation?',
          options: [
            'Pointers are too slow for these languages',
            'Memory safety - preventing bugs like null dereference and buffer overflows',
            'These languages do not use memory at all',
            'Pointers only work with compiled languages',
          ],
          correctAnswer: 1,
          explanation: 'Java/Python hide pointers for memory safety. Direct pointer access enables bugs like null dereference, buffer overflow, and use-after-free. Managed references with garbage collection prevent these issues.',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l2-q8',
          question: 'What is the RAII principle in C++?',
          options: [
            'Random Access Is Immediate',
            'Resource Acquisition Is Initialization - resources are tied to object lifetime',
            'Read And Initialize Immediately',
            'Robust Application Interface Implementation',
          ],
          correctAnswer: 1,
          explanation: 'RAII (Resource Acquisition Is Initialization) ties resource management to object lifetime. When an object is created, it acquires resources; when destroyed, it releases them. Smart pointers implement RAII.',
          difficulty: 'advanced',
          type: 'multiple-choice',
        },
      ],
    },
    // ============================================================
    // LESSON 3: Advanced Pointer Patterns
    // ============================================================
    {
      id: 'pointers-lesson3',
      title: 'Advanced Practical Examples & Real-World Patterns',
      description: 'Practical pointer applications, pointer arithmetic, function pointers, smart pointers, common patterns in production code.',
      objectives: [
        'Master pointer arithmetic for array traversal and manipulation',
        'Understand function pointers for callbacks and event handling',
        'Implement smart pointers for automatic memory management',
        'Apply advanced pointer patterns used in production systems',
      ],
      realWorldContext: 'Production systems use advanced pointer patterns for performance optimization, callback mechanisms, and resource management. Understanding these patterns prepares learners for real-world codebases in systems programming, game development, and high-performance computing.',
      estimatedTime: {
        video: '15-20 minutes',
        practice: '30-40 minutes',
        total: '55-70 minutes',
      },
      content: `# Advanced Pointer Patterns

## Pointer Arithmetic

Pointer arithmetic allows moving through memory by adding/subtracting from pointer values.

---

### How It Works

When you add 1 to a pointer, it moves by the size of the type it points to.

\`\`\`cpp
int arr[5] = {10, 20, 30, 40, 50};
int* ptr = arr;

ptr++;      // Moves 4 bytes (sizeof(int))
*ptr;       // Now points to arr[1] = 20

ptr += 2;   // Moves 8 more bytes
*ptr;       // Now points to arr[3] = 40
\`\`\`

---

### Array Traversal with Pointers

\`\`\`cpp
int arr[5] = {10, 20, 30, 40, 50};

// Using index
for (int i = 0; i < 5; i++) {
    cout << arr[i] << " ";
}

// Using pointer arithmetic (equivalent)
for (int* p = arr; p < arr + 5; p++) {
    cout << *p << " ";
}
\`\`\`

**Key insight**: \`arr[i]\` is actually \`*(arr + i)\`

---

## Function Pointers

Function pointers store addresses of functions, enabling:
- Callbacks
- Strategy pattern
- Event handling
- Plugin systems

\`\`\`cpp
// Function pointer declaration
int (*operation)(int, int);

// Functions to point to
int add(int a, int b) { return a + b; }
int multiply(int a, int b) { return a * b; }

// Usage
operation = add;
operation(5, 3);  // Returns 8

operation = multiply;
operation(5, 3);  // Returns 15
\`\`\`

---

## Smart Pointers (Modern C++)

Smart pointers automatically manage memory using RAII.

### unique_ptr - Exclusive Ownership
\`\`\`cpp
auto ptr = std::make_unique<int>(42);
// Only one unique_ptr can own the resource
// Automatically deleted when ptr goes out of scope
\`\`\`

### shared_ptr - Shared Ownership
\`\`\`cpp
auto ptr1 = std::make_shared<int>(42);
auto ptr2 = ptr1;  // Both own the resource
// Deleted when last shared_ptr is destroyed
\`\`\`

### weak_ptr - Non-owning Observer
\`\`\`cpp
std::weak_ptr<int> weak = ptr1;
// Doesn't prevent deletion
// Must convert to shared_ptr to use
\`\`\`

---

## Common Production Patterns

### 1. Opaque Pointers (PIMPL)
Hide implementation details.

\`\`\`cpp
// Header (public)
class Widget {
    struct Impl;  // Forward declaration
    Impl* pImpl;  // Opaque pointer
public:
    void doSomething();
};
\`\`\`

### 2. Linked Data Structures
\`\`\`cpp
struct Node {
    int data;
    Node* next;  // Points to next node
};
\`\`\`

### 3. Callback Registration
\`\`\`cpp
using Callback = void(*)(int);
void registerCallback(Callback cb) {
    // Store for later invocation
}
\`\`\`

---

## Void Pointers

\`void*\` can point to any type but cannot be directly dereferenced.

\`\`\`cpp
void* generic = &someInt;
// Must cast before use
int value = *(int*)generic;
\`\`\`

Used in C for generic functions (like qsort, bsearch).`,
      codeExamples: [
        {
          language: 'C++',
          code: `#include <iostream>
#include <memory>
#include <vector>
#include <functional>

using namespace std;

// ===== POINTER ARITHMETIC =====
void pointerArithmetic() {
    int arr[] = {10, 20, 30, 40, 50};
    int* ptr = arr;
    
    cout << "=== Pointer Arithmetic ===" << endl;
    cout << "Initial: *ptr = " << *ptr << endl;
    
    ptr++;  // Move to next element
    cout << "After ptr++: *ptr = " << *ptr << endl;
    
    ptr += 2;  // Move 2 elements forward
    cout << "After ptr += 2: *ptr = " << *ptr << endl;
    
    // Pointer subtraction gives distance
    cout << "Distance from start: " << (ptr - arr) << " elements" << endl;
    
    // Array traversal with pointers
    cout << "Array via pointers: ";
    for (int* p = arr; p < arr + 5; p++) {
        cout << *p << " ";
    }
    cout << endl;
}

// ===== FUNCTION POINTERS =====
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

void functionPointers() {
    cout << "\\n=== Function Pointers ===" << endl;
    
    // Function pointer type
    using Operation = int(*)(int, int);
    
    Operation ops[] = {add, subtract, multiply};
    const char* names[] = {"Add", "Subtract", "Multiply"};
    
    int a = 10, b = 3;
    for (int i = 0; i < 3; i++) {
        cout << names[i] << "(" << a << ", " << b << ") = " 
             << ops[i](a, b) << endl;
    }
    
    // Modern alternative: std::function
    function<int(int, int)> operation = multiply;
    cout << "std::function: " << operation(5, 4) << endl;
}

// ===== SMART POINTERS =====
class Resource {
public:
    Resource(int id) : id_(id) { 
        cout << "Resource " << id_ << " created" << endl; 
    }
    ~Resource() { 
        cout << "Resource " << id_ << " destroyed" << endl; 
    }
    void use() { cout << "Using Resource " << id_ << endl; }
private:
    int id_;
};

void smartPointers() {
    cout << "\\n=== Smart Pointers ===" << endl;
    
    // unique_ptr - exclusive ownership
    {
        auto unique = make_unique<Resource>(1);
        unique->use();
        // auto copy = unique;  // ERROR: cannot copy
        auto moved = move(unique);  // Transfer ownership
        moved->use();
    }  // Resource 1 destroyed here
    
    // shared_ptr - shared ownership
    {
        auto shared1 = make_shared<Resource>(2);
        cout << "Ref count: " << shared1.use_count() << endl;
        
        {
            auto shared2 = shared1;  // Share ownership
            cout << "Ref count: " << shared1.use_count() << endl;
            shared2->use();
        }  // shared2 destroyed, but resource lives
        
        cout << "Ref count: " << shared1.use_count() << endl;
    }  // Resource 2 destroyed here
}

// ===== CALLBACK PATTERN =====
using Callback = function<void(const string&)>;

class EventSystem {
    vector<Callback> listeners_;
public:
    void subscribe(Callback cb) {
        listeners_.push_back(cb);
    }
    
    void emit(const string& event) {
        for (auto& cb : listeners_) {
            cb(event);
        }
    }
};

void callbackPattern() {
    cout << "\\n=== Callback Pattern ===" << endl;
    
    EventSystem events;
    
    events.subscribe([](const string& e) {
        cout << "Listener 1: " << e << endl;
    });
    
    events.subscribe([](const string& e) {
        cout << "Listener 2: " << e << endl;
    });
    
    events.emit("Button Clicked");
}

int main() {
    pointerArithmetic();
    functionPointers();
    smartPointers();
    callbackPattern();
    return 0;
}`,
          explanation: 'Comprehensive C++ examples covering pointer arithmetic, function pointers, smart pointers, and the callback pattern.',
        },
        {
          language: 'C',
          code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// ===== POINTER ARITHMETIC =====
void pointer_arithmetic() {
    int arr[] = {10, 20, 30, 40, 50};
    int* ptr = arr;
    
    printf("=== Pointer Arithmetic ===\\n");
    
    // Pointer arithmetic
    printf("arr address: %p\\n", (void*)arr);
    printf("ptr value:   %p\\n", (void*)ptr);
    printf("*ptr = %d\\n", *ptr);
    
    ptr++;  // Move by sizeof(int) = 4 bytes
    printf("After ptr++: *ptr = %d (addr: %p)\\n", *ptr, (void*)ptr);
    
    // Difference between pointers
    printf("ptr - arr = %ld elements\\n", ptr - arr);
    
    // Array notation equivalence
    printf("arr[2] = %d\\n", arr[2]);
    printf("*(arr + 2) = %d\\n", *(arr + 2));  // Same thing!
}

// ===== FUNCTION POINTERS =====
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

// Function pointer as parameter (callback)
void apply_operation(int* arr, int size, int (*op)(int, int), int value) {
    for (int i = 0; i < size; i++) {
        arr[i] = op(arr[i], value);
    }
}

void function_pointers() {
    printf("\\n=== Function Pointers ===\\n");
    
    // Declare function pointer
    int (*operation)(int, int);
    
    operation = add;
    printf("add(5, 3) = %d\\n", operation(5, 3));
    
    operation = multiply;
    printf("multiply(5, 3) = %d\\n", operation(5, 3));
    
    // Array of function pointers
    int (*ops[3])(int, int) = {add, subtract, multiply};
    char* names[] = {"add", "sub", "mul"};
    
    for (int i = 0; i < 3; i++) {
        printf("%s(10, 4) = %d\\n", names[i], ops[i](10, 4));
    }
    
    // Callback usage
    int arr[] = {1, 2, 3, 4, 5};
    apply_operation(arr, 5, multiply, 10);
    printf("After multiply by 10: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n");
}

// ===== VOID POINTERS (Generic) =====
void print_array(void* arr, int size, size_t elem_size, void (*print_elem)(void*)) {
    for (int i = 0; i < size; i++) {
        print_elem((char*)arr + i * elem_size);
    }
    printf("\\n");
}

void print_int(void* p) { printf("%d ", *(int*)p); }
void print_double(void* p) { printf("%.2f ", *(double*)p); }

void void_pointers() {
    printf("\\n=== Void Pointers ===\\n");
    
    int ints[] = {1, 2, 3, 4, 5};
    double doubles[] = {1.1, 2.2, 3.3};
    
    printf("Ints: ");
    print_array(ints, 5, sizeof(int), print_int);
    
    printf("Doubles: ");
    print_array(doubles, 3, sizeof(double), print_double);
}

// ===== LINKED LIST =====
typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* create_node(int data) {
    Node* node = malloc(sizeof(Node));
    node->data = data;
    node->next = NULL;
    return node;
}

void print_list(Node* head) {
    printf("List: ");
    while (head) {
        printf("%d -> ", head->data);
        head = head->next;
    }
    printf("NULL\\n");
}

void free_list(Node* head) {
    while (head) {
        Node* temp = head;
        head = head->next;
        free(temp);
    }
}

void linked_list_example() {
    printf("\\n=== Linked List ===\\n");
    
    Node* head = create_node(10);
    head->next = create_node(20);
    head->next->next = create_node(30);
    
    print_list(head);
    
    free_list(head);
    printf("List freed\\n");
}

int main() {
    pointer_arithmetic();
    function_pointers();
    void_pointers();
    linked_list_example();
    return 0;
}`,
          explanation: 'C examples demonstrating pointer arithmetic, function pointers, void pointers for generic programming, and linked list implementation.',
        },
        {
          language: 'Rust',
          code: `use std::rc::Rc;
use std::cell::RefCell;

fn main() {
    pointer_patterns();
    callback_pattern();
    reference_counting();
    interior_mutability();
}

// ===== SLICE ITERATION (Like Pointer Arithmetic) =====
fn pointer_patterns() {
    println!("=== Slice Iteration ===");
    
    let arr = [10, 20, 30, 40, 50];
    
    // Iterator (safe equivalent of pointer traversal)
    for (i, val) in arr.iter().enumerate() {
        println!("arr[{}] = {}", i, val);
    }
    
    // Slices provide safe "pointer-like" views
    let slice = &arr[1..4];  // [20, 30, 40]
    println!("Slice: {:?}", slice);
    
    // Raw pointers (unsafe)
    let ptr = arr.as_ptr();
    unsafe {
        println!("First via raw ptr: {}", *ptr);
        println!("Second via raw ptr: {}", *ptr.add(1));
    }
}

// ===== FUNCTION POINTERS & CLOSURES =====
fn add(a: i32, b: i32) -> i32 { a + b }
fn multiply(a: i32, b: i32) -> i32 { a * b }

fn callback_pattern() {
    println!("\\n=== Function Pointers ===");
    
    // Function pointer type
    let operation: fn(i32, i32) -> i32 = add;
    println!("add(5, 3) = {}", operation(5, 3));
    
    // Higher-order functions
    fn apply<F>(a: i32, b: i32, f: F) -> i32 
    where F: Fn(i32, i32) -> i32 {
        f(a, b)
    }
    
    println!("apply add: {}", apply(10, 5, add));
    println!("apply multiply: {}", apply(10, 5, multiply));
    
    // Closures
    let multiplier = 3;
    let closure = |x| x * multiplier;
    println!("Closure: {}", closure(10));
}

// ===== REFERENCE COUNTING (Like shared_ptr) =====
fn reference_counting() {
    println!("\\n=== Reference Counting (Rc) ===");
    
    let shared = Rc::new(42);
    println!("Value: {}", shared);
    println!("Ref count: {}", Rc::strong_count(&shared));
    
    {
        let shared2 = Rc::clone(&shared);
        println!("After clone, ref count: {}", Rc::strong_count(&shared));
        println!("shared2: {}", shared2);
    }
    
    println!("After scope, ref count: {}", Rc::strong_count(&shared));
}

// ===== INTERIOR MUTABILITY =====
fn interior_mutability() {
    println!("\\n=== Interior Mutability (RefCell) ===");
    
    let data = Rc::new(RefCell::new(vec![1, 2, 3]));
    
    // Multiple owners can mutate through RefCell
    let data2 = Rc::clone(&data);
    
    data.borrow_mut().push(4);
    data2.borrow_mut().push(5);
    
    println!("Data: {:?}", data.borrow());
}

/*
Output:
=== Slice Iteration ===
arr[0] = 10
arr[1] = 20
arr[2] = 30
arr[3] = 40
arr[4] = 50
Slice: [20, 30, 40]
First via raw ptr: 10
Second via raw ptr: 20

=== Function Pointers ===
add(5, 3) = 8
apply add: 15
apply multiply: 50
Closure: 30

=== Reference Counting (Rc) ===
Value: 42
Ref count: 1
After clone, ref count: 2
shared2: 42
After scope, ref count: 1

=== Interior Mutability (RefCell) ===
Data: [1, 2, 3, 4, 5]
*/`,
          explanation: 'Rust provides safe alternatives to pointer patterns: iterators, Rc for reference counting, RefCell for interior mutability.',
        },
        {
          language: 'Go',
          code: `package main

import (
    "fmt"
    "unsafe"
)

func main() {
    pointerArithmetic()
    functionValues()
    closures()
    interfacePolymorphism()
}

// ===== POINTER ARITHMETIC (Using unsafe) =====
func pointerArithmetic() {
    fmt.Println("=== Pointer Arithmetic (unsafe) ===")
    
    arr := [5]int{10, 20, 30, 40, 50}
    ptr := &arr[0]
    
    fmt.Printf("First element: %d\\n", *ptr)
    
    // Go doesn't allow ptr++ but unsafe.Pointer can
    // This is not idiomatic Go!
    unsafePtr := unsafe.Pointer(ptr)
    nextPtr := (*int)(unsafe.Pointer(uintptr(unsafePtr) + unsafe.Sizeof(arr[0])))
    fmt.Printf("Second element (unsafe): %d\\n", *nextPtr)
    
    // Idiomatic Go: use slices
    slice := arr[:]
    for i, v := range slice {
        fmt.Printf("slice[%d] = %d\\n", i, v)
    }
}

// ===== FUNCTION VALUES =====
func add(a, b int) int { return a + b }
func multiply(a, b int) int { return a * b }

func functionValues() {
    fmt.Println("\\n=== Function Values ===")
    
    // Functions are first-class values
    var operation func(int, int) int
    
    operation = add
    fmt.Printf("add(5, 3) = %d\\n", operation(5, 3))
    
    operation = multiply
    fmt.Printf("multiply(5, 3) = %d\\n", operation(5, 3))
    
    // Higher-order function
    apply := func(a, b int, f func(int, int) int) int {
        return f(a, b)
    }
    
    fmt.Printf("apply add: %d\\n", apply(10, 5, add))
    fmt.Printf("apply multiply: %d\\n", apply(10, 5, multiply))
}

// ===== CLOSURES =====
func closures() {
    fmt.Println("\\n=== Closures ===")
    
    // Closure captures variable
    multiplier := 3
    triple := func(x int) int {
        return x * multiplier
    }
    fmt.Printf("triple(10) = %d\\n", triple(10))
    
    // Counter closure
    counter := func() func() int {
        count := 0
        return func() int {
            count++
            return count
        }
    }()
    
    fmt.Printf("counter: %d\\n", counter())
    fmt.Printf("counter: %d\\n", counter())
    fmt.Printf("counter: %d\\n", counter())
}

// ===== INTERFACE POLYMORPHISM (Alternative to function pointers) =====
type Operation interface {
    Apply(a, b int) int
    Name() string
}

type Adder struct{}
func (Adder) Apply(a, b int) int { return a + b }
func (Adder) Name() string { return "Add" }

type Multiplier struct{}
func (Multiplier) Apply(a, b int) int { return a * b }
func (Multiplier) Name() string { return "Multiply" }

func interfacePolymorphism() {
    fmt.Println("\\n=== Interface Polymorphism ===")
    
    ops := []Operation{Adder{}, Multiplier{}}
    
    for _, op := range ops {
        result := op.Apply(10, 5)
        fmt.Printf("%s(10, 5) = %d\\n", op.Name(), result)
    }
}

/*
Output:
=== Pointer Arithmetic (unsafe) ===
First element: 10
Second element (unsafe): 20
slice[0] = 10
...

=== Function Values ===
add(5, 3) = 8
multiply(5, 3) = 15
apply add: 15
apply multiply: 50

=== Closures ===
triple(10) = 30
counter: 1
counter: 2
counter: 3

=== Interface Polymorphism ===
Add(10, 5) = 15
Multiply(10, 5) = 50
*/`,
          explanation: 'Go provides function values and interfaces for polymorphism. Pointer arithmetic requires unsafe package and is not idiomatic.',
        },
        {
          language: 'Python',
          code: `from ctypes import c_int, pointer, POINTER, CFUNCTYPE
from functools import partial
import weakref

# ===== FUNCTION REFERENCES =====
def function_references():
    print("=== Function References ===")
    
    def add(a, b):
        return a + b
    
    def multiply(a, b):
        return a * b
    
    # Functions are first-class objects
    operation = add
    print(f"add(5, 3) = {operation(5, 3)}")
    
    operation = multiply
    print(f"multiply(5, 3) = {operation(5, 3)}")
    
    # Store in list
    ops = [add, multiply]
    for op in ops:
        print(f"{op.__name__}(10, 5) = {op(10, 5)}")

# ===== CALLBACK PATTERN =====
def callback_pattern():
    print("\\n=== Callback Pattern ===")
    
    class EventEmitter:
        def __init__(self):
            self.listeners = []
        
        def subscribe(self, callback):
            self.listeners.append(callback)
        
        def emit(self, data):
            for callback in self.listeners:
                callback(data)
    
    events = EventEmitter()
    events.subscribe(lambda x: print(f"Listener 1: {x}"))
    events.subscribe(lambda x: print(f"Listener 2: {x}"))
    events.emit("Button clicked")

# ===== CLOSURES =====
def closures():
    print("\\n=== Closures ===")
    
    def make_multiplier(n):
        def multiplier(x):
            return x * n
        return multiplier
    
    double = make_multiplier(2)
    triple = make_multiplier(3)
    
    print(f"double(10) = {double(10)}")
    print(f"triple(10) = {triple(10)}")
    
    # Counter closure
    def make_counter():
        count = 0
        def counter():
            nonlocal count
            count += 1
            return count
        return counter
    
    counter = make_counter()
    print(f"counter: {counter()}")
    print(f"counter: {counter()}")
    print(f"counter: {counter()}")

# ===== WEAK REFERENCES =====
def weak_references():
    print("\\n=== Weak References ===")
    
    class Resource:
        def __init__(self, name):
            self.name = name
            print(f"Resource '{name}' created")
        
        def __del__(self):
            print(f"Resource '{self.name}' destroyed")
    
    # Strong reference keeps object alive
    resource = Resource("main")
    
    # Weak reference doesn't prevent garbage collection
    weak = weakref.ref(resource)
    print(f"Weak ref valid: {weak() is not None}")
    
    del resource
    print(f"After del, weak ref valid: {weak() is not None}")

# ===== CTYPES FOR C INTEROP =====
def ctypes_pointers():
    print("\\n=== ctypes Pointers ===")
    
    # Create C-style int
    x = c_int(42)
    print(f"Value: {x.value}")
    
    # Create pointer
    ptr = pointer(x)
    print(f"Pointer contents: {ptr.contents.value}")
    
    # Modify through pointer
    ptr.contents.value = 100
    print(f"After modification: {x.value}")

if __name__ == "__main__":
    function_references()
    callback_pattern()
    closures()
    weak_references()
    ctypes_pointers()

"""
Output:
=== Function References ===
add(5, 3) = 8
multiply(5, 3) = 15
add(10, 5) = 15
multiply(10, 5) = 50

=== Callback Pattern ===
Listener 1: Button clicked
Listener 2: Button clicked

=== Closures ===
double(10) = 20
triple(10) = 30
counter: 1
counter: 2
counter: 3

=== Weak References ===
Resource 'main' created
Weak ref valid: True
Resource 'main' destroyed
After del, weak ref valid: False

=== ctypes Pointers ===
Value: 42
Pointer contents: 42
After modification: 100
"""`,
          explanation: 'Python provides first-class functions, closures, and weak references. ctypes enables C interop with actual pointers.',
        },
      ],
      commonMistakes: [
        {
          language: 'C++',
          wrongCode: `// WRONG: Off-by-one in pointer arithmetic
int arr[5] = {10, 20, 30, 40, 50};
for (int* p = arr; p <= arr + 5; p++) {  // <= causes one extra iteration!
    cout << *p << " ";  // Reads past array!
}`,
          correctCode: `// CORRECT: Use < instead of <=
int arr[5] = {10, 20, 30, 40, 50};
for (int* p = arr; p < arr + 5; p++) {  // Correct bound check
    cout << *p << " ";
}

// Or use modern C++ range-based loop
for (int val : arr) {
    cout << val << " ";
}`,
          explanation: 'arr + 5 points to one past the last element. Using <= reads undefined memory. Use < for correct bounds.',
        },
        {
          language: 'C++',
          wrongCode: `// WRONG: Forgetting to use delete[] for arrays
int* arr = new int[100];
// ... use arr ...
delete arr;  // WRONG! Memory corruption!`,
          correctCode: `// CORRECT: Use delete[] for arrays
int* arr = new int[100];
// ... use arr ...
delete[] arr;  // Correct for arrays

// Or better: use vector
std::vector<int> vec(100);
// Automatically cleaned up`,
          explanation: 'delete without [] only frees the first element. delete[] properly frees all elements and calls destructors.',
        },
        {
          language: 'C',
          wrongCode: `// WRONG: Comparing function pointers of different types
int (*fp1)(int) = some_func;
double (*fp2)(double) = other_func;

if (fp1 == fp2) {  // Compiler warning or error - incompatible types
    // ...
}`,
          correctCode: `// CORRECT: Compare same type function pointers
int (*fp1)(int) = some_func;
int (*fp2)(int) = another_func;

if (fp1 == fp2) {
    printf("Same function\\n");
} else {
    printf("Different functions\\n");
}`,
          explanation: 'Function pointers of different signatures are incompatible types and should not be compared directly.',
        },
      ],
      realWorldApplications: [
        {
          industry: 'Game Development',
          useCase: 'Object Pooling',
          description: 'Game engines use pointer-based object pools to avoid dynamic allocation during gameplay, ensuring consistent frame rates.',
          companies: ['Epic Games', 'Unity', 'Valve', 'Electronic Arts'],
        },
        {
          industry: 'Networking',
          useCase: 'Event-Driven I/O',
          description: 'Network libraries use function pointers and callbacks for event-driven architectures handling thousands of connections.',
          companies: ['Cloudflare', 'Netflix', 'Facebook', 'Redis Labs'],
        },
        {
          industry: 'Compilers & Interpreters',
          useCase: 'Dispatch Tables',
          description: 'Compilers use function pointer tables for efficient instruction dispatch in interpreters and JIT compilation.',
          companies: ['Oracle (JVM)', 'Google (V8)', 'Microsoft (CLR)', 'LLVM'],
        },
        {
          industry: 'Operating Systems',
          useCase: 'Virtual Function Tables',
          description: 'OS kernels use function pointers for driver interfaces and system call dispatch tables.',
          companies: ['Microsoft', 'Apple', 'Linux Foundation', 'Google'],
        },
      ],
      youtubeVideos: [
        {
          videoId: 'q24-QTbKQS8',
          title: 'Pointer Arithmetic in C',
          description: 'Detailed explanation of pointer arithmetic with visual examples.',
          thumbnail: 'https://i.ytimg.com/vi/q24-QTbKQS8/mqdefault.jpg',
          channelTitle: 'mycodeschool',
          language: 'English',
          duration: '15 minutes',
          level: 'intermediate',
        },
        {
          videoId: 'p4sDgQ-jao4',
          title: 'Function Pointers in C / C++',
          description: 'Comprehensive guide to function pointers and callbacks.',
          thumbnail: 'https://i.ytimg.com/vi/p4sDgQ-jao4/mqdefault.jpg',
          channelTitle: 'freeCodeCamp.org',
          language: 'English',
          duration: '20 minutes',
          level: 'intermediate',
        },
        {
          videoId: 'e2LMAgoqY_k',
          title: 'std::unique_ptr - Smart Pointers',
          description: 'Modern C++ smart pointer tutorial with practical examples.',
          thumbnail: 'https://i.ytimg.com/vi/e2LMAgoqY_k/mqdefault.jpg',
          channelTitle: 'The Cherno',
          language: 'English',
          duration: '14 minutes',
          level: 'advanced',
        },
      ],
      quiz: [
        {
          id: 'ptr-l3-q1',
          question: 'In C++, if int* ptr = arr where arr is an int array, what does ptr + 3 point to?',
          options: [
            'Address 3 bytes after arr',
            'Address 3 * sizeof(int) bytes after arr (arr[3])',
            'Address 3 after the last element',
            'An invalid memory location',
          ],
          correctAnswer: 1,
          explanation: 'Pointer arithmetic scales by the size of the type. ptr + 3 moves 3 * sizeof(int) bytes, pointing to arr[3].',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l3-q2',
          question: 'What is the purpose of a function pointer?',
          options: [
            'To point to a variable inside a function',
            'To store the address of a function for later invocation',
            'To allocate memory for functions',
            'To create anonymous functions',
          ],
          correctAnswer: 1,
          explanation: 'Function pointers store the memory address of a function, allowing dynamic function calls, callbacks, and implementing patterns like strategy.',
          difficulty: 'beginner',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l3-q3',
          question: 'What is the difference between std::unique_ptr and std::shared_ptr?',
          options: [
            'unique_ptr is faster, shared_ptr is slower',
            'unique_ptr allows single ownership, shared_ptr allows multiple owners with reference counting',
            'unique_ptr works with arrays, shared_ptr does not',
            'There is no difference',
          ],
          correctAnswer: 1,
          explanation: 'unique_ptr enforces exclusive ownership - only one pointer owns the resource. shared_ptr uses reference counting to allow multiple owners; the resource is freed when the last shared_ptr is destroyed.',
          difficulty: 'intermediate',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l3-q4',
          question: 'A game engine needs to register multiple callback functions that are invoked when a player scores. Which pattern would be most appropriate?',
          options: [
            'Use a single global variable',
            'Store function pointers in a vector and iterate to call each',
            'Use only virtual functions',
            'Hardcode all callbacks in one function',
          ],
          correctAnswer: 1,
          explanation: 'The Observer pattern with stored function pointers (or std::function in C++) allows multiple callbacks to be registered and invoked when events occur. This is common in game engines and event systems.',
          difficulty: 'advanced',
          type: 'real-world-scenario',
        },
        {
          id: 'ptr-l3-q5',
          question: 'What does arr[i] translate to in pointer notation?',
          options: [
            '*arr + i',
            '*(arr + i)',
            '&arr[i]',
            'arr * i',
          ],
          correctAnswer: 1,
          explanation: 'arr[i] is syntactic sugar for *(arr + i). The compiler adds i * sizeof(element) to the array base address, then dereferences.',
          difficulty: 'intermediate',
          type: 'code-based',
        },
        {
          id: 'ptr-l3-q6',
          question: 'Why is delete[] required for arrays allocated with new[]?',
          options: [
            'It is just a convention',
            'It ensures destructors are called for all elements and correct deallocation size',
            'delete[] is faster than delete',
            'There is no difference between delete and delete[]',
          ],
          correctAnswer: 1,
          explanation: 'new[] stores additional metadata about array size. delete[] uses this to call destructors for all elements and deallocate the correct amount of memory. Using delete instead causes undefined behavior.',
          difficulty: 'advanced',
          type: 'multiple-choice',
        },
        {
          id: 'ptr-l3-q7',
          question: 'In a plugin system, how would function pointers typically be used?',
          options: [
            'To allocate memory for plugins',
            'To store entry point functions loaded from dynamic libraries',
            'To sort plugin names',
            'To create plugin configuration files',
          ],
          correctAnswer: 1,
          explanation: 'Plugin systems load dynamic libraries (.dll, .so) at runtime and use function pointers to call entry points. This allows extending applications without recompilation.',
          difficulty: 'advanced',
          type: 'real-world-scenario',
        },
        {
          id: 'ptr-l3-q8',
          question: 'What is the PIMPL idiom used for?',
          options: [
            'Faster pointer operations',
            'Hiding implementation details behind an opaque pointer',
            'Implementing polymorphism',
            'Memory pooling',
          ],
          correctAnswer: 1,
          explanation: 'PIMPL (Pointer to IMPLementation) hides class implementation behind an opaque pointer. This reduces compilation dependencies, enables binary compatibility, and hides proprietary code.',
          difficulty: 'advanced',
          type: 'multiple-choice',
        },
      ],
    },
  ],
};

export default pointersChapter;
