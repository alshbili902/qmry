# Background Music — إلى قمري | TO MY MOON

The background soundtrack for **إلى قمري** is powered by the official **YouTube IFrame Player API** via a single persistent player mounted in `src/app/layout.tsx` (`PersistentYouTubeHost`) and controlled by `src/lib/audio-engine.ts`.

- **Configured Source:** `https://youtu.be/jNrsUF6t-X8?si=NgBJxFMAdxWR6tJZ`
- **Video ID:** `jNrsUF6t-X8`
- **Configuration Location:** `src/config/qamari-content.ts` (`qamariConfig.audio`)
- **Behavior:** Starts strictly after user interaction, plays continuously across all scenes and 1,000 Universe routes without restarting, automatically loops from `0:00` on track end, and provides a graceful fallback link to open the original YouTube video if embedding is restricted on a device.
