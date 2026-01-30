// ### Task-4:
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

//     Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.

const sentence =
	"The xylophone is an excellent example of a musical instrument that starts with the letter x.";

let newSentence = sentence;

if (sentence.includes("x") || sentence.includes("X")) {
	newSentence = newSentence.replace(/x/g, "y");
	newSentence = newSentence.replace(/X/g, "Y");
}
console.log("Original Sentence: " + sentence);
console.log("Modified Sentence: " + newSentence);
