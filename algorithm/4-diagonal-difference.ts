function diagonalDifference(matrix: number[][]): number {
  const n = matrix.length;
  let diag1 = 0;
  let diag2 = 0;

  for (let i = 0; i < n; i++) {
    diag1 += matrix[i][i];
    diag2 += matrix[i][n - 1 - i];
  }

  return diag1 - diag2;
}

// Test
const matrix = [
  [1, 2, 0],
  [4, 5, 6],
  [7, 8, 9],
];
console.log(diagonalDifference(matrix)); // 3
