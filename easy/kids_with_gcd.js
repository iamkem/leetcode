/**
 * Ex:
 * Input: candies = [2,3,5,1,3], extraCandies = 3
 * Output: [true,true,true,false,true]
 */


/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */

const kidsWithCandies = function(candies, extraCandies) {
    const max = Math.max(...candies);

    return candies.map((candy) => {
        return candy + extraCandies >= max;
    });
};

console.log(kidsWithCandies([2,3,5,1,3], 3));
