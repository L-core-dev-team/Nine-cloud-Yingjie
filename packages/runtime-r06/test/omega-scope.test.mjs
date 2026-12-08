import test from 'node:test';
import assert from 'node:assert/strict';
import {projectOmegaVisual,acceptsOmegaVisual} from '../index.mjs';

// Synthetic public contract only: these tests do not claim real world settlement.
const id=n=>`00000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
const scope={saveId:'game-'+'1'.repeat(64),branchId:'root',deletionEpoch:0,
  ruleVersion:'omega-ferry-dev-v1',canonVersion:'omega-ferry-dev:067ce8db93cfe0105141c89755044ad09dfb2ad73a77dd6d4178edfc2abe211d',
  canonArtifactHash:'sha256:ee4237a75d64729cdfba08937dc40f81855e59c90bd5c88fc4eb24e29a2a4572',visibilityPolicyVersion:'p1-n3-author-view-v1'};
const request={sessionGeneration:1,sequence:1,taskId:id(9)};
const digest='sha256:'+'a'.repeat(64);
function experience() {
  return {schemaVersion:1,scope:{...scope},identity:{...scope},revision:1,
    view:{schemaVersion:1,...scope,revision:1,place:{id:'loc_luhuadu'}},
    visual:{worldRevision:1,placeId:'loc_luhuadu',witnesses:[{kind:'ferry-speaker',actorId:'npc_cenjiu',
      turnId:id(1),eventId:id(2),receiptDigest:digest}]},
    story:{items:[{text:null,presentation:{scope:{...scope},worldRevision:1,presentationRevision:0,
      turnId:id(1),receiptDigest:digest,taskId:null,status:'not_requested',generationMode:'none',
      policyVersion:'omega-review',publication:null},
      receipt:{saveId:scope.saveId,branchId:'root',rulesVersion:scope.ruleVersion,idempotencyKey:id(1),
        resultingRevision:1,decision:{status:'accepted',outcome:'success',nextRevision:1,events:[{
          id:id(2),saveId:scope.saveId,branchId:'root',ruleVersion:scope.ruleVersion,source:'RULES',
          beforeRevision:0,afterRevision:1,type:'omega.ferry.speech',occurredAt:'2026-12-07T00:00:00Z',
          payload:{speaker:'npc_cenjiu',text:'我留到下一趟船。'}}]}}}]}};
}
test('Omega admits a current committed speaker without requiring generated prose',()=>{
  const input=experience(),before=structuredClone(input),plan=projectOmegaVisual(input,scope,request);
  assert.equal(plan.eligible,true);assert.equal(acceptsOmegaVisual(plan.token,plan),true);
  assert.deepEqual(input,before);assert(!Object.isFrozen(input.scope));
  for(const field of ['sequence','sessionGeneration']) {
    assert.equal(acceptsOmegaVisual(plan.token,projectOmegaVisual(input,scope,{...request,[field]:2})),false);
  }
});
test('Omega rejects receipts transplanted across save, branch, rule, turn or revision',()=>{
  for(const [field,value] of Object.entries({saveId:'game-'+'2'.repeat(64),branchId:'other',rulesVersion:'other',idempotencyKey:id(5)})) {
    const input=experience();input.story.items[0].receipt[field]=value;
    assert.equal(projectOmegaVisual(input,scope,request).eligible,false,field);
  }
  const input=experience();input.story.items[0].receipt.decision.nextRevision=2;
  assert.equal(projectOmegaVisual(input,scope,request).eligible,false,'decision revision');
});
test('Omega rejects a speech event outside the same committed authority transition',()=>{
  for(const [field,value] of Object.entries({saveId:'game-'+'2'.repeat(64),branchId:'other',ruleVersion:'other',
    source:'MODEL',beforeRevision:1,afterRevision:2})) {
    const input=experience();input.story.items[0].receipt.decision.events[0][field]=value;
    assert.equal(projectOmegaVisual(input,scope,request).eligible,false,field);
  }
});
test('Omega rejects a stale or foreign current view even if its place label matches',()=>{
  for(const [field,value] of Object.entries({saveId:'game-'+'2'.repeat(64),branchId:'other',ruleVersion:'other',
    canonVersion:'other',canonArtifactHash:'sha256:'+'b'.repeat(64),revision:0,schemaVersion:2})) {
    const input=experience();input.view[field]=value;
    assert.equal(projectOmegaVisual(input,scope,request).eligible,false,field);
  }
});
test('Omega malformed or ambiguous witnesses fail closed without throwing',()=>{
  const variants=[input=>{input.story.items[0].receipt.decision.events=null;},
    input=>{input.story.items[0].receipt.decision.events=[null];},
    input=>{input.story.items[0].receipt.decision.events.push(structuredClone(input.story.items[0].receipt.decision.events[0]));},
    input=>{input.visual.witnesses.push({...input.visual.witnesses[0]});},
    input=>{input.story.items.push(structuredClone(input.story.items[0]));}];
  for(const change of variants) {const input=experience();change(input);assert.equal(projectOmegaVisual(input,scope,request).eligible,false);}
});
