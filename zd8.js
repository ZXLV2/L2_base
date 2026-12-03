function expandedForm(num) {
    const digits = String(num);
    const parts = [];
    for (let i = 0; i < digits.length; i++) {
        if (digits[i] !== '0') {
            parts.push(digits[i] + '0'.repeat(digits.length - 1 - i));
        }
    }
    return parts.join(' + ');
}

console.log(expandedForm(12));
console.log(expandedForm(70304));