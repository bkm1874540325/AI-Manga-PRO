(function(){
 const $=s=>document.querySelector(s);
 const providers=[
  {id:"chatgpt",name:"ChatGPT",kind:"剧本 / 分镜 / 提示词",url:"https://chatgpt.com/",role:"剧情策划、角色设定、分镜润色"},
  {id:"doubao",name:"豆包",kind:"提示词 / 图像理解",url:"https://www.doubao.com/",role:"中文提示词扩写、图片分析"},
  {id:"jimeng",name:"即梦 AI",kind:"图片 / 视频生成",url:"https://jimeng.jianying.com/",role:"人物定妆、三视图、图生视频"},
  {id:"muse",name:"Muse",kind:"外部工具 / 待配置",url:"",role:"请填入你实际使用的 Muse 网页地址或 App 跳转地址"},
  {id:"buming",name:"不鸣 AI",kind:"外部工具 / 待核实",url:"",role:"请填入官方入口；API 能力以官方开放情况为准"}
 ];
 const apiProviders=[
  {id:"openai",name:"OpenAI API",url:"https://platform.openai.com/"},
  {id:"gemini",name:"Gemini API",url:"https://aistudio.google.com/"},
  {id:"volc",name:"火山引擎 / 豆包 API",url:"https://console.volcengine.com/"},
  {id:"comfy",name:"ComfyUI",url:""}
 ];
 const nav=document.querySelector(".sidebar nav");
 const btn=document.createElement("button");btn.className="nav";btn.dataset.tab="models";btn.innerHTML="✧ <span>AI模型中心</span>";nav.appendChild(btn);
 const main=document.querySelector(".main");
 const panel=document.createElement("section");panel.className="tab-panel";panel.id="models";
 panel.innerHTML='<div class="section-head"><div><div class="eyebrow">HYBRID AI WORKSPACE</div><h3>五大 AI 工具中心</h3><p class="muted">软件管理项目和提示词；生成任务可跳转外部工具，支持将成品导回素材库。</p></div></div><div class="model-mode"><b>混合工作模式</b><span>本地项目管理 · 外部 App 生成 · 官方 API / ComfyUI 后续安全接入</span></div><div class="model-grid" id="providerGrid"></div><div class="section-head"><div><div class="eyebrow">PROMPT BRIDGE</div><h3>提示词任务桥</h3><p class="muted">从当前项目和分镜提取内容，复制后到选定工具生成。</p></div></div><div class="panel model-prompt"><label>任务类型<select id="modelTask"><option value="story">剧情 / 剧本</option><option value="character">人物定妆 / 三视图</option><option value="image">分镜图片生成</option><option value="video">首尾帧图生视频</option></select></label><label>目标工具<select id="modelTarget"><option value="chatgpt">ChatGPT</option><option value="doubao">豆包</option><option value="jimeng">即梦 AI</option><option value="muse">Muse</option><option value="buming">不鸣 AI</option></select></label><label>选择分镜<select id="modelShot"><option value="-1">不指定分镜</option></select></label><label class="wide">任务提示词<textarea id="modelPrompt" rows="7" placeholder="选择任务类型后自动生成提示词，也可以自行修改"></textarea></label><div class="action-row wide"><button class="btn primary" id="copyModelPrompt">复制提示词</button><button class="btn secondary" id="openModelTarget">打开目标工具</button><button class="btn ghost" id="saveModelTask">记录本次任务</button></div><p class="muted wide" id="modelHint">提示：跳转后请在目标 App / 网页粘贴提示词。完成后可在下方导入生成素材。</p></div><div class="section-head"><div><div class="eyebrow">IMPORT RESULTS</div><h3>导入生成结果</h3></div></div><div class="panel model-import"><p class="muted">将即梦、豆包、Muse、不鸣或其他工具生成的图片 / 视频保存到 iPhone「照片」或「文件」后，从这里导入到项目素材库。</p><label class="btn secondary">选择图片 / 视频<input id="modelAssetInput" type="file" accept="image/*,video/*" multiple hidden></label><div id="modelImportStatus" class="muted"></div></div><div class="section-head"><div><div class="eyebrow">API CONNECTIONS</div><h3>官方 API / ComfyUI 配置</h3></div></div><div class="panel model-api"><p class="muted">目前仓库是静态网页，没有安全后端代理。这里先提供官方控制台入口和 ComfyUI 地址配置；不会把 API Key 写入 localStorage 或 GitHub。真正 API 直连需部署后端代理后再启用。</p><div id="apiLinks" class="api-links"></div><label>你的 ComfyUI 服务地址<input id="comfyUrl" type="url" placeholder="例如 https://你的服务地址"></label><button class="btn secondary" id="saveComfyUrl">保存 ComfyUI 地址</button><p class="muted" id="comfyStatus"></p><label>API Key（仅本次页面临时输入，不会保存）<input id="tempApiKey" type="password" autocomplete="off" placeholder="暂不发送；等待安全后端接入"></label><p class="model-warning">安全提醒：不要把 API Key 发给别人，也不要提交到 GitHub。关闭或刷新页面后，临时输入会消失。</p></div><div class="section-head"><div><div class="eyebrow">TASK HISTORY</div><h3>最近任务记录</h3></div></div><div id="modelHistory" class="model-history"></div>';
 main.insertBefore(panel,document.querySelector("footer"));
 const baseTab=window.tab;
 window.tab=function(name){if(name!=="models")return baseTab(name);document.querySelectorAll(".tab-panel").forEach(x=>x.classList.toggle("active",x.id==="models"));document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.tab==="models"));document.getElementById("pageTitle").textContent="AI模型中心";render();};
 btn.onclick=()=>window.tab("models");
 const quick=document.createElement("button");quick.className="btn ghost";quick.textContent="AI模型中心";quick.onclick=()=>window.tab("models");document.querySelector(".top-actions").insertBefore(quick,document.getElementById("exportAll"));
 function getStore(){try{return JSON.parse(localStorage.getItem("aimanga-model-center-v42")||"{}")}catch(e){return {}}}
 function putStore(v){localStorage.setItem("aimanga-model-center-v42",JSON.stringify(v))}
 function safe(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 function toastMsg(s){if(typeof toast==="function")toast(s);else alert(s)}
 function projectPrompt(){
  const task=$("#modelTask").value,idx=Number($("#modelShot").value),shots=(typeof data!=="undefined"?data.shots:[]),shot=idx>=0?shots[idx]:null;
  const name=$("#projectName")?.value||"未命名项目",story=$("#story")?.value||"";
  const chars=((typeof data!=="undefined"?data.characters:[])).map(c=>c.name+"："+c.look+"；服装："+c.costume).join("。");
  if(task==="story")return "你是一名专业漫剧编剧。请基于项目《"+name+"》创作可视化、可制作的剧情方案。故事梗概："+story+"。请给出人物目标、冲突、场景、情绪转折和集尾钩子。";
  if(task==="character")return "为漫剧《"+name+"》设计角色定妆与三视图。现有角色资料："+(chars||"请根据故事梗概设计主角")+"。要求：同一角色正面、侧面、背面三视图；纯色背景；全身完整入画；面部、发型、服装、装备严格一致；适合作为后续镜头唯一角色参考基准。故事："+story;
  if(!shot)return "请先在「分镜脚本」生成或选择一个镜头，再回来选择具体分镜。项目："+name+"。故事："+story;
  if(task==="image")return "为漫剧《"+name+"》生成该镜头的高质量画面。镜头："+shot.title+"。场景："+shot.scene+"。视觉提示词："+shot.prompt+"。负面提示词："+shot.negative+"。保持角色外观一致，画面构图清晰。";
  return "请将以下首帧 / 尾帧制作成连贯图生视频。项目："+name+"。镜头："+shot.title+"。场景："+shot.scene+"。视频提示词："+shot.prompt+"。负面约束："+shot.negative+"。要求镜头运动连续、人物外观和服装一致，不新增角色，不跳切。请使用我上传的首帧与尾帧参考图。";
 }
 function render(){
  const saved=getStore();
  $("#providerGrid").innerHTML=providers.map(p=>'<article class="model-provider"><div class="provider-mark">'+({chatgpt:"✳",doubao:"豆",jimeng:"即",muse:"M",buming:"不"}[p.id])+'</div><h4>'+p.name+'</h4><p>'+p.role+'</p><small>'+p.kind+'</small><div class="provider-actions">'+(p.url?'<button class="btn secondary" data-open="'+p.id+'">打开工具</button>':'<button class="btn secondary" data-config="'+p.id+'">配置入口</button>')+'<button class="btn ghost" data-use="'+p.id+'">设为目标</button></div></article>').join("");
  $("#apiLinks").innerHTML=apiProviders.map(p=>'<a class="api-link" href="'+(p.url||"#")+'" '+(p.url?'target="_blank" rel="noopener"':'data-comfy-link="1"')+'>'+p.name+' ↗</a>').join("");
  const shots=(typeof data!=="undefined"?data.shots:[]);$("#modelShot").innerHTML='<option value="-1">不指定分镜</option>'+shots.map((s,i)=>'<option value="'+i+'">'+(i+1)+'. '+safe(s.title)+'</option>').join("");
  $("#modelPrompt").value=projectPrompt();
  $("#modelHistory").innerHTML=(saved.history||[]).slice().reverse().map(x=>'<div class="model-history-item"><b>'+safe(x.tool)+' · '+safe(x.task)+'</b><p>'+safe(x.time)+'</p><small>'+safe(x.prompt.slice(0,180))+'</small></div>').join("")||'<div class="empty">还没有任务记录。</div>';
  $("#comfyUrl").value=saved.comfyUrl||"";
  $("#providerGrid").querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{const p=providers.find(x=>x.id===b.dataset.open);if(p&&p.url)window.open(p.url,"_blank","noopener");});
  $("#providerGrid").querySelectorAll("[data-use]").forEach(b=>b.onclick=()=>{$("#modelTarget").value=b.dataset.use;toastMsg("已设为目标工具");});
  $("#providerGrid").querySelectorAll("[data-config]").forEach(b=>b.onclick=()=>{const p=providers.find(x=>x.id===b.dataset.config);const url=prompt("请输入"+p.name+"官方网页地址或 App 跳转链接（需确认来源）",saved[p.id+"Url"]||"");if(url){saved[p.id+"Url"]=url;putStore(saved);toastMsg("入口已保存在本机");}});
 }
 $("#modelTask").onchange=()=>$("#modelPrompt").value=projectPrompt();
 $("#modelShot").onchange=()=>$("#modelPrompt").value=projectPrompt();
 $("#modelTarget").onchange=()=>{};
 $("#copyModelPrompt").onclick=()=>{const t=$("#modelPrompt").value;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>toastMsg("提示词已复制")).catch(()=>toastMsg("复制失败，请长按文本复制"));else toastMsg("请长按文本复制");};
 $("#openModelTarget").onclick=()=>{const id=$("#modelTarget").value,p=providers.find(x=>x.id===id),saved=getStore(),url=(p&&p.url)||saved[id+"Url"];if(!url){toastMsg("这个工具的官方入口尚未配置，请先点击工具卡片「配置入口」");return}window.open(url,"_blank","noopener");};
 $("#saveModelTask").onclick=()=>{const saved=getStore();saved.history=saved.history||[];saved.history.push({tool:$("#modelTarget").selectedOptions[0].textContent,task:$("#modelTask").selectedOptions[0].textContent,prompt:$("#modelPrompt").value,time:new Date().toLocaleString()});saved.history=saved.history.slice(-30);putStore(saved);render();toastMsg("任务已记录");};
 $("#modelAssetInput").onchange=e=>{const files=[...e.target.files];let done=0;files.forEach(f=>{if(!f.type.startsWith("image/")){done++;return}const reader=new FileReader();reader.onload=()=>{if(typeof data!=='undefined'&&data.assets){data.assets.push({name:f.name,url:reader.result});save();}done++;$("#modelImportStatus").textContent="已导入图片 "+done+"/"+files.length+"；视频文件请先保存在「文件」中，后续版本增加视频预览管理。";};reader.readAsDataURL(f);});if(!files.length)return;};
 $("#saveComfyUrl").onclick=()=>{const v=$("#comfyUrl").value.trim();if(v&&!/^https?:\/\//i.test(v)){toastMsg("请输入以 http:// 或 https:// 开头的地址");return}const s=getStore();s.comfyUrl=v;putStore(s);$("#comfyStatus").textContent=v?"ComfyUI 地址已保存在本机；尚未执行 API 连通性测试。":"已清除 ComfyUI 地址。";};
 const saved=getStore();if(saved.comfyUrl)$("#comfyStatus").textContent="已配置 ComfyUI 地址。";
 render();
})();