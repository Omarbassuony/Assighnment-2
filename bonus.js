/*
Bonus Problem

Given an array arr of positive integers sorted in a strictly increasing order,
and an integer k, return the kth positive integer that is missing from this array.
*/

function findKthPositive(arr, k) {
  let current = 1;
  let i = 0;

  while (k > 0) {
    if (i < arr.length && arr[i] === current) {
      i++;
    } else {
      k--;
      if (k === 0) {
        return current;
      }
    }

    current++;
  }
}


// Example
const arr = [2,3,4,7,11];
const k = 5;

console.log(findKthPositive(arr, k));