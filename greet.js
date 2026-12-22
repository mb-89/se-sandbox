// Says hello to a name. The trial's cards add small things to it.
'use strict';
const greet = (names, { loud = false } = {}) => {
  const list = [].concat(names).filter(Boolean);
  const lastName = list.pop() || 'world';
  const text = 'Hello, ' + (list.length ? list.join(', ') + ' and ' : '') + lastName;
  return loud ? text.toUpperCase() + '!' : text + '.';
};
module.exports = { greet };
if (require.main === module) {
  const args = process.argv.slice(2);
  console.log(greet(args.filter((arg) => !arg.startsWith('--')), { loud: args.includes('--loud') }));
}
