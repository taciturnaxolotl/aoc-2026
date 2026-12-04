type Char = "r" | "o" | "y" | "g" | "b" | "v" | "?";
const chars: Char[] = ["r", "o", "y", "g", "b", "v"];

const input = (await Bun.file("./input/04/input.txt").text())
	.trim()
	.split("\n")
	.map((line) => {
		return Array.from(line) as Char[];
	});

function generatePatterns(testPattern: Char[]): Char[][] {
	let patterns: Char[][] = [[]];

	testPattern.forEach((char) => {
		const newPatterns: Char[][] = [];

		patterns.forEach((pattern, i) => {
			if (char === "?") {
				for (const elem of chars) {
					newPatterns.push([...pattern, elem]);
				}
			} else newPatterns.push([...pattern, char]);
		});

		patterns = newPatterns;
	});

	return patterns;
}

function checkEquivalance(truth: Char[], testPattern: Char[]): boolean {
	let valid = false;

	generatePatterns(testPattern).forEach((pattern) => {
		let tempValid = true;
		truth.forEach((char, i) => {
			if (char !== pattern[i % pattern.length] && char !== "?")
				tempValid = false;
		});

		if (tempValid) valid = true;
	});
	return valid;
}

(() => {
	let instructions = 0;
	input.forEach((barcode) => {
		for (let i = 1; i <= barcode.length; i++) {
			if (checkEquivalance(barcode, barcode.slice(0, i))) {
				instructions += i;
				return;
			}
		}
	});
	console.log("p1", instructions);
})();

(() => {
	let instructions = 0;
	const barcode: Char[] = input.flat();

	let instructionLength: number;
	outer: for (
		instructionLength = 1;
		instructionLength <= barcode.length;
		instructionLength++
	) {
		const instruction: Char[] = Array<Char>(instructionLength).fill("?");
		for (let i = 0; i < barcode.length; i++) {
			const c = barcode[i]!;
			if (c === "?") continue;

			const slot = i % instructionLength;
			if (instruction[slot] === "?") instruction[slot] = c;
			else if (instruction[slot] !== c) continue outer; // conflict
		}
		break; // no conflicts so instructionLength is the answer
	}

	instructions += instructionLength;

	console.log("p2", instructions);
})();
