Array.prototype.square = function () {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        result.push(this[i] * this[i]);
    }
    return result;
};

Array.prototype.cube = function () {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        result.push(this[i] * this[i] * this[i]);
    }
    return result;
};

Array.prototype.sum = function () {
    let total = 0;
    for (let i = 0; i < this.length; i++) {
        total += this[i];
    }
    return total;
};

Array.prototype.average = function () {
    return this.sum() / this.length;
};

Array.prototype.even = function () {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (this[i] % 2 === 0) {
            result.push(this[i]);
        }
    }
    return result;
};

Array.prototype.odd = function () {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (this[i] % 2 !== 0) {
            result.push(this[i]);
        }
    }
    return result;
};

const nums = [1,2,3,4];
console.log(nums.square());
console.log(nums.cube());
console.log(nums.sum());
console.log(nums.average());
console.log(nums.even());
console.log(nums.odd());
