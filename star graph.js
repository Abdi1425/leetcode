/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    const [u, v] = edges[0];
    const [a, b] = edges[1];
    return (u === a || u === b) ? u : v;
};