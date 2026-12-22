const test=require('node:test');const assert=require('node:assert/strict');const {parseQuery}=require('../services/ai/eventDiscoveryService');
test('AI event query parser detects city and budget',()=>{assert.deepEqual(parseQuery('find music in Hyderabad under ₹1,000'),{city:'Hyderabad',maxPrice:1000,category:'music'})});
test('AI query parser is safe for arbitrary input',()=>{const result=parseQuery('drop table users');assert.equal(result.city,null);assert.equal(result.maxPrice,null)});
