/**
 * For two strings s and t, we say "t divides s" if and only if s = t + t + t + ... + t + t (i.e., t is concatenated with itself one or more times).
 * Given two strings str1 and str2, return the largest string x such that x divides both str1 and str2.
 *
 * Example 1:
 * Input: str1 = "ABCABC", str2 = "ABC"
 * Output: "ABC"
 *
 * Example 2:
 * Input: str1 = "ABABAB", str2 = "ABAB"
 * Output: "AB"
 *
 * Example 3:
 * Input: str1 = "LEET", str2 = "CODE"
 * Output: ""
 */


/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */

const gcdOfStrings = function (str1, str2) {
    if ((str1 + str2).toLowerCase() ===
        (str2 + str1).toLowerCase()) {
        return (str1 + str2).substr(0, gcd(str1.length, str2.length));
    }

    return "";
};


console.log(gcdOfStrings("ABABAB", "ABAB"));
