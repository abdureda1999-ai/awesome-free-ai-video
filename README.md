# Awesome Free AI Video 🎬

**Every AI video and image tool you can use for free, with the real limits. Checked by hand, dated, no affiliate links.**

[العربي 🇪🇬](README.ar.md) · Last full check: **2026-12-03** · [Something changed? Open a PR](CONTRIBUTING.md)

Free tiers change every few weeks. Each row says how sure we are:

- ✅ **Official**: confirmed on the company's own pricing or help page
- ⚠️ **Reported**: from several third-party reviews, numbers may differ in your account or region
- ❌ **Gone**: the free option was removed

---

## TL;DR: where to start

| If you want… | Use |
|---|---|
| Free video **every day**, best quality | **Google Flow** (50 credits/day on Veo 3.1) |
| The most free credits per day | **Dreamina** (Seedance, ~120/day in the US, varies by region) |
| Unlimited and private | **Wan 2.2** on your own GPU (16 GB VRAM) |
| Free images to start your video from | **Gemini** (Nano Banana) or **Leonardo** (150 tokens/day) |

---

## 🎥 Video: free credits that refresh every day

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Google Flow](https://labs.google/flow) | **50 credits/day** | Only for Veo 3.1 Lite, Fast and Quality. Refresh starts with your first generation of the day; unused credits don't roll over. Upgrading to a paid plan removes them. Lite ≈ 10 credits, so ~5 short clips a day. 18+ only. | ✅ [help page](https://support.google.com/flow/answer/16526234) |
| [Dreamina](https://dreamina.capcut.com) (CapCut / ByteDance) | **~120 credits/day** (US). Reported: UK 105, Australia/Japan/Indonesia 225 | Seedance models. Watermark-free download is paid. Not every free account gets every Seedance 2.5 mode. | ✅ [FAQ](https://dreamina.capcut.com/ai-video/free-image-to-video-generator-credits-faq) |
| [PixVerse](https://pixverse.ai) | **90 at sign-up + ~60/day** | ~1–2 short clips a day. Watermarked, low resolution, no commercial use. | ⚠️ |
| [Kling](https://klingai.com) | **66 credits** | Sources disagree on whether they refresh daily or monthly. 5 s max, watermarked. ~2 standard clips. | ⚠️ |

## 📅 Video: free credits that refresh every month

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Google Vids](https://vids.google.com) | **6 generations/month** | Personal Google accounts, Gemini Omni Flash model. | ⚠️ |
| [Luma Dream Machine](https://lumalabs.ai/dream-machine) | **~8 draft generations/month** | Ray3 model. 720p max, watermarked, non-commercial. | ⚠️ |
| [Vidu](https://www.vidu.com) | **~80 credits/month** + off-peak free mode | 540–720p, watermarked. Users report the daily login bonus was removed. | ⚠️ |

## 🎁 Video: one-time free credits

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Runway](https://runway.com) | **125 credits, once** | No refresh. Does **not** include Gen-4.5. Watermarked. | ✅ [help page](https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details) |
| [Hailuo](https://hailuoai.video) (MiniMax) | **~150–200 welcome credits** | Reported to expire after ~3 days, so use them right away. 720p, watermarked. | ⚠️ |
| [Higgsfield](https://higgsfield.ai) | **0 credits/month** on the free plan | Free generations come from promos (e.g. free tries of new models). Watermark, 1 job at a time. | ✅ [help page](https://higgsfield.ai/creator-hub/help-center/plans/what-does-the-free-plan-include) |

## 📱 Video: free inside an app

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Meta AI Vibes](https://ai.meta.com/vibes/) | Free, limits not published | In the Meta AI app and meta.ai. Share straight to Instagram/Facebook Reels. A paid tier for more credits has been reported. | ⚠️ |

## ❌ Not free anymore

| Tool | What happened |
|---|---|
| Sora app (OpenAI) | Free generations were cut from 30 to 6 a day, then the web and app were reported shut down on **2026-04-26**. |
| Grok Imagine (xAI) | Free tier lost image and video generation on **2026-03-19** (reported). Video needs SuperGrok. |
| Gemini app (video) | No free Veo video in the Gemini app itself. Use Google Flow or Google Vids instead. |

---

## 💻 Unlimited: run it on your own computer

Free forever, no watermark, nothing uploaded. You need an NVIDIA GPU. The easiest way in is [ComfyUI](https://github.com/comfyanonymous/ComfyUI).

| Model | VRAM | License | Best for |
|---|---|---|---|
| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | ~16 GB (works on 12 GB with trade-offs) | Apache 2.0, truly open | Best all-round local model |
| [LTX-2.3](https://github.com/Lightricks/LTX-Video) | 32 GB (distilled) | Free under $10M yearly revenue | Fast, makes **audio + video together** |
| [HunyuanVideo 1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) | ~24 GB | Custom Tencent license, excludes EU/UK/South Korea | Most cinematic look |

No GPU? Most of these also run on rented cloud GPUs for cents per clip.

---

## 🖼️ Images: free starting frames

Image-to-video usually beats text-to-video. Make the first frame free, then animate it.

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Gemini](https://gemini.google.com) (Nano Banana) | **~8–20 images/day** | Best free quality. Google lowered the cap in 2026, so numbers vary. | ⚠️ |
| [Leonardo](https://leonardo.ai) | **150 tokens/day** (~18–35 images) | No commercial use on free. | ⚠️ |
| [Bing Image Creator](https://www.bing.com/images/create) / Microsoft Designer | **~15/day** | Lowered from 25 in May 2026. | ⚠️ |
| [Ideogram](https://ideogram.ai) | Small daily/weekly credits | Best free tool for **text inside images**. | ⚠️ |
| [ChatGPT](https://chatgpt.com) | A few images a day | Great prompt accuracy and text. | ⚠️ |
| [Meta AI](https://meta.ai) | Free | Watermarked. | ⚠️ |
| [FLUX](https://github.com/black-forest-labs/flux) (local) | Unlimited | Runs on your GPU. Check the license of the exact model. | ✅ |

---

## 💡 How to get more out of free credits

1. **Make the image first, then animate it.** Free image tools are generous; video credits are not. A good first frame saves 3–4 failed video tries.
2. **Test your prompt on the cheapest mode** (Veo Lite, Luma Draft, 360p) and only spend big credits on the version that works.
3. **Use the daily ones every day.** Google Flow, Dreamina and PixVerse don't roll over. Skipping a day is losing it.
4. **Spend welcome credits right away.** Hailuo's are reported to expire in about 3 days.
5. **Check the watermark and commercial-use rules** before you post a client job. Most free tiers forbid it.
6. **Write a real camera prompt.** Lens, angle, movement and timing per second waste far fewer generations than "cinematic video of…".

---

## Contributing

Saw a number change? Found a new free tool? [Open a PR](CONTRIBUTING.md) with **a link to the official page and the date you checked**. Rows without a source stay ⚠️.

## Disclaimer

This list is not affiliated with any of the companies above and has no affiliate links. Limits are what we could confirm on the date shown; always check your own account before you plan a project around them.

---

Made by **Abdu Reda** · [@abdesigner226](https://instagram.com/abdesigner226) · also made [google-flow-mcp](https://github.com/abdureda1999-ai/google-flow-mcp) (use Google Flow from inside Claude and ChatGPT)

⭐ If this saved you credits, star the repo so others find it.

License: [CC0](LICENSE), copy anything.
