/**
 * @param {string} s
 * @return {boolean}
 */


var isPalindrome = function(s) {

    s = s.toLowerCase()

    let newStr = ""

    for (let i = 0; i < s.length; i++) {
        let ch = s[i]

        if ((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9')) {
            newStr = newStr + ch
        }
    }

    for (let i = 0; i < newStr.length / 2; i++) {
        if (newStr[i] !== newStr[newStr.length - 1 - i]) {
            return false
        }
    }

    return true
};

 