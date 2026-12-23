import test from 'node:test';
import assert from 'node:assert/strict';
import { createTools, apply } from '../index.mjs';
import { callTool, NETWORKS, allowedReadUrl, readPublicJson } from '../lib/payments.mjs';

const execution = {signal: new AbortController().signal};
const args = {network:'base',price_usdc:'0.0025',calls:2500,budget_usdc:'7'};
const run = async (name, input, read) => JSON.parse(await createTools(read).find(t=>t.name===name).execute(input, execution));

test('native DeepSeek definitions load and register six distinct tools',()=>{
  const registered=[]; apply({tools:{register:t=>registered.push(t)}});
  assert.equal(registered.length,6);
  assert.equal(new Set(registered.map(t=>t.name)).size,6);
  for(const t of registered) assert.ok(t.description && t.parameters && t.execute);
});
test('DeepSeek tool invocation calculates an exact budget',async()=>{
  const value=await run('xpay_estimate_spend',args);
  assert.equal(value.estimated_usdc,'6.25'); assert.equal(value.within_budget,true);
  assert.equal(value.payment_executed,false);
});
test('Base and BNB use their own exact token decimals',async()=>{
  const value=await run('xpay_estimate_spend',{network:'bnb',price_usdc:'0.000000000000000001',calls:3,budget_usdc:'0.000000000000000002'});
  assert.equal(value.estimated_usdc,'0.000000000000000003'); assert.equal(value.within_budget,false);
  await assert.rejects(()=>run('xpay_estimate_spend',{...args,price_usdc:'0.0000001'}));
});
test('invalid networks, extra fields and non-integer request counts fail',async()=>{
  for(const bad of [{...args,network:'arbitrary'},{...args,private_key:'no'},{...args,calls:0.5},{...args,price_usdc:'1e3'}])
    await assert.rejects(()=>run('xpay_estimate_spend',bad));
});
test('capability reads request only the intended XPay network URL',async()=>{
  const seen=[];
  const value=await run('xpay_capabilities',{network:'bnb'},async url=>{seen.push(url);return {kinds:[{x402Version:2,scheme:'exact',network:'eip155:56'}]};});
  assert.deepEqual(seen,['https://facilitator-xpay.llc/bsc/supported']);
  assert.equal(value.payment_executed,false);
});
test('mismatched advertised networks fail',async()=>{
  await assert.rejects(()=>run('xpay_capabilities',{network:'base'},async()=>({kinds:[]})));
});
test('recipient, amount, resource and asset must match unsigned requirements',async()=>{
  const recipient='0x1111111111111111111111111111111111111111';
  const challenge={x402Version:2,resource:{url:'https://merchant.example/api'},accepts:[{scheme:'exact',network:'eip155:8453',asset:NETWORKS.base.asset,payTo:recipient,amount:'10000',maxTimeoutSeconds:60}]};
  const input={network:'base',challenge:JSON.stringify(challenge),expected_resource_url:'https://merchant.example/api',expected_recipient:recipient,maximum_usdc:'0.01'};
  assert.equal((await run('xpay_inspect_requirements',input)).matches.length,1);
  assert.equal((await run('xpay_inspect_requirements',{...input,maximum_usdc:'0.009'})).matches.length,0);
  assert.equal((await run('xpay_inspect_requirements',{...input,expected_recipient:'0x2222222222222222222222222222222222222222'})).matches.length,0);
  await assert.rejects(()=>run('xpay_inspect_requirements',{...input,expected_resource_url:'https://other.example/'}));
});
test('external URLs, settlement routes, credentials and redirects are excluded',async()=>{
  for(const url of ['https://evil.example/','http://facilitator-xpay.llc/supported','https://facilitator-xpay.llc/settle','https://facilitator-xpay.llc/supported?secret=x']) {
    assert.equal(allowedReadUrl(url),false); await assert.rejects(()=>readPublicJson(url));
  }
});
test('cancelled host calls stop before network activity',async()=>{
  const controller=new AbortController();controller.abort();let reads=0;
  const t=createTools(async()=>{reads++;return {};}).find(t=>t.name==='xpay_facilitator_status');
  await assert.rejects(()=>t.execute({network:'base'},{signal:controller.signal}));assert.equal(reads,0);
});
test('guide exposes both supported networks and official links',async()=>{
  for(const network of ['base','bnb']){
    const result=await run('xpay_integration_guide',{network});
    assert.equal(result.network,NETWORKS[network].network);
    assert.equal(result.links.website,'https://x-pay.llc/');
  }
});
test('public transaction lookup rejects malformed hashes',async()=>{
  await assert.rejects(()=>callTool('xpay_base_transaction',{transaction_hash:'not-a-hash'}));
});
