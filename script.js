function convertToRoman(num) {
    const obj = {
        0: ['M', 1000],
        1: ['D', 500],
        2: ['C', 100],
        3: ['L', 50],
        4: ['X', 10],
        5: ['V', 5],
        6: ['I', 1]
    };

    const special = [
        ['CM', 900],
        ['CD', 400],
        ['XC', 90],
        ['XL', 40],
        ['IX', 9],
        ['IV', 4]
    ];

    let roman = '';

    // Handle special subtractive cases first
    for (let [sym, val] of special) {
        while (num >= val) {
            roman += sym;
            num -= val;
        }
    }

    // Handle remaining numbers using obj
    for (let i = 0; i <= 6; i++) {
        while (num >= obj[i][1]) {
            roman += obj[i][0];
            num -= obj[i][1];
        }
    }

    return roman;
}

// Test
// console.log(convertToRoman(58)); // Output: LVIII
// console.log(convertToRoman(1994)); // Output: MCMXCIV

// do not edit below this line
module.exports = convertToRoman;
