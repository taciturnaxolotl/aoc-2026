const input = Array.from(await Bun.file("./input/02/input.txt").text());

const chars = ["r", "o", "y", "g", "b", "v"];

(() => {
	let distance = 0;
	let at = "r";

	// roygbv
	input.forEach((command) => {
		const indexOfAt = chars.indexOf(at);
		const indexOfTo = chars.indexOf(command);

		// at g go to r
		// index of r is 0
		// index of g is 3
		// 3
		if (indexOfAt < indexOfTo) {
			distance += Math.abs(indexOfTo - indexOfAt);
		}
		// at y go to o
		// index of y is 2
		// index of o is 1
		// 6 - 1 = 5
		else if (indexOfAt > indexOfTo) {
			distance += chars.length - Math.abs(indexOfAt - indexOfTo);
		} else {
			distance += chars.length;
		}

		at = command;
	});

	console.log("p1:", distance);

	const longArr = [...chars];
	for (let i = 0; i < 1000000; i++) {
		longArr.push(...chars);
	}

	let dist2 = 0;
	input.forEach((to) => {
		dist2 = longArr.findIndex((val, index) => val === to && index > dist2);
	});

	console.log("p1 2:", dist2);
})();

(() => {
	// unique count via a map
	const countMap: { [key: string]: number } = {};
	input.forEach((val) => {
		countMap[val] = (countMap[val] ?? 0) + 1;
	});

	// loop over possible positions
	let at = "r";
	let distance = 0;
	input.forEach(() => {
		let evalAt = at;
		for (let i = 0; i < chars.length; i++) {
			if ((countMap[evalAt] ?? 0) > 0) {
				distance += chars.length - i;
				countMap[at]!--;
				at = evalAt;
				break;
			}

			evalAt = chars[(chars.indexOf(evalAt) + 1) % chars.length]!;
		}
	});

	console.log("p2", distance);
})();
