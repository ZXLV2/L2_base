function whatCentury(year) {
    const century = Math.ceil(Number(year) / 100);
    let suffix = 'th';
    const lastTwo = century % 100;
    if (lastTwo < 11 || lastTwo > 13) {
        const last = century % 10;
        if (last === 1) suffix = 'st';
        else if (last === 2) suffix = 'nd';
        else if (last === 3) suffix = 'rd';
    }
    return century + suffix;
}

console.log(whatCentury("1999"));
console.log(whatCentury("2011"));
console.log(whatCentury("2154"));
console.log(whatCentury("2259"));