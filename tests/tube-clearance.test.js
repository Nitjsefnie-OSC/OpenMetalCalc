const {test}=require('node:test');
const assert=require('node:assert/strict');
const {tubeClearance}=require('../core.js');

test('positive, zero and negative geometric clearances in mm',()=>{
  assert.deepEqual(tubeClearance(60,3,52),{bore:54,diametral:2,radial:1,status:'clearance'});
  assert.deepEqual(tubeClearance(60,3,54),{bore:54,diametral:0,radial:0,status:'zero'});
  assert.deepEqual(tubeClearance(60,3,55),{bore:54,diametral:-1,radial:-0.5,status:'interference'});
});
test('rejects invalid dimensions and impossible walls',()=>{
  for(const x of [0,-1,'',null,Infinity,NaN]) {
    assert.throws(()=>tubeClearance(x,3,52));
    assert.throws(()=>tubeClearance(60,x,52));
    assert.throws(()=>tubeClearance(60,3,x));
  }
  assert.throws(()=>tubeClearance(60,30,1));
  assert.throws(()=>tubeClearance(60,31,1));
});
test('handles decimal equality without treating a real small gap as zero',()=>{
  assert.equal(tubeClearance('50.1','0.05','50').status,'zero');
  assert.equal(tubeClearance(50.1,0.05,49.9999).status,'clearance');
});
