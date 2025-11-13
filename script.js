function convertToRoman(num) {
  	const obj = {
      0:['M',1000], 
      1:['D', 500], 
      2:['C', 100], 
      3:['L', 50], 
      4:['X', 10], 
      5:['V', 5], 
      6:['I', 1]
    };

    const special = [
        ['CM', 900],
        ['CD', 400],
        ['XC', 90],
        ['XL', 40],
        ['IX', 9],
        ['IV', 4]
    ];
  //your code here
 let roman = '';

    while (num > 0) {
        // Handle 900 (CM)
        if (num >= 900) {
            roman += 'CM';
            num -= 900;
            continue;
        }
        // Handle 400 (CD)
        if (num >= 400) {
            roman += 'CD';
            num -= 400;
            continue;
        }
        // Handle 90 (XC)
        if (num >= 90) {
            roman += 'XC';
            num -= 90;
            continue;
        }
        // Handle 40 (XL)
        if (num >= 40) {
            roman += 'XL';
            num -= 40;
            continue;
        }
        // Handle 9 (IX)
        if (num >= 9) {
            roman += 'IX';
            num -= 9;
            continue;
        }
        // Handle 4 (IV)
        if (num >= 4) {
            roman += 'IV';
            num -= 4;
            continue;
        }
 for (let [sym, val] of special) {
        while (num >= val) {
            roman += sym;
            num -= val;
        }
    }

        // Handle normal symbols from obj
        for (let i = 0; i <= 6; i++) {
            while (num >= obj[i][1]) {
                roman += obj[i][0];
                num -= obj[i][1];
            }
        }
    }

    return roman;
}

// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

// console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
