

const getEscape = function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
module.exports = {
 
  getEscape
};
