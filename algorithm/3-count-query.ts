function countQuery(input: string[], query: string[]): number[] {
  return query.map((q) => input.filter((i) => i === q).length);
}

// Test
const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];
console.log(countQuery(INPUT, QUERY)); // [1, 0, 2]
