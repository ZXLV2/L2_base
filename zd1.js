function hasTwoCubeSums(n) {
  let waysFound = 0;

  for (let first = 1; first ** 3 < n; first++) {
    const firstCube = first ** 3;

    for (let second = first + 1; firstCube + second ** 3 <= n; second++) {
      if (firstCube + second ** 3 === n) {
        waysFound++;
        
        if (waysFound === 2) {
          return true;
        }
      }
    }
  }

  return false;
}

console.log(hasTwoCubeSums(1729));
console.log(hasTwoCubeSums(42));