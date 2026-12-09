const fs=require('node:fs'),assert=require('node:assert/strict'),Ajv=require('ajv/dist/2020');
const ajv=new Ajv({allErrors:true,strict:true});
const read=f=>JSON.parse(fs.readFileSync('registry/'+f,'utf8'));
for(const [schema,data] of [['risks.schema.json','risks.yaml'],['evidence.schema.json','evidence.json']]){const v=ajv.compile(read(schema));assert.ok(v(read(data)),JSON.stringify(v.errors));console.log('PASS '+schema);}
const v=ajv.compile(read('assessment.schema.json'));
const fixture={version:'1.0',seed:42,assessments:[{task_id:'H01',form:'A',condition:'independent',dimension:'transfer',score:0.5,confidence:null}],beliefs:[{id:'Q1',prior:0.2,posterior:0.6,outcome:null}]};
assert.ok(v(fixture),JSON.stringify(v.errors));
assert.equal(v({...fixture,notes:'PRIVATE_SENTINEL'}),false);
assert.equal(v({...fixture,assessments:[{...fixture.assessments[0],score:2}]}),false);
console.log('PASS assessment.schema.json (positive and negative fixtures)');
