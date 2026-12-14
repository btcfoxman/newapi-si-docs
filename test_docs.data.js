window.TEST_DOCS_DATA = {
  "OPS": [
    {
      "id": "POST /v1/chat/completions",
      "method": "POST",
      "path": "/v1/chat/completions",
      "summary": "Send a message",
      "tags": [
        "Chat"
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
          "enum": [
            "gpt-6-sol",
            "claude-fable-5",
            "claude-fable-5-1",
            "claude-fable-5-2",
            "claude-haiku-4-5",
            "claude-haiku-4-5-20251001",
            "claude-haiku-5-5",
            "claude-opus-4-5-20251101",
            "claude-opus-4-6",
            "claude-opus-4-7",
            "claude-opus-4-8",
            "claude-opus-5",
            "claude-opus-5-5",
            "claude-sonnet-4-5",
            "claude-sonnet-4-5-20250929",
            "claude-sonnet-4-6",
            "claude-sonnet-5",
            "claude-sonnet-5-5",
            "gpt-5.6-sol",
            "gpt-5.6-terra",
            "gpt-6-astra",
            "gpt-6.1-sol",
            "gpt-6.2-astra",
            "gpt-6.2-sol",
            "gpt-6.3-astra"
          ]
        },
        {
          "name": "messages",
          "required": true,
          "type": "array"
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number"
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer"
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "stream_options",
          "required": false,
          "type": "object"
        },
        {
          "name": "stop",
          "required": false,
          "type": ""
        },
        {
          "name": "max_tokens",
          "required": false,
          "type": "integer"
        },
        {
          "name": "max_completion_tokens",
          "required": false,
          "type": "integer"
        },
        {
          "name": "presence_penalty",
          "required": false,
          "type": "number"
        },
        {
          "name": "frequency_penalty",
          "required": false,
          "type": "number"
        },
        {
          "name": "logit_bias",
          "required": false,
          "type": "object"
        },
        {
          "name": "user",
          "required": false,
          "type": "string"
        },
        {
          "name": "tools",
          "required": false,
          "type": "array"
        },
        {
          "name": "tool_choice",
          "required": false,
          "type": ""
        },
        {
          "name": "response_format",
          "required": false,
          "type": ""
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer"
        },
        {
          "name": "modalities",
          "required": false,
          "type": "array"
        },
        {
          "name": "audio",
          "required": false,
          "type": "object"
        }
      ],
      "supported_models": [
        "gpt-6-sol",
        "claude-fable-5",
        "claude-fable-5-1",
        "claude-fable-5-2",
        "claude-haiku-4-5",
        "claude-haiku-4-5-20251001",
        "claude-haiku-5-5",
        "claude-opus-4-5-20251101",
        "claude-opus-4-6",
        "claude-opus-4-7",
        "claude-opus-4-8",
        "claude-opus-5",
        "claude-opus-5-5",
        "claude-sonnet-4-5",
        "claude-sonnet-4-5-20250929",
        "claude-sonnet-4-6",
        "claude-sonnet-5",
        "claude-sonnet-5-5",
        "gpt-5.6-sol",
        "gpt-5.6-terra",
        "gpt-6-astra",
        "gpt-6.1-sol",
        "gpt-6.2-astra",
        "gpt-6.2-sol",
        "gpt-6.3-astra"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "gpt-6-sol",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-fable-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-fable-5-1",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-fable-5-2",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-haiku-4-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-haiku-4-5-20251001",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-haiku-5-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-4-5-20251101",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-4-6",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-4-7",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-4-8",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-opus-5-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-sonnet-4-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-sonnet-4-5-20250929",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-sonnet-4-6",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-sonnet-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "claude-sonnet-5-5",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-5.6-sol",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-5.6-terra",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-6-astra",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-6.1-sol",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-6.2-astra",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-6.2-sol",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        },
        {
          "__body": {
            "model": "gpt-6.3-astra",
            "messages": [
              {
                "role": "user",
                "content": "Explain how a rainbow forms in one sentence."
              }
            ]
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "POST /v1/images/edits",
      "method": "POST",
      "path": "/v1/images/edits",
      "summary": "Edit an image",
      "tags": [
        "Images"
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
          "enum": [
            "gpt-image-2",
            "gpt-image-2-2k",
            "gpt-image-2-4k",
            "gpt-image-2.5-flare",
            "gpt-image-2.5-flare-2k",
            "gpt-image-2.5-sunburst",
            "gpt-image-2.5-sunburst-2k",
            "muse-image",
            "nano-banana-2-lite",
            "nano-banana-2.1",
            "nano-banana-3"
          ]
        },
        {
          "name": "image",
          "required": false,
          "type": "string|binary"
        },
        {
          "name": "mask",
          "required": false,
          "type": "string"
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer"
        },
        {
          "name": "size",
          "required": false,
          "type": "string"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string"
        },
        {
          "name": "user",
          "required": false,
          "type": "string"
        },
        {
          "name": "quality",
          "required": false,
          "type": "string"
        },
        {
          "name": "image_urls",
          "required": false,
          "type": "array[string]"
        },
        {
          "name": "human_image",
          "required": false,
          "type": "string|binary"
        },
        {
          "name": "cloth_image",
          "required": false,
          "type": "string|binary"
        }
      ],
      "supported_models": [
        "gpt-image-2",
        "gpt-image-2-2k",
        "gpt-image-2-4k",
        "gpt-image-2.5-flare",
        "gpt-image-2.5-flare-2k",
        "gpt-image-2.5-sunburst",
        "gpt-image-2.5-sunburst-2k",
        "muse-image",
        "nano-banana-2-lite",
        "nano-banana-2.1",
        "nano-banana-3"
      ],
      "request_content_types": [
        "multipart/form-data",
        "application/json"
      ],
      "default_content_type": "multipart/form-data",
      "default_cases": [
        {
          "__body": {
            "model": "gpt-image-2",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-2k",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-4k",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare-2k",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst-2k",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "muse-image",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "nano-banana-2-lite",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "nano-banana-2.1",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        },
        {
          "__body": {
            "model": "nano-banana-3",
            "prompt": "Give the sky the warm colors of sunset.",
            "image": "https://docs.iapi.si/public/assets/logo.webp"
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "POST /v1/images/generations",
      "method": "POST",
      "path": "/v1/images/generations",
      "summary": "Generate an image",
      "tags": [
        "Images"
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
          "enum": [
            "gpt-image-2",
            "gpt-image-2-2k",
            "gpt-image-2-4k",
            "gpt-image-2.5-flare",
            "gpt-image-2.5-flare-2k",
            "gpt-image-2.5-sunburst",
            "gpt-image-2.5-sunburst-2k",
            "muse-image",
            "nano-banana-2-lite",
            "nano-banana-2.1",
            "nano-banana-3",
            "seedream-5.0-pro"
          ]
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer"
        },
        {
          "name": "size",
          "required": false,
          "type": "string"
        },
        {
          "name": "quality",
          "required": false,
          "type": "string"
        },
        {
          "name": "style",
          "required": false,
          "type": "string"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string"
        },
        {
          "name": "user",
          "required": false,
          "type": "string"
        },
        {
          "name": "image",
          "required": false,
          "type": "string|binary"
        },
        {
          "name": "image_urls",
          "required": false,
          "type": "array[string]"
        },
        {
          "name": "human_image",
          "required": false,
          "type": "string|binary"
        },
        {
          "name": "cloth_image",
          "required": false,
          "type": "string|binary"
        }
      ],
      "supported_models": [
        "gpt-image-2",
        "gpt-image-2-2k",
        "gpt-image-2-4k",
        "gpt-image-2.5-flare",
        "gpt-image-2.5-flare-2k",
        "gpt-image-2.5-sunburst",
        "gpt-image-2.5-sunburst-2k",
        "muse-image",
        "nano-banana-2-lite",
        "nano-banana-2.1",
        "nano-banana-3",
        "seedream-5.0-pro"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "gpt-image-2",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-2k",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-4k",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare-2k",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst-2k",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "muse-image",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "nano-banana-2-lite",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "nano-banana-2.1",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "nano-banana-3",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        },
        {
          "__body": {
            "model": "seedream-5.0-pro",
            "prompt": "A red boat glides across a misty lake at sunrise."
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "GET /v1/models",
      "method": "GET",
      "path": "/v1/models",
      "summary": "List models",
      "tags": [
        "Available models"
      ],
      "needs_auth": true,
      "path_params": [],
      "query_params": [
        {
          "name": "key",
          "required": false,
          "schema": {
            "type": "string"
          }
        }
      ],
      "header_params": [
        {
          "name": "x-api-key",
          "required": false,
          "schema": {
            "type": "string"
          }
        },
        {
          "name": "anthropic-version",
          "required": false,
          "schema": {
            "type": "string"
          }
        },
        {
          "name": "x-goog-api-key",
          "required": false,
          "schema": {
            "type": "string"
          }
        }
      ],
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
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "POST /v1/responses",
      "method": "POST",
      "path": "/v1/responses",
      "summary": "Generate images with Responses",
      "tags": [
        "Images"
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
          "enum": [
            "gpt-image-2",
            "gpt-image-2-2k",
            "gpt-image-2-4k",
            "gpt-image-2.5-flare",
            "gpt-image-2.5-flare-2k",
            "gpt-image-2.5-sunburst",
            "gpt-image-2.5-sunburst-2k",
            "muse-image",
            "nano-banana-2-lite",
            "nano-banana-2.1",
            "nano-banana-3"
          ]
        },
        {
          "name": "input",
          "required": true,
          "type": "string|array"
        },
        {
          "name": "instructions",
          "required": false,
          "type": "string"
        },
        {
          "name": "max_output_tokens",
          "required": false,
          "type": "integer"
        },
        {
          "name": "temperature",
          "required": false,
          "type": "number"
        },
        {
          "name": "top_p",
          "required": false,
          "type": "number"
        },
        {
          "name": "stream",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "tools",
          "required": false,
          "type": "array[object]"
        },
        {
          "name": "tool_choice",
          "required": false,
          "type": ""
        },
        {
          "name": "reasoning",
          "required": false,
          "type": "object"
        },
        {
          "name": "previous_response_id",
          "required": false,
          "type": "string"
        },
        {
          "name": "truncation",
          "required": false,
          "type": "string"
        },
        {
          "name": "background",
          "required": false,
          "type": "boolean"
        }
      ],
      "supported_models": [
        "gpt-image-2",
        "gpt-image-2-2k",
        "gpt-image-2-4k",
        "gpt-image-2.5-flare",
        "gpt-image-2.5-flare-2k",
        "gpt-image-2.5-sunburst",
        "gpt-image-2.5-sunburst-2k",
        "muse-image",
        "nano-banana-2-lite",
        "nano-banana-2.1",
        "nano-banana-3"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "gpt-image-2",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-2k",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2-4k",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-flare-2k",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "gpt-image-2.5-sunburst-2k",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "muse-image",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "nano-banana-2-lite",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "nano-banana-2.1",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        },
        {
          "__body": {
            "model": "nano-banana-3",
            "input": "A red boat glides across a misty lake at sunrise.",
            "tools": [
              {
                "type": "image_generation"
              }
            ],
            "stream": false
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "POST /v1/videos",
      "method": "POST",
      "path": "/v1/videos",
      "summary": "Generate a video",
      "tags": [
        "Video"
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
          "enum": [
            "sd-2-5",
            "hailuo-2.3",
            "happyhorse-1.0",
            "happyhorse-1.1",
            "happyhorse-1.1-1080p",
            "happywan",
            "happywan-1080p",
            "happywan-480p",
            "kling-4.0",
            "kling-4.0-1080p",
            "magi-2-1080p",
            "minimax-h3",
            "minimax-h3-768p",
            "muse-video",
            "omni-flash-1.2",
            "sd-2-0",
            "sd-2-0-1080p",
            "sd-2-0-480p",
            "sd-2-0-4k",
            "sd-2-0-fast",
            "sd-2-0-fast-480p",
            "sd-2-0-mini",
            "sd-2-0-mini-480p",
            "sd-2-5-1080p",
            "sd-2-5-480p",
            "sd-2-5-4k",
            "sd-2-5-flash",
            "sd-2-5-flash-480p",
            "vidu-q4",
            "vidu-q4-540p",
            "wan-3.0",
            "wan-3.0-1080p",
            "wan-3.0-480p",
            "wan-3.0-prime",
            "wan-3.0-prime-1080p"
          ]
        },
        {
          "name": "prompt",
          "required": false,
          "type": "string"
        },
        {
          "name": "image",
          "required": false,
          "type": "string"
        },
        {
          "name": "duration",
          "required": false,
          "type": "integer"
        },
        {
          "name": "width",
          "required": false,
          "type": "integer"
        },
        {
          "name": "height",
          "required": false,
          "type": "integer"
        },
        {
          "name": "fps",
          "required": false,
          "type": "integer"
        },
        {
          "name": "seed",
          "required": false,
          "type": "integer"
        },
        {
          "name": "n",
          "required": false,
          "type": "integer"
        },
        {
          "name": "response_format",
          "required": false,
          "type": "string"
        },
        {
          "name": "user",
          "required": false,
          "type": "string"
        },
        {
          "name": "metadata",
          "required": false,
          "type": "object"
        },
        {
          "name": "tool",
          "required": false,
          "type": "string"
        },
        {
          "name": "mode",
          "required": false,
          "type": "string"
        },
        {
          "name": "images",
          "required": false,
          "type": "array[string]"
        },
        {
          "name": "content",
          "required": false,
          "type": "array"
        },
        {
          "name": "contents",
          "required": false,
          "type": "array[object]"
        },
        {
          "name": "settings",
          "required": false,
          "type": "object"
        },
        {
          "name": "options",
          "required": false,
          "type": "object"
        },
        {
          "name": "size",
          "required": false,
          "type": "string"
        },
        {
          "name": "seconds",
          "required": false,
          "type": "string"
        },
        {
          "name": "input_reference",
          "required": false,
          "type": "string|object|binary"
        },
        {
          "name": "parameters",
          "required": false,
          "type": "object"
        },
        {
          "name": "audio_urls",
          "required": false,
          "type": "array"
        },
        {
          "name": "resolution",
          "required": false,
          "type": "string"
        }
      ],
      "supported_models": [
        "sd-2-5",
        "hailuo-2.3",
        "happyhorse-1.0",
        "happyhorse-1.1",
        "happyhorse-1.1-1080p",
        "happywan",
        "happywan-1080p",
        "happywan-480p",
        "kling-4.0",
        "kling-4.0-1080p",
        "magi-2-1080p",
        "minimax-h3",
        "minimax-h3-768p",
        "muse-video",
        "omni-flash-1.2",
        "sd-2-0",
        "sd-2-0-1080p",
        "sd-2-0-480p",
        "sd-2-0-4k",
        "sd-2-0-fast",
        "sd-2-0-fast-480p",
        "sd-2-0-mini",
        "sd-2-0-mini-480p",
        "sd-2-5-1080p",
        "sd-2-5-480p",
        "sd-2-5-4k",
        "sd-2-5-flash",
        "sd-2-5-flash-480p",
        "vidu-q4",
        "vidu-q4-540p",
        "wan-3.0",
        "wan-3.0-1080p",
        "wan-3.0-480p",
        "wan-3.0-prime",
        "wan-3.0-prime-1080p"
      ],
      "request_content_types": [
        "application/json"
      ],
      "default_content_type": "application/json",
      "default_cases": [
        {
          "__body": {
            "model": "sd-2-5",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "hailuo-2.3",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 6,
            "image_urls": [
              "https://docs.iapi.si/public/assets/logo.webp"
            ]
          }
        },
        {
          "__body": {
            "model": "happyhorse-1.0",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "happyhorse-1.1",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "happyhorse-1.1-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "happywan",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "happywan-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "happywan-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "kling-4.0",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "kling-4.0-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "magi-2-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "minimax-h3",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "minimax-h3-768p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "muse-video",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "omni-flash-1.2",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-4k",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-fast",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-fast-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-mini",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-0-mini-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-5-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-5-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-5-4k",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-5-flash",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "sd-2-5-flash-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "vidu-q4",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5,
            "image_urls": [
              "https://docs.iapi.si/public/assets/logo.webp"
            ]
          }
        },
        {
          "__body": {
            "model": "vidu-q4-540p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5,
            "image_urls": [
              "https://docs.iapi.si/public/assets/logo.webp"
            ]
          }
        },
        {
          "__body": {
            "model": "wan-3.0",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "wan-3.0-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "wan-3.0-480p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "wan-3.0-prime",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        },
        {
          "__body": {
            "model": "wan-3.0-prime-1080p",
            "prompt": "A red boat glides across a misty lake at sunrise.",
            "duration": 5
          }
        }
      ],
      "drift_status": "ok",
      "drift_count": 0,
      "drift_types": [],
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "GET /v1/videos/{task_id}",
      "method": "GET",
      "path": "/v1/videos/{task_id}",
      "summary": "Check video status",
      "tags": [
        "Video"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          }
        }
      ],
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
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {},
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization."
    },
    {
      "id": "GET /v1/videos/{task_id}/content",
      "method": "GET",
      "path": "/v1/videos/{task_id}/content",
      "summary": "Download a video",
      "description": "Use `GET /v1/models` to check access for your key. Copy the full model ID, including its capitalization.",
      "tags": [
        "Video"
      ],
      "needs_auth": true,
      "path_params": [
        {
          "name": "task_id",
          "required": true,
          "schema": {
            "type": "string"
          }
        }
      ],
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
      "doc_source": "relay-openapi+contract-transform",
      "interface_extension": {}
    }
  ],
  "DEFAULT_BASE_URL": "https://api.iapi.si",
  "DEFAULT_LITELLM_BASE_URL": "",
  "DEFAULT_LITELLM_API_KEY": ""
};
