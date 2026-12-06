# V4.7.3 Xing-Image2.0 请求预览
根据用户提供的接口文档截图：算法编码 8005400015，POST https://api-maas.teleai.com.cn/aipaas/mllm/v1/aiGeneratedImage/multimodal，Bearer 鉴权；curl 示例另带 X-APP-ID，Python/Java 示例还出现 Device-Uuid，是否必填待确认。请求 task_id=10001，唯一 seq_id，prompt，batch_size 1–4，七种 resolution_ratio，extra_message 为 key/value 数组，task=t2i，quality 四档，return_mode=1 不需 callback_url。AI 标识沿用平台默认。本地提示词保守限制2500字符，不是文档上限。
新增画布素材节点读取、人物定妆/三视图/场景/首尾帧提示词用途、本地额度估算、请求格式校验、测试 JSON 复制。预览 UUID 不应直接重复用于真实提交。没有密钥输入、真实生成按钮不可用，没有任何网络请求。参考图编辑、跨图身份一致性不属于已确认接口能力。
响应解析器依据 code=10000、flag=1、data.status 0/1/2/3、data.task_result.out_image；仅支持截图所示相对签名资源路径拼接至官方代理前缀，保留签名。解析器未连接实际任务查询接口。
已通过 JS 语法检查、七种比例、四种状态、12项异常拒绝测试；真实 URL 正常路径、Safari 界面、剪贴板、鉴权、CORS、结果回查、下载与费用未联调。缺少开发指南“大模型异步调用结果回查”接口的地址、方法、请求字段、鉴权和返回结构；禁止猜测查询地址或提前提交任务。保留天翼视频、Muse、画布功能。测试分支 PR #8，未正式发布，未调用真实生成。
