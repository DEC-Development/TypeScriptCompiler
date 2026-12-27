let total = 0;
function sum(delta: number): number {
    let local = 0;
    local += delta;
    total += local;
    return local;
}
function main() {
    assert(sum(0.5) === 0.5);
    assert(sum(0.25) === 0.25);
    assert(total === 0.75);
}
