// Original independent metadata/event arithmetic; no trade signals or external code execution.
// Usage: node method.mjs themes.csv cluster_labels.csv shocks_ecb_mpd_me_d.csv
// Use pinned Git blobs in diagnostics; inputs are not redistributed.
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
export function calculate(currentText,oldText,ecbText){
 function csv(s){return s.trim().split(/\r?\n/).map(l=>{let v=[],x="",q=false;for(let i=0;i<l.length;i++){let c=l[i];if(c==='"'){if(q&&l[i+1]==='"'){x+='"';i++}else q=!q}else if(c===','&&!q){v.push(x);x=""}else x+=c}if(q)throw Error("unsupported multiline CSV field");v.push(x);return v})}
 const t=csv(currentText),old=csv(oldText);
 const ct={},sub=new Set,chars=new Set;for(let [ch,th,s] of t.slice(1)){ct[th]=(ct[th]||0)+1;sub.add(th+"|"+s);chars.add(ch)}
 let o={};for(let [ch,th] of old.slice(1))o[th]=(o[th]||0)+1;
 const d=csv(ecbText);let rows=d.slice(1).filter(r=>r.length===7&&r.slice(1).every(v=>v.trim()!==""&&Number.isFinite(+v))).map(r=>[r[0],...r.slice(1).map(Number)]);
 if(rows.length!==d.length-1||new Set(rows.map(r=>r[0])).size!==rows.length)throw Error("ECB input malformed");
 const f=rows.filter(r=>r[1]!==0&&r[2]!==0),z=rows.filter(r=>r[1]===0);
 return {jkp:{newRecords:t.length-1,unique:chars.size,themeCount:Object.keys(ct).length,subthemeCount:sub.size,themes:ct,oldRecords:old.length-1,oldThemes:o},ecb:{rows:d.length-1,valid:rows.length,first:rows[0][0],last:rows.at(-1)[0],nonzero:f.length,sameSign:f.filter(r=>r[1]*r[2]>0).length,oppositeSign:f.filter(r=>r[1]*r[2]<0).length,positivePC:f.filter(r=>r[1]>0).length,positivePCPositiveStock:f.filter(r=>r[1]>0&&r[2]>0).length,zeroPC:z.length,zeroPCNonzeroIndex:z.filter(r=>r[2]!==0).length,zeroPCNonzeroMedianComponents:z.filter(r=>r[5]!==0&&r[6]!==0).length,medianBoth:rows.filter(r=>Math.abs(r[5])>1e-8&&Math.abs(r[6])>1e-8).length,medianOpposing:rows.filter(r=>r[5]*r[6]<0).length,pmSumMax:Math.max(...rows.map(r=>Math.abs(r[1]-r[3]-r[4]))),medianSumMax:Math.max(...rows.map(r=>Math.abs(r[1]-r[5]-r[6]))),pmMismatch:rows.filter(r=>Math.abs(r[3]-(r[1]*r[2]<0?r[1]:0))>1e-8||Math.abs(r[4]-(r[1]*r[2]>=0?r[1]:0))>1e-8).length,uniqueDates:new Set(rows.map(r=>r[0])).size}};
}
const pins=["372617ae7060a09fc37ff279991c2fa6b37c4fb7","ebef321ed9fa81d21712bfbe9c12b242f94b3bdd","b37584a5bc8f48fa1b7d9c5a38ef2f06ca68a3b9"];
const inputs=process.argv.slice(2);
if(inputs.length!==3)throw Error("Expected 3 authorized local raw Git blob files");
const rows=inputs.map((p,i)=>{const b=readFileSync(p);const hash=createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(hash!==pins[i])throw Error("Git blob mismatch: "+p);return b.toString("utf8")});
console.log(JSON.stringify(calculate(...rows),null,2));
