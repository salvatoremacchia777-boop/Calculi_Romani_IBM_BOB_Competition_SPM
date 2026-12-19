// Calculi Romani: checks the board engine in ../index.html on every product from I x I up to MAX x MAX.
// The engine functions are read straight out of index.html; only the animation is left out.
// Usage: node checks/check_all_products.js [MAX]   (default 3999, about 2 minutes)

const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
// pull the pure pieces verbatim from the page
const grab=(re)=>{const m=src.match(re); if(!m) throw new Error('missing '+re); return m[0];};
let code='';
code+=grab(/function primDeposit\(aSym, bSym\)\{[\s\S]*?\n\}/)+'\n';
code+=grab(/const RN_VALS=[\s\S]*?const RULE_LABEL=[^\n]*\n/);
code+=grab(/function rnToInt\(s\)\{[\s\S]*?\n\}/)+'\n';
code+=grab(/function intToRn\(n\)\{[\s\S]*?\n\}/)+'\n';
code+=grab(/function expand\(rn\)\{[\s\S]*?\n\}/)+'\n';
code+=grab(/const SCRIBE_RULES=[^\n]*\nfunction pilesToRn\(piles\)\{[\s\S]*?\n\}/)+'\n';
// board logic copied from runBoard minus animation
code+=`
function board(rnA,rnB){
  const piles={M:0,D:0,C:0,L:0,X:0,V:0,I:0};
  for(const a of expand(rnA)) for(const b of expand(rnB)){
    const d=primDeposit(a.sym,b.sym); piles[d.bowl]+=a.sign*b.sign*d.count; }
  let changed=true,guard=0;
  while(changed && guard++<1000){
    changed=false;
    for(const rule of CARRY_RULES){
      const c=piles[rule.from]||0;
      if(c<0){piles[rule.from]+=rule.need;piles[rule.to]=(piles[rule.to]||0)-1;changed=true;break;}
      if(c>=rule.need){const k=Math.floor(c/rule.need);piles[rule.from]=c-k*rule.need;piles[rule.to]+=k;changed=true;break;}
    }
  }
  return {piles,guard,str:pilesToRn(piles)};
}
module.exports={board,intToRn,rnToInt,VALID,RN_VALS};`;
fs.writeFileSync(require('os').tmpdir()+'/calculi_engine.js',code);
const E=require(require('os').tmpdir()+'/calculi_engine.js');
const MAX=+process.argv[2]||3999;
const nums=[];for(let n=1;n<=MAX;n++)nums.push([n,E.intToRn(n)]);
let n=0,bad=[],valueBad=0,canonBad=0,strBad=0,guardHit=0,maxGuard=0;
const lim={I:5,V:2,X:5,L:2,C:5,D:2};
function parseOut(s){ // handle M[...] notation
  const m=s.match(/^M\[([A-Z]+)\] ?(.*)$/); if(m) return 1000*E.rnToInt(m[1])+E.rnToInt(m[2]||'');
  return E.rnToInt(s);}
for(const [a,ra] of nums) for(const [b,rb] of nums){
  n++; const r=E.board(ra,rb), want=a*b;
  if(r.guard>maxGuard)maxGuard=r.guard; if(r.guard>=1000)guardHit++;
  let v=0;for(const k in r.piles)v+=r.piles[k]*E.RN_VALS[k];
  const canon=Object.entries(lim).every(([k,l])=>r.piles[k]>=0&&r.piles[k]<l)&&r.piles.M>=0;
  const sv=parseOut(r.str);
  if(v!==want)valueBad++; if(!canon)canonBad++; if(sv!==want)strBad++;
  if((v!==want||!canon||sv!==want)&&bad.length<12)bad.push(`${ra} x ${rb}: want ${want} (${E.intToRn(want)}), board value ${v}, reads "${r.str}"`);
}
console.log({pairs:n,valueWrong:valueBad,notFullyTraded:canonBad,inscriptionWrong:strBad,guardHit,maxLoopIterations:maxGuard});
bad.forEach(x=>console.log(' ',x));
