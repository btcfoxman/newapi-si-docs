window.TEST_DOCS_DATA = {
  "OPS": [
    {
      "id": "POST /jimeng/",
      "method": "POST",
      "path": "/jimeng/",
      "summary": "即梦视频生成",
      "description": "即梦官方 API 格式的视频生成接口。\n\n支持通过 Action 参数指定操作类型：\n- `CVSync2AsyncSubmitTask`: 提交视频生成任务\n- `CVSync2AsyncGetResult`: 获取任务结果\n\n需要在查询参数中指定 Action 和 Version。",
      "tags": [
        "视频生成/即梦格式"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [
        {
          "name": "Action",
          "required": true,
          "schema": {
            "type": "string",
            "enum": [
              "CVSync2AsyncSubmitTask",
              "CVSync2AsyncGetResult"
            ]
          },
          "description": "API 操作类型"
        },
        {
          "name": "Version",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "API 版本"
        }
      ],
      "header_params": [],
      "body_params": [
        {
          "name": "req_key",
          "required": false,
          "type": "string",
          "description": "请求类型标识"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": "文本描述"
        },
        {
          "name": "binary_data_base64",
          "required": false,
          "type": "array",
          "description": "Base64 编码的图片数据"
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__query": {
            "Action": "CVSync2AsyncSubmitTask",
            "Version": ""
          },
          "__body": {
            "req_key": "jimeng_video_generation",
            "prompt": "一只猫在弹钢琴"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /kling/v1/videos/image2video",
      "method": "POST",
      "path": "/kling/v1/videos/image2video",
      "summary": "Kling 图生视频",
      "description": "使用 Kling 模型从图片生成视频。\n\n支持通过 image 参数传入图片 URL 或 Base64 编码的图片数据。",
      "tags": [
        "视频生成/Kling格式"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": false,
          "type": "string",
          "description": "模型/风格 ID"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": "文本描述提示词"
        },
        {
          "name": "image",
          "required": false,
          "type": "string",
          "description": "图片输入 (URL 或 Base64)"
        },
        {
          "name": "duration",
          "required": false,
          "type": "number",
          "description": "视频时长（秒）"
        },
        {
          "name": "width",
          "required": false,
          "type": "integer",
          "description": "视频宽度"
        },
        {
          "name": "height",
          "required": false,
          "type": "integer",
          "description": "视频高度"
        },
        {
          "name": "fps",
          "required": false,
          "type": "integer",
          "description": "视频帧率"
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer",
          "description": "随机种子"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer",
          "description": "生成视频数量"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": "响应格式"
        },
        {
          "name": "user",
          "required": false,
          "type": "string",
          "description": "用户标识"
        },
        {
          "name": "metadata",
          "required": false,
          "type": "object",
          "description": "扩展参数 (如 negative_prompt, style, quality_level 等)"
        }
      ],
      "supported_models": [
        "kling-v1"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "kling-v1",
            "prompt": "人物转身走开",
            "image": "https://example.com/image.jpg",
            "duration": 5,
            "width": 1280,
            "height": 720
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /kling/v1/videos/image2video/{task_id}",
      "method": "GET",
      "path": "/kling/v1/videos/image2video/{task_id}",
      "summary": "获取 Kling 图生视频任务状态",
      "description": "查询 Kling 图生视频任务的状态和结果。",
      "tags": [
        "视频生成/Kling格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "任务 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__path": {
            "task_id": "sample_task_id"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /kling/v1/videos/text2video",
      "method": "POST",
      "path": "/kling/v1/videos/text2video",
      "summary": "Kling 文生视频",
      "description": "使用 Kling 模型从文本描述生成视频。\n\n支持的模型：kling-v1, kling-v1-5 等",
      "tags": [
        "视频生成/Kling格式"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": false,
          "type": "string",
          "description": "模型/风格 ID"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": "文本描述提示词"
        },
        {
          "name": "image",
          "required": false,
          "type": "string",
          "description": "图片输入 (URL 或 Base64)"
        },
        {
          "name": "duration",
          "required": false,
          "type": "number",
          "description": "视频时长（秒）"
        },
        {
          "name": "width",
          "required": false,
          "type": "integer",
          "description": "视频宽度"
        },
        {
          "name": "height",
          "required": false,
          "type": "integer",
          "description": "视频高度"
        },
        {
          "name": "fps",
          "required": false,
          "type": "integer",
          "description": "视频帧率"
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer",
          "description": "随机种子"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer",
          "description": "生成视频数量"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": "响应格式"
        },
        {
          "name": "user",
          "required": false,
          "type": "string",
          "description": "用户标识"
        },
        {
          "name": "metadata",
          "required": false,
          "type": "object",
          "description": "扩展参数 (如 negative_prompt, style, quality_level 等)"
        }
      ],
      "supported_models": [
        "kling-v1"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "kling-v1",
            "prompt": "宇航员站起身走了",
            "duration": 5,
            "width": 1280,
            "height": 720,
            "fps": 30
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /kling/v1/videos/text2video/{task_id}",
      "method": "GET",
      "path": "/kling/v1/videos/text2video/{task_id}",
      "summary": "获取 Kling 文生视频任务状态",
      "description": "查询 Kling 文生视频任务的状态和结果。",
      "tags": [
        "视频生成/Kling格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "任务 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__path": {
            "task_id": "sample_task_id"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/audio/speech",
      "method": "POST",
      "path": "/v1/audio/speech",
      "summary": "文本转语音",
      "description": "将文本转换为音频",
      "tags": [
        "OpenAI音频(Audio)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": true,
          "type": "string",
          "description": "要转换的文本"
        },
        {
          "name": "voice",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "speed",
          "required": false,
          "type": "number",
          "description": ""
        }
      ],
      "supported_models": [
        "tts-1"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "tts-1",
            "input": "",
            "voice": "alloy",
            "response_format": "mp3",
            "speed": 1
          }
        },
        {
          "__body": {
            "model": "tts-1",
            "input": "",
            "voice": "echo",
            "response_format": "mp3",
            "speed": 1
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/audio/transcriptions",
      "method": "POST",
      "path": "/v1/audio/transcriptions",
      "summary": "音频转录",
      "description": "将音频转换为文本",
      "tags": [
        "OpenAI音频(Audio)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "file",
          "required": true,
          "type": "string",
          "description": "音频文件"
        },
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "language",
          "required": false,
          "type": "string",
          "description": "ISO-639-1 语言代码"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "timestamp_granularities",
          "required": false,
          "type": "array",
          "description": ""
        }
      ],
      "supported_models": [
        "whisper-1"
      ],
      "request_content_types": [
        "multipart/form-data"
      ],
      "default_content_type": "multipart/form-data",
      "default_cases": [
        {
          "__body": {
            "file": "",
            "model": "whisper-1",
            "language": "",
            "prompt": "",
            "response_format": "json",
            "temperature": 0,
            "timestamp_granularities": ""
          }
        },
        {
          "__body": {
            "file": "",
            "model": "whisper-1",
            "language": "",
            "prompt": "",
            "response_format": "text",
            "temperature": 0,
            "timestamp_granularities": ""
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/audio/translations",
      "method": "POST",
      "path": "/v1/audio/translations",
      "summary": "音频翻译",
      "description": "将音频翻译为英文文本",
      "tags": [
        "OpenAI音频(Audio)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "file",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "multipart/form-data"
      ],
      "default_content_type": "multipart/form-data",
      "default_cases": [
        {
          "__body": {
            "file": "",
            "model": "",
            "prompt": "",
            "response_format": "",
            "temperature": 0
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/chat/completions",
      "method": "POST",
      "path": "/v1/chat/completions",
      "summary": "创建聊天对话",
      "description": "根据对话历史创建模型响应。支持流式和非流式响应。\n\n兼容 OpenAI Chat Completions API。",
      "tags": [
        "OpenAI格式(Chat)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": "模型 ID"
        },
        {
          "name": "messages",
          "required": true,
          "type": "array",
          "description": "对话消息列表"
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": "采样温度"
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number",
          "description": "核采样参数"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer",
          "description": "生成数量"
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean",
          "description": "是否流式响应"
        },
        {
          "name": "stream_options",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "stop",
          "required": false,
          "type": "",
          "description": "停止序列"
        },
        {
          "name": "max_tokens",
          "required": false,
          "type": "integer",
          "description": "最大生成 Token 数"
        },
        {
          "name": "max_completion_tokens",
          "required": false,
          "type": "integer",
          "description": "最大补全 Token 数"
        },
        {
          "name": "presence_penalty",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "frequency_penalty",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "logit_bias",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "user",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "tools",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "tool_choice",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "response_format",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer",
          "description": ""
        },
        {
          "name": "modalities",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "audio",
          "required": false,
          "type": "object",
          "description": ""
        }
      ],
      "supported_models": [
        "gpt-4"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "gpt-4",
            "messages": [
              {
                "role": "system",
                "content": "",
                "name": "",
                "tool_calls": [
                  {
                    "id": "",
                    "type": "function",
                    "function": {
                      "name": "",
                      "arguments": ""
                    }
                  }
                ],
                "tool_call_id": "",
                "reasoning_content": ""
              }
            ],
            "temperature": 1,
            "top_p": 1,
            "n": 1,
            "stream": false,
            "stream_options": {
              "include_usage": true
            },
            "stop": "",
            "max_tokens": 1,
            "max_completion_tokens": 1,
            "presence_penalty": 0,
            "frequency_penalty": 0,
            "logit_bias": {},
            "user": "",
            "tools": [
              {
                "type": "function",
                "function": {
                  "name": "",
                  "description": "",
                  "parameters": {}
                }
              }
            ],
            "tool_choice": "none",
            "response_format": {
              "type": "text",
              "json_schema": {}
            },
            "seed": 1,
            "modalities": [
              "text"
            ],
            "audio": {
              "voice": "",
              "format": ""
            }
          }
        },
        {
          "__body": {
            "model": "gpt-4",
            "messages": [
              {
                "role": "system",
                "content": "",
                "name": "",
                "tool_calls": [
                  {
                    "id": "",
                    "type": "function",
                    "function": {
                      "name": "",
                      "arguments": ""
                    }
                  }
                ],
                "tool_call_id": "",
                "reasoning_content": ""
              }
            ],
            "temperature": 1,
            "top_p": 1,
            "n": 1,
            "stream": false,
            "stream_options": {
              "include_usage": true
            },
            "stop": "",
            "max_tokens": 1,
            "max_completion_tokens": 1,
            "presence_penalty": 0,
            "frequency_penalty": 0,
            "logit_bias": {},
            "user": "",
            "tools": [
              {
                "type": "function",
                "function": {
                  "name": "",
                  "description": "",
                  "parameters": {}
                }
              }
            ],
            "tool_choice": "none",
            "response_format": {
              "type": "text",
              "json_schema": {}
            },
            "seed": 1,
            "modalities": [
              "text"
            ],
            "audio": {
              "voice": "",
              "format": ""
            }
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/completions",
      "method": "POST",
      "path": "/v1/completions",
      "summary": "创建文本补全",
      "description": "基于给定提示创建文本补全",
      "tags": [
        "文本补全(Completions)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "prompt",
          "required": true,
          "type": "",
          "description": ""
        },
        {
          "name": "max_tokens",
          "required": false,
          "type": "integer",
          "description": ""
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "n",
          "required": false,
          "type": "integer",
          "description": ""
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean",
          "description": ""
        },
        {
          "name": "stop",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "suffix",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "echo",
          "required": false,
          "type": "boolean",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "",
            "prompt": "",
            "max_tokens": 1,
            "temperature": 1.0,
            "top_p": 1.0,
            "n": 1,
            "stream": true,
            "stop": "",
            "suffix": "",
            "echo": true
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/embeddings",
      "method": "POST",
      "path": "/v1/embeddings",
      "summary": "创建文本嵌入",
      "description": "将文本转换为向量嵌入",
      "tags": [
        "OpenAI格式(Embeddings)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": true,
          "type": "",
          "description": "要嵌入的文本"
        },
        {
          "name": "encoding_format",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "dimensions",
          "required": false,
          "type": "integer",
          "description": "输出向量维度"
        }
      ],
      "supported_models": [
        "text-embedding-ada-002"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "text-embedding-ada-002",
            "input": "",
            "encoding_format": "float",
            "dimensions": 1
          }
        },
        {
          "__body": {
            "model": "text-embedding-ada-002",
            "input": "",
            "encoding_format": "base64",
            "dimensions": 1
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/engines/{model}/embeddings",
      "method": "POST",
      "path": "/v1/engines/{model}/embeddings",
      "summary": "Gemini 嵌入(Embeddings)",
      "description": "使用指定引擎/模型创建嵌入",
      "tags": [
        "Gemini格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "model",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "模型/引擎 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": true,
          "type": "",
          "description": "要嵌入的文本"
        },
        {
          "name": "encoding_format",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "dimensions",
          "required": false,
          "type": "integer",
          "description": "输出向量维度"
        }
      ],
      "supported_models": [
        "text-embedding-ada-002"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__path": {
            "model": "sample_model"
          },
          "__body": {
            "model": "text-embedding-ada-002",
            "input": "",
            "encoding_format": "float",
            "dimensions": 1
          }
        },
        {
          "__path": {
            "model": "sample_model"
          },
          "__body": {
            "model": "text-embedding-ada-002",
            "input": "",
            "encoding_format": "base64",
            "dimensions": 1
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/images/edits",
      "method": "POST",
      "path": "/v1/images/edits",
      "summary": "编辑图像",
      "description": "百炼qwen-image系列图片生成",
      "tags": [
        "图像"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": true,
          "type": "object",
          "description": ""
        },
        {
          "name": "parameters",
          "required": false,
          "type": "object",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "multipart/form-data",
      "default_cases": [
        {
          "__body": {
            "model": "dall-e-2",
            "prompt": "去掉背景",
            "image": "@file:image",
            "response_format": "url"
          }
        },
        {
          "__body": {
            "model": "dall-e-2",
            "prompt": "去掉背景",
            "image": "@file:image",
            "mask": "@file:mask",
            "response_format": "url"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/images/generations",
      "method": "POST",
      "path": "/v1/images/generations",
      "summary": "生成图像",
      "description": "百炼qwen-image系列图片生成",
      "tags": [
        "图像"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": true,
          "type": "object",
          "description": ""
        },
        {
          "name": "parameters",
          "required": false,
          "type": "object",
          "description": ""
        }
      ],
      "supported_models": [
        "qwen-image-plus"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "qwen-image-plus",
            "input": {
              "messages": [
                {
                  "role": "user",
                  "content": [
                    {
                      "text": "一副典雅庄重的对联悬挂于厅堂之中，房间是个安静古典的中式布置，桌子上放着一些青花瓷，对联上左书“义本生知人机同道善思新”，右书“通云赋智乾坤启数高志远”， 横批“智启通义”，字体飘逸，在中间挂着一幅中国风的画作，内容是岳阳楼。"
                    }
                  ]
                }
              ]
            },
            "parameters": {
              "negative_prompt": "",
              "prompt_extend": true,
              "watermark": false,
              "size": "1328*1328"
            }
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/messages",
      "method": "POST",
      "path": "/v1/messages",
      "summary": "Claude 聊天",
      "description": "Anthropic Claude Messages API 格式的请求。\n需要在请求头中包含 `anthropic-version`。",
      "tags": [
        "Claude格式(Messages)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [
        {
          "name": "anthropic-version",
          "required": true,
          "schema": {
            "type": "string",
            "example": "2023-06-01"
          },
          "description": "Anthropic API 版本"
        },
        {
          "name": "x-api-key",
          "required": false,
          "schema": {
            "type": "string"
          },
          "description": "Anthropic API Key (可选，也可使用 Bearer Token)"
        }
      ],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "messages",
          "required": true,
          "type": "array",
          "description": ""
        },
        {
          "name": "system",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "cache_control",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "inference_geo",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "max_tokens",
          "required": true,
          "type": "integer",
          "description": ""
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "top_k",
          "required": false,
          "type": "integer",
          "description": ""
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean",
          "description": ""
        },
        {
          "name": "stop_sequences",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "tools",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "tool_choice",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "thinking",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "context_management",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "output_config",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "output_format",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "container",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "mcp_servers",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "metadata",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "speed",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "service_tier",
          "required": false,
          "type": "string",
          "description": ""
        }
      ],
      "supported_models": [
        "claude-3-opus-20240229"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__headers": {
            "anthropic-version": "2023-06-01",
            "x-api-key": ""
          },
          "__body": {
            "model": "claude-3-opus-20240229",
            "messages": [
              {
                "role": "user",
                "content": ""
              }
            ],
            "system": "",
            "cache_control": {},
            "inference_geo": "",
            "max_tokens": 1,
            "temperature": 1.0,
            "top_p": 1.0,
            "top_k": 1,
            "stream": true,
            "stop_sequences": [
              ""
            ],
            "tools": [
              {
                "name": "",
                "description": "",
                "input_schema": {}
              }
            ],
            "tool_choice": {
              "type": "auto",
              "name": ""
            },
            "thinking": {
              "type": "enabled",
              "budget_tokens": 1
            },
            "context_management": {},
            "output_config": {},
            "output_format": {},
            "container": "",
            "mcp_servers": [
              {}
            ],
            "metadata": {
              "user_id": ""
            },
            "speed": "standard",
            "service_tier": "auto"
          }
        },
        {
          "__headers": {
            "anthropic-version": "2023-06-01",
            "x-api-key": ""
          },
          "__body": {
            "model": "claude-3-opus-20240229",
            "messages": [
              {
                "role": "user",
                "content": ""
              }
            ],
            "system": "",
            "cache_control": {},
            "inference_geo": "",
            "max_tokens": 1,
            "temperature": 1.0,
            "top_p": 1.0,
            "top_k": 1,
            "stream": true,
            "stop_sequences": [
              ""
            ],
            "tools": [
              {
                "name": "",
                "description": "",
                "input_schema": {}
              }
            ],
            "tool_choice": {
              "type": "auto",
              "name": ""
            },
            "thinking": {
              "type": "enabled",
              "budget_tokens": 1
            },
            "context_management": {},
            "output_config": {},
            "output_format": {},
            "container": "",
            "mcp_servers": [
              {}
            ],
            "metadata": {
              "user_id": ""
            },
            "speed": "fast",
            "service_tier": "auto"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1/models",
      "method": "GET",
      "path": "/v1/models",
      "summary": "获取模型列表",
      "description": "获取当前可用的模型列表。\n\n根据请求头自动识别返回格式：\n- 包含 `x-api-key` 和 `anthropic-version` 头时返回 Anthropic 格式\n- 包含 `x-goog-api-key` 头或 `key` 查询参数时返回 Gemini 格式\n- 其他情况返回 OpenAI 格式",
      "tags": [
        "获取模型列表"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [
        {
          "name": "key",
          "required": false,
          "schema": {
            "type": "string"
          },
          "description": "Google API Key (用于 Gemini 格式)"
        }
      ],
      "header_params": [
        {
          "name": "x-api-key",
          "required": false,
          "schema": {
            "type": "string"
          },
          "description": "Anthropic API Key (用于 Claude 格式)"
        },
        {
          "name": "anthropic-version",
          "required": false,
          "schema": {
            "type": "string",
            "example": "2023-06-01"
          },
          "description": "Anthropic API 版本"
        },
        {
          "name": "x-goog-api-key",
          "required": false,
          "schema": {
            "type": "string"
          },
          "description": "Google API Key (用于 Gemini 格式)"
        }
      ],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__query": {
            "key": ""
          },
          "__headers": {
            "x-api-key": "",
            "anthropic-version": "2023-06-01",
            "x-goog-api-key": ""
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/moderations",
      "method": "POST",
      "path": "/v1/moderations",
      "summary": "内容审核",
      "description": "检查文本内容是否违反使用政策",
      "tags": [
        "Moderations"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "input",
          "required": true,
          "type": "",
          "description": ""
        },
        {
          "name": "model",
          "required": false,
          "type": "string",
          "description": ""
        }
      ],
      "supported_models": [
        "text-moderation-latest"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "input": "",
            "model": "text-moderation-latest"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1/realtime",
      "method": "GET",
      "path": "/v1/realtime",
      "summary": "实时 WebSocket 连接",
      "description": "建立 WebSocket 连接用于实时对话。\n\n**注意**: 这是一个 WebSocket 端点，需要使用 WebSocket 协议连接。\n\n连接 URL 示例: `wss://api.example.com/v1/realtime?model=gpt-4o-realtime`",
      "tags": [
        "Realtime"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [
        {
          "name": "model",
          "required": false,
          "schema": {
            "type": "string",
            "example": "gpt-4o-realtime-preview"
          },
          "description": "要使用的模型"
        }
      ],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__query": {
            "model": "gpt-4o-realtime-preview"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/rerank",
      "method": "POST",
      "path": "/v1/rerank",
      "summary": "文档重排序",
      "description": "根据查询对文档列表进行相关性重排序",
      "tags": [
        "重排序(Rerank)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "query",
          "required": true,
          "type": "string",
          "description": "查询文本"
        },
        {
          "name": "documents",
          "required": true,
          "type": "array",
          "description": "要重排序的文档列表"
        },
        {
          "name": "top_n",
          "required": false,
          "type": "integer",
          "description": "返回前 N 个结果"
        },
        {
          "name": "return_documents",
          "required": false,
          "type": "boolean",
          "description": ""
        }
      ],
      "supported_models": [
        "rerank-english-v2.0"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "rerank-english-v2.0",
            "query": "",
            "documents": [
              ""
            ],
            "top_n": 1,
            "return_documents": false
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/responses",
      "method": "POST",
      "path": "/v1/responses",
      "summary": "创建响应 (OpenAI Responses API)",
      "description": "OpenAI Responses API，用于创建模型响应。\n支持多轮对话、工具调用、推理等功能。",
      "tags": [
        "OpenAI格式(Responses)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": false,
          "type": "",
          "description": "输入内容，可以是字符串或消息数组"
        },
        {
          "name": "instructions",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "max_output_tokens",
          "required": false,
          "type": "integer",
          "description": ""
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number",
          "description": ""
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean",
          "description": ""
        },
        {
          "name": "tools",
          "required": false,
          "type": "array",
          "description": ""
        },
        {
          "name": "tool_choice",
          "required": false,
          "type": "",
          "description": ""
        },
        {
          "name": "reasoning",
          "required": false,
          "type": "object",
          "description": ""
        },
        {
          "name": "previous_response_id",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "truncation",
          "required": false,
          "type": "string",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "",
            "input": "",
            "instructions": "",
            "max_output_tokens": 1,
            "temperature": 1.0,
            "top_p": 1.0,
            "stream": true,
            "tools": [
              {}
            ],
            "tool_choice": "",
            "reasoning": {
              "effort": "low",
              "summary": ""
            },
            "previous_response_id": "",
            "truncation": "auto"
          }
        },
        {
          "__body": {
            "model": "",
            "input": "",
            "instructions": "",
            "max_output_tokens": 1,
            "temperature": 1.0,
            "top_p": 1.0,
            "stream": true,
            "tools": [
              {}
            ],
            "tool_choice": "",
            "reasoning": {
              "effort": "low",
              "summary": ""
            },
            "previous_response_id": "",
            "truncation": "disabled"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/responses/compact",
      "method": "POST",
      "path": "/v1/responses/compact",
      "summary": "压缩对话 (OpenAI Responses API)",
      "description": "OpenAI Responses API，用于对长对话进行 compaction。",
      "tags": [
        "OpenAI格式(Responses)"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": true,
          "type": "string",
          "description": ""
        },
        {
          "name": "input",
          "required": false,
          "type": "",
          "description": "输入内容，可以是字符串或消息数组"
        },
        {
          "name": "instructions",
          "required": false,
          "type": "string",
          "description": ""
        },
        {
          "name": "previous_response_id",
          "required": false,
          "type": "string",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "",
            "input": "",
            "instructions": "",
            "previous_response_id": ""
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/video/generations",
      "method": "POST",
      "path": "/v1/video/generations",
      "summary": "创建视频生成任务",
      "description": "提交视频生成任务，支持文生视频和图生视频。\n\n返回任务 ID，可通过 GET 接口查询任务状态。",
      "tags": [
        "视频生成"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": false,
          "type": "string",
          "description": "模型/风格 ID"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": "文本描述提示词"
        },
        {
          "name": "image",
          "required": false,
          "type": "string",
          "description": "图片输入 (URL 或 Base64)"
        },
        {
          "name": "duration",
          "required": false,
          "type": "number",
          "description": "视频时长（秒）"
        },
        {
          "name": "width",
          "required": false,
          "type": "integer",
          "description": "视频宽度"
        },
        {
          "name": "height",
          "required": false,
          "type": "integer",
          "description": "视频高度"
        },
        {
          "name": "fps",
          "required": false,
          "type": "integer",
          "description": "视频帧率"
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer",
          "description": "随机种子"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer",
          "description": "生成视频数量"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string",
          "description": "响应格式"
        },
        {
          "name": "user",
          "required": false,
          "type": "string",
          "description": "用户标识"
        },
        {
          "name": "metadata",
          "required": false,
          "type": "object",
          "description": "扩展参数 (如 negative_prompt, style, quality_level 等)"
        }
      ],
      "supported_models": [
        "kling-v1"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "kling-v1",
            "prompt": "宇航员在月球上漫步",
            "duration": 5,
            "width": 1280,
            "height": 720
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1/video/generations/{task_id}",
      "method": "GET",
      "path": "/v1/video/generations/{task_id}",
      "summary": "获取视频生成任务状态",
      "description": "查询视频生成任务的状态和结果。\n\n任务状态：\n- `queued`: 排队中\n- `in_progress`: 生成中\n- `completed`: 已完成\n- `failed`: 失败",
      "tags": [
        "视频生成"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "任务 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__path": {
            "task_id": "sample_task_id"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1/videos",
      "method": "POST",
      "path": "/v1/videos",
      "summary": "创建视频",
      "description": "OpenAI 兼容的视频生成接口。\n\n参考文档: https://platform.openai.com/docs/api-reference/videos/create",
      "tags": [
        "视频生成/Sora兼容格式"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "model",
          "required": false,
          "type": "string",
          "description": "模型名称"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string",
          "description": "提示词"
        },
        {
          "name": "seconds",
          "required": false,
          "type": "string",
          "description": "生成秒数"
        },
        {
          "name": "input_reference",
          "required": false,
          "type": "string",
          "description": "参考图片文件"
        }
      ],
      "supported_models": [
        "sora-2"
      ],
      "request_content_types": [
        "multipart/form-data"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "sora-2",
            "prompt": "cute cat dance",
            "seconds": "8",
            "input_reference": ""
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1/videos/{task_id}",
      "method": "GET",
      "path": "/v1/videos/{task_id}",
      "summary": "获取视频任务状态",
      "description": "OpenAI 兼容的视频任务状态查询接口。\n\n返回视频任务的详细状态信息。",
      "tags": [
        "视频生成/Sora兼容格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "视频任务 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__path": {
            "task_id": "sample_task_id"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1/videos/{task_id}/content",
      "method": "GET",
      "path": "/v1/videos/{task_id}/content",
      "summary": "获取视频内容",
      "description": "获取已完成视频任务的视频文件内容。\n\n此接口会代理返回视频文件流。",
      "tags": [
        "视频生成/Sora兼容格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "视频任务 ID"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {
          "__path": {
            "task_id": "sample_task_id"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "GET /v1beta/models",
      "method": "GET",
      "path": "/v1beta/models",
      "summary": "Gemini 格式获取",
      "description": "以 Gemini API 格式返回可用模型列表",
      "tags": [
        "获取模型列表"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [],
      "header_params": [],
      "body_params": [],
      "supported_models": [],
      "request_content_types": [],
      "default_content_type": "",
      "default_cases": [
        {}
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    },
    {
      "id": "POST /v1beta/models/{model}:generateContent",
      "method": "POST",
      "path": "/v1beta/models/{model}:generateContent",
      "summary": "Gemini 内容生成",
      "description": "Gemini 图片生成",
      "tags": [
        "Gemini格式"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "model",
          "required": true,
          "schema": {
            "type": "string"
          },
          "description": "模型名称"
        }
      ],
      "query_params": [],
      "header_params": [],
      "body_params": [
        {
          "name": "contents",
          "required": true,
          "type": "array",
          "description": ""
        },
        {
          "name": "generationConfig",
          "required": true,
          "type": "object",
          "description": ""
        }
      ],
      "supported_models": [],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__path": {
            "model": "sample_model"
          },
          "__body": {
            "contents": [
              {
                "role": "user",
                "parts": [
                  {
                    "text": "draw a cat"
                  }
                ]
              }
            ],
            "generationConfig": {
              "responseModalities": [
                "TEXT",
                "IMAGE"
              ],
              "imageConfig": {
                "aspectRatio": "16:9",
                "imageSize": "4K"
              }
            }
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "",
      "interface_extension": {}
    }
  ],
  "DEFAULT_BASE_URL": "https://api.newapi.si",
  "DEFAULT_LITELLM_BASE_URL": "",
  "DEFAULT_LITELLM_API_KEY": ""
};
