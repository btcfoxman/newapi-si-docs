# LiteLLM `/v1/videos` 对外接口说明

更新时间：2026-04-18  
适用对象：通过 LiteLLM 网关调用视频生成能力的业务方

## 1. 接口概览

- `POST /v1/videos`：创建视频任务
- `GET /v1/videos/{video_id}`：查询任务状态
- `GET /v1/videos/{video_id}/content`：获取视频二进制内容

当前对外不提供：
- `GET /v1/videos`
- `POST /v1/videos/{video_id}/remix`

标准鉴权头：
- `Authorization: Bearer <LITELLM_API_KEY>`
- `Content-Type: application/json`

## 2. 推荐调用流程

1. `POST /v1/videos` 创建任务，获取 `id`
2. 轮询 `GET /v1/videos/{id}` 直到 `completed` 或 `failed`
3. 完成后优先使用返回中的 `video_url`
4. 如需统一下载，调用 `GET /v1/videos/{id}/content`

## 3. 通用请求参数

核心参数：
- `model: string`：必填，对外模型名
- `prompt: string`：推荐，视频生成描述
- `seconds: number|string`：可选，目标时长
- `duration: number|string`：可选，时长别名
- `size: string`：可选，输出尺寸
- `mode: string`：可选，常见值 `t2v` `i2v` `i2v_first_last` `reference_material`

常用兼容参数：
- `aspect_ratio`
- `ratio`
- `quality`
- `resolution`
- `fps`
- `image`
- `image_url`
- `image_urls`
- `images`
- `reference_images`
- `input_reference`
- `end_image_url`
- `last_image_url`
- `video_urls`
- `audio_urls`
- `function_mode`
- `content`
- `callback_url`
- `external_task_id`

Kling 4.0 直接使用标准视频参数；具体请求格式见 4.6 节。

## 4. 对外支持模型

### 4.1 Veo 系列

#### Veo 3.x 主模型

- `veo3`
- `veo3-fast`
- `veo3-fast-frames`
- `veo3-frames`
- `veo3-pro`
- `veo3-pro-frames`
- `veo3.1`
- `veo3.1-fast`
- `veo3.1-fast-stable`
- `veo3.1-fast-official`
- `veo3.1-pro`
- `veo3.1-components`
- `veo3.1-4k`
- `veo3.1-pro-4k`

#### Veo 2.x / 3.1 预置模型

- `veo_2_0_t2v_landscape`
- `veo_2_0_t2v_landscape-stable`
- `veo_2_0_t2v_portrait`
- `veo_2_0_t2v_portrait-stable`
- `veo_2_0_i2v_landscape`
- `veo_2_0_i2v_landscape-stable`
- `veo_2_0_i2v_portrait`
- `veo_2_0_i2v_portrait-stable`
- `veo_2_1_fast_d_15_t2v_landscape`
- `veo_2_1_fast_d_15_t2v_landscape-stable`
- `veo_2_1_fast_d_15_t2v_portrait`
- `veo_2_1_fast_d_15_t2v_portrait-stable`
- `veo_2_1_fast_d_15_i2v_landscape`
- `veo_2_1_fast_d_15_i2v_landscape-stable`
- `veo_2_1_fast_d_15_i2v_portrait`
- `veo_2_1_fast_d_15_i2v_portrait-stable`
- `veo_3_1_t2v_landscape`
- `veo_3_1_t2v_landscape-stable`
- `veo_3_1_t2v_portrait`
- `veo_3_1_t2v_portrait-stable`
- `veo_3_1_t2v_fast_landscape`
- `veo_3_1_t2v_fast_landscape-stable`
- `veo_3_1_t2v_fast_portrait`
- `veo_3_1_t2v_fast_portrait-stable`
- `veo_3_1_t2v_fast_1080p`
- `veo_3_1_t2v_fast_1080p-stable`
- `veo_3_1_t2v_fast_4k`
- `veo_3_1_t2v_fast_4k-stable`
- `veo_3_1_t2v_fast_portrait_1080p`
- `veo_3_1_t2v_fast_portrait_1080p-stable`
- `veo_3_1_t2v_fast_portrait_4k`
- `veo_3_1_t2v_fast_portrait_4k-stable`
- `veo_3_1_t2v_fast_ultra`
- `veo_3_1_t2v_fast_ultra-stable`
- `veo_3_1_t2v_fast_ultra_1080p`
- `veo_3_1_t2v_fast_ultra_1080p-stable`
- `veo_3_1_t2v_fast_ultra_4k`
- `veo_3_1_t2v_fast_ultra_4k-stable`
- `veo_3_1_t2v_fast_ultra_relaxed`
- `veo_3_1_t2v_fast_ultra_relaxed-stable`
- `veo_3_1_t2v_fast_portrait_ultra`
- `veo_3_1_t2v_fast_portrait_ultra-stable`
- `veo_3_1_t2v_fast_portrait_ultra_1080p`
- `veo_3_1_t2v_fast_portrait_ultra_1080p-stable`
- `veo_3_1_t2v_fast_portrait_ultra_4k`
- `veo_3_1_t2v_fast_portrait_ultra_4k-stable`
- `veo_3_1_t2v_fast_portrait_ultra_relaxed`
- `veo_3_1_t2v_fast_portrait_ultra_relaxed-stable`
- `veo_3_1_i2v_s_landscape`
- `veo_3_1_i2v_s_landscape-stable`
- `veo_3_1_i2v_s_portrait`
- `veo_3_1_i2v_s_portrait-stable`
- `veo_3_1_i2v_s_fast_fl`
- `veo_3_1_i2v_s_fast_fl-stable`
- `veo_3_1_i2v_s_fast_ultra_fl`
- `veo_3_1_i2v_s_fast_ultra_fl-stable`
- `veo_3_1_i2v_s_fast_ultra_fl_1080p`
- `veo_3_1_i2v_s_fast_ultra_fl_1080p-stable`
- `veo_3_1_i2v_s_fast_ultra_fl_4k`
- `veo_3_1_i2v_s_fast_ultra_fl_4k-stable`
- `veo_3_1_i2v_s_fast_ultra_relaxed`
- `veo_3_1_i2v_s_fast_ultra_relaxed-stable`
- `veo_3_1_i2v_s_fast_portrait_fl`
- `veo_3_1_i2v_s_fast_portrait_fl-stable`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl-stable`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl_1080p`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl_1080p-stable`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl_4k`
- `veo_3_1_i2v_s_fast_portrait_ultra_fl_4k-stable`
- `veo_3_1_i2v_s_fast_portrait_ultra_relaxed`
- `veo_3_1_i2v_s_fast_portrait_ultra_relaxed-stable`
- `veo_3_1_r2v_fast`
- `veo_3_1_r2v_fast-stable`
- `veo_3_1_r2v_fast_ultra`
- `veo_3_1_r2v_fast_ultra-stable`
- `veo_3_1_r2v_fast_ultra_1080p`
- `veo_3_1_r2v_fast_ultra_1080p-stable`
- `veo_3_1_r2v_fast_ultra_4k`
- `veo_3_1_r2v_fast_ultra_4k-stable`
- `veo_3_1_r2v_fast_ultra_relaxed`
- `veo_3_1_r2v_fast_ultra_relaxed-stable`
- `veo_3_1_r2v_fast_portrait`
- `veo_3_1_r2v_fast_portrait-stable`
- `veo_3_1_r2v_fast_portrait_ultra`
- `veo_3_1_r2v_fast_portrait_ultra-stable`
- `veo_3_1_r2v_fast_portrait_ultra_1080p`
- `veo_3_1_r2v_fast_portrait_ultra_1080p-stable`
- `veo_3_1_r2v_fast_portrait_ultra_4k`
- `veo_3_1_r2v_fast_portrait_ultra_4k-stable`
- `veo_3_1_r2v_fast_portrait_ultra_relaxed`
- `veo_3_1_r2v_fast_portrait_ultra_relaxed-stable`

建议：
- 纯文生视频优先使用 `veo3*` / `veo3.1*` 主模型
- 对尺寸、方向、时长有固定要求时，优先使用预置模型名
- 图生或参考生视频场景，建议显式传 `mode + image_url/reference_images`

### 4.2 Sora 系列

基础模型：
- `sora-2`
- `sora-2-pro`
- `sora-2-stable`
- `sora-2-pro-stable`
- `sora-2-official`
- `sora-2-pro-official`

预置模型：
- `sora2-landscape-10s`
- `sora2-landscape-10s-stable`
- `sora2-landscape-10s-official`
- `sora2-portrait-10s`
- `sora2-portrait-10s-stable`
- `sora2-portrait-10s-official`
- `sora2-landscape-15s`
- `sora2-landscape-15s-stable`
- `sora2-landscape-15s-official`
- `sora2-portrait-15s`
- `sora2-portrait-15s-stable`
- `sora2-portrait-15s-official`
- `sora2-pro-landscape-25s`
- `sora2-pro-landscape-25s-stable`
- `sora2-pro-landscape-25s-official`
- `sora2-pro-portrait-25s`
- `sora2-pro-portrait-25s-stable`
- `sora2-pro-portrait-25s-official`
- `sora2-pro-landscape-hd-15s`
- `sora2-pro-landscape-hd-15s-stable`
- `sora2-pro-landscape-hd-15s-official`
- `sora2-pro-portrait-hd-15s`
- `sora2-pro-portrait-hd-15s-stable`
- `sora2-pro-portrait-hd-15s-official`

建议：
- `sora-2*` 适合通用调用
- `sora2-*` 预置模型适合时长、方向固定场景
- 需要稳定/官方策略时，直接选 `*-stable` / `*-official`

请求示例：

```json
{
  "size": "1280x720",
  "images": [
    "https://example.png"
  ],
  "model": "sora-2",
  "prompt": "this is an example",
  "duration": 12,
  "fps": "24",
  "seed": "20231024",
  "mode": "i2v"
}
```

### 4.3 HappyHorse 系列

对外模型：
- `happyhorse-1.0`

建议：
- `happyhorse-1.0` 通过 `mode` 区分 `t2v`、`i2v`、`r2v`、`video_edit`。
- Sora 兼容格式中参考图建议使用 `content` 数组传递媒体项。
- 文本项使用 `type=text`，媒体项使用 `type=image_url` 并可配合 `role`、`name` 标识素材用途。

请求示例：

```json
{
  "size": "720x1280",
  "model": "happyhorse-1.0",
  "mode": "r2v",
  "prompt": "this is an example",
  "duration": 15,
  "content": [
    {
      "type": "text",
      "text": "this is an example"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://example.png"
      },
      "role": "reference_image",
      "name": "image1"
    }
  ],
  "parameters": {
    "resolution": "720P",
    "ratio": "9:16",
    "duration": 15,
    "seed": 1
  }
}
```

### 4.4 Seedance 系列

对外模型：
- `doubao-seedance-1-0-lite-t2v-250428`
- `doubao-seedance-1-0-lite-t2v-250428-official`
- `doubao-seedance-1-0-lite-i2v-250428`
- `doubao-seedance-1-0-lite-i2v-250428-official`
- `doubao-seedance-1-0-pro-250528`
- `doubao-seedance-1-0-pro-250528-official`
- `doubao-seedance-1-0-pro-fast-251015`
- `doubao-seedance-1-0-pro-fast-251015-official`
- `doubao-seedance-1-5-pro-251215`
- `doubao-seedance-1-5-pro-251215-official`
- `doubao-seedance-2-0-260128`
- `doubao-seedance-2-0-260128-official`
- `doubao-seedance-2-0-fast-260128`
- `doubao-seedance-2-0-fast-260128-official`

建议：
- 文生视频优先 `*-t2v-*` 或 `pro / fast`
- 图生视频优先 `*-i2v-*`
- 复杂参考素材场景优先使用 `content`

请求示例：

```json
{
  "size": "1280x720",
  "model": "doubao-seedance-2-0-fast-260128",
  "prompt": "this is an example",
  "duration": 15,
  "fps": "24",
  "seed": "20231024",
  "mode": "reference_material",
  "content": [
    {
      "type": "text",
      "text": "this is an example"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://example.png"
      },
      "role": "reference_image",
      "name": "image1"
    },
    {
      "type": "audio_url",
      "audio_url": {
        "url": "https://example.mp3"
      },
      "role": "reference_audio",
      "name": "audio1"
    }
  ]
}
```

### 4.5 Grok 视频系列

对外模型：
- `grok-imagine-1.0-video`
- `grok-imagine-video-1.5-preview`
- `grok-video-3`

常用参数：
- `prompt`
- `ratio` / `aspect_ratio`
- `resolution` / `size`
- `seconds` / `duration`
- `image` / `image_url` / `input_reference`
- `reference_images`

示例：

```json
{
  "model": "grok-imagine-1.0-video",
  "prompt": "雨夜霓虹街道上的电影感推镜，光影丰富，运动自然",
  "reference_images": [
    "https://example.com/ref-1.jpg"
  ],
  "seconds": 10,
  "aspect_ratio": "16:9",
  "resolution": "720P"
}
```

### 4.6 Kling 4.0 视频

公开模型为 `kling-4.0`（720p）和 `kling-4.0-1080p`。
OpenAI/Sora 入口 `POST /v1/videos` 直接使用 `prompt`、`seconds`、
`size`、`input_reference`；Seedance 入口
`POST /api/v3/contents/generations/tasks` 直接使用 `content` 与顶层
`duration`、`resolution`、`ratio`、`mode`，无需额外
`contents/settings/options` 或 `model_name`。

`mode` 支持 `t2v`、`i2v`、`i2v_first_last`、`reference_images`、
`reference_material`。省略时有素材默认 `reference_material`，无素材默认
`t2v`。首尾帧使用 `role=first_frame/last_frame`，首尾帧模式不传画幅。

原生入口为 `POST /text-to-video/kling-4.0`、
`POST /image-to-video/kling-4.0`、`POST /omni-video/kling-4.0`。
原生格式通过 `settings.resolution` 选择清晰度，无需 `model`；
使用返回的 `data.id` 调用 `GET /tasks?task_ids=任务ID` 查询。

Kling 4.0 默认音画同出。输入参考音频使用 `audio_urls` 或
`content` 的 `audio_url` 项，须选择支持该能力的全能参考路由。
三个原生专用入口当前
不接受 `settings.audio`、`refer_audio` 或 `voice`，不要额外传入。

```json
{
  "model": "kling-4.0",
  "prompt": "海边日落镜头，电影感，风吹长发",
  "seconds": "4",
  "size": "1280x720"
}
```

### 4.7 MiniMax / Hailuo 视频系列

对外模型：
- `minimax-h3`
- `hailuo-2.3`

建议：
- `minimax-h3` 支持文生视频、图片参考和音频参考，推荐通过 `content` 混排文本与素材；也可使用 `image_urls`、`audio_urls` 等兼容字段。
- `hailuo-2.3` 需要首帧图片，推荐在 `content` 中传 `role=first_frame` 的 `image_url` 项，或使用 `image_urls` 传首帧图片。
- `minimax-h3` 常用 `duration=5~15`、`resolution=1440p`；`hailuo-2.3` 常用 `duration=6` 或 `10`、`resolution=768p`。

`minimax-h3` 示例：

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
      "image_url": {
        "url": "https://example.com/product.jpg"
      },
      "role": "reference_image",
      "name": "product"
    },
    {
      "type": "audio_url",
      "audio_url": {
        "url": "https://example.com/music.mp3"
      },
      "role": "reference_audio",
      "name": "music"
    }
  ],
  "duration": 8,
  "resolution": "1440p",
  "aspect_ratio": "16:9",
  "generate_audio": true
}
```

`hailuo-2.3` 示例：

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
      "image_url": {
        "url": "https://example.com/first-frame.jpg"
      },
      "role": "first_frame",
      "name": "first"
    }
  ],
  "duration": 10,
  "resolution": "768p",
  "aspect_ratio": "16:9"
}
```

## 5. 模式与最小入参

- `mode=t2v`
- 最小入参：`model + prompt`

- `mode=i2v`
- 最小入参：`model + prompt + image_url`

- `mode=i2v_first_last`
- 最小入参：`model + prompt + image_url + end_image_url`

- `mode=reference_images`
- 最小入参：`model + prompt + reference_images`

- `mode=reference_material`
- 最小入参：`model + prompt + (image_urls/video_urls/audio_urls 至少一种)`

## 6. 创建响应

典型返回：

```json
{
  "id": "video_xxx",
  "object": "video",
  "model": "your-model",
  "status": "queued",
  "progress": 0,
  "created_at": 1712697600
}
```

## 7. 查询响应

`status` 常见取值：
- `queued`
- `in_progress`
- `completed`
- `failed`

完成态常见字段：
- `video_url`
- `url`
- `completed_at`

## 8. 错误格式

```json
{
  "error": {
    "code": "invalid_request_error",
    "message": "requires at least one image in `images`"
  }
}
```

## 9. 示例

### 9.1 文生视频

```json
{
  "model": "sora-2",
  "prompt": "一只三花猫在舞台上弹钢琴",
  "seconds": 8,
  "size": "1024x1792"
}
```

### 9.2 首尾帧图生视频

```json
{
  "model": "doubao-seedance-2-0-260128",
  "mode": "i2v_first_last",
  "prompt": "同一街景从白天过渡到夜晚",
  "image_url": "https://example.com/first.jpg",
  "end_image_url": "https://example.com/last.jpg",
  "duration": 12,
  "ratio": "16:9"
}
```

### 9.3 全能参考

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
      "video_url": {
        "url": "https://example.com/ref.mp4"
      },
      "role": "reference_video",
      "name": "视频1"
    },
    {
      "type": "audio_url",
      "audio_url": {
        "url": "https://example.com/bgm.mp3"
      },
      "role": "reference_audio",
      "name": "音频1"
    }
  ],
  "ratio": "16:9",
  "duration": 11
}
```
