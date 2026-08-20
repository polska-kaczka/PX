const fs = require('fs');
const vm = require('vm');

// Mock browser environment
global.window = global;
global.document = {
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => []
};

// Load scripts
require('./data.js');
require('./app.js');

const state = window.PX_APP.getInitialState();
const mockComponent = { state, setState(s) { Object.assign(this.state, s); } };
const vals = window.PX_APP.renderVals(mockComponent);

console.log('shownProducts length:', vals.shownProducts ? vals.shownProducts.length : 'undefined');
console.log('shownProducts items:', JSON.stringify(vals.shownProducts, null, 2));
