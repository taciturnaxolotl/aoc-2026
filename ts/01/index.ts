const input = (await Bun.file("./input/01/input.txt").text())
	.split("\n")
	.map((val) => parseInt(val, 10));

type Element = {
	id: number;
	count: number;
};

let statistics: Element[] = [];

input.forEach((val) => {
	statistics[val] = { id: val, count: (statistics[val]?.count ?? 0) + 1 };
});

// remove empty indexes and sort
statistics = statistics
	.sort((a, b) => b.count - a.count)
	.filter((val) => val !== undefined);

// part 1

console.log(
	"p1:",
	statistics.slice(0, 3).flatMap((val) => val.id),
	statistics
		.slice(0, 3)
		.flatMap((val) => val.id)
		.reduce((a, b) => a * b),
);

// part 2

console.log(
	"p2:",
	statistics.slice(-3).flatMap((val) => val.id),
	statistics
		.slice(-3)
		.flatMap((val) => val.id)
		.reduce((a, b) => a * b),
);
