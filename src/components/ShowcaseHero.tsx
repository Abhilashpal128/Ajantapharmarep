import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Atom,
  BatteryFull,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  FlaskConical,
  Globe2,
  HeartPulse,
  Maximize2,
  Minimize2,
  Pause,
  Pill,
  Play,
  ShieldCheck,
  Signal,
  Sparkles,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { AjantaWorld, type ProjectedAnchor } from '../three/AjantaWorld';
import { SHOWCASE_CHAPTERS, type ShowcaseChapter } from '../data/ajantaData';
import { AjantaLogo } from './AjantaLogo';

function ChapterIcon({ name, size = 15 }: { name: ShowcaseChapter['iconName']; size?: number }) {
  switch (name) {
    case 'flask':
      return <FlaskConical size={size} />;
    case 'atom':
      return <Atom size={size} />;
    case 'pill':
      return <Pill size={size} />;
    case 'eye':
      return <Eye size={size} />;
    case 'shield':
      return <ShieldCheck size={size} />;
    case 'heart':
      return <HeartPulse size={size} />;
    case 'globe':
      return <Globe2 size={size} />;
    case 'sparkles':
      return <Sparkles size={size} />;
  }
}

function formatVideoTime(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ShowcaseHero: React.FC = () => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<AjantaWorld | null>(null);
  const calloutRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [progress, setProgress] = useState(0); // 0..1 within current chapter
  const [cinemaMode, setCinemaMode] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [phoneConfirmed, setPhoneConfirmed] = useState<Record<string, boolean>>({});
  const [activePhoneTab, setActivePhoneTab] = useState<'live' | 'plants' | 'global' | 'qa'>('live');

  const currentChapter = SHOWCASE_CHAPTERS[chapterIdx];
  const currentChapterRef = useRef(currentChapter);

  const totalDurationMs = useMemo(
    () => SHOWCASE_CHAPTERS.reduce((sum, ch) => sum + ch.durationMs, 0),
    []
  );

  const elapsedVideoMs = useMemo(() => {
    const prior = SHOWCASE_CHAPTERS.slice(0, chapterIdx).reduce(
      (sum, ch) => sum + ch.durationMs,
      0
    );
    return prior + progress * currentChapter.durationMs;
  }, [chapterIdx, progress, currentChapter.durationMs]);

  const totalVideoPercent = (elapsedVideoMs / totalDurationMs) * 100;

  // Sync ref and Three.js camera whenever chapter changes
  useEffect(() => {
    currentChapterRef.current = currentChapter;
    worldRef.current?.setCameraTarget(currentChapter.cameraPos, currentChapter.lookAt);
  }, [currentChapter]);

  // Optional Voiceover Narration (Web Speech API)
  useEffect(() => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${currentChapter.headline} ${currentChapter.description}`
    );
    utterance.rate = speed === 1.5 ? 1.18 : 1.02;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [voiceEnabled, chapterIdx, currentChapter.headline, currentChapter.description, speed]);

  // Initialize Three.js World once
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const world = new AjantaWorld(host, (anchors: Record<string, ProjectedAnchor>) => {
      const ch = currentChapterRef.current;
      ch.callouts.forEach((callout) => {
        const el = calloutRefs.current[callout.id];
        if (!el) return;
        const proj = anchors[callout.anchorKey];
        if (!proj || !proj.visible) {
          el.style.opacity = '0';
          return;
        }
        const sidePad = cinemaMode ? 120 : 310;
        const clampedX = Math.max(sidePad, Math.min(window.innerWidth - sidePad, proj.x));
        const clampedY = Math.max(105, Math.min(window.innerHeight - 165, proj.y));
        el.style.opacity = '1';
        el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -100%)`;
      });
    });

    worldRef.current = world;
    world.setCameraTarget(SHOWCASE_CHAPTERS[0].cameraPos, SHOWCASE_CHAPTERS[0].lookAt);

    return () => {
      world.dispose();
      worldRef.current = null;
    };
  }, [cinemaMode]);

  // Auto-play video timeline loop
  useEffect(() => {
    if (!isPlaying) return;
    let lastTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = (now - lastTime) * speed;
      lastTime = now;
      const duration = SHOWCASE_CHAPTERS[chapterIdx].durationMs;

      setProgress((prev) => {
        const next = prev + dt / duration;
        if (next >= 1) {
          setChapterIdx((c) => (c + 1) % SHOWCASE_CHAPTERS.length);
          return 0;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, chapterIdx, speed]);

  const activeStepIndex = Math.min(
    currentChapter.steps.length - 1,
    Math.floor(progress * currentChapter.steps.length)
  );

  const handleSelectChapter = (idx: number) => {
    setChapterIdx(idx);
    setProgress(0);
  };

  const handlePrev = () => {
    setChapterIdx((c) => (c - 1 + SHOWCASE_CHAPTERS.length) % SHOWCASE_CHAPTERS.length);
    setProgress(0);
  };

  const handleNext = () => {
    setChapterIdx((c) => (c + 1) % SHOWCASE_CHAPTERS.length);
    setProgress(0);
  };

  const handleTimelineScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const targetMs = clickRatio * totalDurationMs;

    let acc = 0;
    for (let i = 0; i < SHOWCASE_CHAPTERS.length; i++) {
      const dur = SHOWCASE_CHAPTERS[i].durationMs;
      if (targetMs <= acc + dur) {
        setChapterIdx(i);
        setProgress((targetMs - acc) / dur);
        return;
      }
      acc += dur;
    }
  };

  const handlePhonePrimaryAction = () => {
    if (currentChapter.id === 'patient-impact') {
      setChapterIdx(0);
      setIsPlaying(true);
      setProgress(0);
      return;
    }
    setPhoneConfirmed((prev) => ({ ...prev, [currentChapter.id]: true }));
    worldRef.current?.triggerApproveImpulse();
  };

  const toggleVoice = () => {
    if (voiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceEnabled((v) => !v);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="showcase" className={`hero-stage ${cinemaMode ? 'cinema-mode' : ''}`}>
      {/* Three.js Fullscreen Diorama Canvas */}
      <div
        ref={canvasHostRef}
        className="hero-canvas-host"
        aria-label="Interactive 3D Ajanta Pharma Campus"
      />

      {!cinemaMode && <div className="hero-vignette-left" />}
      <div className="hero-vignette-bottom" />

      {/* Top Floating Pill Navbar */}
      <header className="floating-nav-wrap">
        <nav className="floating-nav" aria-label="Primary navigation">
          <a href="#showcase" className="nav-brand">
            <AjantaLogo size="sm" />
          </a>

          <div className="nav-links">
            <button type="button" onClick={() => scrollToSection('metrics')}>
              Overview
            </button>
            <button type="button" onClick={() => scrollToSection('therapies')}>
              Therapies
            </button>
            <button type="button" onClick={() => scrollToSection('facilities')}>
              7 Plants &amp; R&amp;D
            </button>
            <button type="button" onClick={() => scrollToSection('purpose')}>
              Purpose
            </button>
            <a
              href="https://www.ajantapharma.com/"
              target="_blank"
              rel="noreferrer"
              className="nav-ext-link"
            >
              ajantapharma.com ↗
            </a>
          </div>

          <div className="nav-right-actions">
            <button
              type="button"
              className={`nav-pill-btn ${voiceEnabled ? 'active' : ''}`}
              onClick={toggleVoice}
              title="Toggle Voiceover Narration"
            >
              {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{voiceEnabled ? 'Voice On' : 'Voice'}</span>
            </button>

            <button
              type="button"
              className={`nav-pill-btn ${cinemaMode ? 'active' : ''}`}
              onClick={() => setCinemaMode((m) => !m)}
              title="Toggle Clean Cinema Video View"
            >
              {cinemaMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{cinemaMode ? 'Exit Cinema' : 'Cinema'}</span>
            </button>

            <button
              type="button"
              className="nav-cta"
              onClick={() => scrollToSection('therapies')}
            >
              Explore Portfolio
            </button>
          </div>
        </nav>
      </header>

      {/* Projected 3D Callout Tags */}
      <div className="world-callouts-layer" aria-hidden="true">
        {currentChapter.callouts.map((callout, i) => (
          <div
            key={callout.id}
            ref={(el) => {
              calloutRefs.current[callout.id] = el;
            }}
            className={`world-callout ${i === 0 ? 'callout-primary' : 'callout-secondary'}`}
          >
            {callout.badgeCode && (
              <div className="callout-plate">
                <span className="plate-tag">AJANTA</span>
                <span className="plate-code">{callout.badgeCode}</span>
              </div>
            )}
            <div className="callout-bubble">
              <div className="callout-title">{callout.title}</div>
              <div className="callout-sub">{callout.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Standard Story HUD (hidden in Cinema Mode for unobstructed full-screen 3D film) */}
      {!cinemaMode && (
        <>
          <div className="hud-left-column">
            <div className="story-panel">
              <div className="story-badges-row">
                <span className="story-film-badge">
                  <Film size={12} /> 3D Brand Film • 0{chapterIdx + 1}/0{SHOWCASE_CHAPTERS.length}
                </span>
                <span className="story-stage-tag">{currentChapter.stageTag}</span>
              </div>

              <h1 className="story-headline">{currentChapter.headline}</h1>
              <p className="story-desc">{currentChapter.description}</p>

              <ul className="story-checklist">
                {currentChapter.steps.map((step, idx) => {
                  const state =
                    idx < activeStepIndex
                      ? 'done'
                      : idx === activeStepIndex
                      ? 'active'
                      : 'pending';
                  return (
                    <li
                      key={step.label}
                      className={`step-row step-${state}`}
                      onClick={() => setProgress((idx + 0.05) / currentChapter.steps.length)}
                    >
                      <span className="step-icon">
                        {state === 'done' ? (
                          <Check size={13} strokeWidth={3} />
                        ) : state === 'active' ? (
                          <span className="step-dot-pulse" />
                        ) : (
                          <span className="step-dot-muted" />
                        )}
                      </span>
                      <span className="step-label">{step.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom-Left Live Telemetry / Tablet Card */}
            <div className="telemetry-wrap">
              <div className="telemetry-chip">
                <span className="chip-dot" />
                {currentChapter.telemetryBadge}
              </div>
              <div className="telemetry-card">
                <div className="telemetry-header">
                  <strong>{currentChapter.telemetryTitle}</strong>
                  <span>{currentChapter.telemetrySubtitle}</span>
                </div>
                <div className="telemetry-rows">
                  {currentChapter.telemetryRows.map((row) => (
                    <div key={row.timeOrCode + row.title} className="telemetry-row">
                      <span className="t-code">{row.timeOrCode}</span>
                      <div className="t-main">
                        <span className="t-title">{row.title}</span>
                        <span className="t-detail">{row.detail}</span>
                      </div>
                      <span className={`t-status tone-${row.tone}`}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating iPhone Clinical / Ops Console Mockup */}
          <aside className="hud-right-column" aria-label="Live Ajanta Operations App Preview">
            <div className="iphone-frame">
              <div className="iphone-notch">
                <span className="notch-cam" />
              </div>
              <div className="iphone-screen">
                <div className="iphone-statusbar">
                  <span>16:10</span>
                  <div className="statusbar-icons">
                    <Signal size={11} />
                    <Wifi size={11} />
                    <BatteryFull size={13} />
                  </div>
                </div>

                {/* Branded Ajanta App Header */}
                <div className="phone-brand-bar">
                  <AjantaLogo size="sm" />
                  <span className="phone-live-pill">LIVE</span>
                </div>

                {/* Alert Action Card */}
                <div className="phone-alert-card">
                  <div className="phone-alert-head">
                    <div className="phone-app-icon">
                      <Activity size={14} color="#ffffff" />
                    </div>
                    <div className="phone-alert-meta">
                      <div className="phone-app-row">
                        <span>{currentChapter.phoneAlert.appName}</span>
                        <span className="now-tag">now</span>
                      </div>
                      <strong>{currentChapter.phoneAlert.title}</strong>
                    </div>
                  </div>
                  <p className="phone-alert-body">{currentChapter.phoneAlert.body}</p>
                  <div className="phone-alert-actions">
                    {phoneConfirmed[currentChapter.id] ? (
                      <div className="phone-confirmed-pill">
                        <Check size={13} /> {currentChapter.phoneAlert.confirmedLabel}
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-phone-primary"
                          onClick={handlePhonePrimaryAction}
                        >
                          {currentChapter.phoneAlert.primaryAction}
                        </button>
                        <button
                          type="button"
                          className="btn-phone-secondary"
                          onClick={handleNext}
                        >
                          {currentChapter.phoneAlert.secondaryAction}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Live Feed List */}
                <div className="phone-feed-list">
                  {currentChapter.phoneFeed.map((item) => (
                    <div key={item.title} className="phone-feed-item">
                      <div className="feed-icon-circle">
                        <ChapterIcon name={currentChapter.iconName} size={13} />
                      </div>
                      <div className="feed-text">
                        <div className="feed-title">{item.title}</div>
                        <div className="feed-meta">{item.meta}</div>
                      </div>
                      <span className={`feed-badge badge-${item.badgeTone}`}>{item.badge}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Blue Feature Card */}
                <button
                  type="button"
                  className="phone-blue-cta"
                  onClick={() => scrollToSection('facilities')}
                >
                  <span>{currentChapter.phoneFooterTitle}</span>
                  <strong>{currentChapter.phoneFooterCta}</strong>
                </button>

                {/* Bottom App Tab Bar */}
                <div className="phone-tabbar">
                  <button
                    type="button"
                    className={activePhoneTab === 'live' ? 'active' : ''}
                    onClick={() => setActivePhoneTab('live')}
                    title="Live Flow"
                  >
                    <Activity size={15} />
                  </button>
                  <button
                    type="button"
                    className={activePhoneTab === 'plants' ? 'active' : ''}
                    onClick={() => {
                      setActivePhoneTab('plants');
                      handleSelectChapter(2);
                    }}
                    title="Plants"
                  >
                    <Building2 size={15} />
                  </button>
                  <button
                    type="button"
                    className={activePhoneTab === 'qa' ? 'active' : ''}
                    onClick={() => {
                      setActivePhoneTab('qa');
                      handleSelectChapter(4);
                    }}
                    title="US FDA QA"
                  >
                    <ShieldCheck size={15} />
                  </button>
                  <button
                    type="button"
                    className={activePhoneTab === 'global' ? 'active' : ''}
                    onClick={() => {
                      setActivePhoneTab('global');
                      handleSelectChapter(6);
                    }}
                    title="Global Network"
                  >
                    <Globe2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}

      {/* Cinema Mode Clean Lower-Third Subtitle Card */}
      {cinemaMode && (
        <div className="cinema-subtitle-card">
          <div className="cinema-sub-meta">
            <span>{currentChapter.stageTag}</span>
            <span>•</span>
            <span>{currentChapter.steps[activeStepIndex]?.label}</span>
          </div>
          <h2>{currentChapter.headline}</h2>
        </div>
      )}

      {/* Easy Video Scrubber + Chapter Playback Dock */}
      <div className="playback-dock-wrap">
        <div className="video-scrubber-bar-wrap">
          <span className="video-time-label">{formatVideoTime(elapsedVideoMs)}</span>

          <div
            className="video-scrubber-track"
            onClick={handleTimelineScrub}
            role="slider"
            aria-label="Video timeline scrubber"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(totalVideoPercent)}
            tabIndex={0}
          >
            <div
              className="video-scrubber-fill"
              style={{ width: `${totalVideoPercent}%` }}
            />
            <div
              className="video-scrubber-thumb"
              style={{ left: `${totalVideoPercent}%` }}
            />
          </div>

          <span className="video-time-label">{formatVideoTime(totalDurationMs)}</span>

          <button
            type="button"
            className="video-speed-btn"
            onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
            title="Playback speed"
          >
            {speed}×
          </button>
        </div>

        <div className="playback-dock" role="toolbar" aria-label="3D Showcase Video Controls">
          <button
            type="button"
            className="dock-play-btn"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
          >
            {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          </button>

          <button
            type="button"
            className="dock-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous stage"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="dock-chapters">
            {SHOWCASE_CHAPTERS.map((ch, idx) => {
              const isActive = idx === chapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`dock-chapter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectChapter(idx)}
                >
                  <ChapterIcon name={ch.iconName} size={14} />
                  <span>{ch.shortLabel}</span>
                  {isActive && (
                    <span
                      className="dock-progress-bar"
                      style={{ transform: `scaleX(${Math.max(0.05, progress)})` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="dock-arrow-btn"
            onClick={handleNext}
            aria-label="Next stage"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
