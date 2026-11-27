const fallback="Import text in the RSVP Reading Import tab to read it here with RSVP.";
function blockPattern(){return /\?\(\[([\s\S]*?)\]\s*(\d+)\s*\)\?/g}

function tokenize(text){const clean=text.replace(blockPattern()," ");const matches=[...clean.matchAll(/\S+/gu)];return matches.map((m,i)=>({word:m[0],pause:/[.!?]$/u.test(m[0].replace(/["')\]}›»”’]+$/u,""))&&/^\p{Lu}/u.test(matches[i+1]?.[0]||"")}))}

function parseParts(parts){const tokens=[],questions=[];for(const part of parts){if(part.kind==="image"){tokens.push({word:"[IMAGE]",image:part.src,pause:false});continue}const text=part.text;for(const m of text.matchAll(blockPattern())){const body=m[1].trim().replace(/\s+/gu," "), prompt=body.match(/^\((.*?)\)\s*(.*)$/u);if(!prompt)continue;const answers=[...prompt[2].matchAll(/(\d+)\s*:\s*(.*?)(?=,\s*\d+\s*:|$)/gu)].map(a=>a[2].trim().replace(/\?+$/u,"").trim());const correct=Number(m[2]);if(!prompt[1].trim()||!answers.length||correct<1||correct>answers.length)continue;questions.push({prompt:prompt[1].trim(),answers,correct,reveal:tokens.length+tokenize(text.slice(0,m.index)).length});}tokens.push(...tokenize(text));}return {tokens:tokens.length?tokens:tokenize(fallback),questions}}

function pivot(word){const chars=Array.from(word), letters=chars.map((c,i)=>/\p{L}/u.test(c)?i:-1).filter(i=>i>=0),digits=chars.map((c,i)=>/\p{N}/u.test(c)?i:-1).filter(i=>i>=0);const indices=letters.length?letters:digits;const i=indices.length?indices[Math.floor((indices.length-1)/2)]:0;return [chars.slice(0,i).join(""),chars[i]||"",chars.slice(i+1).join("")]}

function effectiveSpeed(word,wpm,minLength,longPercent,numberPercent){let p=100;if(/\p{N}/u.test(word))p=Math.min(p,numberPercent);if((word.match(/\p{L}/gu)||[]).length>=minLength)p=Math.min(p,longPercent);return Math.max(1,Math.round(wpm*p/100))}
export {fallback,tokenize,parseParts,pivot,effectiveSpeed};
