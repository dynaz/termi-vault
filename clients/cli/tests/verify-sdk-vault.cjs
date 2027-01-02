const fs=require("fs"),path=require("path"),crypto=require("crypto"),assert=require("assert");
const {spawnSync}=require("child_process");
if (process.env.TERMIVAULT_FIXTURE_ONLY !== "disposable") throw Error("Explicit disposable fixture acknowledgement required");
const port=Number(process.argv[2]);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error("fixture port required");
const origin="http://127.0.0.1:"+port;
const root=path.resolve(__dirname,"..");
const bundle=path.join(root,"apps/cli/build/tv.js");
const work=fs.mkdtempSync(path.join(__dirname,"sdk-vault-fixture."));fs.chmodSync(work,0o700);
const receipt=path.join(work,"network-attempts");fs.writeFileSync(receipt,"");
process.env.TERMIVAULT_NETWORK_RECEIPT=receipt;process.env.TERMIVAULT_LOOPBACK_PORT=String(port);
require("./allow-loopback.cjs");
const actualFetch=global.fetch.bind(global);
global.fetch=async(input,options)=>{
  const url=new URL(typeof input==="string"?input:input instanceof URL?input.href:input.url);
  if(url.origin!==origin){fs.appendFileSync(receipt,"blocked\n");throw Error("Non-fixture SDK fetch blocked");}
  fs.appendFileSync(receipt,"allowed "+url.pathname+"\n");
  return actualFetch(input,{...options,redirect:"error"});
};
for(const d of ["home","config","data"])fs.mkdirSync(path.join(work,d),{mode:0o700});
const email="fixture-"+crypto.randomBytes(12).toString("hex")+"@example.invalid";
const master="Tv!"+crypto.randomBytes(32).toString("base64url")+"8a";
const secret=crypto.randomBytes(24).toString("base64url");
const env={PATH:process.env.PATH,LANG:"C.UTF-8",HOME:path.join(work,"home"),XDG_CONFIG_HOME:path.join(work,"config"),TERMIVAULTCLI_APPDATA_DIR:path.join(work,"data"),TERMIVAULT_NETWORK_RECEIPT:receipt,TERMIVAULT_LOOPBACK_PORT:String(port),TERMIVAULT_TEST_MASTER:master};
let stage="initialize",session="";
function cli(args,input){
 const r=spawnSync(process.execPath,["--require",path.join(__dirname,"allow-loopback.cjs"),bundle,...args],{env:{...env,...(session?{TV_SESSION:session}:{})},input,encoding:"utf8",timeout:60000,maxBuffer:16*1024*1024});
 assert.equal(r.status,0);return r.stdout.trim();
}
async function post(endpoint,body){
 return fetch(origin+endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json","TermiVault-Client-Version":"2026.11.2","TermiVault-Client-Name":"cli"},body:JSON.stringify(body)});
}
(async()=>{
 try{
  // Same upstream registration request and token flow as the Web client,
  // invoking the exact SDK's registration primitive without custom crypto.
  stage="request local verification token";
  const response=await post("/identity/accounts/register/send-verification-email",{email,name:"Synthetic fixture",receiveMarketingEmails:false});
  assert(response.ok && response.status!==204);
  const token=await response.json();assert.equal(typeof token,"string");assert(token.length>0);
  // The audited no-SMTP branch returns an unverified direct token. The
  // upstream client skips verification-email-clicked unless an email was
  // actually clicked; SDK finish verifies the signed registration token.
  stage="upstream SDK password registration";
  const sdk=require(path.join(root,"node_modules/@termivault/sdk-internal"));
  const client=new sdk.PasswordManagerClient({get_access_token:async()=>undefined},{
    apiUrl:origin+"/api",identityUrl:origin+"/identity",userAgent:"TermiVault synthetic fixture",deviceType:"LinuxCLI",
    deviceIdentifier:crypto.randomUUID(),bitwardenClientVersion:"2026.11.2",
  },new sdk.ManagedSettingsClient());
  await client.auth().registration().post_keys_for_user_password_registration({
    email,salt:email.toLowerCase().trim(),master_password:master,master_password_hint:undefined,email_verification_token:token,
    organization_user_id:undefined,org_invite_token:undefined,org_sponsored_free_family_plan_token:undefined,
    accept_emergency_access_invite_token:undefined,accept_emergency_access_id:undefined,provider_invite_token:undefined,provider_user_id:undefined,
    sales_assisted_token:undefined,open_org_invite:undefined
  });
  stage="configure CLI";
  cli(["config","server",origin]);
  stage="login CLI";
  session=cli(["--raw","login",email,"--passwordenv","TERMIVAULT_TEST_MASTER"]);assert(session.length>16);
  stage="encrypted item create";
  const item=JSON.parse(cli(["get","template","item"]));item.name="Synthetic fixture "+crypto.randomBytes(6).toString("hex");item.type=1;item.login={username:"fixture",password:secret,uris:[]};item.notes="synthetic";
  const created=JSON.parse(cli(["create","item"],Buffer.from(JSON.stringify(item)).toString("base64")));assert(created.id);
  stage="sync and read";
  cli(["sync"]);const retrieved=JSON.parse(cli(["get","item",created.id]));assert.equal(retrieved.login.password,secret);
  stage="edit";
  retrieved.notes="synthetic-edited";const edited=JSON.parse(cli(["edit","item",created.id],Buffer.from(JSON.stringify(retrieved)).toString("base64")));assert.equal(edited.notes,"synthetic-edited");
  cli(["sync"]);assert.equal(JSON.parse(cli(["get","item",created.id])).notes,"synthetic-edited");
  stage="delete and sync";
  cli(["delete","item",created.id,"--permanent"]);cli(["sync"]);assert(!JSON.parse(cli(["list","items"])).some(i=>i.id===created.id));
  stage="logout";
  cli(["logout"]);session="";
  stage="network receipt";
  assert(!fs.readFileSync(receipt,"utf8").includes("blocked"));
  console.log("Exact SDK local synthetic registration, CLI login, encrypted item CRUD/sync/logout and zero non-fixture requests: PASS");
 }catch(e){
  // Never report request/response bodies, account IDs, tokens, URLs with
  // fragments, test passwords or stack traces. Only the stage and error type.
  console.log("Synthetic SDK/CLI fixture blocked at stage: "+stage+" ("+e.constructor.name+")");
  process.exitCode=1;
 }finally{
  fs.rmSync(work,{recursive:true,force:true});
 }
})();
