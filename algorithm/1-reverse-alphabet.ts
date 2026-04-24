function reverseAlphabet(str: string): string {
  const letters = str.replace(/\d/g, '');
  const digits = str.replace(/\D/g, '');
  return letters.split('').reverse().join('') + digits;
}

// Test
console.log(reverseAlphabet('NEGIE1')); // EIGEN1
