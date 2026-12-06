# V4.7.1 Muse4AI 部署兼容性检查（未部署）

## 源码证据
- [desktop/package.json](https://github.com/EricyDang/muse4ai/blob/codex/muse4ai-integration/desktop/package.json)：Electron 桌面应用，构建后使用 electron . 启动，打包命令面向 Windows。
- [desktop/src/main/main.ts](https://github.com/EricyDang/muse4ai/blob/codex/muse4ai-integration/desktop/src/main/main.ts)：BrowserWindow、screen、Electron 网络会话、本地 SQLite、Vault、ApiController；API 默认关闭。部分 Windows 功能有平台分支。
- [desktop/src/shared/api/constants.ts](https://github.com/EricyDang/muse4ai/blob/codex/muse4ai-integration/desktop/src/shared/api/constants.ts)：存在 linux-x64 的隧道二进制配置，Caddy 的 Linux 配置明确供开发沙箱测试使用。不能据此认定 Linux 正式支持。
- [README](https://github.com/EricyDang/muse4ai/blob/codex/muse4ai-integration/README.md)：Windows 优先，Linux/macOS 未正式打包或测试。

## 路线
1. 已运行的 Windows 10/11 电脑：优先官方支持路线，使用自己的 Muse 账号。中文 fork 需检查源码、构建依赖和许可；不要关闭安全防护。
2. 已有 Linux 图形云桌面：实验路线。仅在使用者确认免费剩余额度或接受现有用量后启动，不创建新付费实例。先检查普通用户、架构、图形会话、Node 22+、磁盘和 keyring；再隔离目录构建并启动。不得用 --no-sandbox 或不安全密钥存储作为默认方案。若失败，停止并保留现有服务。
3. iPhone、GitHub Pages、Apps Script：不能直接运行 Electron Windows 客户端。短时 GPU Notebook 不作为可靠长期登录服务，未验证兼容或可用免费额度。

## 分阶段验收（任何失败不进入下一阶段）
- 本机空白启动，无登录、无生成；确认安全存储、正常退出、无异常。
- 用户亲自在可信桌面登录 Muse，核对账户额度及服务条款，不分享密码、Cookie、会话或密钥。
- 在 Muse4AI 开启本机 API，使用最小权限密钥。先查本机 /v1/health 与 /v1/status（只读）；不创建任务。
- 用户授权后才配置受控 HTTPS 入口，验证访问限制、证书、精确来源 CORS、密钥范围及日志脱敏。不要将 API 裸露公网或允许任意 Origin。
- iPhone V4.7 只读模块连接并检查已有任务。不支持双图首尾帧语义的生成接口不得冒充支持。
- 后续另行开发真实任务提交，并明确获得一次生成授权及额度核实。

## 当前状态
已查阅源码。现有 Box Linux 云电脑处于休眠；未核实剩余免费额度，未唤醒、未安装、未登录、未开启隧道、未触发任何生成。保留 V4.6 与原 Google 私密任务页。此文件不代表 Linux 安装成功。
