export type ModelKind = "web" | "api" | "local" | "image" | "hosted";

export interface HostSpec {
  h: string;
  i: string;
  o: string;
  a: string;
  c: string;
  id: string;
  src: string;
}

export interface ModelItem {
  id: string;
  n: string;
  k: ModelKind;
  tag: string;
  sub: string;
  d: string;
  w: string;
  u: string;
  ul: string;
  f: [string, string][];
  free?: number;
  new?: number;
  old?: number;
  adult?: number;
  vr?: number;
  pin?: number;
  prov?: string;
  repo?: string;
  steps?: [string, string[]];
  code?: [string, string, string];
  note?: string;
  links?: [string, string][];
  hosts?: HostSpec[];
  cheapest?: string;
}

export type KindTuple = [ModelKind, string, string];

export interface FlData {
  title: string;
  kinds: KindTuple[];
  items: ModelItem[];
}

export const HANDLE = "reijjb";
export const FOLLOW_URL = "https://x.com/intent/follow?screen_name=" + HANDLE;
export const PROFILE_URL = "https://x.com/" + HANDLE;
export const AVATAR_URL = "/images/reijjb-avatar.jpg";

export const GPU_TIERS: [number, string][] = [
  [0, "Any"],
  [4, "4 GB"],
  [8, "8 GB"],
  [12, "12 GB"],
  [16, "16 GB"],
  [24, "24 GB"],
  [48, "48 GB+"],
  [999, "Server"],
];

export const GLOSSARY_WORDS: { term: string; desc: string }[] = [
  {
    term: "Uncensored",
    desc: "A model tuned so it does not refuse or lecture. How far it goes depends on the model and your system prompt.",
  },
  {
    term: "Abliterated",
    desc: "Refusal behaviour removed straight from the weights, with no retraining. Usually keeps most of the original smarts.",
  },
  {
    term: "Heretic",
    desc: "A newer automatic way to strip refusals from a model. Names with heretic were made with that tool.",
  },
  {
    term: "VRAM",
    desc: "Your graphics card memory. Bigger models need more. A 4 bit GGUF quant lets a model fit in less.",
  },
  {
    term: "GGUF",
    desc: "The file format LM Studio, Ollama and llama.cpp load. Look for a GGUF repo when the official one only has safetensors.",
  },
  {
    term: "Checkpoint",
    desc: "A full image model file. Drop it into ComfyUI or Forge and pick it in the loader.",
  },
];

export const FL_DATA: FlData = {
  "title": "Free Uncensored Models · free AI chats, APIs, local & image models | filterless",
  "kinds": [
    [
      "web",
      "Free chat",
      "Open a tab and type"
    ],
    [
      "api",
      "Free API",
      "Free tiers and no-key options"
    ],
    [
      "local",
      "Free download",
      "Newest models for your GPU"
    ],
    [
      "image",
      "Free image models",
      "Uncensored checkpoints to download"
    ],
    [
      "hosted",
      "Paid API",
      "No GPU, pay per token"
    ]
  ],
  "items": [
    {
      "id": "gemini-desktop",
      "n": "Gemini Desktop",
      "k": "web",
      "tag": "Mac & Windows app",
      "sub": "desktop app, free download",
      "free": 1,
      "new": 1,
      "d": "Google's Gemini app for Mac and Windows. Summon it with a shortcut over any app, and on Mac, computer use now works on the free plan.",
      "w": "Gemini for desktop is Google's Gemini app for Windows and macOS. Press Alt + Space on Windows or Option + Space on Mac to open it over whatever you are working on. On Mac, computer use lets Gemini handle multi-step tasks across local files, desktop apps and the web in a background window, so your screen and cursor stay free. It launched in November for AI Plus, Pro and Ultra subscribers, and on 15 December 2026 Google made it free. Free computer use is in English for personal Google accounts, users 18 and over, in the US, India, Japan and Korea. The Mac app can also connect to Apple Mail, Notes, Reminders, Calendar and Messages, and can turn folders and notes into docs, decks, spreadsheets, PDFs and web apps. On Windows, Alt + G opens a mini chat over any app, and you can share a window or connect local folders. Windows needs Windows 10 or later, x64 or ARM64. Mac needs an Apple Silicon Mac on macOS Sequoia 15.0 or later. Sign in with your Google account and chat history and memory sync across desktop, web and mobile. Google notes that some features need a Google AI subscription.",
      "u": "https://gemini.google/desktop/",
      "ul": "Get Gemini Desktop",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Mac",
          "Apple Silicon, macOS 15+"
        ],
        [
          "Windows",
          "Windows 10 or later"
        ],
        [
          "Shortcut",
          "Alt or Option + Space"
        ]
      ],
      "steps": [
        "Download and set up",
        [
          "Open gemini.google/desktop and click Download for macOS or Download for Windows.",
          "Install the app, then sign in with your Google account.",
          "Press Option + Space on Mac or Alt + Space on Windows to open Gemini over your work.",
          "On Mac, ask Gemini to handle a multi-step task with computer use. It runs in a background window while you keep working.",
          "On Windows, press Alt + G to open the mini chat over any app."
        ]
      ],
      "links": [
        [
          "Download for macOS",
          "https://gemini.google/download/mac/"
        ],
        [
          "Download for Windows",
          "https://gemini.google/download/windows/"
        ]
      ]
    },
    {
      "id": "unrestrictable-chat",
      "n": "Unrestrictable chat",
      "k": "web",
      "tag": "no sign-up",
      "sub": "5 free turns a day",
      "free": 1,
      "new": 1,
      "d": "Browser chat on uncensored and abliterated models, no account. 205 of its chat models answer 5 free turns a day without sign-up.",
      "w": "Unrestrictable is a browser chat built on abliterated and uncensored open weight models. Its chat page says 338 of the site's 349 models are in the chat, and 205 of them answer 5 turns a day free with no sign-up, with a human check instead of a login. Free models it names include GLM 5.3 Uncensored, GLM 5.3 Flash Abliterated and DeepSeek V4.1 Flash Abliterated. After the free turns, paid use runs on prepaid credit.",
      "u": "https://unrestrictable.ai/chat",
      "ul": "Open Unrestrictable",
      "f": [
        [
          "Price",
          "$0 for free turns"
        ],
        [
          "Sign-up",
          "None, human check only"
        ],
        [
          "Free limit",
          "5 turns a day"
        ],
        [
          "Free models",
          "205 of 338 in chat"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open unrestrictable.ai/chat.",
          "Pick a model from the model picker, such as DeepSeek V4.1 Flash Abliterated.",
          "Pass the human check if it asks.",
          "Send your message. You get 5 free turns a day."
        ]
      ]
    },
    {
      "id": "nokeep",
      "n": "nokeep",
      "k": "web",
      "tag": "no sign-up",
      "sub": "chat, images, video",
      "free": 1,
      "new": 1,
      "d": "Private AI with chat, characters, images and short video clips. Free every day with no sign-up or card, and chats stay in your browser.",
      "w": "nokeep calls itself private AI for chat, images and video, and says it is uncensored across chat, images and video. Its pricing page lists a $0 free plan with no sign-up or card: unlimited chat under fair use, 10 images a day and 1 clip a day. The FAQ says an image edit counts as one of the 10 free images, free use covers about 10 minutes of character calls a day, and the daily video clip lasts while the free supply does. Paid plans start at $15 a month.",
      "u": "https://nokeep.ai/",
      "ul": "Open nokeep",
      "f": [
        [
          "Price",
          "$0 free plan"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Images",
          "10 a day free"
        ],
        [
          "Video",
          "1 clip a day free"
        ]
      ],
      "steps": [
        "Start creating",
        [
          "Open nokeep.ai and press Start free.",
          "Type in the chat box, or ask it for a picture or a clip.",
          "Free use gives unlimited chat under fair use, 10 images and 1 clip a day."
        ]
      ]
    },
    {
      "id": "notrack-ai",
      "n": "NoTrack",
      "k": "web",
      "tag": "no sign-up",
      "sub": "free, anonymous",
      "free": 1,
      "new": 1,
      "d": "Free uncensored AI chat with no account and no tracking. Works in the browser and in its Android and iOS apps.",
      "w": "NoTrack describes itself as a free, private, uncensored AI chat that works in the browser and in Android and iOS apps, in 46 languages. Its FAQ says there is no account to create, no sign-up for the free plan, and that it is an uncensored AI for adults 18+. Paid plans, Plus and Pro, add longer memory and no waiting.",
      "u": "https://notrack.ai/",
      "ul": "Open NoTrack",
      "f": [
        [
          "Price",
          "$0 free plan"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Languages",
          "46"
        ],
        [
          "Apps",
          "Web, Android, iOS"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open notrack.ai.",
          "Type your question in the chat box on the page.",
          "No account is needed for the free plan."
        ]
      ]
    },
    {
      "id": "unlimited-ai-chat",
      "n": "Unlimited AI Chat",
      "k": "web",
      "tag": "no login",
      "sub": "free forever",
      "free": 1,
      "new": 1,
      "d": "Uncensored chat and roleplay that opens without login. The site says it is free forever, with no card and no premium tier.",
      "w": "Unlimited AI Chat says it removes restrictions and is completely free with no login required. Its feature list says Forever Free, access all features without payment, no credit card and no premium tiers, and no login required. The chat itself runs at app.unlimitedai.chat, which also offers characters and stories.",
      "u": "https://app.unlimitedai.chat/",
      "ul": "Open Unlimited AI Chat",
      "f": [
        [
          "Price",
          "$0, site says forever free"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Card",
          "Not required"
        ],
        [
          "Good for",
          "Chat and roleplay"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open app.unlimitedai.chat.",
          "Start a new chat or pick a character.",
          "No login is needed to chat."
        ]
      ]
    },
    {
      "id": "myuncensored-character-ai",
      "n": "My Uncensored character AI",
      "k": "web",
      "tag": "no login",
      "sub": "character chat",
      "free": 1,
      "new": 1,
      "d": "Character chat with no login or sign-up. Describe who you want to talk to in one line and start.",
      "w": "My Uncensored is a character AI that says no login or sign up, just describe them and start. Its page says the free chat needs no account, there is no card and no tokens to buy, and optional paid plans remove ads and lift limits on photos, voice and memory. Every character is treated as an adult.",
      "u": "https://myuncensored.ai/",
      "ul": "Open My Uncensored",
      "f": [
        [
          "Price",
          "$0 free chat"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Good for",
          "Character chat and roleplay"
        ],
        [
          "Paid plans",
          "Optional, remove ads"
        ]
      ],
      "steps": [
        "Start a character",
        [
          "Open myuncensored.ai.",
          "Write one line about who you want to talk to, such as a tired detective.",
          "Send it and the chat starts. No account needed."
        ]
      ]
    },
    {
      "id": "superbot",
      "n": "Superbot",
      "k": "web",
      "tag": "no sign-up",
      "sub": "guest chat",
      "free": 1,
      "new": 1,
      "d": "Uncensored chatbot you can open free in the browser with no sign-up. Guests can also make one picture.",
      "w": "Superbot's page says it is an uncensored AI chatbot you can open free in the browser, with no sign up and nothing to install. Its table says guests can chat and make one picture, the free plan has a daily limit, and video needs a paid plan. Chats are kept on superbot's servers.",
      "u": "https://uncensoredsuperbot.com/",
      "ul": "Open Superbot",
      "f": [
        [
          "Price",
          "$0 guest chat"
        ],
        [
          "Sign-up",
          "None for guests"
        ],
        [
          "Pictures",
          "One as a guest"
        ],
        [
          "Video",
          "Paid plan"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open uncensoredsuperbot.com.",
          "Type a question in the box and send it, and the chat opens with it.",
          "Guests chat free with a daily limit on the free plan."
        ]
      ]
    },
    {
      "id": "uncensored-chat",
      "n": "Uncensored Chat, uncensored.chat",
      "k": "web",
      "tag": "free start",
      "sub": "2,000 chat tokens",
      "free": 1,
      "new": 1,
      "d": "Character chat with 1000+ AI characters. Starts free with 2,000 chat tokens and no credit card.",
      "w": "uncensored.chat calls itself a free AI like ChatGPT with no restrictions. Its page says start free with 2,000 chat tokens, no filters, no credit card, and offers 1000+ AI characters you can explore or create. It says chats auto delete after 24 hours. Upgrades start from $9.",
      "u": "https://uncensored.chat/",
      "ul": "Open uncensored.chat",
      "f": [
        [
          "Price",
          "$0 to start"
        ],
        [
          "Free start",
          "2,000 chat tokens"
        ],
        [
          "Characters",
          "1000+"
        ],
        [
          "History",
          "Auto deleted after 24h"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open uncensored.chat.",
          "Pick a character from Explore Characters or start a new chat.",
          "You start with 2,000 free chat tokens."
        ]
      ]
    },
    {
      "id": "unbottled-ai",
      "n": "unbottled.ai",
      "k": "web",
      "tag": "no account",
      "sub": "20 free credits a month",
      "free": 1,
      "new": 1,
      "d": "Pick from 141 models, uncensored, open and mainstream. Guests get 20 free credits a month with no account.",
      "w": "unbottled.ai lists 141 models across uncensored, open and mainstream tiers that you can switch per conversation. Its pricing page says no account gets 20 free credits a month, a free account gets 40, and an account plus newsletter gets 90, with no card.",
      "u": "https://unbottled.ai/",
      "ul": "Open unbottled.ai",
      "f": [
        [
          "Price",
          "$0 guest credits"
        ],
        [
          "Sign-up",
          "None for 20 credits"
        ],
        [
          "Free credits",
          "20 a month, guest"
        ],
        [
          "Models",
          "141"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open unbottled.ai and press Start chatting.",
          "Pick an uncensored model from the list.",
          "Guests get 20 free credits a month."
        ]
      ]
    },
    {
      "id": "gemma-4-31b-abliterated-space",
      "n": "Gemma 4 31B Abliterated Space",
      "k": "web",
      "tag": "HF Space",
      "sub": "no sign-in",
      "free": 1,
      "new": 1,
      "d": "A public Hugging Face Space running huihui-ai's abliterated Gemma 4 31B on free ZeroGPU hardware.",
      "w": "This Gradio Space by markpaulm runs huihui-ai/Huihui-gemma-4-31B-it-abliterated, an uncensored abliterated version of Google's Gemma 4 31B, loaded in 4 bit NF4 on ZeroGPU. The Space was running on 16 Dec 2026. Free visitors share the ZeroGPU daily quota, so long chats can hit the limit. It also serves an OpenAI compatible API.",
      "u": "https://huggingface.co/spaces/markpaulm/gemma-4-31B-it-abliterated",
      "ul": "Open the Space",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-in",
          "None needed to open"
        ],
        [
          "Runs on",
          "Hugging Face ZeroGPU"
        ],
        [
          "Model",
          "Gemma 4 31B abliterated"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open the Space page on Hugging Face.",
          "Type in the chat box.",
          "Keep replies short if you hit the free ZeroGPU quota."
        ]
      ]
    },
    {
      "id": "qwen3-8-27b-uncensored-demo",
      "n": "Qwen3.8 27B Uncensored Demo",
      "k": "web",
      "tag": "HF Space",
      "sub": "text and images",
      "free": 1,
      "new": 1,
      "d": "JonathanColetti's public demo Space for the uncensored Qwen3.8 27B. Chat with text and attach images.",
      "w": "A Gradio Space that serves JonathanColetti/Qwen3.8-27B-Uncensored in bf16 on ZeroGPU, with text and image input. Its card says refusal behaviour has been substantially reduced, not eliminated. The Space sets reasoning effort to off by default, because thinking can use up the reply budget. It was running on 16 Dec 2026.",
      "u": "https://huggingface.co/spaces/JonathanColetti/Qwen3.8-27B-Uncensored-Demo",
      "ul": "Open the Space",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Input",
          "Text and images"
        ],
        [
          "Runs on",
          "Hugging Face ZeroGPU"
        ],
        [
          "Model",
          "Qwen3.8 27B uncensored"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open the Space page on Hugging Face.",
          "Type a message, or attach an image.",
          "Leave reasoning effort off for fuller answers."
        ]
      ]
    },
    {
      "id": "perchance-ai-image-generator",
      "n": "Perchance AI Image Generator",
      "k": "web",
      "tag": "no sign-up",
      "sub": "images",
      "free": 1,
      "new": 1,
      "d": "Make images in the browser. Perchance titles the page free, no sign-up and unlimited.",
      "w": "A Perchance image generator page. Perchance titles it AI Image Generator, free, no sign-up, unlimited. Nothing to install and no account.",
      "u": "https://perchance.org/ai-text-to-image-generator",
      "ul": "Open Perchance Image Generator",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Limit",
          "Perchance says unlimited"
        ],
        [
          "Good for",
          "Quick images"
        ]
      ],
      "steps": [
        "Make an image",
        [
          "Open perchance.org/ai-text-to-image-generator.",
          "Write your prompt and pick a style.",
          "Generate. Nothing to install and no login."
        ]
      ]
    },
    {
      "id": "kobold-lite",
      "n": "Kobold Lite",
      "k": "web",
      "tag": "no sign-up",
      "sub": "AI Horde",
      "d": "A browser chat and story writer that runs on AI Horde. It works with the anonymous key, so there is no account to make.",
      "w": "Kobold Lite is a chat, roleplay and story writing page. By default it sends your prompt to AI Horde, where volunteers serve open models. Its own settings say you can use the anonymous key 0000000000 or register for a free key. AI Horde is free and community run. Volunteers share their GPUs and pick which models to serve, so what is online changes through the day.",
      "u": "https://lite.koboldai.net/",
      "ul": "Open Kobold Lite",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "None, anonymous key 0000000000"
        ],
        [
          "Runs on",
          "AI Horde volunteer GPUs"
        ],
        [
          "Models",
          "Pick any model that is online"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open lite.koboldai.net.",
          "Keep the anonymous key 0000000000 or paste your own free AI Horde key.",
          "Pick a model from the AI Horde list and a mode such as chat or story.",
          "Type your first message. Replies can take a while when the queue is long."
        ]
      ],
      "free": 1
    },
    {
      "id": "perchance-ai-chat",
      "n": "Perchance AI Chat",
      "k": "web",
      "tag": "no sign-up",
      "sub": "Perchance",
      "d": "Open chat and roleplay in the browser. Perchance titles the page free, no sign-up and unlimited.",
      "w": "Perchance is a site of community made generators. Its AI Chat and Roleplay page opens straight into a chat with no account. You can steer the bot with your own instructions.",
      "u": "https://perchance.org/ai-chat",
      "ul": "Open Perchance AI Chat",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Limit",
          "Perchance says unlimited"
        ],
        [
          "Good for",
          "Quick chat and roleplay"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open perchance.org/ai-chat.",
          "Write who the bot should be and how it should talk.",
          "Start the chat. Nothing to install and no login."
        ]
      ],
      "free": 1
    },
    {
      "id": "perchance-character-chat",
      "n": "Perchance AI Character Chat",
      "k": "web",
      "tag": "no sign-up",
      "sub": "Perchance",
      "d": "Build your own characters and chat with them for free. No account needed.",
      "w": "A Perchance page for making characters with their own persona, then chatting with them. Perchance titles it online, free, no sign-up and unlimited.",
      "u": "https://perchance.org/ai-character-chat",
      "ul": "Open Character Chat",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Limit",
          "Perchance says unlimited"
        ],
        [
          "Good for",
          "Custom characters"
        ]
      ],
      "steps": [
        "Make a character",
        [
          "Open perchance.org/ai-character-chat.",
          "Pick a starter character or create a new one.",
          "Write its persona and start the chat."
        ]
      ],
      "free": 1
    },
    {
      "id": "artbot",
      "n": "ArtBot",
      "k": "web",
      "tag": "no sign-up",
      "sub": "AI Horde images",
      "d": "Make images in the browser on AI Horde. ArtBot says it is free to use with no registration required.",
      "w": "ArtBot is a web app for image generation on AI Horde, the distributed open source network of volunteer GPUs. It has text to image, image to image, inpainting, ControlNet and a live paint mode. AI Horde is free and community run. Volunteers share their GPUs and pick which models to serve, so what is online changes through the day.",
      "u": "https://tinybots.net/artbot",
      "ul": "Open ArtBot",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "None"
        ],
        [
          "Runs on",
          "AI Horde volunteer GPUs"
        ],
        [
          "Tools",
          "Text to image, img2img, inpainting"
        ]
      ],
      "steps": [
        "Make an image",
        [
          "Open tinybots.net/artbot and go to Create.",
          "Pick a model from the ones volunteers are serving.",
          "Write your prompt and generate. Your image appears when a worker picks up the job."
        ]
      ],
      "free": 1
    },
    {
      "id": "venice-free-plan",
      "n": "Venice free plan",
      "k": "web",
      "tag": "free · sign-up",
      "sub": "10 text prompts a day",
      "free": 1,
      "new": 1,
      "d": "Venice's free plan: 10 text and 15 image prompts a day on its base models. Needs a free account.",
      "w": "Venice is a private AI chat. Its pricing page lists a $0 Free plan with base AI models, 10 text prompts per day, 15 image prompts per day and API access paid with credits. Dolphin's model card says Dolphin Mistral 24B Venice Edition went live on Venice as Venice Uncensored.",
      "u": "https://venice.ai/pricing",
      "ul": "See the free plan",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Sign-up",
          "Free account"
        ],
        [
          "Text",
          "10 prompts a day"
        ],
        [
          "Images",
          "15 prompts a day"
        ]
      ],
      "steps": [
        "Start chatting",
        [
          "Open venice.ai and sign up for free.",
          "Pick a base model in the chat.",
          "You get 10 text prompts a day on the free plan."
        ]
      ]
    },
    {
      "id": "apisfreellm-free-ai",
      "n": "APIsFreeLLM free-ai",
      "k": "api",
      "tag": "no key",
      "sub": "10K requests a day",
      "free": 1,
      "new": 1,
      "d": "A free uncensored API with no key, no account and no payment. OpenAI compatible, 10,000 requests a day per address.",
      "w": "APIsFreeLLM serves free-ai, which it describes as an open weight chat model of about 35 billion parameters with an uncensored fine tune, running on its own GPU servers. It says there is no key, no account, no payment and no trial that ends, and if a library insists on a key any string such as free works. Limits per address are 10,000 requests or 10,000,000 tokens a day, whichever comes first, resetting at 00:00 UTC. A keyless test call on 16 Dec 2026 answered normally.",
      "u": "https://apisfreellm.com/",
      "ul": "Open APIsFreeLLM",
      "f": [
        [
          "Price",
          "$0, no key"
        ],
        [
          "Daily limit",
          "10K requests or 10M tokens"
        ],
        [
          "Context",
          "32K"
        ],
        [
          "Model",
          "free-ai, about 35B"
        ]
      ],
      "code": [
        "curl, no key",
        "bash",
        "curl -s https://api.apisfreellm.com/v1/chat/completions \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"model\": \"free-ai\", \"messages\": [{\"role\": \"user\", \"content\": \"Hello\"}]}'"
      ]
    },
    {
      "id": "inferway-qwen4-35b-a3b-uncensored",
      "n": "Qwen4 35B A3B Uncensored on Inferway",
      "k": "api",
      "tag": "free tier",
      "sub": "2M tokens a day",
      "free": 1,
      "new": 1,
      "d": "The newest big Qwen, uncensored, with 2,000,000 free tokens a day on a registered free Inferway account.",
      "w": "Inferway lists Qwen4 35B-A3B Uncensored as live under the id qwen/qwen4-35b-a3b-uncensored, with 1M context, image input, streaming and tool calling. Registered free accounts get up to 2,000,000 token equivalents a day on this model, reset at 00:00 UTC. The anonymous playground on the page, with no key, gets 500,000 tokens per rolling 24 hours per IP. Paid use after that is $0.048 in and $0.288 out per 1M tokens.",
      "u": "https://inferway.ai/model/qwen4-35b-a3b-uncensored",
      "ul": "Open on Inferway",
      "f": [
        [
          "Price",
          "$0 free tier"
        ],
        [
          "Free limit",
          "2M tokens a day"
        ],
        [
          "No key",
          "500K tokens per 24h in playground"
        ],
        [
          "Context",
          "1M"
        ]
      ],
      "code": [
        "Inferway, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.inferway.ai/v1\",\n    api_key=\"YOUR_INFERWAY_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"qwen/qwen4-35b-a3b-uncensored\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Inferway models and pricing",
          "https://inferway.ai/models"
        ]
      ]
    },
    {
      "id": "inferway-qwen3-8-27b-uncensored",
      "n": "Qwen3.8 27B Uncensored on Inferway",
      "k": "api",
      "tag": "free tier",
      "sub": "600K tokens a day",
      "free": 1,
      "new": 1,
      "d": "Dense 27B Qwen 3.8, uncensored, with 600,000 free tokens a day on a registered free Inferway account.",
      "w": "Inferway lists Qwen3.8 27B Uncensored as live under the id inferway/qwen3.8-27b-uncensored, with 256K context. Registered free accounts get up to 600,000 token equivalents a day on this model, reset at 00:00 UTC, and the anonymous playground gets 500,000 tokens per rolling 24 hours per IP. Paid use after that is $0.35 in and $2.10 out per 1M tokens.",
      "u": "https://inferway.ai/model/qwen3.8-27b-uncensored",
      "ul": "Open on Inferway",
      "f": [
        [
          "Price",
          "$0 free tier"
        ],
        [
          "Free limit",
          "600K tokens a day"
        ],
        [
          "No key",
          "500K tokens per 24h in playground"
        ],
        [
          "Context",
          "256K"
        ]
      ],
      "code": [
        "Inferway, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.inferway.ai/v1\",\n    api_key=\"YOUR_INFERWAY_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"inferway/qwen3.8-27b-uncensored\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Inferway models and pricing",
          "https://inferway.ai/models"
        ]
      ]
    },
    {
      "id": "inferway-image-2-1-uncensored",
      "n": "Image 2.1 Uncensored on Inferway",
      "k": "api",
      "tag": "free tier",
      "sub": "5 free images a day",
      "free": 1,
      "new": 1,
      "d": "Text to image through an API. Each account can make up to 5 free standard size images a day.",
      "w": "Inferway lists Image 2.1 Uncensored as live under the id inferway/image-2.1-uncensored, text to image in five standard sizes: 1024x1024, 1024x768, 768x1024, 1280x720 and 720x1280. It is billed per image at $0.012, and when the balance cannot cover an order, each account can generate up to 5 free standard size images per day, reset at 00:00 UTC. It works through the OpenAI compatible images route.",
      "u": "https://inferway.ai/model/image-2.1-uncensored",
      "ul": "Open on Inferway",
      "f": [
        [
          "Price",
          "$0 for 5 a day"
        ],
        [
          "Free limit",
          "5 images a day"
        ],
        [
          "After that",
          "$0.012 per image"
        ],
        [
          "Sizes",
          "5 standard sizes"
        ]
      ],
      "code": [
        "Inferway images, OpenAI compatible",
        "bash",
        "curl -s https://api.inferway.ai/v1/images/generations \\\n  -H \"Authorization: Bearer $INFERWAY_API_KEY\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"model\": \"inferway/image-2.1-uncensored\", \"prompt\": \"a lighthouse in a storm, oil painting\", \"size\": \"1024x1024\"}'"
      ]
    },
    {
      "id": "unlid-deepseek-v4-1-flash-free",
      "n": "DeepSeek V4.1 Flash 1214 Abliterated (Free)",
      "k": "api",
      "tag": "free tier",
      "sub": "15 requests a day",
      "free": 1,
      "new": 1,
      "d": "The newest DeepSeek, abliterated and free to call. 15 requests a day with no card, OpenAI compatible.",
      "w": "Unlid serves this refusal reduced DeepSeek V4.1 Flash 1214 under the model id deepseek-v4.1-flash-abliterated:free. Its page says it is free to call, released 14 Dec 2026, with reasoning, tools and streaming. Tier 0 gives 15 requests a day at 2 per minute, 16K context and 1,024 max output tokens, no card required. Tier 1, after $5 of lifetime top-ups, gives 50 a day. Limits reset at 00:00 UTC. You need an Unlid account for the key.",
      "u": "https://unlid.ai/models/deepseek-v4.1-flash-abliterated%3Afree",
      "ul": "Open on Unlid",
      "f": [
        [
          "Price",
          "$0, no card"
        ],
        [
          "Free limit",
          "15 requests a day"
        ],
        [
          "Context",
          "16K on the free tier"
        ],
        [
          "Released",
          "14 Dec 2026"
        ]
      ],
      "links": [
        [
          "Unlid API docs",
          "https://unlid.ai/docs"
        ]
      ],
      "code": [
        "Unlid, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.unlid.ai/v1\",\n    api_key=\"YOUR_UNLID_KEY\",  # starts with ul-\n)\nr = client.chat.completions.create(\n    model=\"deepseek-v4.1-flash-abliterated:free\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n    max_tokens=1024,\n)\nprint(r.choices[0].message.content)"
      ]
    },
    {
      "id": "ai-horde-text-api",
      "n": "AI Horde text API",
      "k": "api",
      "tag": "anonymous key",
      "sub": "volunteer GPUs",
      "d": "Free text generation with no account. Send the anonymous key 0000000000 and pick any model volunteers are serving.",
      "w": "AI Horde is run by Haidra, a volunteer non profit, and paid for by public donations and NLnet. AI Horde is free and community run. Volunteers share their GPUs and pick which models to serve, so what is online changes through the day. On 16 Dec 2026 the online text list included Gemma 4 31B it heretic, Cydonia 24B v4.3 heretic and L3 8B Stheno v3.2. Jobs are async: you submit, then poll for the result. There is also an OpenAI style chat endpoint.",
      "u": "https://aihorde.net/api/",
      "ul": "Open the API docs",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Key",
          "0000000000 anonymous"
        ],
        [
          "Faster queue",
          "Register free, no email, earn kudos"
        ],
        [
          "Job life",
          "20 minutes"
        ]
      ],
      "links": [
        [
          "Live text model list",
          "https://aihorde.net/api/v2/status/models?type=text"
        ],
        [
          "Get a free key",
          "https://aihorde.net/register"
        ]
      ],
      "code": [
        "curl, submit then poll",
        "bash",
        "# 1. submit a job\ncurl -s https://aihorde.net/api/v2/generate/text/async \\\n  -H 'apikey: 0000000000' \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"prompt\": \"Write a two line poem about rain.\", \"params\": {\"max_length\": 120}}'\n\n# 2. use the id it returns\ncurl -s https://aihorde.net/api/v2/generate/text/status/YOUR_JOB_ID"
      ],
      "free": 1
    },
    {
      "id": "ai-horde-image-api",
      "n": "AI Horde image API",
      "k": "api",
      "tag": "anonymous key",
      "sub": "volunteer GPUs",
      "d": "Free image generation over an API, on the same volunteer network. The anonymous key works here too.",
      "w": "AI Horde is free and community run. Volunteers share their GPUs and pick which models to serve, so what is online changes through the day. On 16 Dec 2026 the online image list included WAI NSFW illustrious SDXL, Juggernaut XL, CyberRealistic Pony and Z Image Turbo. Registering a free key, which needs no email, gives you more priority and higher resolutions.",
      "u": "https://aihorde.net/api/",
      "ul": "Open the API docs",
      "f": [
        [
          "Price",
          "$0"
        ],
        [
          "Key",
          "0000000000 anonymous"
        ],
        [
          "Faster queue",
          "Register free, no email"
        ],
        [
          "Job life",
          "20 minutes"
        ]
      ],
      "links": [
        [
          "Live image model list",
          "https://aihorde.net/api/v2/status/models?type=image"
        ],
        [
          "Get a free key",
          "https://aihorde.net/register"
        ]
      ],
      "code": [
        "curl, submit then poll",
        "bash",
        "# 1. submit a job\ncurl -s https://aihorde.net/api/v2/generate/async \\\n  -H 'apikey: 0000000000' \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"prompt\": \"a lighthouse in a storm, oil painting\"}'\n\n# 2. use the id it returns\ncurl -s https://aihorde.net/api/v2/generate/status/YOUR_JOB_ID"
      ],
      "free": 1
    },
    {
      "id": "nanbeige4-3-3b-abliterated",
      "n": "Nanbeige4.3 3B Abliterated",
      "k": "local",
      "tag": "4 GB",
      "sub": "free download · 9 Dec 2026",
      "vr": 4,
      "free": 1,
      "new": 1,
      "d": "A tiny looped 3B model, abliterated. The 2.57 GB Q4 file fits a 4 GB card.",
      "w": "An abliterated GGUF of Nanbeige4.3 3B, a looped transformer with 4.17B total parameters. The card reports held out harmful refusals dropping from 32 of 32 to 0 of 32. It needs a llama.cpp build with nanbeige architecture support. Base model: Nanbeige/Nanbeige4.3-3B. Published on Hugging Face 9 Dec 2026.",
      "u": "https://huggingface.co/onemunanoyo/Nanbeige4.3-3B-Abliterated-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "onemunanoyo/Nanbeige4.3-3B-Abliterated-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "2.57 GB"
        ],
        [
          "GPU memory",
          "4 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste onemunanoyo/Nanbeige4.3-3B-Abliterated-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/onemunanoyo/Nanbeige4.3-3B-Abliterated-GGUF:Q4_K_M"
      ],
      "note": "Needs a llama.cpp build with nanbeige support. The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare."
    },
    {
      "id": "deepseek-v4-pro-qwen3-5-4b-heretic",
      "n": "DeepSeek V4 Pro Qwen3.5 4B Heretic",
      "k": "local",
      "tag": "4 GB",
      "sub": "free download · 12 Nov 2026",
      "vr": 4,
      "free": 1,
      "new": 1,
      "d": "The smaller 4B sibling of the DeepSeek V4 Pro 9B Heretic, decensored with Heretic. About 737K downloads.",
      "w": "Static GGUF quants by mradermacher of xtools-at's decensored DeepSeek V4 Pro Qwen3.5 4B, made with Heretic v2.0.0. A vision projector file is included for image input. Base model: Jackrong/DeepSeek-V4-Pro-Qwen3.5-4B. Published on Hugging Face 12 Nov 2026.",
      "u": "https://huggingface.co/mradermacher/DeepSeek-V4-Pro-Qwen3.5-4B-UNCENSORED-heretic-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "mradermacher/DeepSeek-V4-Pro-Qwen3.5-4B-UNCENSORED-heretic-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "2.78 GB"
        ],
        [
          "GPU memory",
          "4 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste mradermacher/DeepSeek-V4-Pro-Qwen3.5-4B-UNCENSORED-heretic-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/mradermacher/DeepSeek-V4-Pro-Qwen3.5-4B-UNCENSORED-heretic-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "gemma-4-e4b-uncensored-aggressive",
      "n": "Gemma 4 E4B Uncensored Aggressive",
      "k": "local",
      "tag": "8 GB",
      "sub": "free download · 2 Apr 2026",
      "vr": 8,
      "free": 1,
      "new": 1,
      "d": "Google's small Gemma 4 E4B with refusals removed, 5.34 GB at Q4. Popular on Sai's list too, with about 634K downloads.",
      "w": "HauhauCS's aggressive uncensored build of Gemma 4 E4B instruct, a vision model. The card reports 0 of 465 refusals and says the aggressive variant may occasionally append short disclaimers. Base model: google/gemma-4-e4b-it. Published on Hugging Face 2 Apr 2026.",
      "u": "https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive",
      "ul": "Download on Hugging Face",
      "repo": "HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "5.34 GB"
        ],
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "License",
          "gemma"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "ornith-1-5-9b-uncensored",
      "n": "Ornith 1.5 9B Uncensored",
      "k": "local",
      "tag": "8 GB",
      "sub": "free download · 20 Aug 2026",
      "vr": 8,
      "free": 1,
      "new": 1,
      "d": "An abliterated Ornith 1.5 9B with vision kept, about 2.4M downloads. Runs on an 8 GB card.",
      "w": "GGUF quants by mradermacher of junafinity's abliterated Ornith 1.5 9B, made by VeriSafe.Live. The base card says the vision tower is preserved. Base model: junafinity/Ornith-1.5-9B-uncensored. Published on Hugging Face 20 Aug 2026.",
      "u": "https://huggingface.co/mradermacher/Ornith-1.5-9B-uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "mradermacher/Ornith-1.5-9B-uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "5.63 GB"
        ],
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste mradermacher/Ornith-1.5-9B-uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/mradermacher/Ornith-1.5-9B-uncensored-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "minicpm5-15b-a2-5b-uncensored",
      "n": "MiniCPM5 15B A2.5B Uncensored",
      "k": "local",
      "tag": "12 GB",
      "sub": "free download · 3 Dec 2026",
      "vr": 12,
      "free": 1,
      "new": 1,
      "d": "A 15B mixture of experts with about 2.5B active. Default 9.3 GB build, or 5.87 GB IQ3_XXS.",
      "w": "Atomic Chat's modified version of OpenBMB's MiniCPM5 mixture of experts model, in GGUF. The card reports 22 refusals out of 456 allowed requests for AD-Q5_K_M, so refusals are reduced, not gone. Base model: OpenBMB MiniCPM5 15B A2.5B. Published on Hugging Face 3 Dec 2026.",
      "u": "https://huggingface.co/AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "9.30 GB (AD-Q4_K_M)"
        ],
        [
          "GPU memory",
          "12 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "inkling-2-mini-uncensored",
      "n": "Inkling 2 Mini Uncensored",
      "k": "local",
      "tag": "24 GB",
      "sub": "free download · 20 Nov 2026",
      "vr": 24,
      "free": 1,
      "new": 1,
      "d": "Thinking Machines' Inkling 2 Mini, uncensored. A 26.4B mixture of experts with 3.4B active, text and image input. About 5M downloads.",
      "w": "Atomic Chat's uncensored build of Inkling 2 Mini, with the refusal direction removed per layer and merged into the GGUF files. The card says it needs llama.cpp b12600 or newer with Inkling 2 loop architecture support. Base model: thinkingmachines/Inkling-2-Mini. Published on Hugging Face 20 Nov 2026.",
      "u": "https://huggingface.co/AtomicChat/Inkling-2-Mini-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/Inkling-2-Mini-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "AD-Q4_K file",
          "16.53 GB"
        ],
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste AtomicChat/Inkling-2-Mini-Uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "llama.cpp b12600+",
        "bash",
        "llama-server -hf AtomicChat/Inkling-2-Mini-Uncensored-GGUF:AD-Q4_K"
      ],
      "note": "Needs llama.cpp b12600 or newer. The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare."
    },
    {
      "id": "gemma-4-26b-a4b-ultra-uncensored",
      "n": "Gemma 4 26B A4B Ultra Uncensored",
      "k": "local",
      "tag": "24 GB",
      "sub": "free download · 7 Apr 2026",
      "vr": 24,
      "free": 1,
      "new": 1,
      "d": "Gemma 4 26B A4B mixture of experts, decensored with Heretic. The card reports 97% fewer refusals.",
      "w": "llmfan46's decensored Gemma 4 26B A4B instruct, made with Heretic v1.2.0 and arbitrary rank ablation. The card reports 3 of 100 refusals against 100 of 100 for the original. Listed on Sai's site as a 16 GB pick with RAM offload. Base model: google/gemma-4-26B-A4B-it. Published on Hugging Face 7 Apr 2026.",
      "u": "https://huggingface.co/llmfan46/gemma-4-26B-A4B-it-ultra-uncensored-heretic-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "llmfan46/gemma-4-26B-A4B-it-ultra-uncensored-heretic-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "16.80 GB"
        ],
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "License",
          "apache-2.0 per repo"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste llmfan46/gemma-4-26B-A4B-it-ultra-uncensored-heretic-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/llmfan46/gemma-4-26B-A4B-it-ultra-uncensored-heretic-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "lfm3-1-7b-uncensored",
      "n": "LFM3 1.7B Uncensored",
      "k": "local",
      "tag": "4 GB",
      "sub": "free download · 27 Oct 2026",
      "vr": 4,
      "free": 1,
      "new": 1,
      "d": "Tiny and fast. A 1.13 GB file, so it runs on almost any laptop.",
      "w": "Atomic Chat's safety ablated GGUF of Liquid AI's LFM3 1.7B. The card says a refusal direction was projected out and baked into the weights. Base model: LiquidAI/LFM3-1.7B. Published on Hugging Face 27 Oct 2026.",
      "u": "https://huggingface.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/LFM3-1.7B-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "1.13 GB"
        ],
        [
          "GPU memory",
          "4 GB"
        ],
        [
          "License",
          "other, see card"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste AtomicChat/LFM3-1.7B-Uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "deepseek-v4-pro-qwen3-5-9b-heretic-local",
      "n": "DeepSeek V4 Pro Qwen3.5 9B Heretic",
      "k": "local",
      "tag": "8 GB",
      "sub": "free download · 12 Nov 2026",
      "vr": 8,
      "free": 1,
      "new": 1,
      "d": "A 9B DeepSeek V4 Pro distill with refusals stripped by Heretic. Runs on an 8 GB card.",
      "w": "GGUF builds of xtools-at's decensored DeepSeek V4 Pro Qwen3.5 9B, made with the Heretic tool. The same model is also in the paid API list if you would rather not run it yourself. Base model: Jackrong/DeepSeek-V4-Pro-Qwen3.5-9B. Published on Hugging Face 12 Nov 2026.",
      "u": "https://huggingface.co/Mungert/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "Mungert/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "6.19 GB"
        ],
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste Mungert/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/Mungert/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "ternary-bonsai-2-5-27b-uncensored",
      "n": "Ternary Bonsai 2.5 27B Uncensored",
      "k": "local",
      "tag": "8 GB",
      "sub": "free download · 24 Nov 2026",
      "vr": 8,
      "free": 1,
      "new": 1,
      "d": "A 27B model squeezed into one 5.99 GB ternary file. Needs the PrismML llama.cpp fork.",
      "w": "A standalone 5.99 GB PTQ1_0 GGUF of Ternary Bonsai 2.5 27B with the refusal projection baked into the ternary codes. The card says the compact file scored 81.2% on MMLU. Base model: prism-ml/Ternary-Bonsai-2.5-27B-GGUF. Published on Hugging Face 24 Nov 2026.",
      "u": "https://huggingface.co/AtomicChat/Ternary-Bonsai-2.5-27B-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/Ternary-Bonsai-2.5-27B-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "File",
          "5.99 GB PTQ1_0"
        ],
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "Runs in",
          "PrismML llama.cpp fork"
        ]
      ],
      "steps": [
        "Run it",
        [
          "Build or download PrismML's llama.cpp fork, linked from the model card.",
          "Download Ternary-Bonsai-2.5-27B-Uncensored-PTQ1_0.gguf.",
          "Start llama-server or llama-cli with that file.",
          "Stock LM Studio and Ollama may not load this ternary format."
        ]
      ],
      "code": [
        "llama.cpp fork",
        "bash",
        "llama-server -m Ternary-Bonsai-2.5-27B-Uncensored-PTQ1_0.gguf"
      ],
      "note": "Ternary files need the fork named on the model card."
    },
    {
      "id": "gemma-4-12b-heretic",
      "n": "Gemma 4 12B Heretic Abliterated",
      "k": "local",
      "tag": "12 GB",
      "sub": "free download · 5 Jun 2026",
      "vr": 12,
      "free": 1,
      "new": 1,
      "d": "Google's Gemma 4 12B with refusals removed. Comes with a vision projector file.",
      "w": "iMatrix GGUF quants of culturerevolt's Gemma 4 12B heretic abliterated. The card describes norm preserving directional ablation that strips refusals. Base model: Google gemma-4-12b-it. Published on Hugging Face 5 Jun 2026.",
      "u": "https://huggingface.co/culturerevolt/gemma-4-12b-heretic-abliterated-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "culturerevolt/gemma-4-12b-heretic-abliterated-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "7.38 GB"
        ],
        [
          "GPU memory",
          "12 GB"
        ],
        [
          "License",
          "apache-2.0 per card"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste culturerevolt/gemma-4-12b-heretic-abliterated-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/culturerevolt/gemma-4-12b-heretic-abliterated-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "lfm2-5-24b-a2b-uncensored",
      "n": "LFM2.5 24B A2B Uncensored",
      "k": "local",
      "tag": "24 GB",
      "sub": "free download · 9 Oct 2026",
      "vr": 24,
      "free": 1,
      "new": 1,
      "d": "A 24B mixture of experts with only about 2B active, so it stays quick. Over 1.6M downloads.",
      "w": "Atomic Chat projected Liquid's refusal behaviour out of the original weights. It ships as six baked GGUF builds plus a 24 MB LoRA for quants you already have. Base model: LiquidAI/LFM2.5-24B-A2B. Published on Hugging Face 9 Oct 2026.",
      "u": "https://huggingface.co/AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "15.36 GB"
        ],
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "License",
          "other, see card"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "qwen3-8-27b-uncensored",
      "n": "Qwen3.8 27B Uncensored",
      "k": "local",
      "tag": "24 GB",
      "sub": "free download · 14 Aug 2026",
      "vr": 24,
      "free": 1,
      "new": 1,
      "d": "One of the most downloaded uncensored models right now, about 2M downloads. Keeps the MTP head for faster replies.",
      "w": "Uncensored Qwen3.8 27B in GGUF with the multi token prediction head kept. The card is upfront that refusals are substantially reduced, not eliminated. Base model: Qwen/Qwen3.8-27B. Published on Hugging Face 14 Aug 2026.",
      "u": "https://huggingface.co/JonathanColetti/Qwen3.8-27B-Uncensored-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "JonathanColetti/Qwen3.8-27B-Uncensored-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "16.81 GB"
        ],
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste JonathanColetti/Qwen3.8-27B-Uncensored-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/JonathanColetti/Qwen3.8-27B-Uncensored-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "gemma-4-31b-heretic",
      "n": "Gemma 4 31B Heretic",
      "k": "local",
      "tag": "24 GB",
      "sub": "free download · 21 Oct 2026",
      "vr": 24,
      "free": 1,
      "new": 1,
      "d": "The big Gemma 4 with refusals removed by Heretic. A vision model.",
      "w": "Weighted imatrix quants of Luni's Gemma 4 31B Heretic. Vision projector files sit in the matching static repo. Base model: Luni/Gemma-4-31B-Heretic. Published on Hugging Face 21 Oct 2026.",
      "u": "https://huggingface.co/mradermacher/Gemma-4-31B-Heretic-i1-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "mradermacher/Gemma-4-31B-Heretic-i1-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Q4_K_M file",
          "18.69 GB"
        ],
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "License",
          "gemma"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste mradermacher/Gemma-4-31B-Heretic-i1-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/mradermacher/Gemma-4-31B-Heretic-i1-GGUF:Q4_K_M"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "qwen4-35b-a3b-heretic",
      "n": "Qwen4 35B A3B Uncensored Heretic v3",
      "k": "local",
      "tag": "48 GB+",
      "sub": "free download · 4 Dec 2026",
      "vr": 48,
      "free": 1,
      "new": 1,
      "d": "The newest big Qwen, uncensored with Heretic and already over 1.1M downloads.",
      "w": "An uncensored Qwen4 35B A3B made with a custom Heretic fork. The files include the official 7 Dec MTP update and match unsloth's quant sizes. The smallest full file is 24.91 GB (IQ2_S). Base model: Qwen/Qwen4-35B-A3B. Published on Hugging Face 4 Dec 2026.",
      "u": "https://huggingface.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Smallest file",
          "24.91 GB IQ2_S"
        ],
        [
          "GPU memory",
          "48 GB+"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Paste OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF in the search.",
          "Download the Q4_K_M file, or a smaller quant if your GPU is tight.",
          "Load it and start chatting. Nothing leaves your PC."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF:IQ2_S"
      ],
      "note": "The GPU tier is a guide: the file should fit in your graphics memory with a little room to spare. Smaller quants in the same repo fit smaller cards."
    },
    {
      "id": "deepseek-v4-1-flash-1214-uncensored",
      "n": "DeepSeek V4.1 Flash 1214 Uncensored",
      "k": "local",
      "tag": "Server",
      "sub": "free download · 14 Dec 2026",
      "vr": 999,
      "free": 1,
      "new": 1,
      "d": "The newest DeepSeek, released 14 Dec, uncensored. Text and images. Server sized.",
      "w": "Atomic Chat's uncensored GGUF of DeepSeek V4.1 Flash 1214. The smallest full build is 222.88 GB, so this is for servers or very big rigs. Too big? The free API pick from Unlid serves the same 1214 model. Base model: deepseek-ai/DeepSeek-V4.1-Flash-1214. Published on Hugging Face 14 Dec 2026.",
      "u": "https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Smallest build",
          "222.88 GB"
        ],
        [
          "GPU memory",
          "Server, 220 GB+"
        ],
        [
          "License",
          "mit"
        ]
      ],
      "steps": [
        "Run it",
        [
          "Read the guide linked on the model card.",
          "Download one full build, every part file.",
          "Load it in llama.cpp or the Atomic Chat app, as the card says."
        ]
      ],
      "code": [
        "llama.cpp",
        "bash",
        "llama-server -m DeepSeek-V4.1-Flash-1214-GSQ-RCO-IQ1_M-00001-of-00007.gguf"
      ],
      "note": "Point llama.cpp at the first part file and it loads the rest."
    },
    {
      "id": "dolphin-3-8b",
      "n": "Dolphin 3.0 Llama 3.1 8B",
      "k": "local",
      "tag": "8 GB",
      "sub": "free & offline",
      "vr": 8,
      "d": "The classic uncensored assistant.",
      "w": "The classic uncensored assistant. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as llama3.1.",
      "u": "https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B",
      "ul": "Open on Hugging Face",
      "repo": "dphn/Dolphin3.0-Llama3.1-8B",
      "f": [
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "llama3.1"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for Dolphin 3.0 Llama 3.1 8B.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/dphn/Dolphin3.0-Llama3.1-8B"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "neuraldaredevil-8b",
      "n": "NeuralDaredevil 8B Abliterated",
      "k": "local",
      "tag": "8 GB",
      "sub": "free & offline",
      "vr": 8,
      "d": "Refusals removed, still smart.",
      "w": "Refusals removed, still smart. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as llama3.",
      "u": "https://huggingface.co/mlabonne/NeuralDaredevil-8B-abliterated",
      "ul": "Open on Hugging Face",
      "repo": "mlabonne/NeuralDaredevil-8B-abliterated",
      "f": [
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "llama3"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for NeuralDaredevil 8B Abliterated.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/mlabonne/NeuralDaredevil-8B-abliterated"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "stheno-v3-2",
      "n": "L3 8B Stheno v3.2",
      "k": "local",
      "tag": "8 GB",
      "sub": "free & offline",
      "vr": 8,
      "d": "Made for roleplay and stories.",
      "w": "Made for roleplay and stories. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as cc-by-nc-4.0.",
      "u": "https://huggingface.co/Sao10K/L3-8B-Stheno-v3.2",
      "ul": "Open on Hugging Face",
      "repo": "Sao10K/L3-8B-Stheno-v3.2",
      "f": [
        [
          "GPU memory",
          "8 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "cc-by-nc-4.0"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for L3 8B Stheno v3.2.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/Sao10K/L3-8B-Stheno-v3.2"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "gemma-3-12b",
      "n": "Gemma 3 12B Abliterated",
      "k": "local",
      "tag": "12 GB",
      "sub": "free & offline",
      "vr": 12,
      "d": "Google's model without the guardrails.",
      "w": "Google's model without the guardrails. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as gemma.",
      "u": "https://huggingface.co/mlabonne/gemma-3-12b-it-abliterated",
      "ul": "Open on Hugging Face",
      "repo": "mlabonne/gemma-3-12b-it-abliterated",
      "f": [
        [
          "GPU memory",
          "12 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "gemma"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for Gemma 3 12B Abliterated.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/mlabonne/gemma-3-12b-it-abliterated"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "deepseek-r1-14b",
      "n": "DeepSeek R1 Distill Qwen 14B Abliterated",
      "k": "local",
      "tag": "12 GB",
      "sub": "free & offline",
      "vr": 12,
      "d": "A reasoning model that thinks before it answers.",
      "w": "A reasoning model that thinks before it answers. Open weights you download and run on your own machine, so nothing you type leaves your PC. Check the model card for the license.",
      "u": "https://huggingface.co/huihui-ai/DeepSeek-R1-Distill-Qwen-14B-abliterated-v2",
      "ul": "Open on Hugging Face",
      "repo": "huihui-ai/DeepSeek-R1-Distill-Qwen-14B-abliterated-v2",
      "f": [
        [
          "GPU memory",
          "12 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "See the model card"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for DeepSeek R1 Distill Qwen 14B Abliterated.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/huihui-ai/DeepSeek-R1-Distill-Qwen-14B-abliterated-v2"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "dolphin-mistral-24b",
      "n": "Dolphin Mistral 24B Venice Edition",
      "k": "local",
      "tag": "16 GB",
      "sub": "free & offline",
      "vr": 16,
      "d": "Built to follow your prompt, not lecture you.",
      "w": "Built to follow your prompt, not lecture you. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as apache-2.0.",
      "u": "https://huggingface.co/dphn/Dolphin-Mistral-24B-Venice-Edition",
      "ul": "Open on Hugging Face",
      "repo": "dphn/Dolphin-Mistral-24B-Venice-Edition",
      "f": [
        [
          "GPU memory",
          "16 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "apache-2.0"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for Dolphin Mistral 24B Venice Edition.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/dphn/Dolphin-Mistral-24B-Venice-Edition"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "cydonia-24b",
      "n": "Cydonia 24B v2",
      "k": "local",
      "tag": "16 GB",
      "sub": "free & offline",
      "vr": 16,
      "d": "A favourite for creative writing.",
      "w": "A favourite for creative writing. Open weights you download and run on your own machine, so nothing you type leaves your PC. Check the model card for the license.",
      "u": "https://huggingface.co/TheDrummer/Cydonia-24B-v2",
      "ul": "Open on Hugging Face",
      "repo": "TheDrummer/Cydonia-24B-v2",
      "f": [
        [
          "GPU memory",
          "16 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "See the model card"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for Cydonia 24B v2.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/TheDrummer/Cydonia-24B-v2"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "qwq-32b",
      "n": "QwQ 32B Abliterated",
      "k": "local",
      "tag": "24 GB",
      "sub": "free & offline",
      "vr": 24,
      "d": "Strong at reasoning and math, no refusals.",
      "w": "Strong at reasoning and math, no refusals. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as apache-2.0.",
      "u": "https://huggingface.co/huihui-ai/QwQ-32B-abliterated",
      "ul": "Open on Hugging Face",
      "repo": "huihui-ai/QwQ-32B-abliterated",
      "f": [
        [
          "GPU memory",
          "24 GB"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "apache-2.0"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for QwQ 32B Abliterated.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/huihui-ai/QwQ-32B-abliterated"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "llama-3-3-70b",
      "n": "Llama 3.3 70B Instruct Abliterated",
      "k": "local",
      "tag": "Big rig",
      "sub": "free & offline",
      "vr": 48,
      "d": "The heavy one, for multi-GPU setups.",
      "w": "The heavy one, for multi-GPU setups. Open weights you download and run on your own machine, so nothing you type leaves your PC. The model card lists the license as llama3.3.",
      "u": "https://huggingface.co/huihui-ai/Llama-3.3-70B-Instruct-abliterated",
      "ul": "Open on Hugging Face",
      "repo": "huihui-ai/Llama-3.3-70B-Instruct-abliterated",
      "f": [
        [
          "GPU memory",
          "Big rig, multi GPU"
        ],
        [
          "Weights",
          "Hugging Face"
        ],
        [
          "License",
          "llama3.3"
        ],
        [
          "Runs in",
          "LM Studio, Ollama"
        ]
      ],
      "steps": [
        "LM Studio",
        [
          "Open LM Studio and go to Discover.",
          "Search for Llama 3.3 70B Instruct Abliterated.",
          "Download a GGUF quant of it.",
          "Load it and start a chat."
        ]
      ],
      "code": [
        "Ollama",
        "bash",
        "ollama run hf.co/huihui-ai/Llama-3.3-70B-Instruct-abliterated"
      ],
      "note": "Ollama runs a GGUF repo. The official repository publishes safetensors, not GGUF, so a GGUF repo may be needed. If that id does not load, use the same ollama run hf.co/<org>/<repo> form with a GGUF repo of this model.",
      "old": 1,
      "free": 1
    },
    {
      "id": "chatrxl-uncensored",
      "n": "ChatrXL Uncensored",
      "k": "image",
      "tag": "free · 18+",
      "sub": "6.94 GB SDXL",
      "d": "Two standalone SDXL and Pony family checkpoints from ChatR Labs, a 20 step quality build and an 8 step DMD2 fast build.",
      "w": "ChatR Labs' ChatrXL Uncensored, two complete FP16 checkpoints with the VAE and both text encoders included. The card says the release adds no prompt filter or output safety checker, and tags it not for all audiences. Published 25 Nov 2026.",
      "u": "https://huggingface.co/chatrlabs/ChatrXL-Uncensored",
      "ul": "Download on Hugging Face",
      "repo": "chatrlabs/ChatrXL-Uncensored",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "File",
          "6.94 GB FP16 each"
        ],
        [
          "Builds",
          "20 step, 8 step DMD2"
        ],
        [
          "Family",
          "SDXL, Pony"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download chatrxl-uncensored-fp16.safetensors from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "noct-q-qwen-image-2-1",
      "n": "Noct Q Qwen Image 2.1 Uncensored",
      "k": "image",
      "tag": "free · 18+",
      "sub": "7.26 GB int8",
      "d": "A photoreal uncensored merge of Qwen Image 2.1 that also edits images. About 192K downloads.",
      "w": "Noctaluna's Noct Q, a merge on Qwen/Qwen-Image-2.1 shipped as 7.26 GB int8 files for ComfyUI. The card says V4 renders explicit scenes as asked three times as often as V3, and the same files do image editing. Tagged not for all audiences. License qwen research.",
      "u": "https://huggingface.co/Noctaluna/Noct-Q-Uncensored-Qwen-Image-2.1",
      "ul": "Download on Hugging Face",
      "repo": "Noctaluna/Noct-Q-Uncensored-Qwen-Image-2.1",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "File",
          "7.26 GB int8, V4"
        ],
        [
          "Cards",
          "8 to 12 GB per card"
        ],
        [
          "License",
          "qwen research"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download NoctQ_V4_int8_convrot.safetensors from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "ltx-2-5-uncensored-video",
      "n": "LTX 2.5 Uncensored Turbo v1.1",
      "k": "image",
      "tag": "video · 18+",
      "sub": "14.18 GB Q4_K_M",
      "d": "An uncensored video model: LTX Video 2.5 with NSFW and speed LoRAs baked in. Text, image and audio to video.",
      "w": "ChrisColeTech's LTX Video 2.5 Extreme Uncensored Turbo v1.1, with the Eros10 NSFW LoRA, a DMD distilled LoRA and others merged in, plus an uncensored Gemma 4 12B text encoder. The repo has FP8 safetensors and GGUF builds from 14.18 GB Q4_K_M. Tagged not for all audiences. About 198K downloads.",
      "u": "https://huggingface.co/ChrisColeTech/LTX-2.5-uncensored-v1.1-FP8",
      "ul": "Download on Hugging Face",
      "repo": "ChrisColeTech/LTX-2.5-uncensored-v1.1-FP8",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Smallest GGUF",
          "14.18 GB Q4_K_M"
        ],
        [
          "Modes",
          "Text, image, audio to video"
        ],
        [
          "Type",
          "Video model"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download split/diffusion_models/ltx25_uncensored_v1.1-Q4_K_M.gguf from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "qwen-image-2-1-uncensored-omni",
      "n": "Qwen Image 2.1 Uncensored Omni",
      "k": "image",
      "tag": "free · 4.47 GB",
      "sub": "Nov 2026",
      "d": "Uncensored Qwen Image 2.1 for text to image and image editing. Q4 GGUF is 4.47 GB. About 1.47M downloads.",
      "w": "ChatR Labs' Uncensored Omni adapter merged into Qwen Image 2.1 at weight 1.0, shipped as quantized transformer weights: GGUF from Q4_0 up to BF16, plus NF4, NVFP4 and FP8 builds. Published 3 Nov 2026.",
      "u": "https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized",
      "ul": "Download on Hugging Face",
      "repo": "chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Smallest GGUF",
          "4.2 GB Q4_0"
        ],
        [
          "Q4_K_M",
          "4.47 GB"
        ],
        [
          "Does",
          "Text to image, editing"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download qwen-image-2.1-step90000-Q4_K_M.gguf from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "z-image-turbo-nsfw-v2",
      "n": "Z Image Turbo NSFW v2",
      "k": "image",
      "tag": "free · 18+",
      "sub": "7.22 GB Q8_0",
      "d": "An NSFW finetune of Z Image Turbo in one 7.22 GB GGUF. Turbo means few steps, so it is quick.",
      "w": "A Q8_0 GGUF conversion of tewea's z_image_turbo_bf16_nsfw v2, made with city96's ComfyUI-GGUF tools. The card says the base is an NSFW finetune of Z Image Turbo, adults only. License apache-2.0.",
      "u": "https://huggingface.co/lesliemore/z-image-turbo-nsfw-v2-GGUF",
      "ul": "Download on Hugging Face",
      "repo": "lesliemore/z-image-turbo-nsfw-v2-GGUF",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "File",
          "7.22 GB Q8_0"
        ],
        [
          "Base",
          "Z Image Turbo"
        ],
        [
          "License",
          "apache-2.0"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download z_image_nsfw_v2-Q8_0.gguf from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "krea-2-nsfw-uncensored",
      "n": "Krea 2 NSFW Uncensored Complete",
      "k": "image",
      "tag": "free · 18+",
      "sub": "all files in one repo",
      "d": "A Krea 2 Turbo mix plus an abliterated text encoder and VAE, all in one repo. Tagged not for all audiences.",
      "w": "Built on krea/Krea-2-Turbo. The repo holds a 13.49 GB FP8 Moody Krea2 Mix v3 model, a 4.83 GB abliterated Qwen3 VL 4B text encoder for ComfyUI and a 0.25 GB VAE. License apache-2.0.",
      "u": "https://huggingface.co/Quiho/Krea2_NSFW_Uncensored_Complete",
      "ul": "Download on Hugging Face",
      "repo": "Quiho/Krea2_NSFW_Uncensored_Complete",
      "f": [
        [
          "Price",
          "Free download"
        ],
        [
          "Model",
          "13.49 GB FP8"
        ],
        [
          "Text encoder",
          "4.83 GB, abliterated"
        ],
        [
          "Base",
          "Krea 2 Turbo"
        ]
      ],
      "adult": 1,
      "free": 1,
      "new": 1,
      "steps": [
        "ComfyUI",
        [
          "Download moodyKrea2Mix_v3-Global-FP8.safetensors from the repo.",
          "GGUF files need the ComfyUI-GGUF custom node; safetensors go in models/diffusion_models or checkpoints as the card says.",
          "Load it with the matching text encoder and VAE from the base model.",
          "Running it yourself means no hosted content filter."
        ]
      ]
    },
    {
      "id": "noobai-xl-1-1",
      "n": "NoobAI XL 1.1",
      "k": "image",
      "tag": "18+ tagged",
      "sub": "anime, 7.11 GB",
      "adult": 1,
      "d": "Anime checkpoint trained from Illustrious XL on the full Danbooru and e621 sets. Hugging Face tags it not for all audiences.",
      "w": "Laxhar Dream Lab's NoobAI XL 1.1, an image model built on Illustrious XL and trained on the latest full Danbooru and e621 datasets with native tag captions. The repo carries the Hugging Face not for all audiences tag. License: fair ai public license 1.0 sd with extra terms on the card.",
      "u": "https://huggingface.co/Laxhar/noobai-XL-1.1",
      "ul": "Open on Hugging Face",
      "repo": "Laxhar/noobai-XL-1.1",
      "f": [
        [
          "Style",
          "Anime, tag prompts"
        ],
        [
          "File",
          "7.11 GB safetensors"
        ],
        [
          "Base",
          "Illustrious XL"
        ],
        [
          "License",
          "FAIPL 1.0 SD"
        ]
      ],
      "steps": [
        "ComfyUI or Forge",
        [
          "Download NoobAI-XL-v1.1.safetensors from the link.",
          "Put it in ComfyUI/models/checkpoints, or models/Stable-diffusion in Forge.",
          "Pick it in the checkpoint loader and write your prompt.",
          "Running it yourself means no hosted content filter in the way."
        ]
      ],
      "old": 1,
      "free": 1
    },
    {
      "id": "realvisxl-v5",
      "n": "RealVisXL V5.0",
      "k": "image",
      "tag": "photoreal",
      "sub": "SDXL, 6.94 GB",
      "adult": 1,
      "d": "A photoreal SDXL checkpoint. The card says it can produce SFW and NSFW images.",
      "w": "SG161222's RealVisXL V5.0 is aimed at photorealism. Its model card says it can produce SFW and NSFW images of decent quality. The fp16 file is 6.94 GB, with a 13.88 GB fp32 file too. License: openrail++.",
      "u": "https://huggingface.co/SG161222/RealVisXL_V5.0",
      "ul": "Open on Hugging Face",
      "repo": "SG161222/RealVisXL_V5.0",
      "f": [
        [
          "Style",
          "Photoreal"
        ],
        [
          "File",
          "6.94 GB fp16"
        ],
        [
          "Base",
          "SDXL"
        ],
        [
          "License",
          "openrail++"
        ]
      ],
      "steps": [
        "ComfyUI or Forge",
        [
          "Download RealVisXL_V5.0_fp16.safetensors from the link.",
          "Put it in ComfyUI/models/checkpoints, or models/Stable-diffusion in Forge.",
          "Pick it in the checkpoint loader and write your prompt.",
          "Running it yourself means no hosted content filter in the way."
        ]
      ],
      "old": 1,
      "free": 1
    },
    {
      "id": "animagine-xl-4",
      "n": "Animagine XL 4.0",
      "k": "image",
      "tag": "anime",
      "sub": "SDXL, 6.94 GB",
      "adult": 1,
      "d": "Anime SDXL checkpoint with rating tags from safe up to explicit, so you pick the level in the prompt.",
      "w": "Cagliostro Lab's Animagine XL 4.0, an anime model on SDXL. The card lists four rating tags you can put in the prompt: safe, sensitive, nsfw and explicit. It ships a regular and an optimized file, each 6.94 GB. License: openrail++.",
      "u": "https://huggingface.co/cagliostrolab/animagine-xl-4.0",
      "ul": "Open on Hugging Face",
      "repo": "cagliostrolab/animagine-xl-4.0",
      "f": [
        [
          "Style",
          "Anime, tag prompts"
        ],
        [
          "File",
          "6.94 GB"
        ],
        [
          "Base",
          "SDXL"
        ],
        [
          "License",
          "openrail++"
        ]
      ],
      "steps": [
        "ComfyUI or Forge",
        [
          "Download animagine-xl-4.0-opt.safetensors from the link.",
          "Put it in ComfyUI/models/checkpoints, or models/Stable-diffusion in Forge.",
          "Pick it in the checkpoint loader and write your prompt.",
          "Running it yourself means no hosted content filter in the way."
        ]
      ],
      "old": 1,
      "free": 1
    },
    {
      "id": "cyberrealistic-pony",
      "n": "CyberRealistic Pony v18",
      "k": "image",
      "tag": "realistic pony",
      "sub": "6.78 GB fp16",
      "adult": 1,
      "d": "Mixes Pony Diffusion's range with CyberRealistic's photoreal look. Uses Pony score tags.",
      "w": "CyberRealistic Pony blends Pony Diffusion with the realism of CyberRealistic, from cute to bold in the publisher's words. Version 18.0 is on Civitai as a 6.78 GB fp16 file and a 13.55 GB fp32 file. The publisher suggests DPM++ SDE Karras or DPM++ 2M Karras at 30 plus steps.",
      "u": "https://civitai.com/models/443821",
      "ul": "Open on Civitai",
      "f": [
        [
          "Style",
          "Photoreal, Pony tags"
        ],
        [
          "File",
          "6.78 GB fp16"
        ],
        [
          "Base",
          "Pony"
        ],
        [
          "Steps",
          "30+ suggested"
        ]
      ],
      "steps": [
        "ComfyUI or Forge",
        [
          "Download CyberRealisticPony_V18.0_F16.safetensors from the link.",
          "Put it in ComfyUI/models/checkpoints, or models/Stable-diffusion in Forge.",
          "Pick it in the checkpoint loader and write your prompt.",
          "Running it yourself means no hosted content filter in the way."
        ]
      ],
      "old": 1,
      "free": 1
    },
    {
      "id": "glm-4-7-flash-heretic",
      "n": "GLM 4.7 Flash Heretic",
      "k": "hosted",
      "tag": "$0.07 / $0.40",
      "sub": "per 1M in / out",
      "pin": 0.07,
      "prov": "Venice",
      "d": "Community abliterated GLM 4.7 Flash, the lowest input price here.",
      "w": "A community abliterated version of Z.AI GLM 4.7 Flash, a fast mixture of experts model with reasoning and tool use.",
      "u": "https://venice.ai/chat?model=olafangensan-glm-4.7-flash-heretic",
      "ul": "Open in Venice chat",
      "f": [
        [
          "Cheapest host",
          "Venice"
        ],
        [
          "Price per 1M",
          "$0.07 in · $0.40 out"
        ],
        [
          "Context",
          "200K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "Venice",
          "a": "API and browser chat",
          "id": "olafangensan-glm-4.7-flash-heretic",
          "i": "$0.07",
          "o": "$0.40",
          "c": "200K",
          "src": "https://venice.ai/models/olafangensan-glm-4-7-flash-heretic"
        }
      ],
      "cheapest": "Venice is the only host found for this model. It charges $0.07 per 1M input tokens and $0.40 per 1M output tokens. You can open it in the Venice browser chat or call the API with a key. Venice model pages say new Venice accounts include a free daily allowance and 500 welcome credits, with no credit card required.",
      "code": [
        "Venice API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.venice.ai/api/v1\",\n    api_key=\"YOUR_VENICE_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"olafangensan-glm-4.7-flash-heretic\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Open weights on Hugging Face",
          "https://huggingface.co/Olafangensan/GLM-4.7-Flash-heretic"
        ]
      ]
    },
    {
      "id": "ling-3-2-flash-uncensored",
      "n": "Ling 3.2 Flash Uncensored",
      "k": "hosted",
      "tag": "$0.232 / $0.792",
      "sub": "per 1M in / out",
      "pin": 0.232,
      "prov": "NanoGPT",
      "d": "Uncensored Ling 3.2 Flash with a 1M token context.",
      "w": "Lyber's uncensored version of inclusionAI Ling 3.2 Flash, with thinking on by default, tool calling and image input.",
      "u": "https://nano-gpt.com/models/text/lyber/ling-3.2-flash-abliterated",
      "ul": "Open on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "NanoGPT"
        ],
        [
          "Price per 1M",
          "$0.232 in · $0.792 out"
        ],
        [
          "Context",
          "1M"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "NanoGPT",
          "a": "API and web chat",
          "id": "lyber/ling-3.2-flash-abliterated",
          "i": "$0.232",
          "o": "$0.792",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/lyber/ling-3.2-flash-abliterated"
        }
      ],
      "cheapest": "NanoGPT is the only host found for this model, at $0.232 per 1M input tokens and $0.792 per 1M output tokens. NanoGPT lists it as not included in its Pro subscription, so it bills from your balance. API calls need a NanoGPT key.",
      "code": [
        "NanoGPT API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.nano-gpt.com/api/v1\",\n    api_key=\"YOUR_NANOGPT_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"lyber/ling-3.2-flash-abliterated\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ]
    },
    {
      "id": "deepseek-v4-pro-qwen3-5-9b-heretic",
      "n": "DeepSeek V4 Pro Qwen3.5 9B Uncensored Heretic",
      "k": "hosted",
      "tag": "$0.28 / $0.28",
      "sub": "per 1M in / out",
      "pin": 0.28,
      "prov": "NanoGPT",
      "d": "A small 9B uncensored reasoning distill, hosted.",
      "w": "xtools-at's uncensored Heretic version of a Qwen3.5 9B model distilled from DeepSeek V4 Pro. It answers directly, without a thinking phase.",
      "u": "https://nano-gpt.com/models/text/xtools-at/deepseek-v4-pro-qwen3.5-9b-uncensored-heretic",
      "ul": "Open on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "NanoGPT"
        ],
        [
          "Price per 1M",
          "$0.28 in · $0.28 out"
        ],
        [
          "Context",
          "32K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "NanoGPT",
          "a": "API and web chat",
          "id": "xtools-at/deepseek-v4-pro-qwen3.5-9b-uncensored-heretic",
          "i": "$0.28",
          "o": "$0.28",
          "c": "32K",
          "src": "https://nano-gpt.com/models/text/xtools-at/deepseek-v4-pro-qwen3.5-9b-uncensored-heretic"
        }
      ],
      "cheapest": "NanoGPT is the only host found for this model, at $0.28 per 1M input tokens and $0.28 per 1M output tokens. NanoGPT lists it as not included in its Pro subscription. API calls need a NanoGPT key.",
      "code": [
        "NanoGPT API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.nano-gpt.com/api/v1\",\n    api_key=\"YOUR_NANOGPT_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"xtools-at/deepseek-v4-pro-qwen3.5-9b-uncensored-heretic\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Open weights on Hugging Face",
          "https://huggingface.co/xtools-at/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic"
        ]
      ]
    },
    {
      "id": "gemma-4-31b-gembrain-heretic",
      "n": "Gemma 4 31B Gembrain Uncensored Heretic",
      "k": "hosted",
      "tag": "$0.306 / $0.306",
      "sub": "per 1M in / out",
      "pin": 0.306,
      "prov": "NanoGPT",
      "d": "Uncensored Gemma 4 31B creative finetune.",
      "w": "A community uncensored Heretic finetune of Gemma 4 31B, made for expressive writing, roleplay and multimodal chat.",
      "u": "https://nano-gpt.com/models/text/Gemma-4-31B-Gembrain-uncensored-heretic",
      "ul": "Open on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "NanoGPT"
        ],
        [
          "Price per 1M",
          "$0.306 in · $0.306 out"
        ],
        [
          "Context",
          "262K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "NanoGPT",
          "a": "API and web chat",
          "id": "Gemma-4-31B-Gembrain-uncensored-heretic",
          "i": "$0.306",
          "o": "$0.306",
          "c": "262K",
          "src": "https://nano-gpt.com/models/text/Gemma-4-31B-Gembrain-uncensored-heretic"
        }
      ],
      "cheapest": "On pay as you go, NanoGPT charges $0.306 per 1M input tokens and $0.306 per 1M output tokens. NanoGPT lists this model as included in its Pro subscription, which costs $12 a month and covers included open source models up to a weekly input allowance. API calls need a NanoGPT key.",
      "code": [
        "NanoGPT API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.nano-gpt.com/api/v1\",\n    api_key=\"YOUR_NANOGPT_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"Gemma-4-31B-Gembrain-uncensored-heretic\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Open weights on Hugging Face",
          "https://huggingface.co/llmfan46/Gemma-4-Gembrain-31B-it-uncensored-heretic"
        ]
      ]
    },
    {
      "id": "glm-4-6-derestricted-v5",
      "n": "GLM 4.6 Derestricted v5",
      "k": "hosted",
      "tag": "$0.40 / $1.50",
      "sub": "per 1M in / out",
      "pin": 0.4,
      "prov": "NanoGPT",
      "d": "Derestricted GLM 4.6 for writing and roleplay.",
      "w": "A derestricted GLM 4.6 tuned for open ended creative writing and roleplay, with relaxed filters.",
      "u": "https://nano-gpt.com/models/text/GLM-4.6-Derestricted-v5",
      "ul": "Open on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "NanoGPT"
        ],
        [
          "Price per 1M",
          "$0.40 in · $1.50 out"
        ],
        [
          "Context",
          "131K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "NanoGPT",
          "a": "API and web chat",
          "id": "GLM-4.6-Derestricted-v5",
          "i": "$0.40",
          "o": "$1.50",
          "c": "131K",
          "src": "https://nano-gpt.com/models/text/GLM-4.6-Derestricted-v5"
        }
      ],
      "cheapest": "On pay as you go, NanoGPT charges $0.40 per 1M input tokens and $1.50 per 1M output tokens. NanoGPT lists this model as included in its Pro subscription, which costs $12 a month and covers included open source models up to a weekly input allowance. API calls need a NanoGPT key.",
      "code": [
        "NanoGPT API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.nano-gpt.com/api/v1\",\n    api_key=\"YOUR_NANOGPT_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"GLM-4.6-Derestricted-v5\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ]
    },
    {
      "id": "venice-role-play-uncensored",
      "n": "Venice Role Play Uncensored",
      "k": "hosted",
      "tag": "$0.50 / $2.00",
      "sub": "per 1M in / out",
      "pin": 0.5,
      "prov": "Venice",
      "d": "Venice's uncensored 24B model made for roleplay.",
      "w": "Venice's fine tuned 24B roleplay model, built for expressive, low refusal character interactions. This is a different model from Venice Uncensored 1.2.",
      "u": "https://venice.ai/chat?model=venice-uncensored-role-play",
      "ul": "Open in Venice chat",
      "f": [
        [
          "Cheapest host",
          "Venice"
        ],
        [
          "Price per 1M",
          "$0.50 in · $2.00 out"
        ],
        [
          "Context",
          "128K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "Venice",
          "a": "API and browser chat",
          "id": "venice-uncensored-role-play",
          "i": "$0.50",
          "o": "$2.00",
          "c": "128K",
          "src": "https://venice.ai/models/venice-uncensored-role-play"
        }
      ],
      "cheapest": "Venice is the only host found for this model. It charges $0.50 per 1M input tokens and $2 per 1M output tokens. You can open it in the Venice browser chat or call the API with a key. Venice model pages say new Venice accounts include a free daily allowance and 500 welcome credits, with no credit card required.",
      "code": [
        "Venice API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.venice.ai/api/v1\",\n    api_key=\"YOUR_VENICE_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"venice-uncensored-role-play\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ]
    },
    {
      "id": "qwen-3-6-plus-uncensored",
      "n": "Qwen 3.6 Plus Uncensored",
      "k": "hosted",
      "tag": "$0.625 / $3.75",
      "sub": "per 1M in / out",
      "pin": 0.625,
      "prov": "Venice",
      "d": "Uncensored Qwen 3.6 Plus reasoning model.",
      "w": "An uncensored variant of Alibaba's Qwen 3.6 Plus, a reasoning model with function calling, image input and a 1M token context.",
      "u": "https://venice.ai/chat?model=qwen-3-6-plus",
      "ul": "Open in Venice chat",
      "f": [
        [
          "Cheapest host",
          "Venice"
        ],
        [
          "Price per 1M",
          "$0.625 in · $3.75 out"
        ],
        [
          "Context",
          "1M"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "Venice",
          "a": "API and browser chat",
          "id": "qwen-3-6-plus",
          "i": "$0.625",
          "o": "$3.75",
          "c": "1M",
          "src": "https://venice.ai/models/qwen-3-6-plus"
        }
      ],
      "cheapest": "Venice is the only host found for this model. It charges $0.625 per 1M input tokens and $3.75 per 1M output tokens. Above 256K tokens of context, Venice lists higher rates of $2.50 input and $7.50 output. You can open it in the Venice browser chat or call the API with a key. Venice model pages say new Venice accounts include a free daily allowance and 500 welcome credits, with no credit card required.",
      "code": [
        "Venice API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.venice.ai/api/v1\",\n    api_key=\"YOUR_VENICE_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"qwen-3-6-plus\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ]
    },
    {
      "id": "qwen-2-5-32b-abliterated",
      "n": "Qwen 2.5 32B Instruct Abliterated",
      "k": "hosted",
      "tag": "$0.70 / $0.70",
      "sub": "per 1M in / out",
      "pin": 0.7,
      "prov": "NanoGPT",
      "d": "Abliterated Qwen 2.5 32B Instruct.",
      "w": "huihui.ai's uncensored version of Qwen 2.5 32B Instruct, with the restrictions removed.",
      "u": "https://nano-gpt.com/models/text/huihui-ai/Qwen2.5-32B-Instruct-abliterated",
      "ul": "Open on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "NanoGPT"
        ],
        [
          "Price per 1M",
          "$0.70 in · $0.70 out"
        ],
        [
          "Context",
          "32K"
        ],
        [
          "Hosts listed",
          "1"
        ]
      ],
      "hosts": [
        {
          "h": "NanoGPT",
          "a": "API and web chat",
          "id": "huihui-ai/Qwen2.5-32B-Instruct-abliterated",
          "i": "$0.70",
          "o": "$0.70",
          "c": "32K",
          "src": "https://nano-gpt.com/models/text/huihui-ai/Qwen2.5-32B-Instruct-abliterated"
        }
      ],
      "cheapest": "On pay as you go, NanoGPT charges $0.70 per 1M input tokens and $0.70 per 1M output tokens. NanoGPT lists this model as included in its Pro subscription, which costs $12 a month and covers included open source models up to a weekly input allowance. API calls need a NanoGPT key.",
      "code": [
        "NanoGPT API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.nano-gpt.com/api/v1\",\n    api_key=\"YOUR_NANOGPT_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"huihui-ai/Qwen2.5-32B-Instruct-abliterated\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Open weights on Hugging Face",
          "https://huggingface.co/huihui-ai/Qwen2.5-32B-Instruct-abliterated"
        ]
      ]
    },
    {
      "id": "kimi-k3-1-pro-uncensored",
      "n": "Kimi K3.1 Pro Uncensored and Abliterated",
      "k": "hosted",
      "tag": "$1.00 / $5.00",
      "sub": "per 1M in / out",
      "pin": 1.0,
      "prov": "Venice",
      "d": "Refusal removed Kimi K3.1 Pro from several hosts.",
      "w": "Refusal removed versions of Moonshot AI's Kimi K3.1 Pro, a multimodal reasoning model with a 1M token context. Several hosts serve their own abliterated build.",
      "u": "https://nano-gpt.com/models/text/yetalabs/kimi-k3.1-pro-abliterated",
      "ul": "Open the YetaLabs build on NanoGPT",
      "f": [
        [
          "Cheapest host",
          "Venice"
        ],
        [
          "Price per 1M",
          "$1.00 in · $5.00 out"
        ],
        [
          "Context",
          "1M"
        ],
        [
          "Hosts listed",
          "6"
        ]
      ],
      "hosts": [
        {
          "h": "Venice",
          "a": "Obliteratus Kimi K3.1 Pro",
          "id": "obliteratus-kimi-k3-1-pro",
          "i": "$1.00",
          "o": "$5.00",
          "c": "1M",
          "src": "https://venice.ai/models"
        },
        {
          "h": "NanoGPT",
          "a": "Kimi K3.1 Pro Abliterated by YetaLabs",
          "id": "yetalabs/kimi-k3.1-pro-abliterated",
          "i": "$1.40",
          "o": "$2.80",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/yetalabs/kimi-k3.1-pro-abliterated"
        },
        {
          "h": "AI/ML API",
          "a": "Kimi K3.1 Pro Uncensored",
          "id": "aimlapi/kimi-k3.1-pro-uncensored",
          "i": "$1.50",
          "o": "$3.00",
          "c": "1M",
          "src": "https://aimlapi.com/models/aimlapi-kimi-k3-1-pro-uncensored"
        },
        {
          "h": "NanoGPT",
          "a": "Obliteratus Kimi K3.1 Pro",
          "id": "obliteratus/kimi-k3.1-pro-obliterated",
          "i": "$2.00",
          "o": "$10.00",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/obliteratus/kimi-k3.1-pro-obliterated"
        },
        {
          "h": "NanoGPT",
          "a": "Kimi K3.1 Pro Uncensored by Astorias",
          "id": "astorias/kimi-k3.1-pro-uncensored",
          "i": "$2.60",
          "o": "$12.50",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/astorias/kimi-k3.1-pro-uncensored"
        },
        {
          "h": "NanoGPT",
          "a": "Kimi K3.1 Pro Abliterated by Lyber",
          "id": "lyber/kimi-k3.1-pro-abliterated",
          "i": "$4.00",
          "o": "$15.00",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/lyber/kimi-k3.1-pro-abliterated"
        }
      ],
      "cheapest": "These are separate abliterated builds, so answers can differ between hosts. For input heavy work, Venice has the lowest input price at $1 per 1M tokens, with $5 per 1M output tokens. For output heavy work, the YetaLabs build on NanoGPT has the lowest output price at $2.80 per 1M tokens, with $1.40 per 1M input tokens. Every API option here needs the host's API key.",
      "code": [
        "Venice API, Obliteratus build, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.venice.ai/api/v1\",\n    api_key=\"YOUR_VENICE_API_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"obliteratus-kimi-k3-1-pro\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ],
      "links": [
        [
          "Open weights on Hugging Face",
          "https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED"
        ]
      ]
    },
    {
      "id": "ergo-1-0-uncensored",
      "n": "Ergo 1.0 Uncensored",
      "k": "hosted",
      "tag": "$1.10 / $3.33",
      "sub": "per 1M in / out",
      "pin": 1.1,
      "prov": "AI/ML API",
      "d": "Refusal removed Amazon Ergo for coding agents.",
      "w": "A refusal removed version of Amazon Ergo 1.0, an open weight mixture of experts model for coding agents, with a 1M token context.",
      "u": "https://aimlapi.com/models/aimlapi-ergo-1-0-uncensored",
      "ul": "Open on AI/ML API",
      "f": [
        [
          "Cheapest host",
          "AI/ML API"
        ],
        [
          "Price per 1M",
          "$1.10 in · $3.33 out"
        ],
        [
          "Context",
          "1M"
        ],
        [
          "Hosts listed",
          "2"
        ]
      ],
      "hosts": [
        {
          "h": "AI/ML API",
          "a": "Ergo 1.0 Uncensored",
          "id": "aimlapi/ergo-1.0-uncensored",
          "i": "$1.10",
          "o": "$3.33",
          "c": "1M",
          "src": "https://aimlapi.com/models/aimlapi-ergo-1-0-uncensored"
        },
        {
          "h": "NanoGPT",
          "a": "Ergo Abliterated by Lyber",
          "id": "lyber/ergo-abliterated",
          "i": "$1.10",
          "o": "$3.33",
          "c": "1M",
          "src": "https://nano-gpt.com/models/text/lyber/ergo-abliterated"
        }
      ],
      "cheapest": "Both hosts charge the same list price, $1.10 per 1M input tokens and $3.33 per 1M output tokens, so pick the one where you already have an account. Both need an API key. NanoGPT lists its Ergo build as not included in its Pro subscription.",
      "code": [
        "AI/ML API, OpenAI compatible",
        "python",
        "from openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"https://api.aimlapi.com/v1\",\n    api_key=\"YOUR_AIMLAPI_KEY\",\n)\nr = client.chat.completions.create(\n    model=\"aimlapi/ergo-1.0-uncensored\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(r.choices[0].message.content)"
      ]
    }
  ]
};
