/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */

let mergeAlternately = function(word1, word2) {
    const rs = [];
    const combinedW = word1 + word2;
    for (let i = 0; i < combinedW.length; i++) {
        if (word1[i]) rs.push(word1[i]);
        if (word2[i]) rs.push(word2[i]);
    }
    return rs.join("");
};

const test = mergeAlternately("abc", "pqr");

console.log(test);
