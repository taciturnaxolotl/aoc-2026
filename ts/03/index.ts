const input: string[][] = (await Bun.file("./input/03/input.txt").text())
	.trim()
	.split("\n")
	.map((row) => Array.from(row.trim()));

const xWidth = input[0]?.length ?? 0;
const yHeight = input.length;

console.log(xWidth, "x", yHeight);

function safeCheck(x: number, y: number): boolean {
	if (y >= yHeight || y < 0) return false;
	if (x >= xWidth || x < 0) return false;

	return input[y]?.[x] === "#";
}

(() => {
	let squares = 0;
	input.forEach((row, y) => {
		row.forEach((_, x) => {
			// we are checking all corners down and to the right so
			// the width of the square can never be larger than the closest wall
			for (let k = 1; k < Math.min(xWidth - 1 - x, yHeight - 1 - y); k++) {
				if (
					safeCheck(x, y) && // top left
					safeCheck(x, y + k) && // bottom left
					safeCheck(x + k, y + k) && // bottom right
					safeCheck(x + k, y) // top right
				) {
					squares++;
				}
			}
		});
	});

	console.log("p1:", squares);
})();

(() => {
	let squares = 0;
	input.forEach((row, y) => {
		row.forEach((_, x) => {
			for (let size = 1; size < Math.max(xWidth, yHeight); size++) {
				// rotation factor can't be larger than size
				// for each rotation state we have a certain amount we rotate by
				// which shifts each point based on its position in the square
				for (let rot = 0; rot < size; rot++) {
					if (
						safeCheck(x + rot, y) && // top
						safeCheck(x + size, y + rot) && // right
						safeCheck(x + size - rot, y + size) && // bottom
						safeCheck(x, y + size - rot) // left
					) {
						squares++;
					}
				}
			}
		});
	});

	console.log("p2:", squares);
})();
