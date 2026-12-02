import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";

const source=readFileSync(new URL("../player.js",import.meta.url),"utf8");
function deferred(){
  let resolve,reject;
  const promise=new Promise((ok,fail)=>{resolve=ok;reject=fail});
  return {promise,resolve,reject};
}
function snapshot(revision){
  return {scope:"synthetic-save",continuing:true,current:{revision,place:"地点"+revision,
    location:"place-"+revision,sub:null,quest:{rewardClaimed:false},actions:[{id:"scan",label:"察看"}]},
    history:Array.from({length:revision},(_,i)=>({revision:i+1,action:"察看",text:"正文"+(i+1),
      source:"deterministic",native:{place:"地点"+(i+1),sub:null,quest:{rewardClaimed:false}}})),slots:[]};
}
async function open({holdAction=false}={}){
  // This executes the actual player module in a small DOM simulation. It tests response
  // ordering only; it is not a browser, image decoder, or native-service integration test.
  const nodes=new Map(),timers=[],pending=[],writes=[],storage=new Map();
  function element(){return {textContent:"",hidden:false,disabled:false,dataset:{},children:[],
    append(child){this.children.push(child)},replaceChildren(...children){this.children=children},
    setAttribute(){}}}
  const node=id=>{if(id==="frame")return null;if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
  let initial=true;
  const actionResult=deferred();
  const context={document:{getElementById:node,createElement:element},location:{hash:"",reload(){}},
    crypto:{randomUUID:()=>"00000000-0000-4000-8000-000000000001"},
    sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    setInterval:fn=>timers.push(fn),fetch:async(path,options)=>{
      if(path==="/game"){
        if(initial){initial=false;return {ok:true,json:async()=>snapshot(1)}}
        const waiting=deferred();pending.push(waiting);
        return {ok:true,json:()=>waiting.promise};
      }
      writes.push({path,input:JSON.parse(options.body)});
      return {ok:true,json:()=>holdAction?actionResult.promise:Promise.resolve({revision:2})};
    }};
  await vm.runInNewContext("(async()=>{\n"+source+"\n})()",context);
  async function settle(){for(let i=0;i<12;i++)await Promise.resolve()}
  return {node,pending,writes,settle,finishAction:()=>actionResult.resolve({revision:2}),poll:()=>timers[0](),
    act:()=>node("choices").children[0].onclick()};
}

test("a poll started before an accepted action cannot replace its newer snapshot",async()=>{
  const ui=await open();
  const poll=ui.poll();await ui.settle();
  const action=ui.act();await ui.settle();
  assert.equal(ui.pending.length,2);
  ui.pending[1].resolve(snapshot(2));await action;
  assert.equal(ui.node("text").textContent,"正文2");
  ui.pending[0].resolve(snapshot(1));await poll;
  assert.equal(ui.node("text").textContent,"正文2");
  assert.equal(ui.node("title").textContent,"地点2");
  assert.match(ui.node("where").textContent,/第 2 回合/);
});

test("an older poll cannot replace an already displayed newer snapshot",async()=>{
  const ui=await open();
  const first=ui.poll(),second=ui.poll();await ui.settle();
  ui.pending[1].resolve(snapshot(3));await second;
  ui.pending[0].resolve(snapshot(2));await first;
  assert.equal(ui.node("text").textContent,"正文3");
  assert.equal(ui.node("title").textContent,"地点3");
});

test("a pending newer poll does not starve an earlier successful response",async()=>{
  const ui=await open();
  const first=ui.poll(),second=ui.poll();await ui.settle();
  ui.pending[0].resolve(snapshot(2));await first;
  assert.equal(ui.node("text").textContent,"正文2");
  ui.pending[1].resolve(snapshot(3));await second;
  assert.equal(ui.node("text").textContent,"正文3");
});

test("starting an action invalidates a pending read before the action returns",async()=>{
  const ui=await open({holdAction:true});
  const poll=ui.poll();await ui.settle();
  const action=ui.act();await ui.settle();
  assert.equal(ui.pending.length,1);
  ui.pending[0].resolve(snapshot(0));await poll;
  assert.equal(ui.node("text").textContent,"正文1");
  ui.finishAction();await ui.settle();
  ui.pending[1].resolve(snapshot(2));await action;
  assert.equal(ui.node("text").textContent,"正文2");
});

test("a successful poll keeps an explicitly selected historical turn visible",async()=>{
  const ui=await open();
  await ui.node("history").children[0].onclick();
  const poll=ui.poll();await ui.settle();
  ui.pending[0].resolve(snapshot(2));await poll;
  assert.equal(ui.node("text").textContent,"正文1");
  assert.match(ui.node("where").textContent,/历史.*第 1 回合/);
  ui.node("current").onclick();
  assert.equal(ui.node("text").textContent,"正文2");
});

test("a later-issued read with an older authoritative revision cannot roll back the same save",async()=>{
  const ui=await open();
  const first=ui.poll(),second=ui.poll();await ui.settle();
  ui.pending[0].resolve(snapshot(3));await first;
  ui.pending[1].resolve(snapshot(2));await second;
  assert.equal(ui.node("text").textContent,"正文3");
  assert.equal(ui.node("title").textContent,"地点3");
});

test("a same-revision snapshot can publish newly available analysis",async()=>{
  const ui=await open();
  const poll=ui.poll();await ui.settle();
  const next=snapshot(1);
  next.slots=[{rev:1,kind:"timing",result:{valid:true,intent:"update",reason:"新到研究建议"}}];
  ui.pending[0].resolve(next);await poll;
  assert.equal(ui.node("analysis").textContent,"建议更新画面 · 新到研究建议");
  assert.equal(ui.node("text").textContent,"正文1");
});

test("a new save scope can legitimately start at a lower revision",async()=>{
  const ui=await open();
  const poll=ui.poll();await ui.settle();
  const next={...snapshot(0),scope:"another-synthetic-save"};
  ui.pending[0].resolve(next);await poll;
  assert.equal(ui.node("title").textContent,"地点0");
  assert.equal(ui.node("where").textContent,"当前 · 初至渡口");
});
