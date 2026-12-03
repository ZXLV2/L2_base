function findMissing(list) {
    const step = (list[list.length - 1] - list[0]) / list.length;
    for (let i = 1; i < list.length; i++) {
        if (list[i] - list[i - 1] !== step) {
            return list[i - 1] + step;
        }
    }
}

console.log(findMissing([1, 3, 5, 9, 11]));