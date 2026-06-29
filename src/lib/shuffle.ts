export function fisherYatesShuffle<T>(
  input: readonly T[],
  random: () => number = Math.random
): T[] {
  const output = [...input];

  for (let index = output.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(random() * (index + 1));
    [output[index], output[randomIndex]] = [output[randomIndex], output[index]];
  }

  return output;
}
