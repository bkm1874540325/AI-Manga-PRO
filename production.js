(function () {
  const EPISODES = [
    { no:"01", title:"鳞落", event:"邪潮破寨，双人首战，一枪穿胸却见伤口自愈", mood:"冷", hook:"两人伤口同时亮起金光" },
    { no:"02", title:"柒号", event:"雨夜押解，蚀纹失控，敖烬以血喂他", mood:"紧", hook:"裴无咎舔掉血：“你的血是甜的”" },
    { no:"03", title:"同源", event:"龙骨荒原共鸣，闪回自剖，得知杀即完整", mood:"疑", hook:"袖中握刀，最终未刺，但被看见" },
    { no:"04", title:"鳞阁", event:"以地脉图换锁纹膏，杀中介，孩子记住他的断角", mood:"灰", hook:"陈九斤记住了那半只角" },
    { no:"05", title:"龙冢", event:"应龙试炼，揭穿守龙人即狱卒，断角钉肩", mood:"重", hook:"笑着说：“疼得刚刚好”" },
    { no:"06", title:"白鳞村", event:"村毁于自己之手，成为全剧道德原点", mood:"黑", hook:"“我比你脏。你控制不住，我是选了的”" },
    { no:"07", title:"蚀潮", event:"落霞城陷，断角碎裂，双方首次背靠背", mood:"燃", hook:"钟停在三点十七分" },
    { no:"08", title:"囚笼", event:"白塔真相，阿箬知情仍来，救人而死", mood:"痛", hook:"钥匙塞进他嘴里，还有体温" },
    { no:"09", title:"弑师", event:"沈岐以龙血铸枪战死，说出“还账”之托", mood:"悲", hook:"枪成，师父的手仍握着枪柄" },
    { no:"10", title:"龙魂", event:"承接完整龙魂，代价是忘掉母亲的脸", mood:"空", hook:"对着空屋喊了一声“娘”" },
    { no:"11", title:"双生", event:"雪原互让，全剧唯一一次两人都做对", mood:"撕", hook:"两人同时流鼻血" },
    { no:"12", title:"烛渊", event:"自献成炉，蚀入山脊，封印以共存而非锁死完成", mood:"明", hook:"另一个人用他的嗓音应了一声“娘”" }
  ];

  const CHARACTERS = [
    { name:"敖烬", look:"20岁，守龙人；窄腰宽肩，右角断半，金瞳竖瞳。", costume:"墨黑交领窄袖战袍，右肩暗金碎鳞甲，腰缠褪色红绳，赤足绑腿；持自断角所磨短枪「逆鳞」。寡言，护人笨拙，杀人冷静。", motif:"墨黑 / 赤铜 / 暗金；金色裂纹" },
    { name:"裴无咎", look:"19岁，柒号容器；清瘦松垮，银白长发，左眼黑底金环。", costume:"月白破损白衣（囚服改制），赤足，颈挂生锈铁牌「柒」；锁骨以下黑紫蚀纹如墨在皮下流动，情绪激动时最明显。", motif:"月白 / 冷紫 / 墨；流动蚀纹" },
    { name:"大长老", look:"58岁，高瘦挺直如尺，蒙眼白绸。", costume:"白袍金线暗纹，持九节铜尺；以「心眼」看世界。理性地把活人当容器驯化邪能。", motif:"白 / 金 / 灰；影子比人长半尺" },
    { name:"沈岐（铁匠师父）", look:"60岁，佝背，左臂齐肩断去，手布有烫疤。", costume:"麻布围裙，铁灰护臂，颈挂龙牙；第9集以自身龙血重铸逆鳞枪，战死。给的不是原谅，是委托。", motif:"土黄 / 铁灰 / 炉火橙" },
    { name:"鳞阁情报角色（姓名待确认）", look:"14→17岁，矮小敏捷，短发扎歪，面有雀斑。", costume:"靛蓝短打劲装，多层腰包，双匕首插后腰；白鳞村唯一活着出来的另一个人，第4集即知情，第8集死于白塔。", motif:"靛蓝 / 橙；年龄项已上调" }
  ];

  const TRIALS = [
    {
      id:"T3", episode:"EP06-04", title:"坡中间回头", seconds:7, order:1, strength:"低",
      purpose:"微表演：一次不该被看见的回头",
      acceptance:"停顿不少于12帧（约半秒），逐帧核对",
      first:"9:16竖构图，中近景，戴旧铁灰护腕的手把锡封图筒推进另一双覆着薄雪的手里，手部占画幅上半，背景是覆雪的坡路虚化，冷白晨光。",
      last:"9:16竖构图，中景，戴墨黑斗笠的人停在坡中间，身体朝向坡上，仅侧过四分之一张脸，大半脸被斗笠阴影遮住，只露下颌线与半截暗金断角，下方三分之一是虚化的白鳞村屋舍，雪粒横向飘。",
      process:"保持图筒位置、护腕磨损痕迹、斗笠形状、断角长度完全不变。人物收图筒后转身沿坡向上走两步，随即全身停住，保持静止12帧（半秒），仅极缓侧头回看一次，随后再转回去继续上行。雪粒始终以水平方向穿过画面，无额外人物入画，无特写眼部，斗笠阴影始终遮住上半张脸。光为清晨冷白侧光，无暖色。结尾停在侧头到最大角度、尚未转回去的一帧。"
    },
    {
      id:"T2", episode:"EP01-06", title:"上下分层对峙", seconds:8, order:2, strength:"低",
      purpose:"验证竖屏双人分层能否一眼读出权力关系",
      acceptance:"3人盲测中，至少2人正确回答“谁在上”",
      first:"9:16竖构图，中景，银白长发少年自黑潮中走出，占画幅右上到左下对角线，背景是塌落的寨门断墙，冷蓝晨光从他身后漏出。",
      last:"9:16竖构图，双人上下分层近景：崖边石沿在画幅38%高度横向压过，上方是俯视的银发少年（占上半），下方是仰头的墨黑战袍少年（占下半），断角朝向画面左上，金环眼在石沿上方、金瞳在石沿下方，背景全部虚化。",
      process:"保持两人五官、发型、服装、武器位置完全不变。黑潮先沿对角线向上漫至画幅38%高度，随即凝结成一道横向的石沿遮挡线；镜头先上抬到上方人物俯视视角（1.5秒），再下压到下方人物仰头视角（1.5秒），最后拉远定格在上下分层构图。全程无切镜，无武器碰撞，无额外人物。光线由冷蓝渐转为暗金，石沿始终保持在38%高度不动。结尾停在两人视线隔石沿对上、均不眨眼的一帧。"
    },
    {
      id:"T1", episode:"EP01-00", title:"枪穿胸自愈", seconds:8, order:3, strength:"中低",
      purpose:"逆向动作：金裂倒卷、血线缩短、尾帧定格",
      acceptance:"伤口闭合晚于拔枪；裂纹由内向外；尾帧不眨眼",
      first:"9:16竖构图，极特写，暗金短枪自少年左胸穿出，枪尖朝下，黑血沿枪身淌成细线下落，仅入画下颌、颈与胸口，背景焦黑断墙虚化，冷蓝光。",
      last:"9:16竖构图，同一机位，枪已抽出半寸，胸口伤口边缘有金色细裂纹由中心向外闭合，血线完全消失仅留浅痕，少年抬起脸，左眼金环完全亮起，右眼仍暗。",
      process:"保持枪的角度、下颌线条、金环形状完全不变。枪沿刺入方向缓慢向外抽出，同时伤口边缘的金色裂纹自中心向外侧逐格推进合拢，枪身表面的黑血逐格缩短变浅直至消失，胸口仅起伏一次。镜头沿枪身极缓向上推近半寸，不切镜，无喷溅，无内脏露出，光线由冷蓝转为暗金。结尾停在伤口完全闭合、金环亮起、眼睛尚未眨动的一帧。"
    },
    {
      id:"T5", episode:"EP12-11", title:"那声「娘」", seconds:8, order:4, strength:"极低",
      purpose:"微表演：唇幅、眼尾笑意、金裂闪光同帧",
      acceptance:"唇幅小于四分之一唇宽；笑意不落嘴角",
      first:"9:16竖构图，前后纵深，前景是背对镜头的虚化小孩，后景实焦是坐在山脊石上的银白长发男子侧脸，日出低角度侧逆光，右颊有一道细金裂纹暗着。",
      last:"9:16竖构图，同一机位推近至侧脸特写，右颊金裂纹亮了一次又暗下，眼尾有极浅的笑意，嘴角完全平直，嘴唇仅留刚发声后的微张幅度。",
      process:"保持人物脸型、银发长度、金裂纹位置、日出方向完全不变。镜头由前后纵深极缓向前推近至侧脸特写，过程中男子嘴唇小幅动一次（幅度小于四分之一唇宽），同时右颊金裂纹同步亮起一次随即暗下，眼尾肌肉极轻收缩形成笑意，嘴角始终保持不动不下垂不上扬。全程无切镜，无眼泪，无大幅度表情。光线为清晨低角度侧逆光，发丝有金边。结尾停在金裂纹暗下、笑意尚未收去的一帧。"
    },
    {
      id:"T4", episode:"EP12-07", title:"金墨旋成手", seconds:9, order:5, strength:"低",
      purpose:"验证全剧最复杂形变与伏笔回收",
      acceptance:"第一眼能读出“手”；原手册另写“指缝有脸”，需先确认是否保留具象人脸",
      first:"9:16竖构图，中景，两人背靠背跪在山脊地面，金与墨两种光丝自两人后背抽出向上飘，天空紫金。",
      middle:"9:16竖构图，大全景，金墨两色光丝在空中旋成一个巨大的旋涡，旋涡中央隐约浮现一只手的轮廓，指缝间漏出细碎金紫光斑（无具象人脸）。",
      last:"9:16竖构图，大全景，那只由光凝成的手完全合拢攥紧，缓缓向下缩进龙脊山脉的轮廓中，山脊表面亮起一道横贯的金裂纹，天空转为清晨冷白。",
      process:"保持山脊轮廓、两种光的颜色比例完全不变。A段：光丝持续向上抽出旋成旋涡，旋涡中心逐渐凝聚出手的轮廓，指缝光斑缓慢流动，镜头极缓向上拉。B段：手的轮廓逐渐凝实合拢，所有光斑被收进指缝不再漏出，整只手匀速向下缩进山脊，山脊表面金裂纹从接触点向两侧蔓延，镜头极缓向下压。全程无切镜（两段拼接时用旋涡最厚处做自然过渡），无具象人脸，无武器，无血色。结尾停在手完全没入山脊、金裂纹亮到最亮的一帧。"
    }
  ];

  const ASSETS = [
    { category:"角色三视图", count:15, detail:"五位角色各出正面 / 侧面 / 四分之三视图，2:3竖幅，纯灰背景" },
    { category:"定妆主图", count:5, detail:"每人一张，冻结参数与提示词，作为全季唯一脸部基准" },
    { category:"主角表情", count:12, detail:"敖烬 / 裴无咎各六种：常态、咬牙、失神、笑、痛、空" },
    { category:"金裂三态", count:3, detail:"一线 / 半身 / 满身，走向必须同一支脉络" },
    { category:"蚀纹三态", count:3, detail:"静止 / 流动 / 炸开成翼" },
    { category:"服装磨损", count:2, detail:"EP06版与EP12版；EP01版即定妆主图" }
  ];

  const RISKS = [
    { ep:"EP02-05", grade:"B", issue:"割臂、血按进嘴里", fix:"改掌心割开，血滴入碗再喂" },
    { ep:"EP04-05", grade:"A", issue:"一枪穿喉，血溅在自己脸上", fix:"改背身出枪 + 墙面剪影" },
    { ep:"EP05-06", grade:"A", issue:"断角钉入肩胛，黑血渗出", fix:"改抵住肩头、气浪炸开" },
    { ep:"EP06-05", grade:"A", issue:"屠半支队伍，雪上黑血", fix:"改远景剪影 / 软倒覆灰" },
    { ep:"EP06-06", grade:"A", issue:"未成年角色置于火场", fix:"改为从灰堆爬出，不近火" },
    { ep:"EP08-03", grade:"A", issue:"玻璃罐中浮着上一个「柒号」", fix:"改旧囚衣与铁牌 + 雾化轮廓" },
    { ep:"EP08-06", grade:"A", issue:"少女死亡，钥匙塞进嘴里", fix:"年龄上调至17，改背影淡出" },
    { ep:"EP09-06", grade:"A", issue:"以身体压住炉口，战死", fix:"改抹血于枪坯后力竭倒下" },
    { ep:"EP11-04", grade:"A", issue:"递刀台词「刺吧」", fix:"改为「你动手，我不还手」" },
    { ep:"EP12-06", grade:"A", issue:"反手捅枪，蚀倒流", fix:"移出画外 / 改跪地抵胸自抽" },
    { ep:"EP12-02", grade:"B", issue:"无数张脸同时开合", fix:"改光斑与声音错位，不多脸具象" },
    { ep:"全剧", grade:"B", issue:"神龙、封印、龙魂、地脉等设定", fix:"加片头免责，避免宗教化用语" }
  ];

  const SCHEDULE = [
    { week:"W1", phase:"资产冻结", output:"5张定妆主图 + 15张三视图 + 3张金裂 / 3张蚀纹态；确定配音演员并录两版主角音色样本", gate:"周三前定妆主图过审；两位主角音色差异明显" },
    { week:"W2", phase:"试片跑通", output:"五镜试片约40秒草稿；12张主角表情图 + 2张服装磨损图；40张资产库封版", gate:"周二T3，周四T1/T2，周六T4/T5；盲测至少4/5镜通过" },
    { week:"W3", phase:"EP01生产", output:"EP01全14镜1080P成片，含粗剪音效；字幕卡样式定版", gate:"周三前出所有帧图，周六过审" },
    { week:"W4", phase:"EP02–03生产", output:"EP02全11镜、EP03全11镜1080P成片；三条投流切片粗剪", gate:"EP03第6镜的手与T4使用同一参数" },
    { week:"W5", phase:"后期与配音", output:"三集配音、音效、混音完成；投流切片终版", gate:"EP12那句「娘」提前录制3版备用" },
    { week:"W6", phase:"审核与调整", output:"三集12+竖屏过审版；横屏16+版粗剪；封面与标题定版", gate:"A类风险逐帧核对，投流切片过平台广告审核" },
    { week:"W7", phase:"预热投流", output:"三条切片分批次投放，每批预算20%，测试3秒完播率", gate:"切片A达到35%再放量；低于25%更换前三秒钩子" },
    { week:"W8", phase:"正式上线", output:"EP01–03全平台上线，首周7天数据监控", gate:"上线后48小时不调整，待自然数据跑满再决策" }
  ];

  const TEMPLATE = {
    sourceUrl:"https://go.tabbit.site/projects/RRMQwUt1zZ",
    version:"Tabbit页面标题v1.5 / 正文页脚v1.0（待统一）",
    title:"神龙·邪能之战",
    format:"国产3D玄幻漫剧 · 12集 · 12+竖屏主版",
    resolution:"1080×1920",
    episodeDuration:"9–10分钟",
    totalShots:144,
    importedDetailedShots:5,
    note:"手册标注全季144镜已定稿；本次结构化载入12集剧情概要、5镜试片提示词、角色档案摘要、40张资产规划和合规清单。其余逐镜分镜仍需逐集导入，不以模板补造为已定稿镜头。",
    coreRule:"每六十年同时出现两个容器：一个承龙骨之阳，一个承蚀之阴。杀掉对方，自己就能完整。最终封印不是锁死，而是共存。",
    locks:[ {name:"物质锁",detail:"龙骨 → 龙脊山脉"},{name:"活体锁",detail:"龙魂 → 敖烬"},{name:"反封印",detail:"蚀之碎片 → 裴无咎"} ],
    episodes:EPISODES,
    characters:CHARACTERS,
    trials:TRIALS,
    assets:ASSETS,
    risks:RISKS,
    schedule:SCHEDULE,
    trialStatuses:{ T1:"未开始",T2:"未开始",T3:"未开始",T4:"未开始",T5:"未开始" },
    clips:[
      {name:"A 冷开场",structure:"7秒 + 6秒 + 2秒",hook:"枪穿胸 → 伤口自愈 → 双人同刻亮起",audience:"泛人群 / 推荐流"},
      {name:"B 道德钩",structure:"7秒 + 6秒 + 2秒",hook:"递图筒回头 → 覆灰村子 → 孩子抬头",audience:"剧情向 / 争议评论区"},
      {name:"C 情绪钩",structure:"7秒 + 6秒 + 2秒",hook:"空屋喊娘 → 数十年后应声",audience:"完成率 / 收藏转发"}
    ]
  };

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function h(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c];
    });
  }
  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () { toast("已复制"); }).catch(function () { fallbackCopy(value); });
    } else fallbackCopy(value);
  }
  function fallbackCopy(value) {
    const box = document.createElement("textarea");
    box.value = value; box.style.position = "fixed"; box.style.opacity = "0";
    document.body.appendChild(box); box.select();
    try { document.execCommand("copy"); toast("已复制"); } catch (e) { toast("复制失败，请长按文本选择复制"); }
    box.remove();
  }
  function downloadFile(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type:type || "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = name; a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  const nav = document.querySelector("nav");
  const navButton = document.createElement("button");
  navButton.className = "nav";
  navButton.dataset.tab = "production";
  navButton.innerHTML = "▣ <span>项目总控</span>";
  navButton.addEventListener("click", function () { window.tab("production"); });
  nav.appendChild(navButton);

  const main = document.querySelector(".main");
  const section = document.createElement("section");
  section.className = "tab-panel";
  section.id = "production";
  section.innerHTML =
    '<div class="prod-toolbar"><div><div class="eyebrow purple">PRODUCTION COMMAND CENTER</div><h2>神龙·邪能之战 · 项目总控</h2><p class="muted">把Tabbit制作手册转成可追踪、可复制、可导出的制作工作台。</p></div><div class="prod-actions"><button class="btn secondary" id="loadProductionPlan">导入Tabbit项目</button><button class="btn ghost" id="exportProductionPlan">导出项目计划</button></div></div>' +
    '<div id="productionContent"></div>';
  main.insertBefore(section, document.querySelector("footer"));

  const quickButton = document.createElement("button");
  quickButton.className = "btn ghost";
  quickButton.textContent = "项目总控";
  quickButton.addEventListener("click", function () { window.tab("production"); });
  document.querySelector(".top-actions").insertBefore(quickButton, document.getElementById("exportAll"));

  const baseTab = window.tab;
  window.tab = function (name) {
    if (name !== "production") return baseTab(name);
    document.querySelectorAll(".tab-panel").forEach(function (el) { el.classList.toggle("active", el.id === "production"); });
    document.querySelectorAll(".nav").forEach(function (el) { el.classList.toggle("active", el.dataset.tab === "production"); });
    document.getElementById("pageTitle").textContent = "项目总控";
    renderProduction();
  };

  function loadPlan() {
    if (!confirm("导入《神龙·邪能之战》制作手册？将更新项目名称和故事梗概，并载入12集剧情、5镜试片、角色档案、资产规划、排期和合规清单；不会删除你已有的分镜和图片。")) return;
    data.productionPlan = clone(TEMPLATE);
    data.characters = Array.isArray(data.characters) ? data.characters : [];
    CHARACTERS.forEach(function (c) {
      if (!data.characters.some(function (old) { return old.name === c.name; })) {
        data.characters.push({ name:c.name, look:c.look + " 母题：" + c.motif, costume:c.costume });
      }
    });
    document.getElementById("projectName").value = TEMPLATE.title;
    document.getElementById("story").value = "每六十年，世上同时出现两个容器：一个承龙骨之阳，一个承蚀之阴。敖烬承龙骨，裴无咎承蚀。杀掉对方，自己就能完整。两人从互相追杀走向共同承受，最终以共存而非锁死完成封印。";
    const style = document.getElementById("style");
    if (style) style.value = "国产3D玄幻动漫";
    const ratio = document.getElementById("ratio");
    if (ratio) {
      const option = Array.from(ratio.options).find(function (o) { return o.textContent.indexOf("9:16") >= 0; });
      if (option) ratio.value = option.value;
    }
    const duration = document.getElementById("duration");
    if (duration) {
      let option = Array.from(duration.options).find(function (o) { return o.value === "9–10 分钟"; });
      if (!option) { option = new Option("9–10 分钟（单集）", "9–10 分钟"); duration.add(option); }
      duration.value = "9–10 分钟";
    }
    save();
    if (typeof renderCharacters === "function") renderCharacters();
    renderProduction();
    toast("Tabbit项目资料已载入本机");
  }

  function renderProduction() {
    const root = document.getElementById("productionContent");
    if (!data.productionPlan) {
      root.innerHTML = '<div class="panel prod-empty"><div class="prod-empty-icon">✦</div><h3>还没有载入漫剧制作计划</h3><p>导入Tabbit里的《神龙·邪能之战》手册后，这里会出现12集剧情、5镜试片、40张资产规划、8周排期和合规清单。</p><button class="btn primary" id="loadPlanEmpty">载入《神龙·邪能之战》</button></div>';
      document.getElementById("loadPlanEmpty").onclick = loadPlan;
      return;
    }
    const p = data.productionPlan;
    p.trialStatuses = p.trialStatuses || {};
    p.trials.forEach(function (t) { if (!p.trialStatuses[t.id]) p.trialStatuses[t.id] = "未开始"; });
    let html = '';
    html += '<div class="prod-kpis">' +
      '<div class="prod-kpi"><strong>12</strong><span>集剧情</span></div>' +
      '<div class="prod-kpi"><strong>144</strong><span>手册标注镜头</span></div>' +
      '<div class="prod-kpi"><strong>40</strong><span>资产规划</span></div>' +
      '<div class="prod-kpi"><strong>5</strong><span>试片镜头</span></div>' +
      '</div>';
    html += '<div class="panel prod-core"><div><div class="eyebrow">CORE RULE</div><h3>封印是两把锁</h3><p>' + h(p.coreRule) + '</p></div><div class="prod-locks">' +
      p.locks.map(function (x) { return '<div><b>' + h(x.name) + '</b><span>' + h(x.detail) + '</span></div>'; }).join('') +
      '</div></div>';
    html += '<div class="prod-note"><b>导入范围说明：</b>' + h(p.note) + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">EPISODE BIBLE</div><h3>12集剧情管理</h3></div><span class="muted">单集9–10分钟 · 12+竖屏主版 · 1080×1920</span></div>';
    html += '<div class="prod-episodes">' + p.episodes.map(function (ep) {
      return '<article class="prod-episode"><div class="prod-episode-top"><span>EP' + h(ep.no) + '</span><span class="prod-mood">' + h(ep.mood) + '</span></div><h4>' + h(ep.title) + '</h4><p>' + h(ep.event) + '</p><div class="prod-hook"><b>集末钩子</b><br>' + h(ep.hook) + '</div><button class="btn secondary" data-generate-episode="' + h(ep.no) + '">生成本集6镜草案</button></article>';
    }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">TEST SHOTS</div><h3>五镜试片验收</h3></div><span class="muted">按T3 → T2 → T1 → T5 → T4生成</span></div>';
    html += '<div class="prod-trials">' + p.trials.map(function (t) {
      const status = p.trialStatuses[t.id] || "未开始";
      const promptText = "首帧：\n" + t.first + "\n\n" + (t.middle ? "中间帧：\n" + t.middle + "\n\n" : "") + "尾帧：\n" + t.last + "\n\n过程提示词：\n" + t.process;
      return '<article class="prod-trial"><div class="prod-trial-head"><div><span class="prod-trial-id">' + h(t.id) + '</span><b>' + h(t.episode) + ' · ' + h(t.title) + '</b></div><span class="prod-duration">' + h(t.seconds) + '秒</span></div><p>' + h(t.purpose) + '</p><div class="prod-accept"><b>验收标准：</b>' + h(t.acceptance) + '</div><label class="prod-status-label">制作状态<select data-trial-status="' + h(t.id) + '">' +
        ["未开始","生成中","待验收","通过","返工"].map(function (s) { return '<option' + (s === status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
        '</select></label><details><summary>查看首帧、尾帧和运动提示词</summary><div class="prod-prompt"><b>首帧</b><p>' + h(t.first) + '</p>' +
        (t.middle ? '<b>中间帧</b><p>' + h(t.middle) + '</p>' : '') +
        '<b>尾帧</b><p>' + h(t.last) + '</p><b>过程提示词</b><p>' + h(t.process) + '</p></div></details><button class="btn ghost" data-copy-trial="' + h(t.id) + '">复制整条Seedance提示词</button></article>';
    }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">ASSET BIBLE</div><h3>40张角色资产库</h3></div><span class="muted">开工前先冻结人物基准</span></div>';
    html += '<div class="prod-assets">' + p.assets.map(function (a) { return '<div class="prod-asset"><strong>' + h(a.count) + '张</strong><b>' + h(a.category) + '</b><p>' + h(a.detail) + '</p></div>'; }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">COMPLIANCE</div><h3>合规风险清单</h3></div><span class="muted">A类9处 · B类3处</span></div>';
    html += '<div class="prod-risks">' + p.risks.map(function (r) { return '<div class="prod-risk"><span class="risk-grade ' + (r.grade === "A" ? "risk-a" : "risk-b") + '">' + h(r.grade) + '</span><b>' + h(r.ep) + '</b><span>' + h(r.issue) + '</span><em>处置：' + h(r.fix) + '</em></div>'; }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">8-WEEK PLAN</div><h3>8周生产排期</h3></div><span class="muted">当前排期目标：EP01–03上线</span></div>';
    html += '<div class="prod-schedule">' + p.schedule.map(function (s) { return '<article><span>' + h(s.week) + '</span><div><b>' + h(s.phase) + '</b><p>' + h(s.output) + '</p><small>验收：' + h(s.gate) + '</small></div></article>'; }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">PROMOTION CUTS</div><h3>3支投流切片</h3></div><span class="muted">每支15秒 · 7秒 + 6秒 + 2秒</span></div>';
    html += '<div class="prod-clips">' + p.clips.map(function (c) { return '<article><b>' + h(c.name) + '</b><p>' + h(c.hook) + '</p><small>' + h(c.audience) + '</small></article>'; }).join('') + '</div>';
    html += '<div class="prod-section-head"><div><div class="eyebrow">MANUAL QA</div><h3>手册待核对事项</h3></div></div>';
    html += '<div class="prod-qa"><p><b>版本号：</b>项目页标题显示v1.5，但页内说明和页脚显示v1.0，建议发布前统一。</p><p><b>人物表：</b>人物定妆页的“14→17岁·鳞阁情报”角色没有明确姓名；剧情又出现阿箬、陈九斤，需确认角色对应关系。</p><p><b>T4验收：</b>验收描述提到“指缝有脸”，但过程提示词写着“无具象人脸”，两者冲突，生成前需要定稿。</p><p><b>分镜导入：</b>当前已载入12集梗概和5镜试片；其余139镜不伪造，后续逐集从Tabbit导入。</p></div>';
    root.innerHTML = html;

    root.querySelectorAll("[data-trial-status]").forEach(function (el) {
      el.addEventListener("change", function () {
        p.trialStatuses[el.dataset.trialStatus] = el.value; save(); toast(el.dataset.trialStatus + " 状态已保存");
      });
    });
    root.querySelectorAll("[data-copy-trial]").forEach(function (el) {
      el.addEventListener("click", function () {
        const t = p.trials.find(function (x) { return x.id === el.dataset.copyTrial; });
        if (!t) return;
        copyText("首帧：\n" + t.first + "\n\n" + (t.middle ? "中间帧：\n" + t.middle + "\n\n" : "") + "尾帧：\n" + t.last + "\n\n过程提示词：\n" + t.process);
      });
    });
    root.querySelectorAll("[data-generate-episode]").forEach(function (el) {
      el.addEventListener("click", function () { generateEpisodeDraft(el.dataset.generateEpisode); });
    });
  }

  function generateEpisodeDraft(no) {
    const p = data.productionPlan;
    const ep = p.episodes.find(function (x) { return x.no === no; });
    if (!ep) return;
    const beats = [
      ["开场建立","远景","纵向缓慢推进","先交代本集环境、地形和危险来源"],
      ["人物进入","中景","低角度跟随","让主角通过动作进入事件，不用旁白解释"],
      ["冲突显形","双人中景","缓慢横移","把双方立场和空间关系放进同一画面"],
      ["细节反应","近景","固定镜头","用眼神、手部、衣料或标志物承接情绪"],
      ["关键动作","动作中景","克制跟拍","围绕本集核心事件完成一次清晰动作"],
      ["集末钩子","特写","极缓推近后定格","将本集悬念落到一个可识别的表情或物件"]
    ];
    const style = document.getElementById("style").value;
    const ratio = "9:16竖构图";
    const chars = (data.characters || []).map(function (c) { return c.name + "：" + c.look + "；服装：" + c.costume; }).join("。");
    const shots = beats.map(function (b, i) {
      const scene = b[3] + "；本集事件：" + ep.event + "；情绪：" + ep.mood + (i === 5 ? "；集末钩子：" + ep.hook : "");
      return {
        title:"EP" + no + "-" + String(i + 1).padStart(2,"0") + " " + b[0],
        scene:scene, shot:b[1], move:b[2],
        prompt:style + "，" + ratio + "，1080×1920。项目《" + p.title + "》，第" + no + "集《" + ep.title + "》。" + scene + "。角色外观必须统一：" + chars + "。材质为青铜、陨铁、粗麻与旧丝，皮肤有真实毛孔与细小冻疮，布料边缘有磨损毛边，拒绝塑料感与高饱和发光特效。主体位于竖屏安全区，关键表情在中线偏上。镜头动作单一、方向明确，电影级3D国风质感。",
        negative:"面孔变化，发型变化，服装不一致，武器形状变化，多余人物，重复肢体，手指畸形，身体残缺，透视错误，动作跳变，镜头切换，过度发光，塑料皮肤，模糊，低画质，文字，水印。"
      };
    });
    data.shots = (data.shots || []).concat(shots);
    save();
    if (typeof renderShots === "function") renderShots();
    window.tab("storyboard");
    toast("EP" + no + " 已生成6镜草案；这是待编辑草案，不是手册原有定稿镜头");
  }

  document.getElementById("loadProductionPlan").addEventListener("click", loadPlan);
  document.getElementById("exportProductionPlan").addEventListener("click", function () {
    const payload = { project:document.getElementById("projectName").value, story:document.getElementById("story").value, productionPlan:data.productionPlan || null, characters:data.characters, shots:data.shots, assets:data.assets };
    downloadFile("神龙邪能之战_制作计划备份.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  });

  if (data.productionPlan) renderProduction();
})();