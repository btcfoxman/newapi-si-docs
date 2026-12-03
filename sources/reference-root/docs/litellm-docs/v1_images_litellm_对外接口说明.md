# LiteLLM `/v1/images/generations` 对外接口说明

更新时间：2026-04-18  
适用对象：通过 LiteLLM 网关调用图片生成能力的业务方

## 1. 接口概览

- `POST /v1/images/generations`：创建图片生成任务

标准鉴权头：
- `Authorization: Bearer <LITELLM_API_KEY>`
- `Content-Type: application/json`

## 2. 通用参数

- `model: string`：必填，对外模型名
- `prompt: string`：推荐，图片生成描述
- `n: number`：可选，生成张数
- `size: string`：可选，尺寸或分辨率表达
- `quality: string`：可选，质量等级
- `response_format: string`：可选，返回格式

常用兼容扩展参数：
- `image`
- `image_url`
- `image_urls`
- `image_list`
- `subject_image_list`
- `scene_image`
- `style_image`
- `negative_prompt`
- `aspect_ratio`
- `resolution`
- `callback_url`
- `external_task_id`

## 3. 对外支持模型

### 3.1 Nano Banana 系列

对外模型：
- `nano-banana`
- `nano-banana-pro`
- `nano-banana-pro-2k`
- `nano-banana-pro-4k`
- `nano-banana-2`
- `nano-banana-2-2k`
- `nano-banana-2-4k`

能力说明：
- `nano-banana`：基础文生图，也兼容图编辑
- `nano-banana-pro*`：更高质量版本
- `nano-banana-2*`：更新版本族
- `*-2k` / `*-4k`：高分辨率型号

常用参数：
- 文生图：`model + prompt`
- 图编辑：`model + prompt + image`，也兼容 `image_urls`
- 常用扩展：`n` `size` `quality` `response_format`

示例：

```json
{
  "model": "nano-banana",
  "prompt": "a cute cat running in cloud",
  "n": 1,
  "size": "1024x1792"
}
```

```json
{
  "model": "nano-banana-pro",
  "prompt": "把主体改成赛博朋克夜景",
  "image": "https://example.com/input.png",
  "n": 1
}
```

### 3.2 Seedream 系列

对外模型：
- `doubao-seedream-3-0-t2i-250415`
- `doubao-seedream-4-0-250828`
- `doubao-seedream-4-5-251128`
- `doubao-seedream-5-0-260128`

能力说明：
- 统一按文生图调用
- 建议优先传标准参数：`prompt + model + size/aspect_ratio`

常用参数：
- `model + prompt`
- 可选：`size` `aspect_ratio` `n`

### 3.3 Kolors 虚拟试衣

这是独立虚拟试衣服务，不属于 Kling 视频模型版本。
支持 `kolors-virtual-try-on-v1`、`kolors-virtual-try-on-v1-5`。
最小入参为 `model + human_image + cloth_image`，不需要 `model_name`。

```json
{
  "model": "kolors-virtual-try-on-v1",
  "human_image": "https://example.com/human.jpg",
  "cloth_image": "https://example.com/cloth.jpg"
}
```

## 4. 返回格式

典型成功返回：

```json
{
  "created": 1712697600,
  "data": [
    {
      "url": "https://example.com/result.png"
    }
  ]
}
```

错误返回：

```json
{
  "error": {
    "code": "invalid_request_error",
    "message": "model is required."
  }
}
```

## 5. 调用建议

- 新接入时先按最小入参跑通，再逐步增加扩展字段
- `nano-banana` 这类带编辑语义的模型，建议显式传 `image`
- 若模型未明确支持复杂扩展字段，优先使用标准字段：`prompt + model + image/size/n`
