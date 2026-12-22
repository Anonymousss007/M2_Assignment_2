function maxn(arr) {
    let m = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > m) {
            m = arr[i];
        }
    }
    return m;
}
console.log(maxn([10, 8, 453, 5432]));
console.log(maxn([102, 47328, 43, 5432]));
console.log(maxn([1044, 48, 4523, 54]));
// 1. Passing wrong data type into an array expecting numbers
console.log(maxn([10, "40", 30]));
export {};
//# sourceMappingURL=Max.js.map