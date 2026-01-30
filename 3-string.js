// ### Task-3:

// Check whether a string contains all the vowels `a`, `e`, `i`, `o`, `u`

const sentence =
	"Education is the most powerful weapon which you can use to change the world.";

const vowels = ["a", "e", "i", "o", "u"];
let vowelCount = 0;
for (let i = 0; i < vowels.length; i++) {
	if (sentence.includes(vowels[i])) {
		vowelCount += 1;
	}
	console.log(vowels[i] + ": " + sentence.includes(vowels[i]));
}
if (vowelCount === vowels.length) {
	console.log("The sentence contains all the vowels.");
} else {
	console.log("The sentence does not contain all the vowels.");
}

// Another Example

const word = "Education";

const vowelsArr = ["a", "e", "i", "o", "u"];
let TotalVowel = 0;
for (let i = 0; i < vowelsArr.length; i++) {
	if (word.toLowerCase().includes(vowelsArr[i])) {
		TotalVowel += 1;
	}
	console.log(vowelsArr[i] + ": " + word.toLowerCase().includes(vowelsArr[i]));
}
if (TotalVowel === vowelsArr.length) {
	console.log("The word contains all the vowels.");
} else {
	console.log("The word does not contain all the vowels.");
}
