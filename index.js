const _ = require('lodash');
const minimist = require('minimist');
const handlebars = require('handlebars');
const { ec } = require('elliptic');
const UAParser = require('ua-parser-js');

console.log('demo:', _.camelCase('Hello Aqua!'), minimist(['--foo', 'bar']).foo);
console.log('hb:', handlebars.compile('Hi {{name}}!')({ name: 'Aqua' }));
console.log('elliptic curve:', new ec('secp256k1').curve.type);
console.log('ua:', new UAParser('Mozilla/5.0').getBrowser().name);
