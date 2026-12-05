

// Standalone deployment: configure below before deploying. Never put real values in public GitHub.
const MUSE_CONFIG={sheetId:"YOUR_SPREADSHEET_ID",tab:"工作表1",owner:"YOUR_GOOGLE_EMAIL"};
const FIELDS=["镜号","提示词","时长秒","状态","视频链接","实际视频时长","错误信息","重试次数","完成时间","开始时间","生成日期","任务ID"];
function owner_(){
 const expected=MUSE_CONFIG.owner.trim().toLowerCase();
 const actual=String(Session.getActiveUser().getEmail()||"").toLowerCase();
 const effective=String(Session.getEffectiveUser().getEmail()||"").toLowerCase();
 if(!expected.includes("@")||!actual||actual!==expected||effective!==expected)throw new Error("未能验证本人 Google 账号。请仅本人部署并使用同一账号访问。");
}
function sheet_(){
 owner_();
 if(!/^[\w-]{20,}$/.test(MUSE_CONFIG.sheetId)||MUSE_CONFIG.sheetId==="YOUR_SPREADSHEET_ID")throw new Error("请先配置真实分镜表 ID");
 const s=SpreadsheetApp.openById(MUSE_CONFIG.sheetId).getSheetByName(MUSE_CONFIG.tab);
 if(!s)throw new Error("找不到配置的工作表");return s;
}
function read_(s){
 const last=s.getLastRow(),cols=s.getLastColumn();
 if(last<1||last>5000||cols<12||cols>64)throw new Error("表格大小或字段不符合当前版本限制（最多5000行/64列）");
 const values=s.getRange(1,1,last,cols).getDisplayValues();
 const h=values[0].map(x=>String(x).trim());
 for(const k of FIELDS)if(h.filter(v=>v===k).length!==1)throw new Error("表头缺失或重复："+k);
 const ix=Object.fromEntries(FIELDS.map(k=>[k,h.indexOf(k)]));
 const rows=values.slice(1).filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(FIELDS.map(k=>[k,r[ix[k]]||""])));
 return {h,ix,rows,last};
}
function validate_(input){
 if(!Array.isArray(input)||!input.length||input.length>100)throw new Error("每批须为1至100条");
 let total=0;const ids=new Set(),names=new Set();
 return input.map(d=>{
 if(!d||typeof d.no!=="string"||typeof d.prompt!=="string"||typeof d.id!=="string")throw new Error("任务格式错误");
 const no=d.no.trim(),prompt=d.prompt.trim(),id=d.id;
 if(!no||no.length>150||!prompt||prompt.length>20000||!/^[A-Za-z0-9_-]{8,100}$/.test(id))throw new Error("编号、提示词或任务ID不合法");
 if(ids.has(id)||names.has(no))throw new Error("同一批有重复编号或任务ID");
 ids.add(id);names.add(no);total+=prompt.length;if(total>250000)throw new Error("本批提示词过长，请拆批");
 return {no,prompt,id};
 });
}
function literal_(v){return typeof v==="string"&&/^[\s\uFEFF]*[=+\-@']/.test(v)?"'"+v:v;}
function plan_(h,existing,items,ready){
 const ids=new Map(existing.filter(r=>r["任务ID"]).map(r=>[r["任务ID"],r]));
 const names=new Set(existing.map(r=>r["镜号"]));
 const output=[];let skipped=0;
 for(const d of items){
  if(ids.has(d.id)){const old=ids.get(d.id);if(old["镜号"]!==d.no||old["提示词"]!==d.prompt)throw new Error("任务ID已存在但内容不同："+d.no);skipped++;continue;}
  if(names.has(d.no))throw new Error("已有同名镜号："+d.no+"；未追加任何新任务");
  const v={"镜号":literal_(d.no),"提示词":literal_(d.prompt),"时长秒":10,"状态":ready?"待生成":"待审核","重试次数":0,"任务ID":d.id};
  output.push(h.map(k=>Object.prototype.hasOwnProperty.call(v,k)?v[k]:""));
  names.add(d.no);
 }
 return {output,skipped};
}
function museRead(){
 const d=read_(sheet_());
 return {rows:d.rows,tab:MUSE_CONFIG.tab,sheetId:MUSE_CONFIG.sheetId};
}
function museAppend(input,ready){
 owner_();if(typeof ready!=="boolean")throw new Error("必须选择待审核或待生成");
 const items=validate_(input);
 const lock=LockService.getScriptLock();if(!lock.tryLock(10000))throw new Error("另一个提交正在执行，请稍后重新同步");
 try{
  const s=sheet_(),d=read_(s),p=plan_(d.h,d.rows,items,ready);
  if(p.output.length){
   if(d.last+p.output.length>5000)throw new Error("表格行数达到上限");
   if(s.getLastRow()!==d.last)throw new Error("表格正在被其他客户端追加，请重新同步");
   const end=d.last+p.output.length;
   if(end>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),end-s.getMaxRows());
   s.getRange(d.last+1,1,p.output.length,d.h.length).setValues(p.output);
   SpreadsheetApp.flush();
  }
  return {added:p.output.length,skipped:p.skipped};
 }finally{lock.releaseLock();}
}

function doGet(){ owner_(); return HtmlService.createHtmlOutput("<!DOCTYPE html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><base target=\"_top\"><style>\n*{box-sizing:border-box}body{margin:0;background:#100c19;color:#f5f2ff;font:16px -apple-system,BlinkMacSystemFont,sans-serif;line-height:1.55}main{max-width:760px;margin:auto;padding:20px 14px calc(28px + env(safe-area-inset-bottom))}h1{font-size:24px;margin:6px 0}h2{font-size:18px;margin:0 0 10px}.eyebrow{font-size:11px;letter-spacing:2px;color:#bca4ff}.panel{background:#21182e;border:1px solid #43345c;border-radius:17px;padding:15px;margin:14px 0}.muted{color:#b4a9c5;font-size:13px}label{display:block;margin:10px 0}input,textarea,select{width:100%;font:inherit;color:#fff;background:#110e1b;border:1px solid #51416c;border-radius:10px;padding:11px;margin:5px 0;min-width:0}textarea{resize:vertical}button,a.btn{font:inherit;font-size:14px;font-weight:600;color:#fff;background:#34264d;border:1px solid #65508c;border-radius:10px;padding:11px 14px;display:inline-block;text-decoration:none;cursor:pointer}button.primary{background:#7c3aed}button:disabled{opacity:.45;cursor:wait}.actions{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.stat{border:1px solid #51416c;border-radius:11px;padding:10px;min-width:0}.stat b{display:block;font-size:23px;color:#d1baff}.row{border:1px solid #51416c;border-radius:12px;padding:12px;margin:8px 0;overflow-wrap:anywhere}.row p{white-space:pre-wrap;font-size:14px;margin:6px 0}.row a{color:#c8b4ff}#message{white-space:pre-wrap;overflow-wrap:anywhere;color:#e1d7fa}.notice{border-left:3px solid #b18aff;padding-left:10px}\n</style></head><body><main><div class=\"eyebrow\">AI MANGA PRO · V4.3.1</div><h1>Muse 私密任务中心</h1><p class=\"muted\">Google Apps Script · 本人 Google 账号登录 · 无需 Cloud 客户端 ID</p>\n<div class=\"panel\"><div class=\"stats\"><div class=\"stat\">待生成<b id=\"pending\">—</b></div><div class=\"stat\">生成中<b id=\"running\">—</b></div><div class=\"stat\">已完成<b id=\"done\">—</b></div></div><p class=\"notice muted\">这里只操作固定分镜表，不直接调用 Muse、不改变定时任务、不公开 Drive 文件。请先确认 Muse/Zapier 剩余额度。</p><div class=\"actions\"><button id=\"refresh\" class=\"primary\">同步任务</button><a id=\"sheetLink\" class=\"btn\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>原始分镜表</a></div><p id=\"message\" role=\"status\">正在验证账号并读取任务…</p></div>\n<div class=\"panel\"><h2>创建或导入分镜</h2><label>镜号<input id=\"no\" maxlength=\"150\" placeholder=\"EP01-01\"></label><label>视频提示词<textarea id=\"prompt\" rows=\"4\" maxlength=\"20000\" placeholder=\"镜头、动作、光影、比例\"></textarea></label><button id=\"add\">加入草稿</button><label>从 GitHub 版复制来的 Muse 草稿 JSON<textarea id=\"importText\" rows=\"4\" placeholder=\"粘贴 JSON\"></textarea></label><button id=\"import\">导入草稿（最多100条）</button><p class=\"muted\" id=\"count\">0 条草稿</p><div id=\"draftList\"></div><div class=\"actions\"><button id=\"review\">保存为待审核</button><button id=\"submit\" class=\"primary\">提交待生成</button><button id=\"clear\">清空草稿</button></div><p class=\"muted\">每条固定10秒。待审核不会触发 Muse；提交待生成可能消耗额度。写入结果不明时保留原草稿，先同步核对，再用原任务 ID 重试。不要同时用其他客户端追加。</p></div>\n<div class=\"panel\"><h2>真实云端任务</h2><label>筛选<select id=\"filter\"><option value=\"\">全部</option><option>待生成</option><option>生成中</option><option>已完成</option><option>失败</option><option>待审核</option></select></label><div id=\"list\"></div></div>\n</main><script>\n(function(){\"use strict\";\nconst e=id=>document.getElementById(id);let rows=[],drafts=[],busy=false,verified=false;\nfunction msg(t){e(\"message\").textContent=t}\nfunction node(tag,t,cls){const a=document.createElement(tag);a.textContent=t;if(cls)a.className=cls;return a}\nfunction uid(){return \"TASK-\"+crypto.randomUUID()}\nfunction setBusy(b){busy=b;for(const id of [\"refresh\",\"add\",\"import\",\"review\",\"submit\",\"clear\"])e(id).disabled=b||([\"review\",\"submit\"].includes(id)&&!verified)}\nfunction fail(err){msg(\"操作未完成：\"+(err?.message||String(err)));setBusy(false)}\nfunction render(){for(const [id,status] of [[\"pending\",\"待生成\"],[\"running\",\"生成中\"],[\"done\",\"已完成\"]])e(id).textContent=String(rows.filter(r=>r[\"状态\"]===status).length);const root=e(\"list\");root.replaceChildren();const selected=rows.filter(r=>!e(\"filter\").value||r[\"状态\"]===e(\"filter\").value);if(!selected.length)root.append(node(\"p\",\"没有符合条件的任务\",\"muted\"));for(const r of selected.slice().reverse()){const c=node(\"div\",\"\",\"row\");c.append(node(\"b\",r[\"镜号\"]),node(\"p\",r[\"状态\"]+\" · \"+(r[\"实际视频时长\"]||r[\"时长秒\"]||\"—\")+\"秒\",\"muted\"),node(\"p\",r[\"提示词\"]),node(\"small\",(r[\"完成时间\"]||r[\"开始时间\"]||\"\")+\" \"+(r[\"错误信息\"]||\"\"),\"muted\"));try{const u=new URL(r[\"视频链接\"]);if(u.protocol===\"https:\"&&u.hostname===\"drive.google.com\"){const a=node(\"a\",\"打开 Drive 视频 ↗\");a.href=u.href;a.target=\"_blank\";a.rel=\"noopener noreferrer\";c.append(document.createElement(\"br\"),a)}}catch{}root.append(c)}}\nfunction sync(){if(busy)return;setBusy(true);msg(\"正在读取分镜表…\");google.script.run.withSuccessHandler(r=>{verified=true;rows=r.rows;e(\"sheetLink\").href=\"https://docs.google.com/spreadsheets/d/\"+encodeURIComponent(r.sheetId)+\"/edit\";e(\"sheetLink\").hidden=false;render();msg(\"已同步 \"+rows.length+\" 条真实任务 · \"+new Date().toLocaleString());setBusy(false)}).withFailureHandler(err=>{verified=false;fail(err)}).museRead()}\nfunction draw(){e(\"count\").textContent=drafts.length+\" / 100 条草稿\";const root=e(\"draftList\");root.replaceChildren();drafts.forEach((d,i)=>{const c=node(\"div\",\"\",\"row\");c.append(node(\"b\",d.no),node(\"p\",d.prompt));const b=node(\"button\",\"移除\");b.onclick=()=>{if(!busy){drafts.splice(i,1);draw()}};c.append(b);root.append(c)})}\nfunction merge(items){if(!Array.isArray(items)||!items.length||items.length+drafts.length>100)throw Error(\"草稿必须为1至100条\");const all=drafts.slice();for(const d of items){if(!d||typeof d.no!==\"string\"||typeof d.prompt!==\"string\"||typeof d.id!==\"string\"||!d.no.trim()||!d.prompt.trim()||d.no.length>150||d.prompt.length>20000||!/^[A-Za-z0-9_-]{8,100}$/.test(d.id))throw Error(\"草稿格式错误\");const old=all.find(x=>x.id===d.id);if(old){if(old.no!==d.no||old.prompt!==d.prompt)throw Error(\"相同任务ID内容不同\");continue}if(all.some(x=>x.no===d.no))throw Error(\"重复镜号：\"+d.no);all.push({no:d.no.trim(),prompt:d.prompt.trim(),id:d.id})}drafts=all;draw()}\ne(\"add\").onclick=()=>{try{merge([{no:e(\"no\").value.trim(),prompt:e(\"prompt\").value.trim(),id:uid()}]);e(\"no\").value=e(\"prompt\").value=\"\"}catch(x){msg(x.message)}};\ne(\"import\").onclick=()=>{try{const v=JSON.parse(e(\"importText\").value);if(v.version!==1)throw Error(\"请使用 V4.3.1 导出的草稿 JSON\");merge(v.drafts);e(\"importText\").value=\"\";msg(\"草稿已导入，尚未提交\")}catch(x){msg(x.message)}};\ne(\"clear\").onclick=()=>{if(confirm(\"清空本页草稿？\")){drafts=[];draw()}};\nfunction submit(ready){if(busy||!verified)return;if(!drafts.length){msg(\"没有草稿\");return}if(!confirm((ready?\"确认提交待生成，可能消耗 Muse/Zapier 额度：\":\"确认保存待审核，不触发生成：\")+drafts.length+\"条？\"))return;setBusy(true);msg(\"正在提交，请勿关闭页面…\");google.script.run.withSuccessHandler(r=>{drafts=[];draw();setBusy(false);msg(\"新增 \"+r.added+\" 条，跳过已存在任务 \"+r.skipped+\" 条。点击同步查看真实状态。\")}).withFailureHandler(err=>{fail(err);msg(\"提交未确认，请先同步核对。保留了原草稿及任务ID：\"+(err?.message||String(err)))}).museAppend(drafts,ready)}\ne(\"review\").onclick=()=>submit(false);e(\"submit\").onclick=()=>submit(true);e(\"refresh\").onclick=sync;e(\"filter\").onchange=render;setBusy(false);sync();\n})();</script></body></html>").setTitle('AI漫剧 PRO V4.3.1 Muse任务中心').addMetaTag('viewport','width=device-width,initial-scale=1'); }
