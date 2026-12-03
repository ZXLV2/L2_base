function toWeirdCase(string) {
    const words = string.split(' ');
    for (let i = 0; i < words.length; i++) {
        let newWord = '';
        for (let j = 0; j < words[i].length; j++) {
            const ch = words[i][j];
            newWord += (j % 2 === 0) ? ch.toUpperCase() : ch.toLowerCase();
        }
        words[i] = newWord;
    }
    return words.join(' ');
}

console.log(toWeirdCase("String"));
console.log(toWeirdCase("Weird string case"));