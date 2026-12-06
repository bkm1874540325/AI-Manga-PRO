# V4.8 Reference 多素材视频本地预览
依据用户提供的 Xing-Video2.0-Reference 官方截图（算法编码 8005400063），模型名 Xing-Video2.0-Reference，POST /aipaas/mllm/v1/videoGenReferenceBl/video-synthesis（截图抄录，联网前须复核），Bearer 鉴权。必填 input.prompt（10000字符）、input.media、callback_url。reference_image 最多6张 JPG/PNG/JPEG，宽高比1:4～4:1；reference_video 最多2个 MP4；reference_audio 最多2个 MP3/WAV；合计最多8，图像或视频至少一个。同类必须全URL或全Base64，各组独立。分辨率480P/720P，比例六种且可自适应，时长0.9～15秒，seed非负整数。平台水印默认不加，预览不设置该字段。
新增独立面板，读取画布视频提示词，手动选择URL或本地文件，FileReader 在页面内转换为原始Base64，限制总文件6MB（本地保守限制，不是官方限制），文件扩展名检查不等同媒体内容验证；本地预览隐藏素材及回调地址完整值，不保存或发送。HTTPS限定为本项目安全约束，URL可达性未检查。实际提交、回调接收、任务关联、签名认证、重复通知防护和结果回传均未实现。文档明确采用必填回调，不假设存在轮询接口。实际费用、1200秒资源包是否覆盖此独立算法尚未确认。
测试：JS语法、混合三组素材、8个素材边界和14项异常拦截通过；URL测试使用简化替身，Safari文件读取与真实服务未联调。未启动Box、未实际请求、未产生本次生成费用。保留V4.7图片、普通视频和Muse功能，PR #8测试分支，主分支不变。
