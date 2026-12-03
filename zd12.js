function longest(arr, n) {
    const items = [];
    for (let i = 0; i < arr.length; i++) {
        items.push({ str: arr[i], index: i });
    }
    items.sort((a, b) => (b.str.length - a.str.length) || (a.index - b.index));
    return items[n - 1].str;
}

console.log(longest(['Hello', 'World', 'Codewars', 'Katas'], 3));
console.log(longest(['Hello', 'World', 'Codewars', 'Katas'], 4));
console.log(longest(['aa', 'bb', 'cc', 'dd', 'eee', 'b', 'f', 'ff', 'hhh', 'gggg'], 4));