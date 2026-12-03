function solution(str) {
    const result = [];
    for (let i = 0; i < str.length; i += 2) {
        const pair = str.slice(i, i + 2);
        result.push(pair.length === 2 ? pair : pair + '_');
    }
    return result;
}

console.log(solution("abcdef"));
console.log(solution("abc"));
console.log(solution(""));