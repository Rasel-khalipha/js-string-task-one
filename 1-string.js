// ### Task-1:
// Count how many times a string has the letter `a`
const sentence = "The quick brown fox jumps over the lazy dog and runs away";

if (sentence.includes("a")) {
	let count = 0;
	for (let i = 0; i <= sentence.length - 1; i++) {
		if (sentence[i] === "a") {
			count += 1;
		}
	}
	console.log("The letter 'a' appears " + count + " times.");
}
