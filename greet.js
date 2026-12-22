// Says hello to a name. The trial's cards add small things to it.
'use strict';
const greet = (names) => {
  const list = [].concat(names).filter(Boolean);
  const last = list.pop() || 'world';
  return 'Hello, ' + (list.length ? list.join(', ') + ' and ' : '') + last + '.';
};
module.exports = { greet };
if (require.main === module) console.log(greet(process.argv.slice(2).filter((arg) => !arg.startsWith('--'))));
