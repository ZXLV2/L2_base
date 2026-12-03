function primeFactors(n) {
    let result = '';
    for (let p = 2; p * p <= n; p++) {
        let count = 0;
        while (n % p === 0) {
            n = n / p;
            count++;
        }
        if (count === 1) result += '(' + p + ')';
        else if (count > 1) result += '(' + p + '**' + count + ')';
    }
    if (n > 1) result += '(' + n + ')';
    return result;
}

console.log(primeFactors(86240));