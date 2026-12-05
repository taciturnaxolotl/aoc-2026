import type { isWhiteSpaceSingleLine } from "typescript/unstable/ast";

type Button = "/3" | "*5" | "*8" | "bksp" | "9" | "1->9" | "2" | "oct" | "0->3";

const buttons: Button[] = [
	"/3",
	"*5",
	"*8",
	"bksp",
	"9",
	"1->9",
	"2",
	"oct",
	"0->3",
];

function performOp(op: Button, num: number): number {
	let res = num;
	switch (op) {
		case "2": {
			res *= 10;
			res += 2;
			break;
		}
		case "9": {
			res *= 10;
			res += 9;
			break;
		}
		case "bksp": {
			res /= 10;
			res = Math.floor(res);
			break;
		}
		case "/3": {
			res /= 3;
			res = Math.floor(res);
			break;
		}
		case "*5": {
			res *= 5;
			break;
		}
		case "*8": {
			res *= 8;
			break;
		}
		case "1->9": {
			const arr = Array.from(res.toString());
			for (const i in arr) {
				if (arr[i] === "1") arr[i] = "9";
			}
			res = Number(arr.join(""));
			break;
		}
		case "0->3": {
			const arr = Array.from(res.toString());
			for (const i in arr) {
				if (arr[i] === "0") arr[i] = "3";
			}
			res = Number(arr.join(""));
			break;
		}
		case "oct": {
			const arr: number[] = [];
			let b10 = res;
			while (b10 > 0) {
				arr.push(b10 % 8);
				b10 = Math.floor(b10 / 8);
			}
			res = Number(arr.reverse().join(""));
		}
	}

	if (res.toString().length > 4) return num;

	return res;
}

(() => {
	const set = new Set<number>();

	for (const b1 of buttons) {
		for (const b2 of buttons) {
			for (const b3 of buttons) {
				let number: number = 0;
				number = performOp(b1, number);
				number = performOp(b2, number);
				number = performOp(b3, number);
				set.add(number);
			}
		}
	}

	console.log(
		"p1",
		Array.from(set).reduce((left, right) => left + right, 0),
	);
})();

(() => {
	const set = new Set<number>([0]);

	let lastCount = set.size;
	while (true) {
		for (const val of set) {
			for (const button of buttons) {
				set.add(performOp(button, val));
			}
		}
		if (set.size === lastCount) break;
		lastCount = set.size;
	}

	console.log(
		"p2",
		Array.from(set).reduce((left, right) => left + right, 0),
	);
})();
