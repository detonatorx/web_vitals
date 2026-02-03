const SEED = 1_000_000;

export const runHeavyCalc = (iterations: number) => {
	let acc = 0;
	for (let i = 0; i < iterations; i += 1) {
		acc += Math.sqrt(SEED + i) * Math.sin(i);
	}
	return Math.round(Math.abs(acc));
};
