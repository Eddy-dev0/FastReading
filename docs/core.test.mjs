import {pivot,parseParts,tokenize,effectiveSpeed} from './core.js';
function tests(){const assert=(x,m)=>{if(!x)throw Error(m)};assert(pivot("Test").join("|")==="T|e|st","even pivot");assert(pivot("1234")[1]==="2","numeric pivot");assert(pivot("„Äpfel“")[1]==="f","unicode pivot");const p=parseParts([{kind:"text",text:"Hallo Welt. Danach geht es weiter. ?([(Was?) 1: A, 2: B] 2)? "},{kind:"image",src:"data:image/png;base64,test"},{kind:"text",text:"Ende"}]);assert(p.tokens.length===8&&p.tokens[1].pause&&!p.tokens[5].pause,"tokens and pause");assert(p.questions[0].reveal===6&&p.questions[0].correct===2,"question position");assert(p.tokens[6].image,"image position");assert(effectiveSpeed("abc123456",300,3,50,25)===75,"combined speed");assert(tokenize("z. b. Hallo")[0].pause===false,"abbreviation");assert(parseParts([{kind:"text",text:"?([(X) 1: A] 9)?"}]).questions.length===0,"invalid question");assert(parseParts([]).tokens.length>0,"fallback");return "9 core assertions passed"}
console.log(tests());

import {splitWord} from './core.js';
import assert from 'node:assert/strict';
for(const [w,c] of [['a','a'],['abc','a'],['abcd','b'],['abcde','b'],['abcdef','c'],['abcdefghi','c'],['abcdefghij','d'],['„Äpfel!“','p'],['1234','2']])assert.equal(pivot(w,true)[1],c);
const fake=w=>w==='Geschwindigkeitsbegrenzung'?'Ge\u00adschwin\u00addig\u00adkeits\u00adbe\u00adgren\u00adzung':w;
assert.deepEqual(splitWord('„Geschwindigkeitsbegrenzung!“',12,fake),['„Geschwindig-','keitsbegrenzung!“']);
assert.deepEqual(splitWord('Geschwindigkeitsbegrenzung',30,fake),['Geschwindigkeitsbegrenzung']);
assert.deepEqual(splitWord('Geschwindigkeitsbegrenzung',12,null),['Geschwindigkeitsbegrenzung']);
assert.deepEqual(splitWord('abc123def',4,fake),['abc123def']);
assert.deepEqual(splitWord('unknownword',4,fake),['unknownword']);
console.log('ORP and hyphenation assertions passed');

import {hyphenateSync as hyphenateEn} from './vendor/hyphen/en-us.js';
import {hyphenateSync as hyphenateDe} from './vendor/hyphen/de-1996.js';
assert.equal('neuropsychopharmacological'.length,26);
assert.deepEqual(splitWord('neuropsychopharmacological',12,hyphenateEn),["neuropsychophar-","macological"]);
assert.deepEqual(splitWord('Geschwindigkeitsbegrenzung',12,hyphenateDe),['Geschwindig-','keitsbegrenzung']);
assert.deepEqual(splitWord('“neuropsychopharmacological!”',12,hyphenateEn),["“neuropsychophar-","macological!”"]);
assert.deepEqual(splitWord('neuropsychopharmacological',27,hyphenateEn),['neuropsychopharmacological']);
console.log('Real English and German hyphenation patterns passed');

import {nextWordIndex} from './core.js';
assert.equal(nextWordIndex(0,3),1);
assert.equal(nextWordIndex(1,3),2);
assert.equal(nextWordIndex(2,3),null);
assert.equal(nextWordIndex(0,1),null);
assert.equal(nextWordIndex(0,0),null);
console.log('Playback stops at final word');

assert.deepEqual(splitWord('Aufmerksamkeitsdefizit',12,hyphenateDe),["Aufmerksam-","keitsdefizit"]);
assert.deepEqual(splitWord('Überraschungsbesuch',12,hyphenateDe),["Überra-","schungsbesuch"]);
