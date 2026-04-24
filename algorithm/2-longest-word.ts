function longest(sentence: string): string {
  const words = sentence.split(' ');
  return words.reduce((longest, word) =>
    word.length > longest.length ? word : longest,
  );
}

// Test
const sentence = 'Saya sangat senang mengerjakan soal algoritma';
const result = longest(sentence);
console.log(`${result}: ${result.length} character`); // mengerjakan: 11 character
