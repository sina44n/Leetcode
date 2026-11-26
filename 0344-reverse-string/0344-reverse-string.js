/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */

var reverseString = function(s) {

    let reverse = s.reverse()

    for (let i = 0; i < s.length; i++) {
        s[i] = reverse[i]
    }

    return s
};
