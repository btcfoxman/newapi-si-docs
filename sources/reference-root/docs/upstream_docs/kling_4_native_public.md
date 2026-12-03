# Kling 4.0 原生任务协议

公开入口：

- `POST /text-to-video/kling-4.0`：顶层 `prompt` 文生视频。
- `POST /image-to-video/kling-4.0`：通过 `contents` 传提示词和首尾帧。
- `POST /omni-video/kling-4.0`：通过 `contents` 传参考图／参考视频；首尾帧新接入推荐使用图生视频入口。
- `GET /tasks?task_ids=任务ID1,任务ID2`：批量查询当前用户的任务。

使用本站 Bearer API Key。原生请求体无需 `model`；`settings.resolution`
为 `720p` 时选择 `kling-4.0`，为 `1080p` 时选择 `kling-4.0-1080p`，
省略时默认 `1080p`。统一视频入口仍可使用 `/v1/videos` 与
`/api/v3/contents/generations/tasks`，两者维持各自的请求和响应格式。

创建响应保留原生外层 `code`、`message`、`request_id`、`data`。
`data` 为任务对象，`data.id` 是后续查询使用的任务 ID；查询响应的
`data` 为任务数组，完成视频在 `data[].outputs[].url`。

当前支持原生素材类型 `prompt`、`first_frame`、`last_frame`、
`refer_image`、`feature_video` 的对应生成场景。
Kling 4.0 默认音画同出。
三个原生入口当前未公开 `settings.audio`、`refer_audio` 或 `voice`，请勿传入。
`middle_frame`、`base_video`、`element`、
回调、自定义外部任务 ID、非空素材 `id` 引用和开启水印尚未支持，
传入返回 `400`。`options` 可省略、传空对象，或明确设置
`watermark_info.enabled=false`。
时长支持 4 至 30 秒，默认 10 秒；3 秒暂不支持。文生和参考素材场景
默认画幅为 `16:9`，显式 `adaptive` 返回 `400`。首尾帧场景根据首张
帧图自动确定画幅，不接受显式 `settings.aspect_ratio`。
当前不公开 `POST /tasks` 列表检索接口。

图生和全能参考的 `contents` 都必须包含非空 `prompt` 项及媒体。
图生视频要求 `first_frame`，可附带一张 `last_frame`，且不接受
`settings.aspect_ratio`。全能参考要求至少一个受支持媒体，首帧、
尾帧和 `refer_image` 各最多一项，`feature_video` 最多五项。
既有全能首尾帧请求保留原有素材角色，但处理能力以当前可用模型能力为准；
能力不匹配时会拒绝，不会把帧图静默转换成普通参考图。
`first_frame`／`last_frame` 不能与 `refer_image`／`feature_video` 混用，
传入混合素材返回 `400`。需要首帧或首尾帧时，优先使用图生视频入口。
依赖素材 `id` 引用的多参考图场景暂不支持。
媒体链接仅接受 HTTP(S)，不接受 Base64。批量查询每次支持 1 至 100 个
唯一任务 ID；只允许查询当前令牌所属用户的 Kling 4.0 任务。任意任务
不存在、归属不符或不是 Kling 4.0 任务时，整批返回 `404`。

## 统一视频入口的五种模式

`/v1/videos` 和 `/api/v3/contents/generations/tasks` 同时支持 Seedance
`content` 数组与顶层 `mode`、`duration`、`resolution`、`ratio`：

OpenAI/Sora 调用直接使用 `prompt`、`seconds`、`size`、`input_reference`；
Seedance 调用直接使用 `content` 和顶层生成配置。两种标准格式都无需额外
`contents`、`settings` 或 `options`。旧信封格式继续兼容；三个原生专用入口
仍沿用各自的原生请求格式。

参考音频使用 `audio_urls`，或 `content` 中的
`{"type":"audio_url","audio_url":{"url":"https://example.com/reference.mp3"},"role":"reference_audio"}`。
参考音频须选择支持该能力的全能参考路由，以请求入口和可用模型能力为准；
不要把上述字段搬到三个原生专用请求。

- `t2v`：纯文本，不传参考素材。
- `i2v`：一张首帧图片。
- `i2v_first_last`：一张首帧和一张尾帧图片。
- `reference_images`：普通参考图片。
- `reference_material`：参考图片、参考视频或参考音频；音频需使用支持该能力的全能参考路由。也可显式选择纯文本全能模式。

没有显式指定 `mode` 或工具时，有素材默认 `reference_material`，无素材
默认 `t2v`。首尾帧图片使用 `role=first_frame/last_frame`；普通参考图片
使用 `role=reference_image`，参考视频使用 `role=reference_video`。
首尾帧模式省略 `ratio`，由帧图决定画幅。明确选择的模式和素材角色不匹配时
会拒绝，不会自动改换生成模式。原生三个专用入口保留各自的工具语义。
