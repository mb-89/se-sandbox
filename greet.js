// Says hello to a name. The trial's cards add small things to it.
'use strict';
const greet = (name) => 'Hello, ' + (name || 'world') + '.';
module.exports = { greet };
if (require.main === module) console.log(greet(process.argv[2]));
