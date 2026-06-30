/**
 * Merge 3 integer arrays into one ascending array.
 *
 * Rules:
 * - collection1 is already sorted in descending order.
 * - collection2 and collection3 are already sorted in ascending order.
 * - Do not use any sort function.
 */
export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[],
): number[] {
  const result: number[] = [];

  let i = 0; // Pointer for collection1
  let j = 0; // Pointer for collection2
  let k = 0; // Pointer for collection3

  while (i < collection1.length || j < collection2.length || k < collection3.length) {
    const value1 = i < collection1.length ? collection1[collection1.length - 1 - i] : Infinity; // Reverse order for collection1
    const value2 = j < collection2.length ? collection2[j] : Infinity;
    const value3 = k < collection3.length ? collection3[k] : Infinity;

    if (value1 <= value2 && value1 <= value3) {
      result.push(value1);
      i++;
    } else if (value2 <= value1 && value2 <= value3) {
      result.push(value2);
      j++;
    } else {
      result.push(value3);
      k++;
    }
  }

  return result;
}
