/**
 * Examples demonstrating the usage of @algo-dojo packages
 *
 * This file shows how to use data structures, algorithms, and utilities
 * from the @algo-dojo packages in a real-world scenario.
 */

import { SinglyLinkedList } from '@algo-dojo/data-structures';
import { SortingAlgorithms } from '@algo-dojo/algorithms';
import { isNumber, isPrimeNumber } from '@algo-dojo/utils';

console.log('=== Algo Dojo Examples ===\n');

// Example 1: Using Singly Linked List
console.log('1. Singly Linked List Example:');
const list = new SinglyLinkedList<number>();
list.append(10);
list.append(20);
list.append(30);
list.prepend(5);

console.log(`List size: ${list.size()}`);
console.log(`List contains 20: ${list.contains(20)}`);
console.log(`List contains 99: ${list.contains(99)}`);
console.log(`List to array: ${list.toArray()}\n`);

// Example 2: Using Quick Sort Algorithm
console.log('2. Quick Sort Algorithm Example:');
const unsortedArray = [64, 34, 25, 12, 22, 11, 90];
console.log(`Original array: ${unsortedArray}`);

const sortedArray = SortingAlgorithms.quickSortArray([...unsortedArray]);
console.log(`Sorted array: ${sortedArray}\n`);

// Example 3: Using Utility Functions
console.log('3. Utility Functions Example:');
const testValues = [42, 'hello', 17, null, 29, undefined, 97];

testValues.forEach((value, index) => {
  console.log(`Value ${index + 1}: ${value}`);
  console.log(`  isNumber: ${isNumber(value)}`);

  if (isNumber(value)) {
    console.log(`  isPrimeNumber: ${isPrimeNumber(value)}`);
  }
});

console.log('\n=== End of Examples ===');

// Example 4: More complex data structure usage
console.log('\n4. Advanced Linked List Operations:');
const advancedList = new SinglyLinkedList<string>();
advancedList.append('apple');
advancedList.append('banana');
advancedList.append('cherry');
advancedList.prepend('apricot');

console.log(`List: ${advancedList.toArray()}`);
console.log(`First element: ${advancedList.getHead()?.value}`);
console.log(`Last element: ${advancedList.getTail()?.value}`);

// Remove an element
advancedList.remove('banana');
console.log(`After removing 'banana': ${advancedList.toArray()}`);

// Clear the list
advancedList.clear();
console.log(`After clear, size: ${advancedList.size()}`);
