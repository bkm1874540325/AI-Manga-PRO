// V4.8.1: standalone callback inbox prototype. No generation, no outbound fetch.
// Deploy ONLY after verifying provider callback behavior; do not merge with Muse private app.
const CB_PREFIX = "XR_SLOT_";
const CB_MAX = 20;
const CB_TTL = 24*60*60*1000;
function cbTokenHash_(token) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token, Utilities.Charset.UTF_8).map(x=>("0"+(x&255).toString(16)).slice(-2)).join("");
}
function cbKey_(token) { if(typeof token!=="string"||! /^[a-f0-9]{64}$/.test(token)) throw Error("invalid token"); return CB_PREFIX+cbTokenHash_(token); }
function cbTask_(id) { if(typeof id!=="string"||! /^[A-Za-z0-9_-]{1,200}$/.test(id)) throw Error("invalid task id"); return id; }
function cbResult_(d) {
  if(!d||typeof d!=="object"||Array.isArray(d)||d.success===false||!d.output||typeof d.output!=="object")throw Error("invalid response");
  const o=d.output,task=cbTask_(o.task_id),status=o.task_status;
  if(!["SUCCEEDED","FAILED"].includes(status))throw Error("terminal result required");
  let video="";
  if(status==="SUCCEEDED"){
    video=o.video_url;
    // Documented result is a signed relative resource path. Never fetch it here.
    if(typeof video!=="string"||!video||video.length>4000||/[\x00-\x20\\#]/.test(video)||video.startsWith("//")||/^[a-z][a-z0-9+.-]*:/i.test(video)||/(^|\/)\.{1,2}(\/|$|\?)/.test(video.split("?")[0])||/%(?:2e|2f|5c)/i.test(video.split("?")[0]))throw Error("unsupported result path");
    if(!video.includes("?"))throw Error("signed path expected");
  }
  return {task,status,video,code:status==="FAILED"&&typeof o.code==="string"?o.code.slice(0,80):""};
}
function cbTransition_(slot,result,now){
  if(!slot||!Number.isFinite(slot.expires)||slot.expires<=now)throw Error("expired");
  if(slot.expected&&slot.expected!==result.task)throw Error("task mismatch");
  if(slot.result){
    if(JSON.stringify(slot.result)===JSON.stringify(result))return {slot,duplicate:true};
    throw Error("conflicting callback; manual review required");
  }
  return {slot:{...slot,result,received:now},duplicate:false};
}
function cbBind_(slot,task,now){
  cbTask_(task);
  if(!slot||slot.expires<=now||slot.expected&&slot.expected!==task||slot.result&&slot.result.task!==task)throw Error("task mismatch or expired");
  return {...slot,expected:task};
}
function cbLock_(fn){
  const l=LockService.getScriptLock();if(!l.tryLock(5000))throw Error("busy");
  try{return fn(PropertiesService.getScriptProperties())}finally{l.releaseLock()}
}
function cbReply_(ok){return ContentService.createTextOutput(JSON.stringify({ok})).setMimeType(ContentService.MimeType.JSON)}
function doGet(){return cbReply_(false)}
function doPost(e){
  // Public entry point has no read or administration functionality.
  try{
    const params=e&&e.parameters||{}, tokens=params.k;
    if(!Array.isArray(tokens)||tokens.length!==1)throw Error("token required");
    const key=cbKey_(tokens[0]),body=e.postData;
    if(!body||typeof body.contents!=="string"||body.contents.length>12000||!/^application\/json(?:;|$)/i.test(body.type||""))throw Error("invalid body");
    const result=cbResult_(JSON.parse(body.contents));
    return cbLock_(p=>{const raw=p.getProperty(key);if(!raw)throw Error("unknown");const next=cbTransition_(JSON.parse(raw),result,Date.now());const value=JSON.stringify(next.slot);if(value.length>6500)throw Error("too large");if(!next.duplicate)p.setProperty(key,value);return cbReply_(true)});
  }catch(_){return cbReply_(false)}
}
// Owner-only editor functions. Not routed through HTTP. Never log callback secret or result.
function createCallbackSlot(){
  const base=ScriptApp.getService().getUrl();
  if(!base||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(base))throw Error("deploy standalone web app first");
  const token=(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,"").toLowerCase(),key=cbKey_(token);
  cbLock_(p=>{const now=Date.now(),all=p.getProperties();let count=0;for(const k of Object.keys(all)){if(!k.startsWith(CB_PREFIX))continue;const s=JSON.parse(all[k]);if(s.expires<=now)p.deleteProperty(k);else count++}if(count>=CB_MAX)throw Error("inbox full");p.setProperty(key,JSON.stringify({expires:now+CB_TTL,expected:"",result:null}))});
  // Run in editor and inspect private Script Properties for XR_OWNER_NEXT, not execution logs.
  PropertiesService.getScriptProperties().setProperty("XR_OWNER_NEXT",JSON.stringify({slot:key,callback:base+"?k="+token,expires:new Date(Date.now()+CB_TTL).toISOString()}));
}
function bindExpectedTask(){
  // Owner sets XR_OWNER_BIND in private Script Properties: {"slot":"XR_SLOT_...","task":"actual task ID"}.
  cbLock_(p=>{const v=JSON.parse(p.getProperty("XR_OWNER_BIND")||"null");if(!v||!/^XR_SLOT_[a-f0-9]{64}$/.test(v.slot))throw Error("owner bind config missing");
    const raw=p.getProperty(v.slot);if(!raw)throw Error("slot not found");const next=cbBind_(JSON.parse(raw),v.task,Date.now());p.setProperty(v.slot,JSON.stringify(next));p.deleteProperty("XR_OWNER_BIND")});
}
// Read the private slot in project settings. A result is only linked after expected matches result.task.
// A token is a bearer capability, NOT proof the caller is TeleAI. Keep every result untrusted
// until independently verified with the provider. Never auto-download or trigger another task.
