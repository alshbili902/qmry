import { qamariConfig } from "@/config/qamari-content";

export type SfxKind =
  | "transition"
  | "chime"
  | "letterOpen"
  | "paper"
  | "flowerReveal"
  | "bloom"
  | "giftOpen"
  | "gift";

export type SfxType = SfxKind;
export type AudioSourceMode = "idle" | "youtube" | "unavailable";

export type ScoreMovementId =
  | "awakening"
  | "moon"
  | "story"
  | "letters"
  | "garden"
  | "memories"
  | "finale";

export interface AudioSnapshot {
  isPlaying: boolean;
  isBuffering: boolean;
  isReady: boolean;
  isMuted: boolean;
  volume: number; // 0..1
  mode: AudioSourceMode;
  hasError: boolean;
  errorMessageAr: string | null;
  youtubeUrl: string;
  trackTitleAr: string;
  movement: ScoreMovementId;
  movementTitleAr: string;
}

type Listener = (snapshot: AudioSnapshot) => void;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YT_SCRIPT_SRC = "https://www.youtube.com/iframe_api";

/**
 * Centralized Persistent YouTube IFrame Background Music Controller.
 * - Single persistent player instance across the entire Next.js App Router tree
 * - Plays exact video ID: jNrsUF6t-X8
 * - Starts strictly after explicit user gesture (no forced autoplay)
 * - Auto-restarts seamlessly on ENDED event
 * - Graceful error & embed-restriction fallback with direct YouTube link
 */
class QamariAudioEngine {
  private player: YTPlayer | null = null;
  private hostElement: HTMLElement | null = null;
  private apiLoading = false;
  private pendingPlay = false;

  private isPlaying = false;
  private isBuffering = false;
  private isReady = false;
  private isMuted = false;
  private volume = qamariConfig.audio.defaultVolume;
  private mode: AudioSourceMode = "idle";
  private hasError = false;
  private errorMessageAr: string | null = null;
  private movement: ScoreMovementId = "awakening";

  // Lightweight Web Audio context solely for gentle UI SFX & interactive Music Room chimes
  private sfxCtx: AudioContext | null = null;
  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): AudioSnapshot {
    return {
      isPlaying: this.isPlaying,
      isBuffering: this.isBuffering,
      isReady: this.isReady,
      isMuted: this.isMuted,
      volume: this.volume,
      mode: this.mode,
      hasError: this.hasError,
      errorMessageAr: this.errorMessageAr,
      youtubeUrl: qamariConfig.audio.youtubeUrl,
      trackTitleAr: qamariConfig.audio.trackTitleAr,
      movement: this.movement,
      movementTitleAr: qamariConfig.audio.trackTitleAr,
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  /**
   * Called once by PersistentYouTubeHost mounted in root layout.tsx.
   * Ensures a single player instance is created and never duplicated.
   */
  public attachHostElement(el: HTMLElement | null): void {
    if (!el || this.hostElement === el) return;
    this.hostElement = el;
    this.ensureYouTubeApiAndPlayer();
  }

  public setMovement(nextMovement: ScoreMovementId): void {
    if (this.movement === nextMovement) return;
    this.movement = nextMovement;
    // Playback stays completely continuous without restarting across scenes
  }

  private ensureYouTubeApiAndPlayer(): void {
    if (typeof window === "undefined" || !this.hostElement) return;
    if (this.player) return;

    if (window.YT && typeof window.YT.Player === "function") {
      this.initPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      this.initPlayer();
    };

    if (
      !this.apiLoading &&
      !document.querySelector(`script[src="${YT_SCRIPT_SRC}"]`)
    ) {
      this.apiLoading = true;
      const script = document.createElement("script");
      script.src = YT_SCRIPT_SRC;
      script.async = true;
      script.onerror = () => {
        this.apiLoading = false;
        this.handlePlaybackError(
          "تعذّر تحميل مشغّل يوتيوب؛ يمكنكِ فتح المقطع مباشرة."
        );
      };
      document.head.appendChild(script);
    }
  }

  private initPlayer(): void {
    if (!this.hostElement || this.player || !window.YT?.Player) return;

    const videoId = qamariConfig.audio.youtubeVideoId;
    const origin =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : undefined;

    try {
      this.player = new window.YT.Player(this.hostElement, {
        videoId,
        width: 1,
        height: 1,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          loop: 1,
          playlist: videoId,
          ...(origin ? { origin } : {}),
        },
        events: {
          onReady: (event) => {
            this.isReady = true;
            this.mode = "youtube";
            this.hasError = false;
            this.errorMessageAr = null;

            const ytVol = Math.round(this.volume * 100);
            event.target.setVolume(ytVol);
            if (this.isMuted) {
              event.target.mute();
            } else {
              event.target.unMute();
            }

            if (this.pendingPlay) {
              this.pendingPlay = false;
              this.isBuffering = true;
              event.target.playVideo();
            }
            this.emit();
          },
          onStateChange: (event) => {
            const state = event.data;
            const PS = window.YT?.PlayerState;
            const PLAYING = PS?.PLAYING ?? 1;
            const PAUSED = PS?.PAUSED ?? 2;
            const BUFFERING = PS?.BUFFERING ?? 3;
            const ENDED = PS?.ENDED ?? 0;

            if (state === PLAYING) {
              this.isPlaying = true;
              this.isBuffering = false;
              this.hasError = false;
              this.errorMessageAr = null;
              this.emit();
            } else if (state === BUFFERING) {
              this.isBuffering = true;
              this.emit();
            } else if (state === PAUSED) {
              this.isPlaying = false;
              this.isBuffering = false;
              this.emit();
            } else if (state === ENDED) {
              // Automatically restart seamlessly from the beginning whenever the track finishes
              this.isBuffering = true;
              this.emit();
              try {
                event.target.seekTo(0, true);
                event.target.playVideo();
              } catch {
                this.isPlaying = false;
                this.isBuffering = false;
                this.emit();
              }
            }
          },
          onError: (event) => {
            const code = event.data;
            const msg =
              code === 101 || code === 150
                ? "صاحب المقطع يمنع التضمين على بعض الأجهزة؛ يمكنكِ تشغيله مباشرة من يوتيوب."
                : "تعذّر تشغيل مقطع يوتيوب حالياً؛ يمكنكِ فتحه مباشرة.";
            this.handlePlaybackError(msg);
          },
        },
      });
    } catch {
      this.handlePlaybackError(
        "تعذّر تهيئة مشغّل يوتيوب؛ يمكنكِ فتح الموسيقى مباشرة."
      );
    }
  }

  private handlePlaybackError(messageAr: string): void {
    this.isPlaying = false;
    this.isBuffering = false;
    this.pendingPlay = false;
    this.hasError = true;
    this.mode = "unavailable";
    this.errorMessageAr = messageAr;
    this.emit();
  }

  /**
   * Starts YouTube playback strictly on explicit user gesture.
   * Respects iOS Safari / Android / Chrome autoplay rules.
   */
  public async startFromUserGesture(): Promise<void> {
    if (this.isPlaying) return;

    this.hasError = false;
    this.errorMessageAr = null;

    if (this.player && this.isReady) {
      this.isBuffering = true;
      this.emit();
      try {
        this.player.setVolume(Math.round(this.volume * 100));
        if (this.isMuted) {
          this.player.mute();
        } else {
          this.player.unMute();
        }
        this.player.playVideo();
      } catch {
        this.handlePlaybackError(
          "تعذّر بدء التشغيل؛ يمكنكِ فتح المقطع مباشرة على يوتيوب."
        );
      }
      return;
    }

    // Queue play if IFrame API is still initializing
    this.pendingPlay = true;
    this.isBuffering = true;
    this.emit();
    this.ensureYouTubeApiAndPlayer();
  }

  public async togglePlay(): Promise<void> {
    if (this.isPlaying) {
      this.pause();
    } else {
      await this.startFromUserGesture();
    }
  }

  public pause(): void {
    this.pendingPlay = false;
    this.isPlaying = false;
    this.isBuffering = false;
    if (this.player && this.isReady) {
      try {
        this.player.pauseVideo();
      } catch {
        // Ignore
      }
    }
    this.emit();
  }

  public toggleMute(): void {
    this.isMuted = !this.isMuted;
    if (this.player && this.isReady) {
      try {
        if (this.isMuted) {
          this.player.mute();
        } else {
          this.player.unMute();
          this.player.setVolume(Math.round(this.volume * 100));
        }
      } catch {
        // Ignore
      }
    }
    this.emit();
  }

  public setVolume(nextVolume: number): void {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    this.volume = clamped;
    if (clamped > 0 && this.isMuted) {
      this.isMuted = false;
    }
    if (this.player && this.isReady) {
      try {
        if (this.isMuted || clamped === 0) {
          this.player.mute();
        } else {
          this.player.unMute();
        }
        this.player.setVolume(Math.round(clamped * 100));
      } catch {
        // Ignore
      }
    }
    this.emit();
  }

  // Lightweight subtle UI SFX & interactive Music Room notes (never interferes with YouTube playback)
  private ensureSfxContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.sfxCtx) {
      if (this.sfxCtx.state === "suspended") {
        void this.sfxCtx.resume().catch(() => {});
      }
      return this.sfxCtx;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      this.sfxCtx = new AudioCtx();
      return this.sfxCtx;
    } catch {
      return null;
    }
  }

  public playSfx(kind: SfxKind): void {
    if (!qamariConfig.audio.sfxEnabled || this.isMuted || this.volume <= 0.01) {
      return;
    }
    const ctx = this.ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const gainScale = Math.min(1, this.volume) * 0.45;

    if (kind === "transition" || kind === "chime") {
      this.playTone(ctx, 587.33, now, 0.05 * gainScale, 0.7, "sine");
    } else if (kind === "letterOpen" || kind === "paper") {
      this.playTone(ctx, 523.25, now, 0.05 * gainScale, 0.65, "triangle");
    } else if (kind === "flowerReveal" || kind === "bloom") {
      this.playTone(ctx, 659.25, now, 0.05 * gainScale, 0.8, "sine");
    } else if (kind === "giftOpen" || kind === "gift") {
      [440, 523.25, 659.25, 880].forEach((n, idx) => {
        this.playTone(ctx, n, now + idx * 0.1, 0.05 * gainScale, 1.2, "triangle");
      });
    }
  }

  public playNote(freq: number): void {
    if (!qamariConfig.audio.sfxEnabled || this.isMuted || this.volume <= 0.01) {
      return;
    }
    const ctx = this.ensureSfxContext();
    if (!ctx) return;
    this.playTone(ctx, freq, ctx.currentTime, 0.07 * Math.min(1, this.volume), 1.4, "triangle");
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    peak: number,
    duration: number,
    wave: OscillatorType
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, peak), startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }
}

export const qamariAudio = new QamariAudioEngine();
export const audioEngine = qamariAudio;
