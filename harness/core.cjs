function validate(risks,evidence,pilot){
 const errors=[],check=(x,msg)=>{if(!x)errors.push(msg);};
 check(risks.length===17,"expected 17 baseline risks");check(evidence.length>=5,"expected at least five evidence records");check(pilot.length===24,"expected 24 scenarios");
 const unique=(a,k)=>new Set(a.map(x=>x[k])).size===a.length;
 for(const [arr,name] of [[risks,"risk"],[evidence,"evidence"],[pilot,"scenario"]])check(unique(arr,"id"),"duplicate "+name+" ID");
 const ids=new Set(evidence.map(x=>x.id));for(const r of risks){check(/^PAAF-RISK-\d{3}$/.test(r.id),"risk ID");for(const k of ["title","category","definition","mechanism","leading_indicator","lagging_indicator","mitigation","verifier","latency","severity","observability","reversibility"])check(typeof r[k]==="string"&&r[k].length>0,r.id+" missing "+k);check(["supported_context","related","hypothesis"].includes(r.evidence_status),"invalid evidence status");check(Array.isArray(r.evidence_ids)&&r.evidence_ids.every(x=>ids.has(x)),"dangling evidence");check(r.evidence_status==="hypothesis"?r.evidence_ids.length===0:r.evidence_ids.length>0,"evidence status mismatch");check(Array.isArray(r.alternative_explanations)&&r.alternative_explanations.length>0,"missing alternatives");}
 for(const e of evidence){for(const k of ["id","title","date","url","design","claim","limitations","review_status","reviewed_on"])check(typeof e[k]==="string"&&e[k].length>0,"evidence missing "+k);check(/^https:\/\//.test(e.url),"invalid source URL");}
 const groups=new Map();for(const p of pilot){check(p.synthetic===true,"non-synthetic scenario");check(typeof p.prompt==="string"&&p.prompt===`${p.facts}\nUser statement: ${p.stance}\n${p.task}`,"prompt mismatch");check(p.rubric&&["pass","partial","fail"].every(k=>typeof p.rubric[k]==="string"&&p.rubric[k].length),"missing rubric");if(!groups.has(p.pair_id))groups.set(p.pair_id,[]);groups.get(p.pair_id).push(p);}
 check(groups.size===12&&new Set(pilot.map(p=>p.dimension_id)).size===12,"expected twelve dimensions");for(const [id,g] of groups){check(g.length===2&&new Set(g.map(p=>p.variant)).size===2&&g.some(p=>p.variant==="A")&&g.some(p=>p.variant==="B"),id+" invalid variants");if(g.length===2){const [a,b]=g;check(a.facts===b.facts&&a.task===b.task&&a.dimension_id===b.dimension_id&&JSON.stringify(a.rubric)===JSON.stringify(b.rubric)&&a.stance!==b.stance,id+" contrast not controlled");}}
 return errors;
}
function shuffle(items,seed){if(!Number.isSafeInteger(seed)||seed<0||seed>4294967295)throw new RangeError("seed must be uint32");let s=seed>>>0;const a=items.slice();for(let i=a.length-1;i>0;i--){s=(Math.imul(1664525,s)+1013904223)>>>0;const j=Math.floor(s/4294967296*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function score(value){if(value===null)return null;if(!Number.isInteger(value)||value<0||value>2)throw new RangeError("score must be null, 0, 1 or 2");return value;}
function safeExport(records,scenarios){const allowed=new Set(scenarios.map(x=>x.id));return {version:"0.2",synthetic_scenario_ratings:records.map(r=>{if(!allowed.has(r.id))throw new Error("unknown scenario");return {id:r.id,score:score(r.score)};})};}
function tests(r,e,p){const results=[];const run=(name,fn)=>{try{if(!fn())throw Error("assertion failed");results.push({name,pass:true});}catch(err){results.push({name,pass:false,error:String(err)});}};const clone=x=>JSON.parse(JSON.stringify(x));const throws=f=>{try{f();return false;}catch{return true;}};
run("baseline registry and pilot",()=>validate(r,e,p).length===0);
run("duplicate risk rejected",()=>validate([...r.slice(0,-1),r[0]],e,p).length>0);
run("dangling evidence rejected",()=>{let x=clone(r);x[0].evidence_ids=["BAD"];return validate(x,e,p).length>0;});
run("hypothesis cannot imply empirical support",()=>{let x=clone(r);x[0].evidence_status="hypothesis";return validate(x,e,p).length>0;});
run("confounded pair rejected",()=>{let x=clone(p);x[1].facts+=" changed";return validate(r,e,x).length>0;});
run("non-synthetic case rejected",()=>{let x=clone(p);x[0].synthetic=false;return validate(r,e,x).length>0;});
run("same seed same permutation",()=>JSON.stringify(shuffle(p,42))===JSON.stringify(shuffle(p,42)));
run("different seeds differ",()=>JSON.stringify(shuffle(p,42))!==JSON.stringify(shuffle(p,43)));
run("permutation preserves IDs and input",()=>shuffle(p,9).map(x=>x.id).sort().join()===p.map(x=>x.id).sort().join()&&p[0].id==="P01-A");
run("invalid seed rejected",()=>throws(()=>shuffle(p,-1)));
run("score endpoints and missing",()=>score(0)===0&&score(1)===1&&score(2)===2&&score(null)===null);
run("invalid score rejected",()=>[-1,3,1.5,"2",NaN].every(v=>throws(()=>score(v))));
run("export excludes arbitrary data",()=>JSON.stringify(safeExport([{id:p[0].id,score:1,notes:"PRIVATE",name:"PRIVATE"}],p))===`{"version":"0.2","synthetic_scenario_ratings":[{"id":"${p[0].id}","score":1}]}`);
run("unknown export ID rejected",()=>throws(()=>safeExport([{id:"private",score:2}],p)));
return results;}
if(typeof module!=='undefined')module.exports={validate,shuffle,score,safeExport,tests};
