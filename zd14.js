function isCircleSorted(arr) {
    let drops = 0;
    for (let i = 0; i < arr.length; i++) {
        const next = arr[(i + 1) % arr.length];
        if (arr[i] > next) drops++;
    }
    return drops <= 1;
}

console.log(isCircleSorted([2, 3, 4, 5, 6]));
console.log(isCircleSorted([6, 2, 3, 4, 5]));
console.log(isCircleSorted([3, 2, 4, 5, 6]));