function main() {
    const result: number[] = [];
    const first: number[] = [1, 2];
    const second: number[] = [3];
    [first, second].forEach(items => result.push(...items));
    assert(result.length === 3);
    assert(result[0] === 1 && result[1] === 2 && result[2] === 3);
}
