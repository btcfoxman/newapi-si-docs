# HMAPI LiteLLM 对外接口说明

更新时间：2026-04-14  
分析范围仅包含以下上游接口：
- `POST /api/v3/contents/generations/tasks`
- `GET /api/v3/contents/generations/tasks/{id}`

## 1. 接口用途

- `POST /api/v3/contents/generations/tasks`
- 用途：创建视频生成任务。

- `GET /api/v3/contents/generations/tasks/{id}`
- 用途：按 `id` 查询任务状态与结果。

## 2. 创建任务（POST）

请求体核心字段：
- `model: string` 必填。
- `prompt: string` 推荐（或在 `content` 中提供 `type=text`）。
- `content: array` 高级模式，复杂参考场景推荐。
- `function_mode: string` 可选，`omni_reference` 常用于全能参考。
- `channel: string` 可选，常见 `official/default`。

兼容入参（由网关归一后再提交）：
- `mode`：`t2v / i2v / i2v_first_last / reference_images / reference_material`
- `image_url / image_urls / input_reference`
- `end_image_url / last_image_url`
- `video_urls / audio_urls`
- `seconds / duration`
- `aspect_ratio / ratio / size`
- `quality / resolution`
- `fps`
- `generate_audio / watermark`

关键行为：
- 当 `mode=reference_material` 或 `function_mode=omni_reference` 时，会按 `content` 结构提交上游。
- `content` 中媒体可用对象写法：`{"url":"https://..."}`，会归一成字符串 URL。
- `role=reference_image/reference_video/reference_audio` 会兼容归一为参考素材语义。
- 顶层 `ratio/duration/resolution/fps` 会注入到首个 text 指令中（`--ratio/--dur/--res/--fps`）。
- `minimax-h3` 支持文生视频、图片参考和音频参考；`hailuo-2.3` 需要首帧图片，建议使用 `content` 或 `image_urls` 传入。

### POST 示例（全能参考）

```json
{
  "model": "doubao-seedance-2-0-260128",
  "function_mode": "omni_reference",
  "content": [
    {
      "type": "text",
      "text": "全程使用@视频1第一视角构图，配乐使用@音频1"
    },
    {
      "type": "video_url",
      "video_url": { "url": "https://example.com/ref.mp4" },
      "role": "reference_video",
      "name": "视频1"
    },
    {
      "type": "audio_url",
      "audio_url": { "url": "https://example.com/bgm.mp3" },
      "role": "reference_audio",
      "name": "音频1"
    }
  ],
  "ratio": "16:9",
  "duration": 11,
  "generate_audio": true,
  "watermark": false
}
```

### POST 示例（MiniMax H3 多素材）

```json
{
  "model": "minimax-h3",
  "prompt": "A cinematic product video with smooth camera motion",
  "content": [
    {
      "type": "text",
      "text": "Use the product image as reference and match the rhythm of the audio."
    },
    {
      "type": "image_url",
      "image_url": { "url": "https://example.com/product.jpg" },
      "role": "reference_image",
      "name": "product"
    },
    {
      "type": "audio_url",
      "audio_url": { "url": "https://example.com/music.mp3" },
      "role": "reference_audio",
      "name": "music"
    }
  ],
  "duration": 8,
  "resolution": "1440p",
  "ratio": "16:9",
  "generate_audio": true
}
```

### POST 示例（Hailuo 2.3 首帧图生）

```json
{
  "model": "hailuo-2.3",
  "prompt": "The camera slowly pushes in, natural motion and cinematic lighting.",
  "content": [
    {
      "type": "text",
      "text": "The camera slowly pushes in, natural motion and cinematic lighting."
    },
    {
      "type": "image_url",
      "image_url": { "url": "https://example.com/first-frame.jpg" },
      "role": "first_frame",
      "name": "first"
    }
  ],
  "duration": 10,
  "resolution": "768p",
  "ratio": "16:9"
}
```

### POST 成功响应示例

```json
{
  "id": "task_xxx",
  "status": "queued",
  "created_at": 1712697600
}
```

## 3. 查询任务（GET）

请求方式：
- `GET /api/v3/contents/generations/tasks/<task_id>`

必填查询参数：
- `id`：任务 ID。

### GET 响应关注字段

- `items[].id`
- `items[].status`：常见 `queued/running/succeeded/failed`
- `items[].content.video_url` 或 `items[].video_url`
- `items[].error`
- `items[].progress`

LiteLLM 对外状态通常映射为：
- `queued -> queued`
- `running -> in_progress`
- `succeeded -> completed`
- `failed -> failed`

### GET 示例

```http
GET /api/v3/contents/generations/tasks/task_xxx
```

## 4. 错误返回建议

对外建议消费简洁错误结构：

```json
{
  "error": {
    "code": "invalid_request_error",
    "message": "requires at least one image in `images`"
  }
}
```

规则：
- 仅保留可执行、简洁错误信息。
- 不暴露 traceback、内部类名、实现细节。
- 保留 `code` 供调用方程序分支判断。
