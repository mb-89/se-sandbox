// Says hello to a name. The trial's cards add small things to it.
'use strict';
const greet = (name, { loud = false } = {}) => {
  const text = 'Hello, ' + (name || 'world');
  return loud ? text.toUpperCase() + '!' : text + '.';
};
module.exports = { greet };
if (require.main === module) {
  const args = process.argv.slice(2);
  console.log(greet(args.filter((a) => a !== '--loud')[0], { loud: args.includes('--loud') }));
}
