# Awesome Free AI Video 🎬

**Every AI video and image tool you can use for free, with the real limits. Checked by hand, dated, no affiliate links.**

[![GitHub stars](https://img.shields.io/github/stars/abdureda1999-ai/awesome-free-ai-video?style=for-the-badge&logo=github&label=Star&color=0055FF)](https://github.com/abdureda1999-ai/awesome-free-ai-video/stargazers) [![Instagram](https://img.shields.io/badge/Instagram-@abdesigner226-111318?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abdesigner226)

🌐 **[Open the website](https://abdureda1999-ai.github.io/awesome-free-ai-video/)** · [العربي 🇪🇬](README.ar.md) · Last full check: **2026-12-22** · [Something changed? Open a PR](CONTRIBUTING.md)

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

<!-- TOOLS:START -->
## 🎥 Video: free credits that refresh every day

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Google Flow](https://labs.google/flow) | **50 credits/day** | One shared pool, refreshed by your first generation of the day; unused credits don't roll over. Upgrading removes them. Veo 3.1 Lite costs 10 credits, so 5 short clips a day. Omni Flash 1.2 costs 1 credit/second at 360p (up to 50 seconds a day) or 3 at 720p. Free users may not be able to generate at peak hours (about 2–5 PM UTC). 18+ only. | ✅ [source](https://support.google.com/flow/answer/16526234) |
| [Dreamina](https://dreamina.capcut.com) | **120 credits/day (can vary)** | Seedance models (CapCut / ByteDance). Watermark-free download is paid. Not every free account gets every Seedance 2.5 mode. The official page gives no numbers per country; users have reported 105 in the UK and 225 in Australia, Japan and Indonesia. | ✅ [source](https://dreamina.capcut.com/ai-video/free-image-to-video-generator-credits-faq) |
| [PixVerse](https://pixverse.ai) | **Up to 60 credits/day + sign-up credits** | Daily credits come on your first login after 00:00 UTC and expire the same day. PixVerse pages differ on the free numbers (another page says 60 at sign-up + 30/day). ~1–2 short clips a day. Watermarked, low resolution. | ✅ [source](https://pixverse.ai/en/help-center/credits) |

## 📅 Video: free credits that refresh every month

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Google Vids](https://vids.google.com) | **60 seconds of AI video clips/month** | Personal Google accounts. Resets on the 1st of each month. Separate 50 credits/month for other AI features in Vids. | ✅ [source](https://support.google.com/docs/answer/15609411) |
| [Vidu](https://www.vidu.com) | **40 credits/month** | Vidu's own pages differ: a May 2026 blog post says 80 a month plus free off-peak generation. Watermarked. Users report the daily login bonus was removed. | ✅ [source](https://www.vidu.com/ai-video-generator) |

## 🎁 Video: one-time free credits

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [LobbyClip](https://www.lobbyclip.com/) | **One lifetime 3-second, 480p video per eligible Google account** | Two-photo Hotel Lobby-style duo clips for friends, couples and pets. Submit 16:00–10:00 next day, Beijing time (UTC+8), only when generation and capacity are available. A trial is reserved on submission, even for failed or uncertain tasks. No card needed for this trial; more videos, longer durations and 720p require paid credits. Documentation review only; no generation or regional eligibility test. | ✅ [source](https://www.lobbyclip.com/) |
| [Kling](https://klingai.com) | **Limited-time sign-up credits, amount not published** | The official plans page lists no monthly credits for the free Basic plan and labels daily credits as a subscriber benefit. Blogs still report 66 free credits. Watermarked, no commercial use, no 1080p. | ✅ [source](https://kling.ai/app/membership/membership-plan) |
| [Runway](https://runway.com) | **125 credits, once** | No refresh, but they don't expire. Does not include Gen-4.5. Watermarked. | ✅ [source](https://runway.com/pricing) |
| [Hailuo (MiniMax)](https://hailuoai.video) | **~150–200 welcome credits** | Hailuo's terms confirm they are one-time and expire 3 days after you get them, but don't give the amount. 720p, watermarked. | ⚠️ |
| [Higgsfield](https://higgsfield.ai) | **0 credits/month on the free plan** | Free generations come from promos (e.g. free tries of new models). Watermark, 1 job at a time. | ✅ [source](https://higgsfield.ai/creator-hub/help-center/plans/what-does-the-free-plan-include) |

## 📱 Video: free inside an app

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Meta AI Vibes](https://ai.meta.com/vibes/) | **Free, limits not published** | In the Meta AI app and meta.ai. Share straight to Instagram/Facebook Reels. A paid tier has been reported. | ⚠️ |

## 💻 Unlimited: run it on your own computer

Free forever, no watermark, nothing uploaded. You need an NVIDIA GPU. The easiest way in is [ComfyUI](https://github.com/comfyanonymous/ComfyUI). No GPU? Most of these also run on rented cloud GPUs for cents per clip.

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | **Unlimited · 24 GB VRAM (5B model)** | Apache 2.0, truly open. The 5B model runs on a 24 GB card like the RTX 4090; the 14B models need 80 GB. Offload options cut memory use. Easiest via ComfyUI. | ✅ [source](https://github.com/Wan-Video/Wan2.2) |
| [LTX-2.5](https://github.com/Lightricks/LTX-2) | **Unlimited · free under $10M yearly revenue** | LTX-2.5 (released 2026-08-11) is now Lightricks' recommended model; the old LTX-Video repo is legacy. Companies with $10M+ yearly revenue need a paid license. Makes audio + video together. No official minimum VRAM; the download is about 66 GB, and fp8 + offload options cut memory use. | ✅ [source](https://github.com/Lightricks/LTX-2) |
| [HunyuanVideo 1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) | **Unlimited · 14 GB VRAM (with offloading)** | 14 GB is the official minimum with model offloading on; more memory runs faster. Custom Tencent license, excludes EU/UK/South Korea. Most cinematic look. | ✅ [source](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) |

## 🖼️ Images: free starting frames

Image-to-video usually beats text-to-video. Make the first frame free, then animate it.

| Tool | Free allowance | Good to know | Status |
|---|---|---|---|
| [Gemini (Nano Banana)](https://gemini.google.com) | **~8–20 images/day** | Best free quality. Google lowered the cap in 2026, so numbers vary. | ⚠️ |
| [Leonardo](https://leonardo.ai) | **150 tokens/day** | Tokens reset every 24 hours and unused ones don't carry over. The help page doesn't say whether free images can be used commercially. | ✅ [source](https://intercom.help/leonardo-ai/en/articles/9044700-tokens-faq) |
| [Bing Image Creator](https://www.bing.com/images/create) | **15 fast/day, then unlimited standard speed** | Fast creations refresh every day. Signed-out guests get 10 fast. Lowered from 25 in May 2026. | ✅ [source](https://www.bing.com/images/create/help) |
| [ChatGPT](https://chatgpt.com) | **A few images a day** | Great prompt accuracy and text. | ⚠️ |
| [Meta AI](https://meta.ai) | **Free** | Watermarked. | ⚠️ |
| [FLUX (local)](https://github.com/black-forest-labs/flux) | **Unlimited** | Runs on your GPU. Check the license of the exact model. | ✅ [source](https://github.com/black-forest-labs/flux) |

## ❌ Not free anymore

| Tool | What happened |
|---|---|
| Luma Dream Machine | As of 2026-12-04 the official pricing page lists only paid plans (Plus $30, Pro $90, Ultra $300). Luma mentions trial credits but no free plan. |
| Ideogram | Since 2026-11-26, new accounts start with zero free credits, whatever the sign-in. Older accounts that already had them keep 30 credits/week, and creator-badge accounts still get weekly credits. |
| Sora app (OpenAI) | Free generations were cut from 30 to 6 a day, then the web and app were reported shut down on 2026-04-26. |
| Grok Imagine (xAI) | Free tier lost image and video generation on 2026-03-19 (reported). Video needs SuperGrok. |
| Gemini app (video) | No free Veo video in the Gemini app itself. Use Google Flow or Google Vids instead. |

## 🆕 Latest changes

- **2026-12-22**: Kling: the official plans page lists no regular free credits, only a limited-time sign-up gift (was "66 credits")
- **2026-12-22**: Vidu: 40 free credits a month on Vidu's own page (was ~80)
- **2026-12-21**: LTX: latest model is now LTX-2.5 (was LTX-2.3); free license confirmed for companies under $10M yearly revenue
- **2026-12-21**: Leonardo: confirmed from Leonardo's help center, 150 free tokens a day
- **2026-12-04**: Luma Dream Machine: no free plan on the official pricing page anymore (~8 drafts/month → paid only)
<!-- TOOLS:END -->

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
