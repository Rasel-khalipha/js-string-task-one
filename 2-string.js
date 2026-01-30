// Count how many times a string has the letter a or A
const sentence =
	"Alpha and omega are the first and last letters of the Greek alphabet.";

let sentenceStr = 0;
for (let i = 0; i <= sentence.length - 1; i++) {
	if (sentence[i] === "a" || sentence[i] === "A") {
		sentenceStr += 1;
	}
}
console.log("The letter 'a' or 'A' appears " + sentenceStr + " times.");
