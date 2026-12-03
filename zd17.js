function cache(func) {
    const results = {};
    return function (...args) {
        const key = JSON.stringify(args);
        if (!(key in results)) {
            results[key] = func.apply(this, args);
        }
        return results[key];
    };
}

let calls = 0;
const square = cache(function (x) {
    calls++;
    return x * x;
});

console.log(square(4));
console.log(square(4));
console.log(calls);