function maxn(arr: number[]): number | undefined {
    if (arr.length === 0) {
        return undefined;
    }

    let m = arr[0]!;
    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value !== undefined && value > m) {
            m = value;
        }
    }

    return m;
}

console.log(maxn([10, 8, 453, 5432]));
console.log(maxn([102, 47328, 43, 5432]));
console.log(maxn([1044, 48, 4523, 54]));
console.log(maxn([]));