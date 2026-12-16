import assert from 'node:assert/strict';
import {thumbSide,thumbGain} from '../src/game/thumb.js';
for (const width of [320,390,768]) {
  assert.equal(thumbSide(10,width),1);
  assert.equal(thumbSide(width-10,width),-1);
  assert.equal(thumbSide(width/2+5,width,1),1);
  assert.equal(thumbSide(width/2+21,width,1),-1);
  assert.equal(thumbSide(width/2-21,width,-1),1);
}
assert.equal(thumbGain(0),.48);
assert.equal(thumbGain(.18),1);
for(let i=0;i<100;i++)assert(thumbGain(i/240)<=thumbGain((i+1)/240));
