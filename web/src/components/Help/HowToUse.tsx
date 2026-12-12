import { Headphones, Layers, Sparkles, BookmarkPlus, Timer, Info } from 'lucide-react';

const STEPS = [
  {
    icon: Sparkles,
    title: 'Start from a preset',
    body: 'Open Presets and tap a Neuroscience protocol or an Acoustic environment. Playback starts and the channel levels are set for you. Tap Dossier on a card to read why it is built that way.',
  },
  {
    icon: Layers,
    title: 'Shape it in the Mixer',
    body: 'Each of the 24 channels has its own volume and pan. The speaker button mutes a channel; S (solo) plays only that one. Filter channels by Noise, Nature, Ambience or Neuroscience.',
  },
  {
    icon: BookmarkPlus,
    title: 'Save your mix',
    body: 'On Saved Mixes, name the current mix and save it. Load it again later with one tap. Mixes are stored on this device only.',
  },
  {
    icon: Timer,
    title: 'Use the timers',
    body: 'Focus Timers (top of the mixer) runs Pomodoro work and break rounds, or a sleep timer that fades the audio out gently before stopping.',
  },
  {
    icon: Headphones,
    title: 'Wear headphones for binaural beats',
    body: 'Binaural beats need a different tone in each ear, so they only work on headphones. Isochronic mode works on speakers too.',
  },
];

export function HowToUse() {
  return (
    <section aria-labelledby="how-to-use-heading" className="mt-8 space-y-4">
      <h2 id="how-to-use-heading" className="text-lg font-semibold text-ink">
        How to use Soundscape Lo-Fi
      </h2>
      <ol className="space-y-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className="flex gap-3 rounded-xl border border-line bg-panel p-3 sm:p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/15 text-[var(--accent)]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">
                {i + 1}. {title}
              </p>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-start gap-2 text-sm text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          Every sound is generated live in your browser with the Web Audio API: no recordings, no tracking.
          Soundscape Lo-Fi is a free app on{' '}
          <a href="https://freeappstore.online" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline">
            FreeAppStore
          </a>
          .
        </span>
      </p>
    </section>
  );
}
