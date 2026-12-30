// The sound drawn on Hindsight's page: an hour and 17 minutes of a day at a desk, one bar for each
// half minute, as a percentage of the track's height. It's made up, as the application's own
// demonstration is, with a quiet stretch a third of the way in, where a conversation begins.
// prettier-ignore
export const HELD: readonly number[] = [
	55, 72, 61, 60, 64, 73, 60, 56, 33, 48, 31, 67, 42, 37, 50, 56, 82, 96, 77, 54,
	59, 49, 46, 47, 25, 45, 24, 46, 77, 78, 70, 67, 80, 92, 88, 49, 33, 23, 45, 43,
	72, 60, 42, 74, 6, 5, 7, 6, 6, 7, 5, 5, 6, 6, 5, 6, 6, 6, 5, 7,
	7, 77, 51, 47, 45, 46, 66, 42, 63, 55, 44, 58, 92, 67, 77, 74, 52, 72, 43, 40,
	22, 55, 44, 83, 58, 51, 45, 63, 62, 59, 72, 49, 30, 37, 51, 61, 40, 45, 74, 64,
	63, 67, 73, 61, 58, 62, 58, 23, 24, 51, 55, 47, 45, 74, 59, 74, 94, 56, 66, 60,
	52, 53, 28, 35, 44, 78, 57, 89, 86, 77, 65, 77, 61, 34, 35, 46, 30, 56, 41, 39,
	68, 47, 84, 30, 30, 45, 34, 36, 44, 38, 27, 31, 42, 31
];

// The same kind of sound as it lies in memory: scrambled, so nothing of it can be read. A row a
// line, a cell a character.
export const SCRAMBLED: readonly string[] = [
	'10011111100011101000001011110010001100001101',
	'11111001000010111000011101110101101101110100',
	'10110011111001110011011010111111000000111111',
	'11101100001010111001001110101000010001001101',
	'11000001101111011001000111101010110010110011',
	'01010110001000001010101011101000101110011000',
	'01111101101100100100000110001111111110110011',
	'11101011110111001010100000010111110111011110'
];
