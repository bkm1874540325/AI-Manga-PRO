# V4.8.1 独立 Reference 回调收件箱（未部署）
本目录 Code.gs 为独立 Apps Script 原型，不是现有 Muse 私密任务页的替换文件。Reference 文档要求 callback_url；尚无证据证实天翼接受 Apps Script 的重定向、查询参数、回调认证方式、重试策略或网络可达性。Google 免费配额和天翼 Reference 资源包适用性均未核实。
  
## 安全设计
公开 HTTP 入口仅接收 JSON POST，GET 不返回数据；必须具备每次任务独立的高熵随机 URL 令牌，令牌哈希作为存储键，24小时有效，最多20个未过期槽位。令牌只是持有者凭据，并非天翼官方签名或来源认证；不要在聊天、GitHub、共享日志或截图中泄漏。Apps Script 公开入口不能依赖 Google 登录验证提供方。不得在原 Muse 项目中开启匿名访问。
仅接受终态 SUCCEEDED/FAILED 和限定格式的 task_id；成功结果仅保留签名相对路径，不主动下载。收到结果但未绑定任务ID时隔离保存；由所有者通过原提交回执手动绑定相同ID，冲突拒绝；同一结果重复回调不重复写入。仍必须独立核对提供方结果。无任何生成调用、出站请求、自动重试、自动回传、公开读取或远程管理功能。
采用独立项目 Script Properties 存储，不访问 Drive、原表或 Muse；所有者可在项目设置查看私有记录。过期槽位在新建时清理，不是定时删除；已收到的签名链接可能先过期。单条回调及路径本地限制并非天翼官方上限。
  
## 后续验收（先不部署）
1. 向天翼确认回调 JSON 的实际样例、请求 Content-Type、是否接受 query token、302 跳转、确认响应格式和签名验证方法；确认 Reference 是否另收费。
2. 如满足条件，在自己的 Google 账号下新建独立项目，复制 Code.gs，审查权限；不得覆盖原有 Muse 项目。仅在明确同意匿名写入口和实际配额条件后部署，执行身份为所有者；若账号不允许匿名访问则停止。
3. 用无真实任务的模拟 JSON 测试有效、无效、过期令牌、重复回调和任务不匹配。不得将真实生成任务当作首次网络测试。createCallbackSlot 仅由所有者编辑器执行；私有 Script Properties 的 XR_OWNER_NEXT 保存回调地址和槽位键。禁止公开。bindExpectedTask 读取所有者设置的 XR_OWNER_BIND（slot、task），绑定来自提供方的真实提交回执；不接受回调自行声明的任务作为唯一依据。
4. Apps Script ContentService 通常存在重定向且不能自由设置 HTTP 状态码；本原型返回 JSON ok 布尔值，需验证提供方是否认可，不能作为已完成接入。若不兼容，改用受控服务而不是猜测或开放原项目。
5. 验证后再开发手机端私有结果读取和画布回传，现阶段仅能由所有者在编辑器查看。没有实时生成或费用。
  
## 测试
纯逻辑模拟：隔离、绑定、重复通知及9项异常拦截通过。未执行 Apps Script 环境中的 PropertiesService、LockService、ContentService 或实际 HTTP；未部署、未生成、未启动 Box。
