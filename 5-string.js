// ### Task-5:
// Capitalize Every first Letter of each word in a String

const sentence = "the quick brown fox jumps over the lazy dog";
let words = sentence.split(" ");
// console.log(words);

for (let i = 0; i <= words.length - 1; i++) {
	// console.log(words[i]);
	words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}

captializedSentence = words.join(" ");
console.log(captializedSentence);
